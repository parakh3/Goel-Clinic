"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Download,
  Info,
  Loader2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  downloadPrivilegeVoucher,
  formatMoney,
  FREE_NIGHT_GUARD_VALUE,
  getVeneerPricing,
  VENEER_OPTIONS,
  VENEER_TIER_ORDER,
  type VeneerTier,
} from "@/lib/estimator-data";
import { COUNTRY_CODES, normalizePhoneInput, validatePhoneNumber } from "@/lib/validation";
import { getAttributionParams, trackEvent } from "@/lib/analytics";
import { useBookingModal } from "@/components/forms/booking-provider";

const SMILE_PRESETS = [
  { n: 2, label: "2 Front" },
  { n: 4, label: "4 Smile" },
  { n: 6, label: "6 Upper" },
  { n: 8, label: "8 Full" },
  { n: 10, label: "10 Wide" },
  { n: 12, label: "12 Both" },
];

export function VeneerCostEstimator() {
  const { openBookingModal } = useBookingModal();

  const [tier, setTier] = useState<VeneerTier>("cerec_emax");
  const [teeth, setTeeth] = useState<number>(6);

  // Lock Offer modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [country, setCountry] = useState("+91");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [lockedCode, setLockedCode] = useState<string | null>(null);
  const [lockedExpiry, setLockedExpiry] = useState<string>("");
  const loadedAtRef = useRef<number>(0);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const calc = useMemo(() => getVeneerPricing(tier, teeth), [tier, teeth]);
  const countryCfg = COUNTRY_CODES.find((c) => c.code === country) ?? COUNTRY_CODES[0];
  const sliderPct = ((calc.qty - 1) / 19) * 100;

  const privilegeText = calc.hasNightGuard
    ? `15% OFF + FREE Custom Night Guard (Worth ₹${FREE_NIGHT_GUARD_VALUE.toLocaleString("en-IN")})`
    : calc.discountPct === 10
      ? "10% OFF Multi-Veneer Smile Privilege"
      : "Standard Transparent Clinic Rate";

  const whatsappHref = useMemo(() => {
    if (!lockedCode) return "https://wa.me/919310207552";
    const text = [
      `Hi Goel Dental, I locked my Veneer & Bonding estimate online:`,
      `Name: ${patientName.trim() || "Patient"}`,
      `Treatment: ${calc.option.name}`,
      `Number of Teeth: ${calc.qty} ${calc.qty === 1 ? "tooth" : "teeth"}`,
      `Locked Estimate: ${formatMoney(calc.finalTotal, "INR")}${calc.discountPct > 0 ? ` (Saved ${formatMoney(calc.discountAmount, "INR")})` : ""}`,
      `Privilege: ${privilegeText}`,
      `Offer Code: ${lockedCode}`,
      `Valid Until: ${lockedExpiry} (15 Days)`,
      `Please help me book my 3D Smile Preview consultation.`,
    ].join("\n");
    return `https://wa.me/919310207552?text=${encodeURIComponent(text)}`;
  }, [lockedCode, lockedExpiry, patientName, calc, privilegeText]);

  const openLockModal = () => {
    setErr("");
    setModalOpen(true);
    trackEvent("veneer_estimator_modal_open", { tier, teeth });
  };

  const handleLockAndDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");

    const trimmedName = patientName.trim();
    if (trimmedName.length < 2) {
      setErr("Please enter your full name.");
      return;
    }

    const phoneCheck = validatePhoneNumber(country, phone);
    if (!phoneCheck.valid) {
      setErr(phoneCheck.error ?? "Please enter a valid mobile number.");
      return;
    }

    setBusy(true);
    try {
      const attr = getAttributionParams();
      const rand4 = Math.floor(1000 + Math.random() * 9000);
      const fallbackCode = `GD-${calc.qty}T-${rand4}`;

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "voucher_unlock",
          name: trimmedName,
          countryCode: country,
          mobile: phoneCheck.digits,
          treatment: `Veneer Estimator: ${calc.option.name}`,
          message: `${calc.qty} teeth | Est ${formatMoney(calc.finalTotal, "INR")} | ${privilegeText}`.slice(
            0,
            390
          ),
          loadedAt: loadedAtRef.current,
          website_url: "",
          ...attr,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        referenceCode?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setErr(data.error ?? "Could not lock offer right now. Please try again.");
        return;
      }

      const code = data.referenceCode ?? fallbackCode;
      const expiryDate = new Date(Date.now() + 15 * 86_400_000).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      setLockedCode(code);
      setLockedExpiry(expiryDate);

      downloadPrivilegeVoucher({
        title: `${calc.option.shortName} Estimate Lock`,
        referenceCode: code,
        patientName: trimmedName,
        patientPhone: `${country} ${phoneCheck.digits}`,
        summary: `${calc.qty}× ${calc.option.name} · ${formatMoney(calc.finalTotal, "INR")}${calc.hasNightGuard ? " + FREE Night Guard" : ""}`,
        savingsLabel:
          calc.discountPct > 0
            ? `${calc.discountPct}% OFF · SAVE ${formatMoney(calc.discountAmount, "INR")}`
            : "15-DAY TRANSPARENT PRICE LOCK",
        validDays: 15,
      });

      trackEvent("veneer_estimator_locked", {
        tier,
        teeth: calc.qty,
        total: calc.finalTotal,
        discount_pct: calc.discountPct,
        code,
      });
    } catch {
      setErr("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="gd-ven-est" id="veneer-estimator" aria-label="Veneer and Bonding Cost Estimator">
      {/* Signature Gradient Header */}
      <div className="gd-ven-est-header">
        <div>
          <h3>Veneer &amp; Bonding Cost Estimator</h3>
          <p>Instant transparent pricing &amp; multi-tooth smile privilege</p>
        </div>
        <span className="gd-ven-clinic-pill">Goel Dental • Malviya Nagar, New Delhi</span>
      </div>

      {/* 2-Column Body */}
      <div className="gd-ven-est-body">
        {/* Left Column: Controls */}
        <div className="gd-ven-est-controls">
          <div className="gd-ven-group">
            <label htmlFor="gd-ven-select" className="gd-ven-label">
              Select Treatment Option
            </label>
            <select
              id="gd-ven-select"
              className="gd-ven-select"
              value={tier}
              onChange={(e) => {
                setTier(e.target.value as VeneerTier);
                setLockedCode(null);
              }}
            >
              {VENEER_TIER_ORDER.map((k) => {
                const opt = VENEER_OPTIONS[k];
                return (
                  <option key={k} value={k}>
                    {opt.shortName} — ₹{opt.unitPrice.toLocaleString("en-IN")}/{opt.unitLabel}
                  </option>
                );
              })}
            </select>

            <div className="gd-ven-meta-pills">
              <span className="gd-ven-meta-pill">
                <Clock size={13} aria-hidden="true" /> {calc.option.turnaround}
              </span>
              <span className="gd-ven-meta-pill">
                <ShieldCheck size={13} aria-hidden="true" /> {calc.option.warranty}
              </span>
              {calc.option.mostChosen && (
                <span className="gd-ven-meta-pill is-popular">Most Chosen</span>
              )}
            </div>
          </div>

          <div className="gd-ven-group">
            <div className="gd-ven-label-row">
              <label htmlFor="gd-ven-range" className="gd-ven-label">
                Number of Teeth
              </label>
              <span className="gd-ven-teeth-badge">
                {calc.qty} {calc.qty === 1 ? "Tooth" : "Teeth"}
              </span>
            </div>

            <div className="gd-ven-presets" role="group" aria-label="Common smile packages">
              {SMILE_PRESETS.map((preset) => (
                <button
                  key={preset.n}
                  type="button"
                  className={calc.qty === preset.n ? "active" : undefined}
                  onClick={() => {
                    setTeeth(preset.n);
                    setLockedCode(null);
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="gd-ven-range-wrap">
              <input
                id="gd-ven-range"
                type="range"
                min={1}
                max={20}
                step={1}
                value={calc.qty}
                className="gd-ven-range"
                style={{
                  background: `linear-gradient(90deg, #ff8207 0%, #ff8207 ${sliderPct}%, #cbd5e1 ${sliderPct}%, #cbd5e1 100%)`,
                }}
                onChange={(e) => {
                  setTeeth(Number(e.target.value));
                  setLockedCode(null);
                }}
              />
              <div className="gd-ven-range-ticks" aria-hidden="true">
                {Array.from({ length: 20 }, (_, i) => (
                  <span key={i + 1} className={calc.qty === i + 1 ? "is-curr" : undefined}>
                    {i + 1}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 4-State Dynamic Privilege Banner */}
          {!calc.option.discountEligible ? (
            <div className="gd-ven-tier-hint is-info">
              <Info size={16} aria-hidden="true" />
              <span>
                10% &amp; 15% + Free Night Guard privileges apply exclusively to Emax Porcelain
                Veneers (CEREC or Lab-Pressed).
              </span>
            </div>
          ) : calc.qty >= 6 ? (
            <div className="gd-ven-tier-hint is-success">
              <Sparkles size={16} aria-hidden="true" />
              <span>
                <strong>Maximum Privilege Unlocked:</strong> 15% OFF + FREE Custom Night Guard
                (Worth ₹{FREE_NIGHT_GUARD_VALUE.toLocaleString("en-IN")})!
              </span>
            </div>
          ) : calc.qty >= 4 ? (
            <div className="gd-ven-tier-hint is-success">
              <Sparkles size={16} aria-hidden="true" />
              <span>
                <strong>10% Multi-Veneer Privilege Unlocked!</strong> Select 6+ teeth to upgrade to
                15% OFF + a FREE Custom Night Guard.
              </span>
            </div>
          ) : (
            <div className="gd-ven-tier-hint is-amber">
              <Sparkles size={16} aria-hidden="true" />
              <span>
                Select <strong>4+ teeth</strong> on Emax veneers to unlock 10% OFF, or{" "}
                <strong>6+ teeth</strong> for 15% OFF + FREE Custom Night Guard!
              </span>
            </div>
          )}
        </div>

        {/* Right Column: Live Breakdown Summary Panel */}
        <div className="gd-ven-summary" aria-live="polite">
          <h4>YOUR ESTIMATE BREAKDOWN</h4>

          {calc.discountPct > 0 && (
            <div className="gd-ven-discount-banner">
              <Sparkles size={15} aria-hidden="true" />
              <span>
                {calc.hasNightGuard
                  ? `15% OFF + FREE Custom Night Guard (Worth ₹${FREE_NIGHT_GUARD_VALUE.toLocaleString("en-IN")})!`
                  : "10% OFF Multi-Veneer Smile Privilege!"}
              </span>
            </div>
          )}

          <dl className="gd-ven-lines">
            <div>
              <dt>Treatment</dt>
              <dd>{calc.option.name}</dd>
            </div>
            <div>
              <dt>Unit Price</dt>
              <dd>
                {formatMoney(calc.option.unitPrice, "INR")} / {calc.option.unitLabel}
              </dd>
            </div>
            <div>
              <dt>Teeth Selected</dt>
              <dd>
                {calc.qty} {calc.qty === 1 ? "tooth" : "teeth"}
              </dd>
            </div>
            {calc.discountPct > 0 && (
              <div className="is-green">
                <dt>Privilege Savings ({calc.discountPct}% OFF)</dt>
                <dd>-{formatMoney(calc.discountAmount, "INR")}</dd>
              </div>
            )}
            {calc.hasNightGuard && (
              <div className="is-green">
                <dt>Bonus: Custom Night Guard</dt>
                <dd>FREE (Worth ₹{FREE_NIGHT_GUARD_VALUE.toLocaleString("en-IN")})</dd>
              </div>
            )}
          </dl>

          <div className="gd-ven-total-box">
            <div>
              <strong>Estimated Total</strong>
              <small>No hidden lab or consultation surprises</small>
            </div>
            <div className="gd-ven-total-price">
              {calc.discountPct > 0 && <s>{formatMoney(calc.subtotal, "INR")}</s>}
              <span>{formatMoney(calc.finalTotal, "INR")}</span>
            </div>
          </div>

          <button type="button" className="gd-ven-cta-btn" onClick={openLockModal}>
            <Download size={16} aria-hidden="true" />
            <span>Lock Offer &amp; Download Voucher</span>
          </button>

          <p className="gd-ven-trust-note">
            15-Day Price Lock • Instant Voucher &amp; WhatsApp Summary
          </p>
        </div>
      </div>

      {/* Lead-Gate & Confirmation Modal (portaled to body for reliable fixed layering) */}
      {modalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="gd-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gd-ven-modal-title"
            onClick={() => setModalOpen(false)}
          >
          <div className="gd-modal gd-ven-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gd-modal-close"
              aria-label="Close modal"
              onClick={() => setModalOpen(false)}
            >
              <X size={18} />
            </button>

            {!lockedCode ? (
              <>
                <div className="gd-est-gate-modal-head">
                  <span className="gd-est-gate-icon" aria-hidden="true">
                    <Sparkles size={19} />
                  </span>
                  <h3 id="gd-ven-modal-title">Lock Your Smile Estimate</h3>
                  <p>
                    Enter your name and mobile number to lock{" "}
                    <strong>{formatMoney(calc.finalTotal, "INR")}</strong> ({calc.qty}{" "}
                    {calc.qty === 1 ? "tooth" : "teeth"}) for 15 days, download your voucher, and
                    send a copy to WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleLockAndDownload} className="gd-est-modal-form" noValidate>
                  <label className="gd-field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Your full name *"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                    />
                  </label>

                  <label className="gd-field">
                    <span>Mobile / WhatsApp Number *</span>
                    <div className="gd-phone-intl-wrap">
                      <select
                        aria-label="Country code"
                        value={country}
                        onChange={(e) => {
                          const next = e.target.value;
                          setCountry(next);
                          setPhone((p) => normalizePhoneInput(next, p));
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
                        autoComplete="tel-national"
                        pattern={country === "+91" ? "[6-9][0-9]{9}" : undefined}
                        maxLength={countryCfg.maxDigits}
                        placeholder={
                          country === "+91"
                            ? "10-digit mobile no. *"
                            : `${countryCfg.placeholder} *`
                        }
                        value={phone}
                        onChange={(e) => setPhone(normalizePhoneInput(country, e.target.value))}
                      />
                    </div>
                  </label>

                  {err && (
                    <p className="gd-quickcall-error" role="alert">
                      {err}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={busy}
                    className="gd-ven-cta-btn"
                  >
                    {busy ? (
                      <>
                        <Loader2 size={16} className="gd-spin" /> Locking Offer...
                      </>
                    ) : (
                      <>
                        Lock Offer &amp; Download Voucher <ArrowUpRight size={16} />
                      </>
                    )}
                  </button>

                  <span className="gd-quickcall-trust">
                    <ShieldCheck size={12} aria-hidden="true" /> Valid 15 days · Zero spam
                  </span>
                </form>
              </>
            ) : (
              <div className="gd-ven-success">
                <span className="gd-ven-success-icon" aria-hidden="true">
                  <CheckCircle2 size={28} />
                </span>
                <h3 id="gd-ven-modal-title">Estimate Locked &amp; Voucher Downloaded!</h3>
                <p>
                  Your personalized offer code (valid until <strong>{lockedExpiry}</strong>):
                </p>
                <div className="gd-ven-code-box">
                  <code>{lockedCode}</code>
                </div>
                <p className="gd-ven-wa-note">
                  Tap below to send your locked estimate directly to Goel Dental on WhatsApp:
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gd-ven-wa-btn"
                  onClick={() =>
                    trackEvent("veneer_estimator_whatsapp", {
                      code: lockedCode,
                      tier,
                      teeth: calc.qty,
                    })
                  }
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Open WhatsApp with My Offer</span>
                </a>
                <button
                  type="button"
                  className="gd-ven-book-btn"
                  onClick={() => {
                    setModalOpen(false);
                    openBookingModal({
                      concern: "Veneers/Crowns",
                      note: `${calc.qty}× ${calc.option.name} (${formatMoney(calc.finalTotal, "INR")}) · Code ${lockedCode}`.slice(
                        0,
                        150
                      ),
                      source: "veneer_estimator",
                    });
                  }}
                >
                  Book 3D Smile Preview <ArrowUpRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>,
          document.body
        )}
    </div>
  );
}
