"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { generateReferenceCode, trackEvent } from "@/lib/analytics";

const CONCERNS = [
  "Tooth pain / check-up",
  "Root canal",
  "Dental implants",
  "Teeth whitening / cosmetic",
  "Cleaning / EMS GBT",
  "Invisalign / braces",
  "Wisdom tooth / extraction",
  "Child's dental visit",
];

const TIME_SLOTS = ["Any time", "Today", "Tomorrow morning", "Tomorrow evening", "This week", "Weekend"];

interface AppointmentFormProps {
  defaultConcern?: string;
  compact?: boolean;
}

export function AppointmentForm({ defaultConcern = "Tooth pain / check-up", compact = false }: AppointmentFormProps) {
  const [concern, setConcern] = useState(defaultConcern);
  const [preferredTime, setPreferredTime] = useState("Any time");
  const [clinic, setClinic] = useState("Malviya Nagar (Main Clinic)");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [refCode, setRefCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = generateReferenceCode();
    setRefCode(code);
    trackEvent("book_appointment_submit", {
      concern,
      preferred_time: preferredTime,
      clinic,
      reference_code: code,
    });
    trackEvent("lead_generated", {
      source: "appointment_form",
      reference_code: code,
    });
  };

  if (refCode) {
    const waText = encodeURIComponent(
      `Hi Goel Dental, I submitted an appointment request (${refCode}) for ${concern} at ${clinic} (${preferredTime}). Name: ${name}, Phone: +91 ${mobile}.`
    );

    return (
      <div className="gd-form-card gd-form-success">
        <span className="eyebrow">
          <CheckCircle2 size={15} /> REQUEST RECEIVED
        </span>
        <h3>Thank you, {name}. We will call you to confirm.</h3>
        <div className="gd-ref-box">
          <span>Reference Number</span>
          <strong>{refCode}</strong>
        </div>
        <p>
          For <strong>{concern}</strong> at <strong>{clinic}</strong> ({preferredTime}). During clinic hours (Sat–Thu, 9:30 AM – 8:00 PM), our front desk calls back within 30 minutes.
        </p>
        <div className="gd-form-success-actions">
          <a
            href={`${CLINIC_INFO.whatsappBase}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary"
            onClick={() => trackEvent("whatsapp_us", { reference_code: refCode })}
          >
            <MessageCircle size={16} /> Continue on WhatsApp <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            className="button button-outline"
            onClick={() => {
              setRefCode("");
              setName("");
              setMobile("");
              setNotes("");
              setConsent(false);
            }}
          >
            Book another visit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="gd-form-card" onSubmit={handleSubmit}>
      <div className="gd-form-header">
        <span className="eyebrow">BOOK IN UNDER A MINUTE</span>
        <h3>Request your appointment</h3>
        <p>No advance payment required. Written fee plan provided before treatment begins.</p>
      </div>

      <div className="gd-field">
        <span className="gd-label">What brings you in?</span>
        <div className="gd-chip-select">
          {CONCERNS.map((item) => (
            <button
              type="button"
              key={item}
              className={`gd-select-chip${concern === item ? " active" : ""}`}
              onClick={() => setConcern(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {!compact && (
        <div className="gd-form-two-col">
          <label className="gd-field">
            <span className="gd-label">Preferred clinic</span>
            <select value={clinic} onChange={(e) => setClinic(e.target.value)}>
              <option>Malviya Nagar (Main Clinic)</option>
              <option>Kalkaji (Irene Hospital)</option>
              <option>Video / International Consultation</option>
            </select>
          </label>
          <label className="gd-field">
            <span className="gd-label">Preferred time</span>
            <select value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)}>
              {TIME_SLOTS.map((slot) => (
                <option key={slot}>{slot}</option>
              ))}
            </select>
          </label>
        </div>
      )}

      <div className="gd-form-two-col">
        <label className="gd-field">
          <span className="gd-label">Your name *</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
          />
        </label>
        <label className="gd-field">
          <span className="gd-label">Mobile number *</span>
          <div className="gd-phone-wrap">
            <span>+91</span>
            <input
              required
              inputMode="tel"
              pattern="[0-9\s-]{10,13}"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="10-digit number"
            />
          </div>
        </label>
      </div>

      {!compact && (
        <label className="gd-field">
          <span className="gd-label">Any notes or symptoms? (optional)</span>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="E.g. tooth sensitivity on upper right, interested in same-day crown..."
          />
        </label>
      )}

      <label className="gd-consent">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
        />
        <span>I agree to be contacted by Goel Dental via phone or WhatsApp to confirm this visit.</span>
      </label>

      <button type="submit" className="button button-primary gd-modal-submit">
        Confirm Appointment Request <ArrowUpRight size={17} />
      </button>
    </form>
  );
}

