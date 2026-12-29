"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2, PhoneCall, ShieldCheck } from "lucide-react";
import { COUNTRY_CODES, normalizePhoneInput, validatePhoneNumber } from "@/lib/validation";
import { getAttributionParams, trackEvent } from "@/lib/analytics";
import { InvisibleTurnstile } from "@/components/forms/invisible-turnstile";

interface QuickCallbackFormProps {
  defaultTopic?: string;
  variant?: "hero" | "card";
}

const TOPIC_OPTIONS = [
  "General Dental Checkup",
  "Tooth Pain / Emergency",
  "Teeth Cleaning & EMS GBT",
  "Root Canal Treatment",
  "Dental Crowns / Veneers",
  "Dental Implants / Bridges",
  "Invisalign / Braces",
  "Kids Dentistry",
  "Wisdom Tooth Extraction",
  "Simple Tooth Extraction",
  "Night / Sports Guard",
  "Gum Depigmentation / Dentures",
];

const UTILITY_TOPICS = new Set([
  "all forms",
  "2026 fee guide",
  "fees",
  "resources",
  "frequently asked questions",
  "faqs",
  "privacy policy",
  "contact us",
  "gallery",
  "general enquiry",
]);

function resolveDefaultTopic(raw?: string): string {
  if (!raw) return TOPIC_OPTIONS[0];
  const cleaned = raw.trim();
  if (!cleaned || UTILITY_TOPICS.has(cleaned.toLowerCase())) {
    return TOPIC_OPTIONS[0];
  }
  return cleaned;
}

export function QuickCallbackForm({ defaultTopic, variant = "hero" }: QuickCallbackFormProps) {
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [topic, setTopic] = useState(() => resolveDefaultTopic(defaultTopic));
  const [reason, setReason] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const loadedAtRef = useRef<number>(0);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const handleTurnstile = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const currentCode = COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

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
      setError(phoneCheck.error ?? "Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);
    try {
      const attribution = getAttributionParams();
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-GD-Request": "1",
        },
        body: JSON.stringify({
          type: "quick_call",
          name: trimmedName,
          countryCode,
          mobile: phoneCheck.digits,
          treatment: topic || defaultTopic || "Quick Callback",
          message: reason.trim() || undefined,
          website_url: honeypot,
          loadedAt: loadedAtRef.current,
          turnstileToken: turnstileToken || undefined,
          ...attribution,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string; referenceCode?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Could not submit your request. Please call +91 93102 07552.");
        return;
      }

      setRefCode(data.referenceCode ?? "GDC-OK");
      trackEvent("quick_callback_submit", {
        topic: topic || defaultTopic || "Quick Callback",
        variant,
      });
    } catch {
      setError("Network error. Please try again or call +91 93102 07552.");
    } finally {
      setSubmitting(false);
    }
  };

  const wrapperClass = variant === "hero" ? "gd-hero-quickcall" : "gd-form-card gd-quickcall-card";

  if (refCode) {
    return (
      <div className={`${wrapperClass} gd-quickcall-success`} role="status" aria-live="polite">
        <span className="gd-quickcall-ok-badge" aria-hidden="true">
          <CheckCircle2 size={28} className="gd-quickcall-ok-icon" />
        </span>
        <strong>Callback Requested!</strong>
        <p>
          Reference <code className="gd-quickcall-ref">{refCode}</code>. Our Malviya Nagar desk will call you within 30
          minutes during clinic hours.
        </p>
        <button
          type="button"
          className="gd-quickcall-reset-btn"
          onClick={() => {
            setRefCode(null);
            setName("");
            setMobile("");
            setReason("");
            loadedAtRef.current = Date.now();
          }}
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className={wrapperClass} onSubmit={handleSubmit} noValidate aria-label="Request a quick callback">
      <div className="gd-quickcall-head">
        <span className="gd-quickcall-badge">
          <PhoneCall size={12} aria-hidden="true" /> Quick Call Back
        </span>
        <strong>Get a Call in 30 Mins</strong>
        <small>Share your number — zero spam, MDS desk reply.</small>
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

      <div className="gd-quickcall-fields">
        <input
          type="text"
          required
          maxLength={80}
          placeholder="Your full name *"
          aria-label="Your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
        />

        <div className="gd-quickcall-phone">
          <select
            aria-label="Country code"
            value={countryCode}
            onChange={(e) => {
              const nextCode = e.target.value;
              setCountryCode(nextCode);
              setMobile((prev) => normalizePhoneInput(nextCode, prev));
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
            placeholder={countryCode === "+91" ? "10-digit mobile no. *" : `${currentCode.placeholder} *`}
            aria-label="Mobile number"
            value={mobile}
            onChange={(e) => {
              setMobile(normalizePhoneInput(countryCode, e.target.value));
              if (error) setError("");
            }}
            autoComplete="tel-national"
          />
        </div>

        <select
          aria-label="Treatment or concern"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          {defaultTopic && !TOPIC_OPTIONS.includes(defaultTopic) && (
            <option value={defaultTopic}>{defaultTopic}</option>
          )}
          {TOPIC_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>

        <input
          type="text"
          maxLength={200}
          placeholder="Reason for visit / note (optional)"
          aria-label="Reason for visit or note"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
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
            <Loader2 size={15} className="gd-spin" /> Sending...
          </>
        ) : (
          <>
            <PhoneCall size={15} /> Call Me Back
          </>
        )}
      </button>

      <span className="gd-quickcall-trust">
        <ShieldCheck size={12} aria-hidden="true" /> Protected &amp; encrypted submission
      </span>
    </form>
  );
}
