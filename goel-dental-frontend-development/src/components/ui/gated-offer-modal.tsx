"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Loader2, Sparkles, X } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { getAttributionParams, trackEvent } from "@/lib/analytics";
import { normalizePhoneInput, validatePhoneNumber } from "@/lib/validation";

interface GatedOfferModalProps {
  onClose: () => void;
  mode?: "whitening" | "quote" | "veneers" | "rct" | "scaling";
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
  const [reason, setReason] = useState("");
  const [consent, setConsent] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const loadedAtRef = useRef<number>(0);

  const isWhitening = mode === "whitening";
  const isVeneers = mode === "veneers";
  const isRct = mode === "rct";
  const isScaling = mode === "scaling";
  const isSpecialOffer = isWhitening || isVeneers || isRct || isScaling;

  useEffect(() => {
    loadedAtRef.current = Date.now();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    const phoneCheck = validatePhoneNumber("+91", mobile);
    if (!phoneCheck.valid) {
      setErrorMsg(phoneCheck.error ?? "Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!consent) {
      setErrorMsg("Please accept the consent checkbox to reveal your clinic voucher.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: isSpecialOffer ? "offer_unlock" : "fee_guide",
          name: name.trim(),
          mobile: phoneCheck.digits,
          treatment,
          notes: reason.trim() || undefined,
          website_url: websiteUrl,
          loadedAt: loadedAtRef.current,
          ...getAttributionParams(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; referenceCode?: string; error?: string };
      if (!res.ok || !data.ok || !data.referenceCode) {
        setErrorMsg(data.error ?? "Unable to unlock right now. Please try again.");
        setSubmitting(false);
        return;
      }

      setRefCode(data.referenceCode);
      trackEvent(isSpecialOffer ? "check_offer" : "quote_unlock", {
        event_category: isVeneers
          ? "dental_veneers"
          : isRct
          ? "root_canal_treatment"
          : isScaling
          ? "teeth_cleaning_scaling"
          : isWhitening
          ? "teeth_whitening"
          : "fee_quote",
        reference_code: data.referenceCode,
        treatment,
      });
      trackEvent("lead_generated", {
        source: isVeneers
          ? "veneers_check_offer_modal"
          : isRct
          ? "rct_crown_offer_modal"
          : isScaling
          ? "scaling_offer_modal"
          : isWhitening
          ? "check_offer_modal"
          : "quote_unlock_modal",
        reference_code: data.referenceCode,
      });
    } catch {
      setErrorMsg("Network error. Please call +91 93102 07552.");
    } finally {
      setSubmitting(false);
    }
  };

  const waMessage = encodeURIComponent(
    `Hi Goel Dental, I unlocked ${
      isVeneers
        ? "the 10%+ Off Multi-Veneer Smile Makeover Privilege (4+ Veneers)"
        : isRct
        ? "the RCT + Same-Day CEREC Crown Privilege"
        : isScaling
        ? "the Scaling & Polishing Hygiene Offer (10% Off 1 Person / 15% Off 2 People)"
        : isWhitening
        ? "the Hygiene + Whitening Combo Offer"
        : "the 2026 Fee Quote"
    } for ${treatment}. My reference code is ${refCode}.`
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
              {isVeneers
                ? "MULTI-VENEER SMILE MAKEOVER PRIVILEGE"
                : isRct
                ? "RCT + SAME-DAY CEREC CROWN PRIVILEGE"
                : isScaling
                ? "HYGIENE & SCALING PRIVILEGE"
                : isWhitening
                ? "HYGIENE + WHITENING COMBO PRIVILEGE"
                : "UNLOCK 2026 FEE GUIDE & QUOTE"}
            </span>
            <h2 id="offer-modal-title">
              {isVeneers
                ? "Unlock Your Multi-Veneer Smile Makeover Privilege."
                : isRct
                ? "Check RCT + Same-Day CEREC Crown Offer."
                : isScaling
                ? "Unlock 10%–15% OFF Scaling & Polishing."
                : isWhitening
                ? "Unlock Your Teeth Whitening Privilege."
                : "Get your instant fee guide."}
            </h2>
            <p className="gd-modal-lead">
              {isVeneers
                ? "Enter your name and mobile number to reveal your private multi-veneer clinic privilege (for 4+ Emax or CAD/CAM veneers) instantly."
                : isRct
                ? "Enter your name and mobile number to reveal your RCT + Same-Day CEREC Crown privilege voucher."
                : isScaling
                ? "Enter your name and mobile number to reveal your solo (10% OFF) or duo (15% OFF) Scaling & Polishing voucher instantly."
                : isWhitening
                ? "Enter your name and mobile number to reveal our Hygiene + Whitening combo privileges instantly."
                : "Share your name and mobile number to unlock our full published 2026 treatment fee table and clinic offer."}
            </p>
            <form className="gd-modal-form" onSubmit={handleSubmit} noValidate>
              <div className="gd-honeypot" aria-hidden="true">
                <label htmlFor="gd-offer-website">Website</label>
                <input
                  id="gd-offer-website"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
              </div>
              <label className="gd-field" htmlFor="gd-offer-name">
                <span>Your full name *</span>
                <input
                  id="gd-offer-name"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                />
              </label>
              <label className="gd-field" htmlFor="gd-offer-mobile">
                <span>Mobile number *</span>
                <div className="gd-phone-wrap">
                  <span>+91</span>
                  <input
                    id="gd-offer-mobile"
                    name="mobile"
                    autoComplete="tel"
                    required
                    inputMode="numeric"
                    pattern="[6-9][0-9]{9}"
                    value={mobile}
                    onChange={(e) => {
                      setMobile(normalizePhoneInput("+91", e.target.value));
                      if (errorMsg) setErrorMsg("");
                    }}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                  />
                </div>
              </label>
              <label className="gd-field" htmlFor="gd-offer-reason">
                <span>Reason / note (optional)</span>
                <input
                  id="gd-offer-reason"
                  name="reason"
                  maxLength={200}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Briefly describe your dental concern..."
                />
              </label>
              {!isSpecialOffer && (
                <label className="gd-field" htmlFor="gd-offer-treatment">
                  <span>Treatment of interest (optional)</span>
                  <select
                    id="gd-offer-treatment"
                    name="treatment"
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                  >
                    <option>Teeth Whitening + Cleaning Combo</option>
                    <option>Root Canal &amp; Same-Day Crown</option>
                    <option>Dental Implants / All-on-4</option>
                    <option>Invisalign / Braces</option>
                    <option>E.max Porcelain Veneers</option>
                    <option>Composite Dental Bonding</option>
                    <option>Kids Dentistry &amp; Orthodontics</option>
                    <option>General Check-Up &amp; EMS GBT Cleaning</option>
                  </select>
                </label>
              )}
              <label className="gd-consent" htmlFor="gd-offer-consent">
                <input
                  id="gd-offer-consent"
                  name="consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                />
                <span>
                  I agree to be contacted by Goel Dental via WhatsApp or phone regarding my fee quote and appointment.
                </span>
              </label>
              <button className="button button-primary gd-modal-submit" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 size={16} className="gd-spin" /> Unlocking...
                  </>
                ) : (
                  <>
                    {isVeneers
                      ? "Check Offer"
                      : isRct
                      ? "Check RCT + Crown Offer"
                      : isScaling
                      ? "Reveal 10%–15% Hygiene Offer"
                      : isWhitening
                      ? "Check Offer & Reveal Vouchers"
                      : "Unlock 2026 Fee Guide"}{" "}
                    <ArrowUpRight size={16} />
                  </>
                )}
              </button>
              {errorMsg && (
                <p className="gd-form-error" role="alert">
                  {errorMsg}
                </p>
              )}
            </form>
          </>
        ) : (
          <div className="gd-modal-unlocked">
            <span className="eyebrow">
              <CheckCircle2 size={14} /> PRIVILEGE UNLOCKED · REF {refCode}
            </span>
            <h2 id="offer-modal-title">Thank you, {name}.</h2>
            <div className="gd-voucher-list">
              {isVeneers ? (
                <>
                  <div className="gd-voucher">
                    <strong>AT LEAST 10% OFF</strong>
                    <span>Multi-Veneer Smile Makeover Privilege (When getting 4 or more Emax Porcelain or CAD/CAM Composite Veneers)</span>
                  </div>
                  <div className="gd-voucher">
                    <strong>FREE 3D PREVIEW</strong>
                    <span>Complimentary Digital Smile Design preview prior to tooth preparation with Dr. Shikha Goel</span>
                  </div>
                </>
              ) : isRct ? (
                <>
                  <div className="gd-voucher">
                    <strong>RCT + SAME-DAY CROWN PRIVILEGE</strong>
                    <span>Privilege Voucher toward your in-house Same-Day CEREC Ceramic or Zirconia Crown paired with Root Canal Treatment</span>
                  </div>
                  <div className="gd-voucher">
                    <strong>1–2 VISIT COMPLETION</strong>
                    <span>Sirona RVG X-ray + Endodontic RCT + Same-Day CEREC Crown under one roof at Goel Dental</span>
                  </div>
                </>
              ) : isScaling ? (
                <>
                  <div className="gd-voucher">
                    <strong>10% OFF (1 PERSON)</strong>
                    <span>Ultrasonic Teeth Cleaning, Tartar Scaling &amp; Enamel Polishing — share your reference code at check-in</span>
                  </div>
                  <div className="gd-voucher">
                    <strong>15% OFF (2 PEOPLE)</strong>
                    <span>Book together with your partner or family member on Ultrasonic Scaling &amp; Polishing</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="gd-voucher">
                    <strong>₹2,500 OFF</strong>
                    <span>Swiss EMS GBT Airflow Cleaning + In-Office Teeth Whitening Combo</span>
                  </div>
                  <div className="gd-voucher">
                    <strong>₹1,000 OFF</strong>
                    <span>Ultrasonic Scaling &amp; Polishing + In-Office Teeth Whitening Combo</span>
                  </div>
                </>
              )}
            </div>
            <p className="gd-modal-note">
              Show reference <strong>{refCode}</strong> at our Malviya Nagar front desk. Written final fees are always confirmed after examination.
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
                Full 2026 Fee Sheet
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
