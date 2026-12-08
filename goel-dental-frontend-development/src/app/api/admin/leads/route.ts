import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listLeads, updateLeadStatus, type LeadStatus } from "@/lib/lead-store";
import { sanitizeText, verifySameOrigin } from "@/lib/validation";

const VALID_STATUSES = new Set<LeadStatus>(["new", "contacted", "confirmed", "archived"]);

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const leads = await listLeads();
  return NextResponse.json({ ok: true, leads }, { status: 200, headers: { "Cache-Control": "no-store" } });
}

export async function PATCH(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Forbidden origin." }, { status: 403 });
  }

  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { id?: unknown; status?: unknown };
    const id = sanitizeText(body.id, 80);
    const status = sanitizeText(body.status, 20) as LeadStatus;

    if (!id || !VALID_STATUSES.has(status)) {
      return NextResponse.json({ ok: false, error: "Invalid lead ID or status." }, { status: 400 });
    }

    const updated = await updateLeadStatus(id, status);
    if (!updated) {
      return NextResponse.json({ ok: false, error: "Lead not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, lead: updated }, { status: 200, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}

