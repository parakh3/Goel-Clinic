import { NextResponse } from "next/server";
import { pingLeadStore } from "@/lib/lead-store";
import { checkRateLimit, getClientIp } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET?.trim();
  if (cronSecret) {
    const auth = request.headers.get("authorization") ?? "";
    if (auth !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
  } else {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`health:${ip}`, 15, 60 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });
    }
  }

  const storage = await pingLeadStore();
  if (storage === "error") {
    return NextResponse.json({ ok: false, storage }, { status: 503 });
  }

  return NextResponse.json(
    { ok: true, storage },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
