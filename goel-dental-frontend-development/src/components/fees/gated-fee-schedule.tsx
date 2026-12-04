"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Lock, MessageCircle, Unlock } from "lucide-react";
import { CLINIC_INFO, FEE_CATEGORIES } from "@/data/clinic";
import { generateReferenceCode, trackEvent } from "@/lib/analytics";

export function GatedFeeSchedule() {
  const [unlocked, setUnlocked] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [treatment, setTreatment] = useState("All Treatments / General Check-up");
  const [consent, setConsent] = useState(false);
  const [refCode, setRefCode] = useState("");

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const code = generateReferenceCode();
    setRefCode(code);
    setUnlocked(true);
    trackEvent("quote_unlock", {
      event_category: "fees",
      treatment,
      reference_code: code,
    });
    trackEvent("lead_generated", {
      source: "fee_list_gate",
      reference_code: code,
    });
  };

  const waText = encodeURIComponent(
    `Hi Goel Dental, I unlocked the 2026 Fee Guide (${refCode}) for ${treatment}. Please send the clinic location & offer details.`
  );

  return (
    <div style={{ display: "grid", gap: 28 }}>
      {/* Gate Form Card (visible until unlocked) */}
      {!unlocked ? (
        <div className="fee-gate-banner">
          <div style={{ maxWidth: 500 }}>
            <span className="eyebrow">
              <Lock size={13} /> UNLOCK 2026 TREATMENT FEE LIST / GET INSTANT QUOTE
            </span>
            <h2 style={{ font: "700 clamp(24px, 3vw, 32px)/1.2 var(--heading)", margin: "10px 0 8px" }}>
              See every exact 2026 fee &amp; combo offer immediately.
            </h2>
            <p style={{ fontSize: 14, color: "#46596e" }}>
              Treatment descriptions remain visible below for clarity. Enter your name and 10-digit mobile number to unlock all 2026 INR fee tables on screen right away plus receive your reference code.
            </p>
          </div>

          <form className="gd-form-card" style={{ minWidth: "min(100%, 420px)" }} onSubmit={handleUnlock}>
            <label className="gd-field">
              <span>Your name *</span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
              />
            </label>
            <label className="gd-field">
              <span>10-digit mobile number *</span>
              <div className="gd-phone-wrap">
                <span>+91</span>
                <input
                  required
                  inputMode="tel"
                  pattern="[0-9\s-]{10,13}"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="93102 07552"
                />
              </div>
            </label>
            <label className="gd-field">
              <span>Treatment (optional)</span>
              <select value={treatment} onChange={(e) => setTreatment(e.target.value)}>
                <option>All Treatments / General Check-up</option>
                <option>Teeth Whitening &amp; EMS GBT Cleaning</option>
                <option>Root Canal &amp; Same-Day CEREC Crown</option>
                <option>Dental Implants / All-on-4</option>
                <option>Invisalign / Braces</option>
                <option>E.max Porcelain Veneers</option>
              </select>
            </label>
            <label className="gd-consent">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
              />
              <span>I agree to receive my 2026 fee guide and clinic location via WhatsApp or phone.</span>
            </label>
            <button type="submit" className="button button-primary gd-modal-submit">
              Unlock 2026 Fees Now <ArrowUpRight size={16} />
            </button>
          </form>
        </div>
      ) : (
        <div className="gd-card" style={{ borderColor: "#ed741f", background: "#fff5ec" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
            <div>
              <span className="eyebrow">
                <Unlock size={13} /> 2026 FEE GUIDE UNLOCKED · REF {refCode}
              </span>
              <h2 style={{ font: "700 22px var(--heading)", margin: "6px 0 4px" }}>
                Full 2026 fee schedule unlocked for {name}.
              </h2>
              <p>
                Save reference <strong>{refCode}</strong> to claim ₹2,500 OFF EMS GBT + Whitening or 10% OFF Implants &amp; RCT.
              </p>
            </div>
            <a
              href={`${CLINIC_INFO.whatsappBase}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
              onClick={() => trackEvent("whatsapp_us", { reference_code: refCode })}
            >
              <MessageCircle size={16} /> Send Fee Guide on WhatsApp <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}

      {/* Fee Categories (descriptions visible for SEO; exact INR numbers unlock immediately on submit) */}
      {FEE_CATEGORIES.map((category) => (
        <section key={category.id} className="gd-card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "22px 24px", borderBottom: "1px solid var(--line)" }}>
            <h2 style={{ font: "700 21px var(--heading)", marginBottom: 4 }}>{category.title}</h2>
            <p style={{ fontSize: 13.5, color: "var(--muted)" }}>{category.subtitle}</p>
          </div>
          <div className="fee-table-wrap" style={{ border: 0, borderRadius: 0 }}>
            <table className="fee-table">
              <thead>
                <tr>
                  <th>Treatment / Diagnostic Item</th>
                  <th>Clinical Note</th>
                  <th>2026 Published Fee (INR)</th>
                </tr>
              </thead>
              <tbody>
                {category.rows.map((row) => (
                  <tr key={row.item}>
                    <td style={{ fontWeight: 600 }}>{row.item}</td>
                    <td style={{ color: "var(--muted)" }}>{row.note}</td>
                    <td className={!unlocked ? "fee-blurred" : undefined}>
                      {unlocked ? row.fee : "₹XX,XXX"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <div className="gd-card" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <CheckCircle2 size={20} color="#ed741f" />
        <p style={{ margin: 0 }}>
          <strong>Transparent Written Policy:</strong> Final treatment fees are always confirmed in writing after examination &amp; X-rays—zero surprise add-ons at checkout. Credit card EMI available.
        </p>
      </div>
    </div>
  );
}

