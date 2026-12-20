"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2, Mail, Send, ShieldCheck } from "lucide-react";
import { COUNTRY_CODES, isValidEmail, normalizePhoneInput, validatePhoneNumber } from "@/lib/validation";
import { getAttributionParams, trackEvent } from "@/lib/analytics";
import { InvisibleTurnstile } from "@/components/forms/invisible-turnstile";

export function ContactForm() {
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Enquiry");
  const [message, setMessage] = useState("");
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
      setError(phoneCheck.error ?? "Please enter a valid phone number.");
      return;
    }

    const trimmedEmail = email.trim();
    if (trimmedEmail && !isValidEmail(trimmedEmail)) {
      setError("Please enter a valid email address.");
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
          type: "contact",
          name: trimmedName,
          countryCode,
          mobile: phoneCheck.digits,
          email: trimmedEmail || undefined,
          treatment: topic,
          message: message.trim() || undefined,
          website_url: honeypot,
          loadedAt: loadedAtRef.current,
          turnstileToken: turnstileToken || undefined,
          ...attribution,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string; referenceCode?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Could not send your message. Please call +91 93102 07552.");
        return;
      }

      setRefCode(data.referenceCode ?? "GDE-OK");
      trackEvent("contact_form_submit", { topic });
    } catch {
      setError("Network error while sending your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (refCode) {
    return (
      <div className="gd-form-card gd-quickcall-success" role="status" aria-live="polite">
        <CheckCircle2 size={32} className="gd-quickcall-ok-icon" />
        <h3 style={{ font: "700 22px var(--heading)", marginTop: 10 }}>Message Received!</h3>
        <p style={{ maxWidth: 420, marginInline: "auto" }}>
          Reference <strong>{refCode}</strong>. Our Malviya Nagar clinic desk will respond shortly during clinic hours
          (Sat–Thu, 9:30 AM – 8:00 PM).
        </p>
        <button
          type="button"
          className="button button-outline"
          onClick={() => {
            setRefCode(null);
            setName("");
            setMobile("");
            setEmail("");
            setMessage("");
            loadedAtRef.current = Date.now();
          }}
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="gd-form-card" onSubmit={handleSubmit} noValidate>
      <div className="gd-form-header">
        <span className="eyebrow">
          <Mail size={13} /> GENERAL ENQUIRY FORM
        </span>
        <h3>Write to Goel Dental</h3>
        <p>Ask a question about treatments, fees, international travel, or second opinions.</p>
      </div>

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

      <div className="gd-form-two-col">
        <label className="gd-field">
          <span>Full Name *</span>
          <input
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            autoComplete="name"
          />
        </label>
        <label className="gd-field">
          <span>Email (Optional)</span>
          <input
            type="email"
            maxLength={120}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>
      </div>

      <div className="gd-form-two-col">
        <label className="gd-field">
          <span>Phone / WhatsApp *</span>
          <div className="gd-phone-group">
            <select
              aria-label="Country dialing code"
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
                  {c.label}
                </option>
              ))}
            </select>
            <input
              type="tel"
              required
              inputMode="numeric"
              pattern={countryCode === "+91" ? "[6-9][0-9]{9}" : undefined}
              maxLength={currentCode.maxDigits}
              value={mobile}
              onChange={(e) => {
                setMobile(normalizePhoneInput(countryCode, e.target.value));
                if (error) setError("");
              }}
              placeholder={currentCode.placeholder}
              autoComplete="tel-national"
            />
          </div>
        </label>
        <label className="gd-field">
          <span>Subject</span>
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option>General Enquiry</option>
            <option>Treatment Cost Estimate</option>
            <option>Second Opinion / X-Ray Review</option>
            <option>International Patient Planning</option>
            <option>Feedback / Follow-Up</option>
          </select>
        </label>
      </div>

      <label className="gd-field">
        <span>Your Message</span>
        <textarea
          rows={3}
          maxLength={400}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help..."
        />
      </label>

      <InvisibleTurnstile onToken={handleTurnstile} />

      {error && (
        <p className="gd-form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" disabled={submitting} className="button button-primary gd-modal-submit">
        {submitting ? (
          <>
            <Loader2 size={16} className="gd-spin" /> Sending Enquiry...
          </>
        ) : (
          <>
            <Send size={15} /> Send Enquiry
          </>
        )}
      </button>

      <p className="gd-form-privacy">
        <ShieldCheck size={13} /> Secured against spam &amp; bots. Visible only to Goel Dental clinic staff.
      </p>
    </form>
  );
}
