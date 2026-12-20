"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Globe, Loader2, Lock, MessageCircle, Video, X } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { getAttributionParams, trackEvent } from "@/lib/analytics";
import { COUNTRY_CODES, normalizePhoneInput, validatePhoneNumber } from "@/lib/validation";
import { InvisibleTurnstile } from "@/components/forms/invisible-turnstile";

interface VideoConsultModalProps {
  onClose: () => void;
}

export function VideoConsultModal({ onClose }: VideoConsultModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("United States / Canada");
  const [countryCode, setCountryCode] = useState("+1");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState("Dental Implants / All-on-4");
  const [travelWindow, setTravelWindow] = useState("Within next 1–3 months");
  const [platform, setPlatform] = useState("WhatsApp Video");
  const [notes, setNotes] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState("");
  const loadedAtRef = useRef<number>(0);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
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
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    const phoneValidation = validatePhoneNumber(countryCode, phone);
    if (!phoneValidation.valid) {
      setErrorMsg(phoneValidation.error ?? "Please enter a valid phone number.");
      return;
    }

    if (Date.now() - loadedAtRef.current < 2500) {
      setErrorMsg("Please review your details briefly before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/video-consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          country,
          countryCode,
          phone: phoneValidation.digits,
          treatment,
          travelWindow,
          platform,
          notes: notes.slice(0, 200),
          website_url: websiteUrl,
          turnstileToken,
          loadedAt: loadedAtRef.current,
          ...getAttributionParams(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; referenceCode?: string; error?: string };
      if (!res.ok || !data.ok || !data.referenceCode) {
        setErrorMsg(data.error ?? "Unable to submit right now. Please message us on WhatsApp.");
        setSubmitting(false);
        return;
      }

      setRefCode(data.referenceCode);
      trackEvent("video_consult_submit", {
        country,
        treatment,
        platform,
        reference_code: data.referenceCode,
      });
    } catch {
      setErrorMsg("Network error. Please reach us directly on WhatsApp +91 93102 07552.");
    } finally {
      setSubmitting(false);
    }
  };

  const waMessage = encodeURIComponent(
    `Hi Dr. Shikha Goel & Team, I requested a Free Video Pre-Consult (${refCode}) from ${country} for ${treatment} (${platform}). Travel timeline: ${travelWindow}.`
  );

  return (
    <div
      className="gd-modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section className="gd-modal" role="dialog" aria-modal="true" aria-labelledby="video-consult-title">
        <button type="button" className="gd-modal-close" onClick={onClose} aria-label="Close video consult form">
          <X size={20} />
        </button>

        {!refCode ? (
          <>
            <span className="eyebrow">
              <Video size={14} /> FREE PRE-TRAVEL VIDEO CONSULTATION
            </span>
            <h2 id="video-consult-title">Video Pre-Consult with Dr. Shikha Goel</h2>
            <p className="gd-modal-lead">
              For international visitors, NRIs &amp; outstation patients. Discuss X-rays, treatment days, and USD/INR estimates before booking flights.
            </p>
            <form className="gd-modal-form" onSubmit={handleSubmit} noValidate>
              <div className="gd-honeypot" aria-hidden="true">
                <label htmlFor="gd-vc-website">Website</label>
                <input
                  id="gd-vc-website"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
              </div>

              <div className="gd-form-two-col">
                <label className="gd-field">
                  <span>Full name *</span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                  />
                </label>
                <label className="gd-field">
                  <span>Email for link *</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <div className="gd-form-two-col">
                <label className="gd-field">
                  <span>Country / Region</span>
                  <select value={country} onChange={(e) => setCountry(e.target.value)}>
                    <option>United States / Canada</option>
                    <option>United Kingdom</option>
                    <option>Australia / New Zealand</option>
                    <option>UAE / Middle East</option>
                    <option>Europe</option>
                    <option>Singapore / Asia</option>
                    <option>India (Outstation / NCR)</option>
                  </select>
                </label>
                <label className="gd-field">
                  <span>Preferred platform</span>
                  <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
                    <option>WhatsApp Video</option>
                    <option>Zoom Call</option>
                    <option>Google Meet</option>
                  </select>
                </label>
              </div>

              <label className="gd-field">
                <span>WhatsApp / Phone number *</span>
                <div className="gd-phone-intl-wrap">
                  <select
                    aria-label="Country code"
                    value={countryCode}
                    onChange={(e) => {
                      const nextCode = e.target.value;
                      setCountryCode(nextCode);
                      setPhone((prev) => normalizePhoneInput(nextCode, prev));
                      setErrorMsg("");
                    }}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    inputMode="numeric"
                    pattern={countryCode === "+91" ? "[6-9][0-9]{9}" : undefined}
                    maxLength={COUNTRY_CODES.find((c) => c.code === countryCode)?.maxDigits ?? 12}
                    value={phone}
                    onChange={(e) => {
                      setPhone(normalizePhoneInput(countryCode, e.target.value));
                      if (errorMsg) setErrorMsg("");
                    }}
                    placeholder="Phone / WhatsApp number"
                  />
                </div>
              </label>

              <div className="gd-form-two-col">
                <label className="gd-field">
                  <span>Primary dental goal</span>
                  <select value={treatment} onChange={(e) => setTreatment(e.target.value)}>
                    <option>Dental Implants / All-on-4</option>
                    <option>1-Day CEREC Crowns &amp; Veneers</option>
                    <option>Microscopic Root Canal &amp; Cap</option>
                    <option>Full Smile Makeover</option>
                    <option>Invisalign / Clear Aligners</option>
                  </select>
                </label>
                <label className="gd-field">
                  <span>Planned Delhi visit</span>
                  <select value={travelWindow} onChange={(e) => setTravelWindow(e.target.value)}>
                    <option>Already in Delhi / NCR</option>
                    <option>Within next 1–3 months</option>
                    <option>3–6 months</option>
                    <option>Just comparing options</option>
                  </select>
                </label>
              </div>

              <label className="gd-field">
                <span>Notes or X-ray details (optional, max 200 chars)</span>
                <textarea
                  rows={2}
                  maxLength={200}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value.slice(0, 200))}
                  placeholder="Share teeth count, travel dates, or timezone preference..."
                />
              </label>

              {errorMsg && (
                <p className="gd-form-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <button className="button button-primary gd-modal-submit" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 size={16} className="gd-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    Book Video Pre-Consult <ArrowUpRight size={16} />
                  </>
                )}
              </button>
              <InvisibleTurnstile onToken={setTurnstileToken} />
              <p className="gd-protected-note">
                <Lock size={12} /> Protected · Free assessment · No obligation
              </p>
            </form>
          </>
        ) : (
          <div className="gd-modal-unlocked">
            <span className="eyebrow">
              <CheckCircle2 size={14} /> VIDEO PRE-CONSULT REQUESTED · {refCode}
            </span>
            <h2 id="video-consult-title">Thank you, {name}.</h2>
            <p className="gd-modal-lead">
              Our international care coordinator will reach out via <strong>{platform}</strong> and{" "}
              <strong>{email}</strong> to share Dr. Shikha Goel&apos;s available IST slots and X-ray upload instructions.
            </p>
            <div className="gd-modal-actions">
              <a
                className="button button-primary"
                href={`${CLINIC_INFO.whatsappBase}?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_us", { reference_code: refCode })}
              >
                <MessageCircle size={16} /> Send X-Rays on WhatsApp <ArrowUpRight size={16} />
              </a>
              <button type="button" className="button button-outline" onClick={onClose}>
                <Globe size={15} /> Done
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
