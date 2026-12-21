import { NextResponse } from "next/server";
import {
  checkRateLimit,
  containsSuspiciousPayload,
  generateServerRefCode,
  getClientIp,
  isValidEmail,
  sanitizeText,
  validatePhoneNumber,
  verifySameOrigin,
  verifyTurnstileIfConfigured,
} from "@/lib/validation";
import { maskIp, saveLead, type LeadType } from "@/lib/lead-store";
import { notifyClinicOfLead } from "@/lib/notify";

const MIN_HUMAN_SUBMIT_MS = 1200;

const ALLOWED_LEAD_TYPES = new Set<LeadType>([
  "fee_guide",
  "offer_unlock",
  "quick_call",
  "contact",
  "estimator_unlock",
  "custom_quote",
  "voucher_unlock",
]);

export async function POST(request: Request) {
  try {
    if (!verifySameOrigin(request)) {
      return NextResponse.json(
        { ok: false, error: "Forbidden request origin." },
        { status: 403, headers: { "Cache-Control": "no-store" } }
      );
    }

    const ip = getClientIp(request);
    const body = (await request.json()) as Record<string, unknown>;

    // 1. Hidden Honeypot check — silently absorb bots
    const honeypot = sanitizeText(body.website_url, 200);
    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: true, referenceCode: generateServerRefCode("GD") },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    // 2. Time-to-submit check
    const loadedAt = Number(body.loadedAt);
    const now = Date.now();
    if (!Number.isFinite(loadedAt) || now - loadedAt < MIN_HUMAN_SUBMIT_MS || now - loadedAt > 86_400_000) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment and submit again." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    // 3. Optional Turnstile CAPTCHA verification when TURNSTILE_SECRET_KEY is configured
    const turnstileOk = await verifyTurnstileIfConfigured(
      typeof body.turnstileToken === "string" ? body.turnstileToken : undefined,
      ip
    );
    if (!turnstileOk) {
      return NextResponse.json(
        { ok: false, error: "Automated verification failed. Please reload and try again." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    // 4. Rate limit: max 6 submissions per IP per hour on lead forms
    const rate = checkRateLimit(`leads:${ip}`, 6);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please call +91 93102 07552 directly." },
        {
          status: 429,
          headers: {
            "Cache-Control": "no-store",
            "Retry-After": String(rate.retryAfterSeconds ?? 3600),
          },
        }
      );
    }

    // 5. Reject obvious injection probes before sanitizing
    const rawInputs = [body.name, body.treatment, body.notes, body.message, body.email];
    if (rawInputs.some((val) => typeof val === "string" && containsSuspiciousPayload(val))) {
      return NextResponse.json(
        { ok: false, error: "Invalid characters detected in form input." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const rawType = sanitizeText(body.type, 30) as LeadType;
    const type: LeadType = ALLOWED_LEAD_TYPES.has(rawType) ? rawType : "fee_guide";
    const name = sanitizeText(body.name, 80);
    const countryCode = sanitizeText(body.countryCode, 8) || "+91";
    const mobile = sanitizeText(body.mobile, 20);
    const email = sanitizeText(body.email, 120);
    const treatment =
      sanitizeText(body.treatment, 100) ||
      (type === "quick_call" ? "Quick Callback Request" : type === "contact" ? "General Enquiry" : "2026 Fee Guide");
    const notes = sanitizeText(body.message ?? body.notes, 400);
    const pagePath = sanitizeText(body.pagePath, 140);
    const utmSource = sanitizeText(body.utmSource, 60);
    const utmMedium = sanitizeText(body.utmMedium, 60);
    const utmCampaign = sanitizeText(body.utmCampaign, 80);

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

    if (email && !isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const prefix =
      type === "quick_call"
        ? "GDC"
        : type === "contact"
          ? "GDE"
          : type === "custom_quote"
            ? "GDQ"
            : type === "voucher_unlock"
              ? "GDV"
              : type === "estimator_unlock"
                ? "GDF"
                : "GD";
    const referenceCode = generateServerRefCode(prefix);
    const saved = await saveLead({
      referenceCode,
      type,
      name,
      phone: `${countryCode} ${phoneCheck.digits}`,
      email: email || undefined,
      concern: treatment,
      notes: notes || undefined,
      pagePath: pagePath || undefined,
      utmSource: utmSource || undefined,
      utmMedium: utmMedium || undefined,
      utmCampaign: utmCampaign || undefined,
      ipMasked: maskIp(ip),
    });

    await notifyClinicOfLead(saved);

    return NextResponse.json(
      { ok: true, referenceCode, type },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}
