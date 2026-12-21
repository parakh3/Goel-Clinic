import dns from "node:dns/promises";
import { NextResponse } from "next/server";
import {
  checkRateLimit,
  getClientIp,
  isValidEmail,
  sanitizeText,
  verifySameOrigin,
} from "@/lib/validation";

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "throwawaymail.com",
  "yopmail.com",
  "trashmail.com",
  "fakeinbox.com",
  "getnada.com",
  "dispostable.com",
  "sharklasers.com",
  "maildrop.cc",
]);

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => reject(new Error("timeout")), ms);
    promise.then(
      (val) => {
        clearTimeout(id);
        resolve(val);
      },
      (err) => {
        clearTimeout(id);
        reject(err);
      }
    );
  });
}

export async function POST(request: Request) {
  try {
    if (!verifySameOrigin(request)) {
      return NextResponse.json({ ok: false, valid: false, error: "Forbidden origin." }, { status: 403 });
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit(`email-check:${ip}`, 30, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, valid: false, error: "Too many checks. Please try again shortly." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as { email?: unknown };
    const email = sanitizeText(body.email, 120).toLowerCase();

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: true, valid: false, reason: "Please enter a valid email address (e.g., name@gmail.com)." },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    const domain = email.split("@")[1]?.toLowerCase() ?? "";
    if (!domain || DISPOSABLE_DOMAINS.has(domain)) {
      return NextResponse.json(
        { ok: true, valid: false, reason: "Please use a real personal or work email address (temporary domains blocked)." },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    // DNS MX verification with short timeout so we never block the user on restrictive hosting
    let mxVerified = true;
    try {
      const records = await withTimeout(dns.resolveMx(domain), 2200);
      mxVerified = Array.isArray(records) && records.length > 0;
    } catch (err) {
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code === "ENOTFOUND" || code === "ENODATA" || code === "NXDOMAIN") {
        mxVerified = false;
      } else {
        // Network/timeout error: fail open cleanly so legitimate users aren't blocked
        mxVerified = true;
      }
    }

    if (!mxVerified) {
      return NextResponse.json(
        {
          ok: true,
          valid: false,
          reason: `We could not verify an active mail server for "${domain}". Please check for typos.`,
        },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      { ok: true, valid: true, email },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, valid: false, error: "Invalid email check request." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}
