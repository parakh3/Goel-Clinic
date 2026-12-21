"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  FileUp,
  Loader2,
  Mail,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { COUNTRY_CODES, normalizePhoneInput, validatePhoneNumber } from "@/lib/validation";
import { getAttributionParams, trackEvent } from "@/lib/analytics";
import { InvisibleTurnstile } from "@/components/forms/invisible-turnstile";

export const CUSTOM_QUOTE_PROCEDURES = [
  "All-on-4 / All-on-6 / Full-Arch Implants",
  "Wisdom Tooth / Surgical Extraction",
  "Complete or Flexible Dentures",
  "Multi-Unit Dental Bridge",
  "Kids Dentistry / Pediatric Care",
  "Multiple Treatments / Full-Mouth Rehabilitation",
  "Other Dental Concern",
];

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = ["image/jpeg", "image/png", "application/pdf"];

interface CustomQuoteModalProps {
  onClose: () => void;
  defaultProcedure?: string;
}

export function CustomQuoteModal({ onClose, defaultProcedure }: CustomQuoteModalProps) {
  const [procedure, setProcedure] = useState(defaultProcedure || CUSTOM_QUOTE_PROCEDURES[0]);
  const [delivery, setDelivery] = useState<"whatsapp" | "email">("whatsapp");
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const loadedAtRef = useRef<number>(0);

  useEffect(() => {
    loadedAtRef.current = Date.now();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleTurnstile = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const currentCode = COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0] ?? null;
    if (!picked) {
      setFile(null);
      return;
    }
    if (!ALLOWED_EXT.includes(picked.type)) {
      setError("Please upload a JPG, PNG, or PDF file.");
      e.target.value = "";
      return;
    }
    if (picked.size > MAX_FILE_BYTES) {
      setError("File must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }
    setError("");
    setFile(picked);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    const phoneCheck = validatePhoneNumber(countryCode, mobile);
    if (!phoneCheck.valid) {
      setError(phoneCheck.error ?? "Please enter a valid mobile number.");
      return;
    }

    if (delivery === "email") {
      if (!email.trim()) {
        setError("Please enter your email address for email delivery.");
        return;
      }
      const checkRes = await fetch("/api/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const checkData = (await checkRes.json()) as { valid?: boolean; reason?: string };
      if (!checkData.valid) {
        setError(checkData.reason ?? "Please enter a valid email address.");
        return;
      }
    }

    setSubmitting(true);
    try {
      const attr = getAttributionParams();
      const fd = new FormData();
      fd.set("procedure", procedure);
      fd.set("delivery", delivery);
      fd.set("name", trimmedName);
      fd.set("countryCode", countryCode);
      fd.set("mobile", phoneCheck.digits);
      if (delivery === "email" && email.trim()) fd.set("email", email.trim());
      if (notes.trim()) fd.set("notes", notes.trim());
      fd.set("website_url", honeypot);
      fd.set("loadedAt", String(loadedAtRef.current));
      if (turnstileToken) fd.set("turnstileToken", turnstileToken);
      fd.set("pagePath", attr.pagePath);
      fd.set("utmSource", attr.utmSource);
      fd.set("utmMedium", attr.utmMedium);
      fd.set("utmCampaign", attr.utmCampaign);
      if (file) fd.set("file", file);

      const res = await fetch("/api/custom-quote", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; referenceCode?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Could not submit your request. Please call +91 93102 07552.");
        return;
      }

      setRefCode(data.referenceCode ?? "GDQ-OK");
      trackEvent("custom_quote_submit", {
        procedure,
        delivery,
        has_file: Boolean(file),
      });
    } catch {
      setError("Network error. Please try again or WhatsApp +91 93102 07552.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="gd-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gd-custom-quote-title"
      onClick={onClose}
    >
      <div className="gd-modal gd-quote-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="gd-modal-close" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        {refCode ? (
          <div className="gd-quote-success" role="status" aria-live="polite">
            <span className="gd-quickcall-ok-badge" aria-hidden="true">
              <CheckCircle2 size={28} className="gd-quickcall-ok-icon" />
            </span>
            <h3 id="gd-custom-quote-title">Personalized Quote Requested!</h3>
            <p>
              Reference <code className="gd-quickcall-ref">{refCode}</code>. Our MDS coordinator will send your
              tailored fee plan via <strong>{delivery === "email" ? "Email" : "WhatsApp"}</strong> within 30 minutes
              during clinic hours.
            </p>
            <button type="button" className="button button-primary" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="gd-quote-form" noValidate>
            <div>
              <span className="eyebrow">CUSTOM TREATMENT QUOTE</span>
              <h3 id="gd-custom-quote-title">Request Your Personalized Fee Plan</h3>
              <p className="gd-quote-sub">
                For full-arch implants, surgical extractions, bridges, dentures, kids care, or multi-treatment plans.
              </p>
            </div>

            {/* Honeypot */}
            <div className="gd-honeypot" aria-hidden="true">
              <label>
                Website URL
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </label>
            </div>

            <label className="gd-field">
              <span className="gd-label">1. PROCEDURE / CONCERN</span>
              <select value={procedure} onChange={(e) => setProcedure(e.target.value)}>
                {CUSTOM_QUOTE_PROCEDURES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <div className="gd-field">
              <span className="gd-label">2. PREFERRED QUOTE DELIVERY</span>
              <div className="gd-delivery-toggle" role="radiogroup" aria-label="Preferred quote delivery">
                <button
                  type="button"
                  role="radio"
                  aria-checked={delivery === "whatsapp"}
                  className={delivery === "whatsapp" ? "active" : undefined}
                  onClick={() => setDelivery("whatsapp")}
                >
                  <MessageCircle size={15} /> WhatsApp
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={delivery === "email"}
                  className={delivery === "email" ? "active" : undefined}
                  onClick={() => setDelivery("email")}
                >
                  <Mail size={15} /> Email
                </button>
              </div>
            </div>

            <div className="gd-field">
              <span className="gd-label">3. PATIENT DETAILS</span>
              <div className="gd-quote-row">
                <input
                  type="text"
                  required
                  maxLength={80}
                  placeholder="Full Name *"
                  aria-label="Full Name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <div className="gd-phone-intl-wrap">
                  <select
                    aria-label="Country dialing code"
                    value={countryCode}
                    onChange={(e) => {
                      const next = e.target.value;
                      setCountryCode(next);
                      setMobile((prev) => normalizePhoneInput(next, prev));
                      setError("");
                    }}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    pattern={countryCode === "+91" ? "[6-9][0-9]{9}" : undefined}
                    maxLength={currentCode.maxDigits}
                    placeholder={
                      countryCode === "+91" ? "10-digit mobile no. *" : `${currentCode.placeholder} *`
                    }
                    aria-label="Mobile or WhatsApp number"
                    autoComplete="tel-national"
                    value={mobile}
                    onChange={(e) => {
                      setMobile(normalizePhoneInput(countryCode, e.target.value));
                      if (error) setError("");
                    }}
                  />
                </div>
              </div>
              {delivery === "email" && (
                <input
                  type="email"
                  required
                  maxLength={120}
                  placeholder="Email Address *"
                  aria-label="Email address"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ marginTop: 8 }}
                />
              )}
            </div>

            <div className="gd-field">
              <span className="gd-label-row">
                <span className="gd-label">4. OPTIONAL X-RAY / SMILE PHOTO &amp; NOTE</span>
                <small>{notes.length}/200</small>
              </span>
              <label className="gd-file-drop">
                <FileUp size={16} aria-hidden="true" />
                <span>
                  {file
                    ? `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`
                    : "Upload X-ray / OPG or smile photo (JPG, PNG, PDF · max 5 MB)"}
                </span>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  onChange={handleFileChange}
                />
              </label>
              <textarea
                rows={2}
                maxLength={200}
                placeholder="Briefly describe your concern or timeline (optional, max 200 chars)"
                value={notes}
                onChange={(e) => setNotes(e.target.value.slice(0, 200))}
              />
            </div>

            <InvisibleTurnstile onToken={handleTurnstile} />

            {error && (
              <p className="gd-quickcall-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" disabled={submitting} className="button button-primary gd-quickcall-btn">
              {submitting ? (
                <>
                  <Loader2 size={16} className="gd-spin" /> Sending Request...
                </>
              ) : (
                <>
                  Request Personalized Quote <ArrowUpRight size={16} />
                </>
              )}
            </button>

            <span className="gd-quickcall-trust">
              <ShieldCheck size={12} aria-hidden="true" /> Encrypted submission · Verified by our Malviya Nagar MDS desk
            </span>
          </form>
        )}
      </div>
    </div>
  );
}
