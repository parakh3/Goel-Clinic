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
import { isSlotElapsed } from "@/lib/appointment-slots";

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

    // 1. Hidden Honeypot check — silently reject bots without giving hints
    const honeypot = sanitizeText(body.website_url, 200);
    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: true, referenceCode: generateServerRefCode("GD") },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    // 2. Time-to-submit check (>= 2.5s)
    const loadedAt = Number(body.loadedAt);
    const now = Date.now();
    if (!Number.isFinite(loadedAt) || now - loadedAt < MIN_HUMAN_SUBMIT_MS || now - loadedAt > 86_400_000) {
      return NextResponse.json(
        { ok: false, error: "Please review your details and try submitting again." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    // 3. Optional Turnstile invisible verification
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

    // 4. Rate limiting: max 3 requests per IP per hour
    const rate = checkRateLimit(`appt:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many appointment requests from this connection. Please call +91 93102 07552 directly for immediate booking.",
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

    // 5. Reject obvious injection probes & validate/sanitize
    const rawInputs = [body.name, body.concern, body.notes];
    if (rawInputs.some((val) => typeof val === "string" && containsSuspiciousPayload(val))) {
      return NextResponse.json(
        { ok: false, error: "Invalid characters detected in form input." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const name = sanitizeText(body.name, 80);
    const countryCode = sanitizeText(body.countryCode, 8) || "+91";
    const mobile = sanitizeText(body.mobile, 20);
    const concern = sanitizeText(body.concern, 80) || "General Consultation";
    const selectedDate = sanitizeText(body.selectedDate, 40);
    const dateKey = sanitizeText(body.dateKey, 16);
    const selectedTime = sanitizeText(body.selectedTime, 24);
    const notes = sanitizeText(body.notes, 150);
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

    const phoneCheck = validatePhoneNumber(countryCode, mobile);
    if (!phoneCheck.valid) {
      return NextResponse.json(
        { ok: false, error: phoneCheck.error },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (!selectedDate || !selectedTime) {
      return NextResponse.json(
        { ok: false, error: "Please choose your preferred appointment date and time slot." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (dateKey && isSlotElapsed(dateKey, selectedTime, 0)) {
      return NextResponse.json(
        { ok: false, error: "That time slot has already passed. Please choose an upcoming time slot." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const referenceCode = generateServerRefCode("GD");
    const saved = await saveLead({
      referenceCode,
      type: "appointment",
      name,
      phone: `${countryCode} ${phoneCheck.digits}`,
      concern,
      preferredDate: selectedDate,
      preferredTime: selectedTime,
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
          phone: `${countryCode} ${phoneCheck.digits}`,
          concern,
          selectedDate,
          selectedTime,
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
