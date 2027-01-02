"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  Crown,
  Download,
  Loader2,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  CURRENCY_META,
  downloadPrivilegeVoucher,
  formatMoney,
  formatMoneyRange,
  type EstimatorCurrency,
} from "@/lib/estimator-data";
import {
  COUNTRY_CODES,
  isValidEmail,
  normalizePhoneInput,
  validatePhoneNumber,
} from "@/lib/validation";
import { getAttributionParams, trackEvent } from "@/lib/analytics";
import { useBookingModal } from "@/components/forms/booking-provider";

const UNLOCK_STORAGE_KEY = "gd_estimator_unlocked_v1";
const UNLOCK_EVENT = "gd-estimator-unlock";
const VOUCHER_CODE_KEY = "gd_rct_voucher_code_v1";

function subscribeUnlock(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(UNLOCK_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(UNLOCK_EVENT, cb);
  };
}

function getUnlockSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(UNLOCK_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getServerUnlockSnapshot(): boolean {
  return false;
}

type RctOptionKey = "fresh" | "repeat" | "single" | "micro_fresh" | "micro_repeat";
type CrownOptionKey = "none" | "metal" | "pfm" | "unbranded" | "branded" | "cerec";

const RCT_OPTIONS: Record<
  RctOptionKey,
  { label: string; shortLabel: string; min: number; max: number }
> = {
  fresh: { label: "Fresh Root Canal", shortLabel: "Fresh RCT", min: 4500, max: 6500 },
  repeat: { label: "Repeat Root Canal", shortLabel: "Repeat RCT", min: 5500, max: 7500 },
  single: {
    label: "Single Visit Root Canal",
    shortLabel: "Single Visit RCT",
    min: 4500,
    max: 8500,
  },
  micro_fresh: {
    label: "Fresh Microscopic Root Canal",
    shortLabel: "Fresh Microscopic RCT",
    min: 8000,
    max: 10000,
  },
  micro_repeat: {
    label: "Repeat Microscopic Root Canal",
    shortLabel: "Repeat Microscopic RCT",
    min: 10000,
    max: 12000,
  },
};

const CROWN_OPTIONS: Record<
  CrownOptionKey,
  { label: string; shortLabel: string; price: number }
> = {
  none: { label: "Proceed Without Crown", shortLabel: "No Crown", price: 0 },
  metal: { label: "Metal Crown", shortLabel: "Metal Crown", price: 2500 },
  pfm: { label: "Porcelain Metal (PFM) Crown", shortLabel: "PFM Crown", price: 6500 },
  unbranded: {
    label: "Outsourced Metal Free Crown Unbranded (5 Year Warranty)",
    shortLabel: "Metal-Free Unbranded (5-Yr)",
    price: 8000,
  },
  branded: {
    label: "Outsourced Metal Free Crown Branded (10 Year Warranty)",
    shortLabel: "Metal-Free Branded (10-Yr)",
    price: 12000,
  },
  cerec: {
    label: "CEREC Same Day Metal Free Crown (10 Year Warranty)",
    shortLabel: "Same-Day CEREC (10-Yr)",
    price: 14000,
  },
};

type PrivilegeTier = 0 | 1 | 2 | 3;

function applyPrivilegeTier(total: number): {
  final: number;
  discountAmount: number;
  tier: PrivilegeTier;
} {
  if (total > 50000) {
    const final = Math.round(total * 0.85);
    return { final, discountAmount: total - final, tier: 3 };
  }
  if (total >= 30001) {
    const final = Math.round(total * 0.9);
    return { final, discountAmount: total - final, tier: 2 };
  }
  if (total > 18500) {
    const final = Math.max(0, total - 1000);
    return { final, discountAmount: total - final, tier: 1 };
  }
  return { final: total, discountAmount: 0, tier: 0 };
}

function tierBadgeText(tier: PrivilegeTier): string {
  if (tier === 3) return "15% Discount Unlocked";
  if (tier === 2) return "10% Discount Unlocked";
  if (tier === 1) return "₹1,000 OFF + Free Consultation & Free Digital X-ray";
  return "";
}

function tierShortText(tier: PrivilegeTier): string {
  if (tier === 3) return "15% OFF";
  if (tier === 2) return "10% OFF";
  if (tier === 1) return "₹1,000 OFF + Free X-ray";
  return "Standard Rate";
}

function Stepper({
  value,
  min = 1,
  max = 20,
  label,
  onChange,
}: {
  value: number;
  min?: number;
  max?: number;
  label: string;
  onChange: (next: number) => void;
}) {
  return (
    <div className="gd-est-stepper" role="group" aria-label={label}>
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Minus size={14} />
      </button>
      <span>{value}</span>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

export function RctCostEstimator() {
  const { openBookingModal } = useBookingModal();
  const summaryRef = useRef<HTMLElement>(null);

  const [rctOption, setRctOption] = useState<RctOptionKey>("fresh");
  const [teethCount, setTeethCount] = useState(1);
  const [crownOption, setCrownOption] = useState<CrownOptionKey>("cerec");
  const [crownCount, setCrownCount] = useState(1);
  const [currency, setCurrency] = useState<EstimatorCurrency>("INR");

  // Shared session unlock state with Homepage SmileCostEstimator
  const storedUnlocked = useSyncExternalStore(
    subscribeUnlock,
    getUnlockSnapshot,
    getServerUnlockSnapshot
  );
  const [localUnlocked, setLocalUnlocked] = useState(false);
  const unlocked = storedUnlocked || localUnlocked;

  const [gateModalOpen, setGateModalOpen] = useState(false);
  const [gateName, setGateName] = useState("");
  const [gateCountry, setGateCountry] = useState("+91");
  const [gatePhone, setGatePhone] = useState("");
  const [gateEmail, setGateEmail] = useState("");
  const [gateError, setGateError] = useState("");
  const [gateBusy, setGateBusy] = useState(false);
  const [voucherCode, setVoucherCode] = useState<string>(() => {
    if (typeof window === "undefined") return "GD-RCT-2027";
    try {
      return window.sessionStorage.getItem(VOUCHER_CODE_KEY) || "GD-RCT-2027";
    } catch {
      return "GD-RCT-2027";
    }
  });
  const loadedAtRef = useRef<number>(0);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!gateModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGateModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gateModalOpen]);

  const countryCfg = COUNTRY_CODES.find((c) => c.code === gateCountry) ?? COUNTRY_CODES[0];

  const calc = useMemo(() => {
    const rct = RCT_OPTIONS[rctOption];
    const crown = CROWN_OPTIONS[crownOption];
    const tQty = Math.min(20, Math.max(1, teethCount));
    const cQty = crownOption === "none" ? 0 : Math.min(20, Math.max(1, crownCount));

    const rctMin = rct.min * tQty;
    const rctMax = rct.max * tQty;
    const crownTotal = crown.price * cQty;

    const rawMin = rctMin + crownTotal;
    const rawMax = rctMax + crownTotal;

    const minRes = applyPrivilegeTier(rawMin);
    const maxRes = applyPrivilegeTier(rawMax);
    const hasPrivilege = minRes.tier > 0 || maxRes.tier > 0;
    const sameTier = minRes.tier === maxRes.tier;

    const privilegeLabel = !hasPrivilege
      ? ""
      : sameTier
        ? tierBadgeText(maxRes.tier)
        : minRes.tier === 0
          ? `Up to ${tierBadgeText(maxRes.tier)}`
          : `${tierShortText(minRes.tier)} or ${tierShortText(maxRes.tier)} (depends on tooth condition)`;

    const activeTierBadge = maxRes.tier;
    const maxSavings = Math.max(minRes.discountAmount, maxRes.discountAmount);
    const summaryLine =
      cQty === 0
        ? `${tQty}× ${rct.shortLabel} (No Crown)`
        : `${tQty}× ${rct.shortLabel} + ${cQty}× ${crown.shortLabel}`;

    return {
      rct,
      crown,
      tQty,
      cQty,
      rctMin,
      rctMax,
      crownTotal,
      rawMin,
      rawMax,
      finalMin: minRes.final,
      finalMax: maxRes.final,
      hasDiscount: minRes.discountAmount > 0 || maxRes.discountAmount > 0,
      hasPrivilege,
      privilegeLabel,
      activeTierBadge,
      maxSavings,
      summaryLine,
      minTier: minRes.tier,
      maxTier: maxRes.tier,
      showEmiNote: rawMax >= 50000,
    };
  }, [rctOption, teethCount, crownOption, crownCount]);

  const handleCrownChange = (next: CrownOptionKey) => {
    const prev = crownOption;
    setCrownOption(next);
    if (next !== "none" && prev === "none") {
      setCrownCount(teethCount);
    }
  };

  const handleReset = () => {
    setRctOption("fresh");
    setTeethCount(1);
    setCrownOption("cerec");
    setCrownCount(1);
  };

  const openUnlockModal = () => {
    setGateError("");
    setGateModalOpen(true);
    trackEvent("rct_estimator_modal_open", {
      rct_option: rctOption,
      teeth: calc.tQty,
      crown_option: crownOption,
      crowns: calc.cQty,
    });
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setGateError("");

    const trimmedName = gateName.trim();
    if (trimmedName.length < 2) {
      setGateError("Please enter your full name.");
      return;
    }
    const phoneCheck = validatePhoneNumber(gateCountry, gatePhone);
    if (!phoneCheck.valid) {
      setGateError(phoneCheck.error ?? "Please enter a valid mobile number.");
      return;
    }
    const trimmedEmail = gateEmail.trim().toLowerCase();
    if (!isValidEmail(trimmedEmail)) {
      setGateError("Please enter a valid email address.");
      return;
    }

    setGateBusy(true);
    try {
      const attr = getAttributionParams();
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "voucher_unlock",
          name: trimmedName,
          countryCode: gateCountry,
          mobile: phoneCheck.digits,
          email: trimmedEmail,
          treatment: "RCT + Crown Cost Estimator",
          message: `${calc.summaryLine} | Est ${formatMoneyRange(calc.finalMin, calc.finalMax, "INR")}${calc.privilegeLabel ? ` | ${calc.privilegeLabel}` : ""}`.slice(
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
        setGateError(data.error ?? "Could not reveal your estimate right now. Please try again.");
        return;
      }

      const code = data.referenceCode ?? `GD-RCT-${Math.floor(1000 + Math.random() * 9000)}`;
      setVoucherCode(code);
      try {
        window.sessionStorage.setItem(UNLOCK_STORAGE_KEY, "1");
        window.sessionStorage.setItem(VOUCHER_CODE_KEY, code);
        window.dispatchEvent(new Event(UNLOCK_EVENT));
      } catch {
        // Ignore storage errors in private browsing
      }
      setLocalUnlocked(true);
      setGateModalOpen(false);
      trackEvent("rct_estimator_unlocked", {
        rct_option: rctOption,
        teeth: calc.tQty,
        crown_option: crownOption,
        crowns: calc.cQty,
        tier: calc.maxTier,
      });
      requestAnimationFrame(() =>
        summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
      );
    } catch {
      setGateError("Network error. Please try again.");
    } finally {
      setGateBusy(false);
    }
  };

  const handleDownloadVoucher = () => {
    downloadPrivilegeVoucher({
      title:
        calc.maxTier === 3
          ? "15% OFF Root Canal + Crown Privilege Voucher"
          : calc.maxTier === 2
            ? "10% OFF Root Canal + Crown Privilege Voucher"
            : "₹1,000 OFF + Free Consultation & Digital X-ray Voucher",
      referenceCode: voucherCode,
      patientName: gateName.trim() || "Valued Patient",
      patientPhone: gatePhone ? `${gateCountry} ${gatePhone}` : "Malviya Nagar Clinic",
      summary: `${calc.summaryLine} · ${formatMoneyRange(calc.finalMin, calc.finalMax, currency)}`,
      savingsLabel: calc.privilegeLabel.toUpperCase(),
      validDays: 15,
    });
    trackEvent("rct_voucher_download", { code: voucherCode, tier: calc.maxTier });
  };

  return (
    <div
      id="rct-estimator"
      className="gd-estimator gd-rct-home-est scroll-mt-24"
    >
      <div className="gd-estimator-head">
        <div>
          <h3>Build your root canal &amp; crown estimate</h3>
          <p>
            Select your root canal type, optional crown, and tooth count below to view your
            tailored 2027 fee summary and eligible privilege discounts.
          </p>
        </div>

        {unlocked && (
          <div className="gd-currency-toggle" role="group" aria-label="Currency toggle">
            {(Object.keys(CURRENCY_META) as EstimatorCurrency[]).map((code) => (
              <button
                key={code}
                type="button"
                className={currency === code ? "active" : undefined}
                onClick={() => {
                  setCurrency(code);
                  trackEvent("estimator_currency", { currency: code, source: "rct" });
                }}
              >
                {CURRENCY_META[code].label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Mobile live estimate bar matching homepage */}
      <div className="gd-est-mobile-bar" role="region" aria-label="Live estimate bar">
        <div className="gd-est-mobile-bar-info">
          <span className="gd-est-mobile-bar-meta">
            {calc.tQty} RCT{calc.cQty > 0 ? ` + ${calc.cQty} Crown` : ""}
            {unlocked && calc.maxSavings > 0 && (
              <em className="gd-est-mobile-save">
                Save {formatMoney(calc.maxSavings, currency)}
              </em>
            )}
          </span>
          <strong>
            {unlocked
              ? formatMoneyRange(calc.finalMin, calc.finalMax, currency)
              : "Estimate ready"}
          </strong>
        </div>
        <div className="gd-est-mobile-bar-actions">
          <button
            type="button"
            className="gd-est-mb-ghost"
            onClick={() =>
              summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          >
            Summary ↓
          </button>
          {unlocked ? (
            <button
              type="button"
              className="gd-est-mb-cta"
              onClick={() =>
                openBookingModal({
                  concern: "Tooth Pain",
                  note: `RCT Estimator: ${calc.summaryLine}`.slice(0, 150),
                  source: "rct_estimator_mobile_bar",
                })
              }
            >
              Book <ArrowUpRight size={13} />
            </button>
          ) : (
            <button type="button" className="gd-est-mb-cta" onClick={openUnlockModal}>
              See Price
            </button>
          )}
        </div>
      </div>

      <div className="gd-estimator-grid">
        {/* Left column — styled identically to Homepage Estimator configurator boxes */}
        <div className="gd-est-groups">
          {/* Step 1: Root Canal */}
          <div className="gd-est-config-box gd-rct-config-card">
            <div className="gd-est-config-head gd-rct-config-head-endo">
              <div className="gd-est-config-title">
                <Activity size={16} aria-hidden="true" />
                <span>Step 1 · Choose Root Canal Option</span>
              </div>
              <span className="gd-rct-step-pill">Endodontics</span>
            </div>
            <div className="gd-est-config-body">
              <label className="gd-rct-est-field" htmlFor="gd-rct-option">
                <span className="gd-est-sublabel">Root Canal Type</span>
                <select
                  id="gd-rct-option"
                  name="rctOption"
                  className="gd-est-select"
                  value={rctOption}
                  onChange={(e) => setRctOption(e.target.value as RctOptionKey)}
                >
                  {(Object.keys(RCT_OPTIONS) as RctOptionKey[]).map((key) => (
                    <option key={key} value={key}>
                      {RCT_OPTIONS[key].label}
                    </option>
                  ))}
                </select>
              </label>

              <div className="gd-est-subrow gd-mini-est-stepper-row">
                <span className="gd-est-sublabel">Number of teeth (1–20)</span>
                <Stepper
                  value={teethCount}
                  min={1}
                  max={20}
                  label="number of teeth"
                  onChange={setTeethCount}
                />
              </div>

              <p className="gd-est-hint">
                *Exact price depends on tooth type and its condition (single-rooted front tooth vs.
                multi-rooted molar).
              </p>
            </div>
          </div>

          {/* Step 2: Optional Crown */}
          <div className="gd-est-config-box gd-rct-config-card">
            <div className="gd-est-config-head gd-rct-config-head-crown">
              <div className="gd-est-config-title">
                <Crown size={16} aria-hidden="true" />
                <span>Step 2 · Add Protective Crown</span>
              </div>
              <span className="gd-rct-step-pill is-crown">Restorative</span>
            </div>
            <div className="gd-est-config-body">
              <label className="gd-rct-est-field" htmlFor="gd-rct-crown">
                <span className="gd-est-sublabel">Crown Option</span>
                <select
                  id="gd-rct-crown"
                  name="rctCrown"
                  className="gd-est-select"
                  value={crownOption}
                  onChange={(e) => handleCrownChange(e.target.value as CrownOptionKey)}
                >
                  {(Object.keys(CROWN_OPTIONS) as CrownOptionKey[]).map((key) => (
                    <option key={key} value={key}>
                      {CROWN_OPTIONS[key].label}
                    </option>
                  ))}
                </select>
              </label>

              <div
                className={`gd-est-subrow gd-mini-est-stepper-row${
                  crownOption === "none" ? " is-disabled" : ""
                }`}
              >
                <span className="gd-est-sublabel">
                  {crownOption === "none"
                    ? "Number of crowns (no crown selected)"
                    : "Number of crowns (1–20)"}
                </span>
                {crownOption === "none" ? (
                  <div className="gd-est-stepper is-disabled" aria-disabled="true">
                    <button type="button" disabled aria-label="Decrease number of crowns">
                      <Minus size={14} />
                    </button>
                    <span>0</span>
                    <button type="button" disabled aria-label="Increase number of crowns">
                      <Plus size={14} />
                    </button>
                  </div>
                ) : (
                  <Stepper
                    value={crownCount}
                    min={1}
                    max={20}
                    label="number of crowns"
                    onChange={setCrownCount}
                  />
                )}
              </div>

              <p className="gd-est-hint">
                In-house CEREC crowns are crafted and bonded in the same sitting—zero extra lab
                visits.
              </p>
            </div>
          </div>

          {/* Dynamic Runtime Offer Callout — appears ONLY when selected plan qualifies */}
          {calc.hasPrivilege && (
            <div
              key={`offer-tier-${calc.minTier}-${calc.maxTier}`}
              className="gd-rct-dynamic-offer"
              role="status"
              aria-live="polite"
            >
              <span className="gd-rct-dynamic-offer-icon" aria-hidden="true">
                <Sparkles size={16} />
              </span>
              <div>
                <strong>Offer Unlocked for Your Selection</strong>
                <span>{calc.privilegeLabel}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right column — exact Homepage dark navy Summary Panel */}
        <aside
          ref={summaryRef}
          className="gd-estimator-summary gd-est-summary-v2"
          aria-label="Estimate summary"
        >
          <div className="gd-est-sum-top">
            <span className="eyebrow eyebrow-light">ESTIMATED CLINIC SUMMARY</span>
            <button type="button" className="gd-est-clear-btn" onClick={handleReset}>
              Reset
            </button>
          </div>

          {!unlocked ? (
            <>
              <div className="gd-est-total-card gd-est-ready-card">
                <strong>
                  {calc.cQty === 0 ? "1 Procedure Ready" : "RCT + Crown Plan Ready"}
                </strong>
                <p className="gd-est-ready-sub">
                  Enter your details once to view your itemized 2027 fee range, privilege discount,
                  and downloadable voucher.
                </p>
              </div>

              <button
                type="button"
                className="button button-accent gd-est-unlock-btn"
                onClick={openUnlockModal}
              >
                Reveal My Exact Estimate <ArrowUpRight size={15} />
              </button>

              {calc.hasPrivilege && (
                <div className="gd-est-discounts">
                  <div className="gd-est-combo-pill">
                    <Sparkles size={13} aria-hidden="true" />
                    <span>{calc.privilegeLabel}</span>
                  </div>
                </div>
              )}

              <ul className="gd-est-line-list gd-est-line-list-v2">
                <li className="gd-est-line-card">
                  <div className="gd-est-line-edit">
                    <strong>{calc.rct.label}</strong>
                    <small>
                      {calc.tQty} {calc.tQty === 1 ? "tooth" : "teeth"} selected
                    </small>
                  </div>
                </li>
                {calc.cQty > 0 && (
                  <li className="gd-est-line-card">
                    <div className="gd-est-line-edit">
                      <strong>{calc.crown.label}</strong>
                      <small>
                        {calc.cQty} {calc.cQty === 1 ? "crown" : "crowns"} selected
                      </small>
                    </div>
                  </li>
                )}
              </ul>

              <small className="gd-est-gate-note">
                <ShieldCheck size={12} aria-hidden="true" /> Verified email &amp; mobile · Zero spam
              </small>
            </>
          ) : (
            <>
              <div className="gd-est-total-card">
                <div className="gd-est-total-head">
                  <span>Estimated Total</span>
                  {calc.maxSavings > 0 && (
                    <span className="gd-est-save-chip">
                      <Sparkles size={11} aria-hidden="true" /> Save up to{" "}
                      {formatMoney(calc.maxSavings, currency)}
                    </span>
                  )}
                </div>
                {calc.hasDiscount && (
                  <small className="gd-rct-raw-strike">
                    <s>{formatMoneyRange(calc.rawMin, calc.rawMax, currency)}</s>
                  </small>
                )}
                <strong className="gd-est-total-amount">
                  {formatMoneyRange(calc.finalMin, calc.finalMax, currency)}
                </strong>
                {calc.showEmiNote && (
                  <div className="gd-est-pay-pills">
                    <span>✓ Credit card EMI available</span>
                  </div>
                )}
              </div>

              <div className="gd-est-actions-v2">
                <button
                  type="button"
                  className="button button-accent gd-est-cta-main"
                  onClick={() =>
                    openBookingModal({
                      concern: "Tooth Pain",
                      note: `RCT Estimator: ${calc.summaryLine} (${formatMoneyRange(
                        calc.finalMin,
                        calc.finalMax,
                        "INR"
                      )})`.slice(0, 150),
                      source: "rct_cost_estimator",
                    })
                  }
                >
                  Book Plan <ArrowUpRight size={15} />
                </button>
                <Link href="/fees" className="button gd-est-cta-sec">
                  Fee Guide
                </Link>
              </div>

              {calc.hasPrivilege && (
                <>
                  <div className="gd-est-discounts">
                    <div className="gd-est-combo-pill">
                      <Sparkles size={13} aria-hidden="true" />
                      <span>{calc.privilegeLabel}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="button gd-est-cta-sec gd-rct-voucher-dl"
                    onClick={handleDownloadVoucher}
                  >
                    <Download size={14} aria-hidden="true" /> Download 15-Day Voucher
                  </button>
                </>
              )}

              <ul className="gd-est-line-list gd-est-line-list-v2">
                <li className="gd-est-line-card">
                  <div className="gd-est-line-edit">
                    <strong>{calc.rct.label}</strong>
                    <small>
                      {calc.tQty} × {formatMoneyRange(calc.rct.min, calc.rct.max, currency)}
                    </small>
                  </div>
                  <div className="gd-est-line-right">
                    <span>{formatMoneyRange(calc.rctMin, calc.rctMax, currency)}</span>
                  </div>
                </li>
                {calc.cQty > 0 ? (
                  <li className="gd-est-line-card">
                    <div className="gd-est-line-edit">
                      <strong>{calc.crown.label}</strong>
                      <small>
                        {calc.cQty} × {formatMoney(calc.crown.price, currency)}
                      </small>
                    </div>
                    <div className="gd-est-line-right">
                      <span>{formatMoney(calc.crownTotal, currency)}</span>
                    </div>
                  </li>
                ) : (
                  <li className="gd-est-line-card">
                    <div className="gd-est-line-edit">
                      <strong>Protective Crown</strong>
                      <small>Proceeding without crown for now</small>
                    </div>
                    <div className="gd-est-line-right">
                      <span>{formatMoney(0, currency)}</span>
                    </div>
                  </li>
                )}
                {calc.maxTier === 1 && (
                  <li className="gd-est-consult-li gd-est-line-card">
                    <div>
                      <strong>Consultation &amp; Digital X-ray</strong>
                      <small>Included free with Tier 1 privilege</small>
                    </div>
                    <span className="gd-est-waived">{formatMoney(0, currency)}</span>
                  </li>
                )}
              </ul>

              <p className="gd-est-note-v2">
                *Exact price depends on tooth type and its condition. Confirmed in writing after
                exam &amp; RVG X-ray.
                {currency !== "INR" && " Foreign currency values are approx."}
              </p>
            </>
          )}
        </aside>
      </div>

      {/* Homepage-matching popup modal to reveal exact estimate */}
      {gateModalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="gd-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gd-rct-gate-modal-title"
            onClick={() => setGateModalOpen(false)}
          >
            <div className="gd-modal gd-est-gate-modal" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="gd-modal-close"
                aria-label="Close form"
                onClick={() => setGateModalOpen(false)}
              >
                <X size={18} />
              </button>

              <div className="gd-est-gate-modal-head">
                <span className="gd-est-gate-icon" aria-hidden="true">
                  <Sparkles size={19} />
                </span>
                <h3 id="gd-rct-gate-modal-title">Get Your Exact RCT &amp; Crown Estimate</h3>
                <p>
                  Enter your name, mobile number, and email to reveal your itemized 2027 fee
                  breakdown, savings tier, and 15-day privilege voucher instantly.
                </p>
              </div>

              <form onSubmit={handleUnlock} className="gd-est-modal-form" noValidate>
                <label className="gd-field" htmlFor="gd-rct-gate-name">
                  <span>Full Name *</span>
                  <input
                    id="gd-rct-gate-name"
                    name="name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Your full name *"
                    value={gateName}
                    onChange={(e) => setGateName(e.target.value)}
                  />
                </label>

                <label className="gd-field" htmlFor="gd-rct-gate-phone">
                  <span>Mobile / WhatsApp Number *</span>
                  <div className="gd-phone-intl-wrap">
                    <select
                      id="gd-rct-gate-country"
                      name="countryCode"
                      aria-label="Country code"
                      value={gateCountry}
                      onChange={(e) => {
                        const next = e.target.value;
                        setGateCountry(next);
                        setGatePhone((prev) => normalizePhoneInput(next, prev));
                      }}
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                    <input
                      id="gd-rct-gate-phone"
                      name="mobile"
                      type="tel"
                      required
                      inputMode="numeric"
                      autoComplete="tel-national"
                      pattern={gateCountry === "+91" ? "[6-9][0-9]{9}" : undefined}
                      maxLength={countryCfg.maxDigits}
                      placeholder={
                        gateCountry === "+91"
                          ? "10-digit mobile no. *"
                          : `${countryCfg.placeholder} *`
                      }
                      value={gatePhone}
                      onChange={(e) =>
                        setGatePhone(normalizePhoneInput(gateCountry, e.target.value))
                      }
                    />
                  </div>
                </label>

                <label className="gd-field" htmlFor="gd-rct-gate-email">
                  <span>Email Address *</span>
                  <input
                    id="gd-rct-gate-email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    placeholder="Valid email ID *"
                    value={gateEmail}
                    onChange={(e) => setGateEmail(e.target.value)}
                  />
                </label>

                {gateError && (
                  <p className="gd-quickcall-error" role="alert">
                    {gateError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={gateBusy}
                  className="button button-primary gd-quickcall-btn"
                >
                  {gateBusy ? (
                    <>
                      <Loader2 size={16} className="gd-spin" /> Calculating...
                    </>
                  ) : (
                    <>
                      Reveal My Exact Estimate <ArrowUpRight size={16} />
                    </>
                  )}
                </button>

                <span className="gd-quickcall-trust">
                  <ShieldCheck size={12} aria-hidden="true" /> Verified email &amp; 10-digit mobile
                  · Zero spam
                </span>
              </form>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
