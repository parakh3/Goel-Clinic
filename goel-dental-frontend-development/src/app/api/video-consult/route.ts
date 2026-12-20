import { NextResponse } from "next/server";
import {
  checkRateLimit,
  containsSuspiciousPayload,
  generateServerRefCode,
  getClientIp,
  sanitizeText,
  validatePhoneNumber,
  verifySameOrigin,
  verifyTurnstileIfConfigured,
} from "@/lib/validation";
import { maskIp, saveLead } from "@/lib/lead-store";
import { notifyClinicOfLead } from "@/lib/notify";

const MIN_HUMAN_SUBMIT_MS = 2500;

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

    const honeypot = sanitizeText(body.website_url, 200);
    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: true, referenceCode: generateServerRefCode("GDV") },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    const loadedAt = Number(body.loadedAt);
    const now = Date.now();
    if (!Number.isFinite(loadedAt) || now - loadedAt < MIN_HUMAN_SUBMIT_MS || now - loadedAt > 86_400_000) {
      return NextResponse.json(
        { ok: false, error: "Please review your details and submit again." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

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

    const rate = checkRateLimit(`video:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many requests from this IP address. Please message us directly on WhatsApp +91 93102 07552.",
        },
        {
          status: 429,
          headers: {
            "Cache-Control": "no-store",
            "Retry-After": String(rate.retryAfterSeconds ?? 3600),
          },
        }
      );
    }

    const rawInputs = [body.name, body.email, body.country, body.treatment, body.notes];
    if (rawInputs.some((val) => typeof val === "string" && containsSuspiciousPayload(val))) {
      return NextResponse.json(
        { ok: false, error: "Invalid characters detected in form input." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const name = sanitizeText(body.name, 80);
    const email = sanitizeText(body.email, 120);
    const country = sanitizeText(body.country, 60);
    const countryCode = sanitizeText(body.countryCode, 8) || "+1";
    const phone = sanitizeText(body.phone, 20);
    const treatment = sanitizeText(body.treatment, 80) || "Dental Implants / Smile Makeover";
    const travelWindow = sanitizeText(body.travelWindow, 60);
    const platform = sanitizeText(body.platform, 40) || "Zoom / WhatsApp Video";
    const notes = sanitizeText(body.notes, 200);
    const pagePath = sanitizeText(body.pagePath, 120);
    const utmSource = sanitizeText(body.utmSource, 60);
    const utmMedium = sanitizeText(body.utmMedium, 60);
    const utmCampaign = sanitizeText(body.utmCampaign, 80);

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address for your video consult link." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const phoneCheck = validatePhoneNumber(countryCode, phone);
    if (!phoneCheck.valid) {
      return NextResponse.json(
        { ok: false, error: phoneCheck.error },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const referenceCode = generateServerRefCode("GDV");
    const saved = await saveLead({
      referenceCode,
      type: "video_consult",
      name,
      phone: `${countryCode} ${phoneCheck.digits}`,
      email,
      country,
      concern: treatment,
      platform,
      travelWindow,
      notes: notes || undefined,
      pagePath: pagePath || undefined,
      utmSource: utmSource || undefined,
      utmMedium: utmMedium || undefined,
      utmCampaign: utmCampaign || undefined,
      ipMasked: maskIp(ip),
    });

    await notifyClinicOfLead(saved);

    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        summary: {
          name,
          email,
          country,
          phone: `${countryCode} ${phoneCheck.digits}`,
          treatment,
          travelWindow,
          platform,
          notes,
        },
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}
