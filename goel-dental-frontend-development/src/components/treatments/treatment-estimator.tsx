"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Download,
  Loader2,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { downloadPrivilegeVoucher, formatMoney, formatMoneyRange } from "@/lib/estimator-data";
import { COUNTRY_CODES, normalizePhoneInput, validatePhoneNumber } from "@/lib/validation";
import { getAttributionParams, trackEvent } from "@/lib/analytics";
import { useBookingModal } from "@/components/forms/booking-provider";

export type TreatmentEstimatorPreset =
  | "veneers"
  | "crowns-bridges"
  | "rct-crown"
  | "gbt-whitening";

interface TreatmentEstimatorProps {
  preset: TreatmentEstimatorPreset;
}

function MiniStepper({
  value,
  min,
  max,
  label,
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  label: string;
  onChange: (n: number) => void;
}) {
  return (
    <div className="gd-est-stepper" role="group" aria-label={label}>
      <button
        type="button"
        disabled={value <= min}
        aria-label={`Decrease ${label}`}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Minus size={14} />
      </button>
      <span>{value}</span>
      <button
        type="button"
        disabled={value >= max}
        aria-label={`Increase ${label}`}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

export function TreatmentEstimator({ preset }: TreatmentEstimatorProps) {
  const { openBookingModal } = useBookingModal();
  const summaryRef = useRef<HTMLDivElement>(null);

  // Preset 1: Veneers
  const [veneerMat, setVeneerMat] = useState<"composite" | "emax">("emax");
  const [veneerQty, setVeneerQty] = useState(4);

  // Preset 2: Crowns & Bridges
  const [cbType, setCbType] = useState<"crown" | "bridge">("crown");
  const [cbMat, setCbMat] = useState<"pfm" | "lab" | "3m" | "cerec">("lab");
  const [cbUnits, setCbUnits] = useState(1);

  // Preset 3: RCT + Crown
  const [rctTier, setRctTier] = useState<"rotary" | "microscopic">("microscopic");
  const [rctCrown, setRctCrown] = useState<"none" | "pfm" | "lab" | "cerec">("cerec");

  // Preset 4: GBT + Whitening
  const [gbtMode, setGbtMode] = useState<"solo" | "duo" | "group">("solo");
  const [gbtGroupCount, setGbtGroupCount] = useState(3);
  const [gbtWhite, setGbtWhite] = useState<"none" | "pola" | "dash" | "zoom">("dash");

  // Shared voucher lead-gate state (for veneers 4+ & rct+cerec)
  const [name, setName] = useState("");
  const [country, setCountry] = useState("+91");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [voucherCode, setVoucherCode] = useState<string | null>(null);
  const loadedAtRef = useRef(0);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const countryCfg = COUNTRY_CODES.find((c) => c.code === country) ?? COUNTRY_CODES[0];

  const scrollToSummary = () => {
    summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const calc = useMemo(() => {
    if (preset === "veneers") {
      const [uMin, uMax] = veneerMat === "composite" ? [8000, 8000] : [12000, 14000];
      const rawMin = uMin * veneerQty;
      const rawMax = uMax * veneerQty;
      const hasDiscount = veneerQty >= 4;
      const finalMin = hasDiscount ? Math.round(rawMin * 0.9) : rawMin;
      const finalMax = hasDiscount ? Math.round(rawMax * 0.9) : rawMax;
      return {
        title: "Instant Veneers Makeover Estimator",
        subtitle: "Compare CAD/CAM Composite vs E.max Porcelain with 10% savings at 4+ teeth.",
        breakdown: `${veneerQty} × ${formatMoneyRange(uMin, uMax, "INR")} per tooth`,
        savingsNote: hasDiscount ? `10% off saves ${formatMoneyRange(rawMin - finalMin, rawMax - finalMax, "INR")}` : null,
        rawMin,
        rawMax,
        finalMin,
        finalMax,
        needsGate: hasDiscount,
        voucherTitle: "10%+ Multi-Veneer Smile Makeover Voucher",
        savingsLabel: `10% OFF · Save up to ${formatMoney(rawMax - finalMax, "INR")}`,
        summaryText: `${veneerQty}× ${veneerMat === "composite" ? "CAD/CAM Composite" : "E.max Porcelain"} Veneers`,
        badge: hasDiscount ? "10%+ Multi-Veneer Privilege Active (4+ Teeth)" : null,
        bookingConcern: "Veneers/Crowns",
      };
    }

    if (preset === "crowns-bridges") {
      const mats = {
        pfm: { label: "PFM", min: 6500, max: 6500, warranty: "Standard Warranty" },
        lab: { label: "Lab Zirconia", min: 8000, max: 10000, warranty: "5–10 Year Warranty" },
        "3m": { label: "3M™ / E.max", min: 12000, max: 14000, warranty: "10-Year Warranty" },
        cerec: { label: "Same-Day CEREC", min: 14000, max: 14000, warranty: "10-Year Warranty" },
      };
      const m = mats[cbMat];
      const units = cbType === "bridge" ? Math.max(3, cbUnits) : cbUnits;
      return {
        title: "Crowns & Dental Bridges Estimator",
        subtitle: "Select restoration type, material & unit count to see totals and warranty tier.",
        breakdown: `${units} × ${formatMoneyRange(m.min, m.max, "INR")} per unit`,
        savingsNote: cbType === "bridge" ? "Minimum 3-unit span for fixed bridge" : null,
        rawMin: m.min * units,
        rawMax: m.max * units,
        finalMin: m.min * units,
        finalMax: m.max * units,
        needsGate: false,
        voucherTitle: "",
        savingsLabel: "",
        summaryText: `${units}× ${m.label} ${cbType === "bridge" ? "Bridge Units" : "Crown(s)"}`,
        badge: m.warranty,
        bookingConcern: "Veneers/Crowns",
      };
    }

    if (preset === "rct-crown") {
      const rRange = rctTier === "rotary" ? [4500, 6500] : [10000, 12000];
      const cRanges = {
        none: [0, 0],
        pfm: [6500, 6500],
        lab: [12000, 15000],
        cerec: [14000, 18000],
      };
      const cRange = cRanges[rctCrown];
      const hasCombo = rctCrown === "cerec";
      const off = hasCombo ? 1000 : 0;
      const crownName =
        rctCrown === "none"
          ? "No Crown"
          : rctCrown === "pfm"
            ? "PFM Crown"
            : rctCrown === "lab"
              ? "Lab Zirconia Crown"
              : "Same-Day CEREC Crown";
      return {
        title: "Root Canal + Crown Combo Estimator",
        subtitle: "Combine RCT with a Same-Day CEREC Crown to unlock a ₹1,000 combo voucher.",
        breakdown:
          rctCrown === "none"
            ? `${rctTier === "rotary" ? "Rotary RCT" : "25× Microscopic RCT"} only (RVG X-rays included)`
            : `RCT ${formatMoneyRange(rRange[0], rRange[1], "INR")} + Crown ${formatMoneyRange(cRange[0], cRange[1], "INR")}`,
        savingsNote: hasCombo ? "Includes ₹1,000 RCT + CEREC Crown combo voucher" : null,
        rawMin: rRange[0] + cRange[0],
        rawMax: rRange[1] + cRange[1],
        finalMin: Math.max(0, rRange[0] + cRange[0] - off),
        finalMax: Math.max(0, rRange[1] + cRange[1] - off),
        needsGate: hasCombo,
        voucherTitle: "₹1,000 RCT + Same-Day CEREC Crown Voucher",
        savingsLabel: "₹1,000 COMBO DISCOUNT UNLOCKED",
        summaryText: `${rctTier === "rotary" ? "Standard Rotary RCT" : "25× Microscopic RCT"} + ${crownName}`,
        badge: hasCombo ? "₹1,000 RCT + CEREC Crown Combo Eligible!" : null,
        bookingConcern: "Tooth Pain",
      };
    }

    // Preset 4: gbt-whitening
    const gbtCount = Math.max(3, gbtGroupCount);
    const gbtTotal = gbtMode === "solo" ? 8000 : gbtMode === "duo" ? 13000 : 6000 * gbtCount;
    const whitePrices = { none: 0, pola: 6000, dash: 8000, zoom: 18000 };
    const whiteLabels = {
      none: "Cleaning Only",
      pola: "Pola Office",
      dash: "Philips Dash",
      zoom: "Zoom! LED",
    };
    const whitePrice = whitePrices[gbtWhite];
    const hasCombo = gbtWhite !== "none";
    const off = hasCombo ? 2500 : 0;
    return {
      title: "EMS GBT Airflow + Whitening Estimator",
      subtitle: "Pick Individual, Duo, or Group rate and optionally pair Whitening for ₹2,500 OFF.",
      breakdown:
        gbtMode === "group"
          ? `${gbtCount} × ₹6,000/person${hasCombo ? ` + ${whiteLabels[gbtWhite]} (${formatMoney(whitePrice, "INR")})` : ""}`
          : `EMS GBT (${formatMoney(gbtTotal, "INR")})${hasCombo ? ` + ${whiteLabels[gbtWhite]} (${formatMoney(whitePrice, "INR")})` : ""}`,
      savingsNote: hasCombo ? "₹2,500 combo privilege applied automatically" : null,
      rawMin: gbtTotal + whitePrice,
      rawMax: gbtTotal + whitePrice,
      finalMin: Math.max(0, gbtTotal + whitePrice - off),
      finalMax: Math.max(0, gbtTotal + whitePrice - off),
      needsGate: false,
      voucherTitle: "",
      savingsLabel: "",
      summaryText:
        gbtMode === "group"
          ? `EMS GBT (${gbtCount} People) · ${whiteLabels[gbtWhite]}`
          : `EMS GBT (${gbtMode === "duo" ? "Duo · 2 People" : "Individual"}) · ${whiteLabels[gbtWhite]}`,
      badge: hasCombo ? "₹2,500 EMS GBT + Whitening Combo Applied!" : null,
      bookingConcern: "Cleaning/GBT",
    };
  }, [preset, veneerMat, veneerQty, cbType, cbMat, cbUnits, rctTier, rctCrown, gbtMode, gbtGroupCount, gbtWhite]);

  const isLocked = calc.needsGate && !voucherCode;

  const handleVoucherUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");

    if (name.trim().length < 2) {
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
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "voucher_unlock",
          name: name.trim(),
          countryCode: country,
          mobile: phoneCheck.digits,
          treatment: calc.voucherTitle,
          message: `${calc.summaryText} | ${calc.savingsLabel}`,
          loadedAt: loadedAtRef.current,
          website_url: "",
          ...attr,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; referenceCode?: string; error?: string };
      if (!res.ok || !data.ok) {
        setErr(data.error ?? "Could not issue voucher. Please try again.");
        return;
      }
      setVoucherCode(data.referenceCode ?? "GDV-OK");
      trackEvent("voucher_unlock", { preset, code: data.referenceCode });
      requestAnimationFrame(() => scrollToSummary());
    } catch {
      setErr("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="gd-mini-est" aria-label={calc.title}>
      <div className="gd-mini-est-controls">
        <span className="eyebrow">
          <Calculator size={13} /> INTERACTIVE 2026 MINI-ESTIMATOR
        </span>
        <h3>{calc.title}</h3>
        <p className="gd-mini-est-sub">{calc.subtitle}</p>

        {preset === "veneers" && (
          <div className="gd-mini-est-inputs">
            <span className="gd-est-sublabel">1. Choose Material</span>
            <div className="gd-est-seg gd-est-seg-2">
              <button
                type="button"
                className={veneerMat === "composite" ? "active" : undefined}
                onClick={() => setVeneerMat("composite")}
              >
                CAD/CAM Composite (₹8,000)
              </button>
              <button
                type="button"
                className={veneerMat === "emax" ? "active" : undefined}
                onClick={() => setVeneerMat("emax")}
              >
                E.max Porcelain (₹12k–₹14k)
              </button>
            </div>
            <div className="gd-est-subrow gd-mini-est-stepper-row">
              <span className="gd-est-sublabel">2. Number of Teeth (1–20)</span>
              <MiniStepper value={veneerQty} min={1} max={20} label="veneers" onChange={setVeneerQty} />
            </div>
            {veneerQty >= 4 && (
              <p className="gd-est-hint gd-est-hint-ok">
                <Sparkles size={13} /> 10%+ Multi-Veneer savings unlocked at 4+ teeth!
              </p>
            )}
          </div>
        )}

        {preset === "crowns-bridges" && (
          <div className="gd-mini-est-inputs">
            <span className="gd-est-sublabel">1. Restoration Type</span>
            <div className="gd-est-seg gd-est-seg-2">
              <button
                type="button"
                className={cbType === "crown" ? "active" : undefined}
                onClick={() => setCbType("crown")}
              >
                Single Crown
              </button>
              <button
                type="button"
                className={cbType === "bridge" ? "active" : undefined}
                onClick={() => {
                  setCbType("bridge");
                  setCbUnits((u) => Math.max(3, u));
                }}
              >
                Dental Bridge (min 3 units)
              </button>
            </div>
            <span className="gd-est-sublabel">2. Material &amp; Warranty Tier</span>
            <div className="gd-est-seg gd-est-seg-2">
              {(
                [
                  ["pfm", "PFM · ₹6,500"],
                  ["lab", "Lab Zirconia · ₹8k–₹10k"],
                  ["3m", "3M™ / E.max · ₹12k–₹14k"],
                  ["cerec", "Same-Day CEREC · ₹14k"],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={cbMat === k ? "active" : undefined}
                  onClick={() => setCbMat(k)}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <div className="gd-est-subrow gd-mini-est-stepper-row">
              <span className="gd-est-sublabel">
                3. Units ({cbType === "bridge" ? "3–6" : "1–6"})
              </span>
              <MiniStepper
                value={cbType === "bridge" ? Math.max(3, cbUnits) : cbUnits}
                min={cbType === "bridge" ? 3 : 1}
                max={6}
                label="units"
                onChange={setCbUnits}
              />
            </div>
          </div>
        )}

        {preset === "rct-crown" && (
          <div className="gd-mini-est-inputs">
            <span className="gd-est-sublabel">1. Choose Root Canal Tier</span>
            <div className="gd-est-seg gd-est-seg-2">
              <button
                type="button"
                className={rctTier === "rotary" ? "active" : undefined}
                onClick={() => setRctTier("rotary")}
              >
                Rotary RCT (₹4,500–₹6,500)
              </button>
              <button
                type="button"
                className={rctTier === "microscopic" ? "active" : undefined}
                onClick={() => setRctTier("microscopic")}
              >
                25× Microscopic (₹10k–₹12k)
              </button>
            </div>
            <span className="gd-est-sublabel">2. Optional Crown Add-On</span>
            <div className="gd-est-seg gd-est-seg-2">
              {(
                [
                  ["none", "No Crown"],
                  ["pfm", "PFM · ₹6,500"],
                  ["lab", "Lab Zirconia · ₹12k–₹15k"],
                  ["cerec", "Same-Day CEREC · ₹14k–₹18k"],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={rctCrown === k ? "active" : undefined}
                  onClick={() => setRctCrown(k)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        )}

        {preset === "gbt-whitening" && (
          <div className="gd-mini-est-inputs">
            <span className="gd-est-sublabel">1. Choose EMS GBT Mode</span>
            <div className="gd-est-seg gd-est-seg-3">
              <button
                type="button"
                className={gbtMode === "solo" ? "active" : undefined}
                onClick={() => setGbtMode("solo")}
              >
                Individual (₹8,000)
              </button>
              <button
                type="button"
                className={gbtMode === "duo" ? "active" : undefined}
                onClick={() => setGbtMode("duo")}
              >
                Duo · 2 People (₹13,000)
              </button>
              <button
                type="button"
                className={gbtMode === "group" ? "active" : undefined}
                onClick={() => setGbtMode("group")}
              >
                Group 3+ (₹6,000/ea)
              </button>
            </div>
            {gbtMode === "group" && (
              <div className="gd-est-subrow gd-mini-est-stepper-row">
                <span className="gd-est-sublabel">Group size (3–10)</span>
                <MiniStepper
                  value={gbtGroupCount}
                  min={3}
                  max={10}
                  label="group size"
                  onChange={setGbtGroupCount}
                />
              </div>
            )}
            <span className="gd-est-sublabel">2. Optional Whitening Add-On (₹2,500 OFF combo)</span>
            <div className="gd-est-seg gd-est-seg-2">
              {(
                [
                  ["none", "None"],
                  ["pola", "Pola Office · ₹6,000"],
                  ["dash", "Philips Dash · ₹8,000"],
                  ["zoom", "Zoom! LED · ₹18,000"],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={gbtWhite === k ? "active" : undefined}
                  onClick={() => setGbtWhite(k)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        )}

        <button type="button" className="gd-mini-est-jump" onClick={scrollToSummary}>
          <span>{isLocked ? "Jump to unlock savings & voucher" : "View estimated total below"}</span>
          <ArrowDown size={14} aria-hidden="true" />
        </button>
      </div>

      <div ref={summaryRef} className="gd-mini-est-summary">
        <div className="gd-mini-est-summary-head">
          <span className="gd-mini-est-label">{calc.summaryText}</span>
          <small className="gd-mini-est-breakdown">{calc.breakdown}</small>
        </div>

        {calc.badge && (
          <div className="gd-est-combo-pill">
            {preset === "crowns-bridges" ? <ShieldCheck size={14} /> : <Sparkles size={14} />}
            <span>{calc.badge}</span>
          </div>
        )}

        <div className="gd-mini-est-total">
          {calc.finalMin < calc.rawMin && (
            <small>
              <s>{formatMoneyRange(calc.rawMin, calc.rawMax, "INR")}</s>
            </small>
          )}
          <strong className={isLocked ? "gd-est-blurred-lg" : undefined}>
            {formatMoneyRange(calc.finalMin, calc.finalMax, "INR")}
          </strong>
          {calc.savingsNote && <span className="gd-mini-est-savings-note">{calc.savingsNote}</span>}
        </div>

        {isLocked ? (
          <form onSubmit={handleVoucherUnlock} className="gd-est-gate" noValidate>
            <p className="gd-est-gate-title">
              <Lock size={14} /> Unlock discounted total &amp; 15-day voucher
            </p>
            <input
              type="text"
              required
              maxLength={80}
              autoComplete="name"
              placeholder="Full Name *"
              aria-label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="gd-est-gate-phone">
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
                placeholder={country === "+91" ? "10-digit mobile *" : `${countryCfg.placeholder} *`}
                aria-label="Mobile number"
                value={phone}
                onChange={(e) => setPhone(normalizePhoneInput(country, e.target.value))}
              />
            </div>
            {err && (
              <p className="gd-est-gate-err" role="alert">
                {err}
              </p>
            )}
            <button type="submit" disabled={busy} className="button button-accent gd-est-unlock-btn">
              {busy ? (
                <>
                  <Loader2 size={15} className="gd-spin" /> Issuing Voucher...
                </>
              ) : (
                <>Unlock Savings &amp; Voucher</>
              )}
            </button>
            <small className="gd-est-gate-note">
              <ShieldCheck size={12} /> Valid 15 days · Instant download
            </small>
          </form>
        ) : voucherCode && calc.needsGate ? (
          <div className="gd-voucher-unlocked">
            <span>
              <CheckCircle2 size={15} /> Voucher <code>{voucherCode}</code> unlocked (valid 15 days)
            </span>
            <button
              type="button"
              className="button button-accent gd-est-unlock-btn"
              onClick={() =>
                downloadPrivilegeVoucher({
                  title: calc.voucherTitle,
                  referenceCode: voucherCode,
                  patientName: name.trim() || "Valued Patient",
                  patientPhone: `${country} ${phone}`,
                  summary: calc.summaryText,
                  savingsLabel: calc.savingsLabel,
                  validDays: 15,
                })
              }
            >
              <Download size={15} /> Download Voucher
            </button>
            <button
              type="button"
              className="button button-light gd-est-unlock-btn"
              onClick={() =>
                openBookingModal({
                  concern: calc.bookingConcern,
                  note: `${calc.summaryText} · Voucher ${voucherCode}`.slice(0, 150),
                  source: `mini_est_${preset}`,
                })
              }
            >
              Book With This Voucher <ArrowUpRight size={15} />
            </button>
          </div>
        ) : (
          <div className="gd-mini-est-cta">
            <p className="gd-est-note">
              Transparent 2026 estimate. Exact written fee confirmed after specialist examination.
            </p>
            <button
              type="button"
              className="button button-accent gd-est-unlock-btn"
              onClick={() =>
                openBookingModal({
                  concern: calc.bookingConcern,
                  note: `Estimate: ${calc.summaryText} (${formatMoneyRange(calc.finalMin, calc.finalMax, "INR")})`.slice(0, 150),
                  source: `mini_est_${preset}`,
                })
              }
            >
              Book This Estimate <ArrowUpRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
