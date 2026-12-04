"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Sparkles, X } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { generateReferenceCode, trackEvent } from "@/lib/analytics";

interface GatedOfferModalProps {
  onClose: () => void;
  mode?: "whitening" | "quote";
  defaultTreatment?: string;
}

export function GatedOfferModal({
  onClose,
  mode = "whitening",
  defaultTreatment = "Teeth Whitening + Cleaning Combo",
}: GatedOfferModalProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [treatment, setTreatment] = useState(defaultTreatment);
  const [consent, setConsent] = useState(false);
  const [refCode, setRefCode] = useState("");

  const isWhitening = mode === "whitening";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = generateReferenceCode();
    setRefCode(code);
    trackEvent(isWhitening ? "check_offer" : "quote_unlock", {
      event_category: isWhitening ? "teeth_whitening" : "fee_quote",
      reference_code: code,
      treatment,
    });
    trackEvent("lead_generated", {
      source: isWhitening ? "check_offer_modal" : "quote_unlock_modal",
      reference_code: code,
    });
  };

  const waMessage = encodeURIComponent(
    `Hi Goel Dental, I unlocked ${isWhitening ? "the Hygiene + Whitening Combo Offer" : "the 2026 Fee Quote"} for ${treatment}. My reference code is ${refCode}.`
  );

  return (
    <div
      className="gd-modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section className="gd-modal" role="dialog" aria-modal="true" aria-labelledby="offer-modal-title">
        <button type="button" className="gd-modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {!refCode ? (
          <>
            <span className="eyebrow">
              <Sparkles size={14} />{" "}
              {isWhitening ? "HYGIENE + WHITENING COMBO PRIVILEGE" : "UNLOCK 2026 FEE GUIDE & QUOTE"}
            </span>
            <h2 id="offer-modal-title">
              {isWhitening ? "Unlock up to ₹2,500 Off." : "Get your instant fee guide."}
            </h2>
            <p className="gd-modal-lead">
              {isWhitening
                ? "Enter your name and mobile number to reveal our Hygiene + Whitening combo privileges instantly."
                : "Share your name and mobile number to unlock our full published 2026 treatment fee table and clinic offer."}
            </p>
            <form className="gd-modal-form" onSubmit={handleSubmit}>
              <label className="gd-field">
                <span>Your full name *</span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                />
              </label>
              <label className="gd-field">
                <span>Mobile number *</span>
                <div className="gd-phone-wrap">
                  <span>+91</span>
                  <input
                    required
                    inputMode="tel"
                    pattern="[0-9\s-]{10,13}"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                  />
                </div>
              </label>
              {!isWhitening && (
                <label className="gd-field">
                  <span>Treatment of interest (optional)</span>
                  <select value={treatment} onChange={(e) => setTreatment(e.target.value)}>
                    <option>Teeth Whitening + Cleaning Combo</option>
                    <option>Root Canal &amp; Same-Day Crown</option>
                    <option>Dental Implants / All-on-4</option>
                    <option>Invisalign / Braces</option>
                    <option>E.max Porcelain Veneers</option>
                    <option>General Check-Up &amp; EMS GBT Cleaning</option>
                  </select>
                </label>
              )}
              <label className="gd-consent">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                />
                <span>
                  I agree to be contacted by Goel Dental via WhatsApp or phone regarding my fee quote and appointment.
                </span>
              </label>
              <button className="button button-primary gd-modal-submit" type="submit">
                {isWhitening ? "Check Offer & Reveal Vouchers" : "Unlock 2026 Fee Guide"}{" "}
                <ArrowUpRight size={16} />
              </button>
            </form>
          </>
        ) : (
          <div className="gd-modal-unlocked">
            <span className="eyebrow">
              <CheckCircle2 size={14} /> PRIVILEGE UNLOCKED · REF {refCode}
            </span>
            <h2 id="offer-modal-title">Thank you, {name}.</h2>
            <div className="gd-voucher-list">
              <div className="gd-voucher">
                <strong>₹2,500 OFF</strong>
                <span>Swiss EMS GBT Airflow Cleaning + In-Office Teeth Whitening Combo</span>
              </div>
              <div className="gd-voucher">
                <strong>₹1,000 OFF</strong>
                <span>Ultrasonic Scaling &amp; Polishing + In-Office Teeth Whitening Combo</span>
              </div>
              <div className="gd-voucher">
                <strong>10% PRIVILEGE</strong>
                <span>Clinic Offer on Dental Implants &amp; Root Canal Procedures</span>
              </div>
            </div>
            <p className="gd-modal-note">
              Show reference <strong>{refCode}</strong> at our Malviya Nagar or Kalkaji front desk. Written final fees are always confirmed after examination.
            </p>
            <div className="gd-modal-actions">
              <a
                className="button button-primary"
                href={`${CLINIC_INFO.whatsappBase}?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_us", { reference_code: refCode })}
              >
                Send Voucher on WhatsApp <ArrowUpRight size={16} />
              </a>
              <Link href="/fees" className="button button-outline" onClick={onClose}>
                View Full 2026 Fee Guide
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

