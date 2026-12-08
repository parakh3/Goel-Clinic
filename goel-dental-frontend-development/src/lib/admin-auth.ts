import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "gd_admin_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_DASHBOARD_PASSWORD || "";
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(process.env.ADMIN_DASHBOARD_PASSWORD && process.env.ADMIN_DASHBOARD_PASSWORD.length >= 8);
}

export function verifyAdminPassword(candidate: string): boolean {
  const configured = process.env.ADMIN_DASHBOARD_PASSWORD;
  if (!configured || configured.length < 8 || !candidate) return false;

  const expectedHash = crypto.createHash("sha256").update(configured).digest();
  const actualHash = crypto.createHash("sha256").update(candidate).digest();
  return crypto.timingSafeEqual(expectedHash, actualHash);
}

export function signAdminToken(): string {
  const secret = getSecret();
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ exp, role: "clinic_admin" })).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token || !isAdminAuthConfigured()) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const secret = getSecret();
  const expectedSig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      exp?: number;
      role?: string;
    };
    return parsed.role === "clinic_admin" && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

