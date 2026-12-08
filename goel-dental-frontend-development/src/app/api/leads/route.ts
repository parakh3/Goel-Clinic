import { NextResponse } from "next/server";
import {
  checkRateLimit,
  generateServerRefCode,
  getClientIp,
  sanitizeText,
  validatePhoneNumber,
  verifySameOrigin,
} from "@/lib/validation";
import { maskIp, saveLead, type LeadType } from "@/lib/lead-store";
import { notifyClinicOfLead } from "@/lib/notify";

const MIN_HUMAN_SUBMIT_MS = 1500;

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
        { ok: true, referenceCode: generateServerRefCode("GD") },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    const loadedAt = Number(body.loadedAt);
    const now = Date.now();
    if (!Number.isFinite(loadedAt) || now - loadedAt < MIN_HUMAN_SUBMIT_MS || now - loadedAt > 86_400_000) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment and submit again." },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const rate = checkRateLimit(`leads:${ip}`, 5);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please call +91 93102 07552 directly." },
        {
          status: 429,
          headers: { "Cache-Control": "no-store", "Retry-After": String(rate.retryAfterSeconds ?? 3600) },
        }
      );
    }

    const rawType = sanitizeText(body.type, 30);
    const type: LeadType = rawType === "offer_unlock" ? "offer_unlock" : "fee_guide";
    const name = sanitizeText(body.name, 80);
    const mobile = sanitizeText(body.mobile, 20);
    const treatment = sanitizeText(body.treatment, 100) || "2026 Fee Guide";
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

    const phoneCheck = validatePhoneNumber("+91", mobile);
    if (!phoneCheck.valid) {
      return NextResponse.json(
        { ok: false, error: phoneCheck.error },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const referenceCode = generateServerRefCode("GD");
    const saved = await saveLead({
      referenceCode,
      type,
      name,
      phone: `+91 ${phoneCheck.digits}`,
      concern: treatment,
      pagePath: pagePath || undefined,
      utmSource: utmSource || undefined,
      utmMedium: utmMedium || undefined,
      utmCampaign: utmCampaign || undefined,
      ipMasked: maskIp(ip),
    });

    await notifyClinicOfLead(saved);

    return NextResponse.json(
      { ok: true, referenceCode },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}

