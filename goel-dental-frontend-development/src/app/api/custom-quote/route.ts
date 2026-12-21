import { NextResponse } from "next/server";
import {
  checkRateLimit,
  containsSuspiciousPayload,
  generateServerRefCode,
  getClientIp,
  isValidEmail,
  sanitizeText,
  validatePhoneNumber,
  verifyTurnstileIfConfigured,
} from "@/lib/validation";
import { maskIp, saveLead } from "@/lib/lead-store";
import { notifyClinicOfLead, type EmailAttachment } from "@/lib/notify";

const MIN_HUMAN_SUBMIT_MS = 1200;
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "application/pdf"]);

function verifyOriginHeader(request: Request): boolean {
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "")
    .split(",")[0]
    ?.trim()
    .toLowerCase();
  if (!host) return false;
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host.toLowerCase() === host;
    } catch {
      return false;
    }
  }
  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host.toLowerCase() === host;
    } catch {
      return false;
    }
  }
  return process.env.NODE_ENV !== "production";
}

function matchesMagicBytes(buf: Uint8Array, mime: string): boolean {
  if (mime === "image/jpeg") {
    return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mime === "image/png") {
    return (
      buf.length >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }
  if (mime === "application/pdf") {
    return (
      buf.length >= 5 &&
      buf[0] === 0x25 &&
      buf[1] === 0x50 &&
      buf[2] === 0x44 &&
      buf[3] === 0x46 &&
      buf[4] === 0x2d
    );
  }
  return false;
}

export async function POST(request: Request) {
  try {
    if (!verifyOriginHeader(request)) {
      return NextResponse.json(
        { ok: false, error: "Forbidden request origin." },
        { status: 403, headers: { "Cache-Control": "no-store" } }
      );
    }

    const ip = getClientIp(request);
    const formData = await request.formData();

    // 1. Honeypot
    const honeypot = sanitizeText(String(formData.get("website_url") ?? ""), 200);
    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: true, referenceCode: generateServerRefCode("GDQ") },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    // 2. Timing check
    const loadedAt = Number(formData.get("loadedAt"));
    const now = Date.now();
    if (!Number.isFinite(loadedAt) || now - loadedAt < MIN_HUMAN_SUBMIT_MS || now - loadedAt > 86_400_000) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment and submit again." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    // 3. Turnstile
    const turnstileToken = String(formData.get("turnstileToken") ?? "");
    const turnstileOk = await verifyTurnstileIfConfigured(turnstileToken || undefined, ip);
    if (!turnstileOk) {
      return NextResponse.json(
        { ok: false, error: "Automated verification failed. Please reload and try again." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    // 4. Rate limit
    const rate = checkRateLimit(`custom-quote:${ip}`, 5);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many quote requests. Please call +91 93102 07552 directly." },
        {
          status: 429,
          headers: {
            "Cache-Control": "no-store",
            "Retry-After": String(rate.retryAfterSeconds ?? 3600),
          },
        }
      );
    }

    const procedure = sanitizeText(String(formData.get("procedure") ?? ""), 120);
    const delivery = sanitizeText(String(formData.get("delivery") ?? "whatsapp"), 20) === "email"
      ? "Email"
      : "WhatsApp";
    const name = sanitizeText(String(formData.get("name") ?? ""), 80);
    const countryCode = sanitizeText(String(formData.get("countryCode") ?? "+91"), 8) || "+91";
    const mobile = sanitizeText(String(formData.get("mobile") ?? ""), 20);
    const email = sanitizeText(String(formData.get("email") ?? ""), 120);
    const notes = sanitizeText(String(formData.get("notes") ?? ""), 220);
    const pagePath = sanitizeText(String(formData.get("pagePath") ?? ""), 140);
    const utmSource = sanitizeText(String(formData.get("utmSource") ?? ""), 60);
    const utmMedium = sanitizeText(String(formData.get("utmMedium") ?? ""), 60);
    const utmCampaign = sanitizeText(String(formData.get("utmCampaign") ?? ""), 80);

    if ([name, procedure, email, notes].some((s) => containsSuspiciousPayload(s))) {
      return NextResponse.json(
        { ok: false, error: "Invalid characters detected in form input." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const phoneCheck = validatePhoneNumber(countryCode, mobile);
    if (!phoneCheck.valid) {
      return NextResponse.json(
        { ok: false, error: phoneCheck.error },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (delivery === "Email" && !isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address for email delivery." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    // 5. Optional attachment validation (JPG/PNG/PDF, max 5MB, magic bytes check)
    let attachmentMeta = "";
    let emailAttachment: EmailAttachment | undefined;
    const uploaded = formData.get("file");
    if (uploaded && uploaded instanceof File && uploaded.size > 0) {
      if (uploaded.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { ok: false, error: "Uploaded file must be 5 MB or smaller." },
          { status: 400, headers: { "Cache-Control": "no-store" } }
        );
      }
      if (!ALLOWED_MIME_TYPES.has(uploaded.type)) {
        return NextResponse.json(
          { ok: false, error: "Only JPG, PNG, or PDF files are accepted." },
          { status: 400, headers: { "Cache-Control": "no-store" } }
        );
      }
      const bytes = new Uint8Array(await uploaded.arrayBuffer());
      if (!matchesMagicBytes(bytes, uploaded.type)) {
        return NextResponse.json(
          { ok: false, error: "The uploaded file appears corrupted or unsupported." },
          { status: 400, headers: { "Cache-Control": "no-store" } }
        );
      }
      const safeName = sanitizeText(uploaded.name.replace(/[^\w.\- ]/g, "_"), 80) || "attachment";
      const sizeKb = Math.max(1, Math.round(uploaded.size / 1024));
      attachmentMeta = ` [File attached: ${safeName}, ${sizeKb} KB]`;
      emailAttachment = {
        filename: safeName,
        contentBase64: Buffer.from(bytes).toString("base64"),
      };
    }

    const referenceCode = generateServerRefCode("GDQ");
    const combinedNotes = `Delivery: ${delivery}${notes ? ` | ${notes}` : ""}${attachmentMeta}`;

    const saved = await saveLead({
      referenceCode,
      type: "custom_quote",
      name,
      phone: `${countryCode} ${phoneCheck.digits}`,
      email: email || undefined,
      concern: procedure || "Custom Treatment Quote",
      notes: combinedNotes,
      pagePath: pagePath || undefined,
      utmSource: utmSource || undefined,
      utmMedium: utmMedium || undefined,
      utmCampaign: utmCampaign || undefined,
      ipMasked: maskIp(ip),
    });

    await notifyClinicOfLead(saved, emailAttachment);

    return NextResponse.json(
      { ok: true, referenceCode, delivery },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process custom quote request." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}
