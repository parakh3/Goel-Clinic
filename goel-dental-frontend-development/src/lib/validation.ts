export interface CountryCodeOption {
  code: string;
  label: string;
  minDigits: number;
  maxDigits: number;
  placeholder: string;
}

export const COUNTRY_CODES: CountryCodeOption[] = [
  { code: "+91", label: "IN +91", minDigits: 10, maxDigits: 10, placeholder: "10-digit mobile no." },
  { code: "+1", label: "US/CA +1", minDigits: 10, maxDigits: 10, placeholder: "10-digit number" },
  { code: "+44", label: "UK +44", minDigits: 10, maxDigits: 11, placeholder: "10–11 digit number" },
  { code: "+61", label: "AU +61", minDigits: 9, maxDigits: 9, placeholder: "9-digit mobile" },
  { code: "+971", label: "UAE +971", minDigits: 9, maxDigits: 9, placeholder: "9-digit mobile" },
  { code: "+65", label: "SG +65", minDigits: 8, maxDigits: 8, placeholder: "8-digit mobile" },
  { code: "+49", label: "DE +49", minDigits: 10, maxDigits: 11, placeholder: "10–11 digit number" },
];

const BLOCKED_FAKE_PHONES = new Set([
  "0000000000",
  "1111111111",
  "2222222222",
  "3333333333",
  "4444444444",
  "5555555555",
  "6666666666",
  "7777777777",
  "8888888888",
  "9999999999",
  "1234567890",
  "0123456789",
  "9876543210",
  "9999999990",
  "6666666660",
]);

export function validatePhoneNumber(
  countryCode: string,
  rawPhone: string
): { valid: boolean; digits: string; error?: string } {
  const allowedCode = COUNTRY_CODES.find((c) => c.code === countryCode);
  if (!allowedCode) {
    return { valid: false, digits: "", error: "Please choose a supported country dialing code." };
  }

  const digits = rawPhone.replace(/\D/g, "");

  if (!digits) {
    return { valid: false, digits, error: "Please enter your phone number." };
  }

  if (countryCode === "+91") {
    if (!/^[6-9]\d{9}$/.test(digits)) {
      return {
        valid: false,
        digits,
        error: "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
      };
    }
    if (BLOCKED_FAKE_PHONES.has(digits) || /^(\d)\1{9}$/.test(digits)) {
      return {
        valid: false,
        digits,
        error: "Please enter a genuine mobile number so our clinic can reach you.",
      };
    }
    return { valid: true, digits };
  }

  if (digits.length < allowedCode.minDigits || digits.length > allowedCode.maxDigits) {
    return {
      valid: false,
      digits,
      error: `Enter a valid ${
        allowedCode.minDigits === allowedCode.maxDigits
          ? allowedCode.minDigits
          : `${allowedCode.minDigits}–${allowedCode.maxDigits}`
      }-digit number for ${allowedCode.label}.`,
    };
  }

  if (/^(\d)\1+$/.test(digits) || digits === "1234567890" || digits === "0123456789") {
    return {
      valid: false,
      digits,
      error: "Please enter a genuine phone number.",
    };
  }

  return { valid: true, digits };
}

export function normalizePhoneInput(countryCode: string, value: string): string {
  const digits = value.replace(/\D/g, "");
  if (countryCode === "+91") {
    return digits.slice(0, 10);
  }
  const cfg = COUNTRY_CODES.find((c) => c.code === countryCode);
  return digits.slice(0, cfg?.maxDigits ?? 12);
}

/**
 * Strips null bytes, control chars, and angle brackets so user strings remain safe plain text
 * (defends against XSS payloads and injection attempts).
 */
export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 120;
}

/**
 * Defense-in-depth detector for common SQLi / XSS script probe patterns.
 * Note: storage uses parameterized / structured JSON (no raw SQL concatenation),
 * and output is always escaped via React JSX / escapeHtml.
 */
export function containsSuspiciousPayload(value: string): boolean {
  if (!value) return false;
  return /(<script\b|javascript:|onerror\s*=|onload\s*=|\bunion\s+select\b|\bdrop\s+table\b|\bdelete\s+from\b|\binsert\s+into\b|;\s*--)/i.test(
    value
  );
}

/**
 * CSRF protection: validates Origin/Referer against Host for browser mutations
 * and enforces JSON content-type.
 */
export function verifySameOrigin(request: Request): boolean {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return false;
  }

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

  // Allow non-browser same-host CLI health checks only in non-production
  return process.env.NODE_ENV !== "production";
}

// In-memory sliding-window rate limiter: max 3 requests per IP per hour per endpoint
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(
  bucketKey: string,
  maxRequests = RATE_LIMIT_MAX,
  windowMs = RATE_LIMIT_WINDOW_MS
): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const cutoff = now - windowMs;

  if (rateBuckets.size > 500) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, fresh);
    }
  }

  const existing = (rateBuckets.get(bucketKey) ?? []).filter((t) => t > cutoff);
  if (existing.length >= maxRequests) {
    const oldest = existing[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    rateBuckets.set(bucketKey, existing);
    return { allowed: false, retryAfterSeconds };
  }

  existing.push(now);
  rateBuckets.set(bucketKey, existing);
  return { allowed: true };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "127.0.0.1";
}

export async function verifyTurnstileIfConfigured(token?: string, ip?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      ...(ip ? { remoteip: ip } : {}),
    });
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export function generateServerRefCode(prefix = "GD"): string {
  const random = Math.floor(10000 + Math.random() * 90000);
  return `${prefix}-${random}`;
}
