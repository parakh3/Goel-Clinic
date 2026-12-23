import type { LeadRecord } from "@/lib/lead-store";
import { escapeHtml } from "@/lib/validation";

function formatLeadTypeLabel(type: LeadRecord["type"]): string {
  switch (type) {
    case "appointment":
      return "Clinic Appointment Request";
    case "quick_call":
      return "Quick Callback Request";
    case "contact":
      return "Contact Us Enquiry";
    case "video_consult":
      return "International / Video Pre-Consult";
    case "fee_guide":
      return "2026 Fee Guide Unlock";
    case "offer_unlock":
      return "Combo Offer Unlock";
    case "estimator_unlock":
      return "Fee Estimator Unlock";
    case "custom_quote":
      return "Custom Quote Request";
    case "voucher_unlock":
      return "Privilege Voucher Unlock";
  }
}

export interface EmailAttachment {
  filename: string;
  contentBase64: string;
}

async function sendResendEmail(lead: LeadRecord, attachment?: EmailAttachment): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const rawTo = (process.env.CLINIC_NOTIFY_EMAIL || "info@goeldentalcare.com").trim();
  const toEmails = rawTo
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  const fromEmail =
    process.env.CLINIC_FROM_EMAIL?.trim() || "Goel Dental Website <onboarding@resend.dev>";

  if (!apiKey || toEmails.length === 0) return;

  const typeLabel = formatLeadTypeLabel(lead.type);
  const rows: Array<[string, string]> = [
    ["Reference Code", lead.referenceCode],
    ["Lead Type", typeLabel],
    ["Patient Name", lead.name],
    ["Phone / WhatsApp", lead.phone],
    ...(lead.email ? [["Email", lead.email] as [string, string]] : []),
    ...(lead.country ? [["Country", lead.country] as [string, string]] : []),
    ...(lead.concern ? [["Treatment / Concern", lead.concern] as [string, string]] : []),
    ...(lead.preferredDate ? [["Preferred Date", lead.preferredDate] as [string, string]] : []),
    ...(lead.preferredTime ? [["Preferred Time", lead.preferredTime] as [string, string]] : []),
    ...(lead.platform ? [["Video Platform", lead.platform] as [string, string]] : []),
    ...(lead.travelWindow ? [["Travel Window", lead.travelWindow] as [string, string]] : []),
    ...(lead.notes ? [["Patient Notes", lead.notes] as [string, string]] : []),
    ...(lead.pagePath ? [["Page Path", lead.pagePath] as [string, string]] : []),
    ...(lead.utmSource ? [["UTM Source", `${lead.utmSource} / ${lead.utmMedium ?? "-"}`] as [string, string]] : []),
    ["Submitted (IST)", new Date(lead.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })],
  ];

  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e5ddd5;font-weight:700;background:#fff5ec;">${escapeHtml(
          k
        )}</td><td style="padding:8px 12px;border:1px solid #e5ddd5;">${escapeHtml(v)}</td></tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#10243d;max-width:600px;">
      <h2 style="color:#0b2b4a;margin-bottom:8px;">New ${escapeHtml(typeLabel)} — ${escapeHtml(
    lead.referenceCode
  )}</h2>
      <p style="font-size:14px;color:#5d6c7e;margin-bottom:16px;">Submitted on Goel Dental Website (Malviya Nagar)</p>
      <table style="border-collapse:collapse;width:100%;font-size:14px;">${htmlRows}</table>
    </div>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: toEmails,
      ...(lead.email ? { reply_to: lead.email } : {}),
      subject: `[Goel Dental ${lead.referenceCode}] ${typeLabel} — ${lead.name}`,
      html,
      ...(attachment
        ? {
            attachments: [
              {
                filename: attachment.filename,
                content: attachment.contentBase64,
              },
            ],
          }
        : {}),
    }),
    signal: AbortSignal.timeout(4000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error(`[notify] Resend email failed (${res.status}):`, errText.slice(0, 300));
  }
}

async function sendWebhook(lead: LeadRecord): Promise<void> {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) return;

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.LEAD_WEBHOOK_SECRET) {
    headers["X-Goel-Webhook-Secret"] = process.env.LEAD_WEBHOOK_SECRET;
  }

  await fetch(webhookUrl, {
    method: "POST",
    headers,
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(4000),
  });
}

export async function notifyClinicOfLead(
  lead: LeadRecord,
  attachment?: EmailAttachment
): Promise<void> {
  await Promise.allSettled([sendResendEmail(lead, attachment), sendWebhook(lead)]);
}

