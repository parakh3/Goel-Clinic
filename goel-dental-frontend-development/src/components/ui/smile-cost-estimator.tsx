"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  Check,
  CheckCircle2,
  Loader2,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Unlock,
} from "lucide-react";
import {
  BRACES_INCLUSIONS,
  computeEstimatorSummary,
  CURRENCY_META,
  formatMoney,
  formatMoneyRange,
  IMPLANT_BRANDS,
  IMPLANT_CROWNS,
  INITIAL_ESTIMATOR_STATE,
  LAB_CROWN_OPTIONS,
  MAX_ESTIMATOR_SELECTIONS,
  type EstimatorCurrency,
  type EstimatorItemId,
  type EstimatorState,
} from "@/lib/estimator-data";
import { COUNTRY_CODES, normalizePhoneInput, validatePhoneNumber } from "@/lib/validation";
import { getAttributionParams, trackEvent } from "@/lib/analytics";
import { useBookingModal } from "@/components/forms/booking-provider";
import { CustomQuoteModal } from "@/components/ui/custom-quote-modal";

const UNLOCK_STORAGE_KEY = "gd_estimator_unlocked_v1";
const UNLOCK_EVENT = "gd-estimator-unlock";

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
        onClick={(e) => {
          e.stopPropagation();
          onChange(Math.max(min, value - 1));
        }}
      >
        <Minus size={14} />
      </button>
      <span>{value}</span>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        disabled={value >= max}
        onClick={(e) => {
          e.stopPropagation();
          onChange(Math.min(max, value + 1));
        }}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

export function SmileCostEstimator() {
  const [selected, setSelected] = useState<EstimatorItemId[]>([]);
  const [state, setState] = useState<EstimatorState>(INITIAL_ESTIMATOR_STATE);
  const [currency, setCurrency] = useState<EstimatorCurrency>("INR");
  const [limitNotice, setLimitNotice] = useState("");
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  // Unlock gate state (Name + Mobile + Email with server email checker API)
  const storedUnlocked = useSyncExternalStore(
    subscribeUnlock,
    getUnlockSnapshot,
    getServerUnlockSnapshot
  );
  const [localUnlocked, setLocalUnlocked] = useState(false);
  const unlocked = storedUnlocked || localUnlocked;
  const [gateName, setGateName] = useState("");
  const [gateCountry, setGateCountry] = useState("+91");
  const [gatePhone, setGatePhone] = useState("");
  const [gateEmail, setGateEmail] = useState("");
  const [gateError, setGateError] = useState("");
  const [gateBusy, setGateBusy] = useState(false);
  const loadedAtRef = useRef<number>(0);

  const { openBookingModal } = useBookingModal();

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const toggleItem = (id: EstimatorItemId) => {
    setLimitNotice("");
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= MAX_ESTIMATOR_SELECTIONS) {
        setLimitNotice(
          `You can combine up to ${MAX_ESTIMATOR_SELECTIONS} treatments per estimate. Use "Need a Custom Quote?" below for full-mouth plans.`
        );
        return prev;
      }
      trackEvent("estimator_toggle", { item: id });
      return [...prev, id];
    });
  };

  const addCleaningQuick = (tier: "ultrasonic" | "ems-gbt") => {
    setState((prev) => ({ ...prev, cleaning: { ...prev.cleaning, tier } }));
    setSelected((prev) => {
      if (prev.includes("cleaning")) return prev;
      if (prev.length >= MAX_ESTIMATOR_SELECTIONS) {
        setLimitNotice(`Remove one item to add ${tier === "ems-gbt" ? "EMS GBT" : "Ultrasonic Scaling"}.`);
        return prev;
      }
      return [...prev, "cleaning"];
    });
  };

  const summary = useMemo(() => computeEstimatorSummary(selected, state), [selected, state]);
  const countryCfg = COUNTRY_CODES.find((c) => c.code === gateCountry) ?? COUNTRY_CODES[0];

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
    if (!trimmedEmail) {
      setGateError("Please enter your email address.");
      return;
    }

    setGateBusy(true);
    try {
      const emailRes = await fetch("/api/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });
      const emailData = (await emailRes.json()) as { valid?: boolean; reason?: string };
      if (!emailData.valid) {
        setGateError(emailData.reason ?? "Please enter a valid email address.");
        return;
      }

      const attr = getAttributionParams();
      const planLabel =
        summary.lines.length > 0
          ? summary.lines.map((l) => l.label).join(" + ")
          : "General Consultation";

      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "estimator_unlock",
          name: trimmedName,
          countryCode: gateCountry,
          mobile: phoneCheck.digits,
          email: trimmedEmail,
          treatment: `2026 Fee Estimator (${selected.length} items)`,
          message: `${planLabel} | Est: ${formatMoneyRange(summary.finalMin, summary.finalMax, "INR")}`.slice(
            0,
            390
          ),
          loadedAt: loadedAtRef.current,
          website_url: "",
          ...attr,
        }),
      });

      setLocalUnlocked(true);
      try {
        window.sessionStorage.setItem(UNLOCK_STORAGE_KEY, "1");
        window.dispatchEvent(new Event(UNLOCK_EVENT));
      } catch {
        // Ignore storage errors
      }
      trackEvent("estimator_unlock", { items: selected.length, total_min: summary.finalMin });
    } catch {
      setGateError("Could not verify details right now. Please try again.");
    } finally {
      setGateBusy(false);
    }
  };

  const hasWhitening = selected.includes("whitening");
  const hasCleaning = selected.includes("cleaning");
  const cleaningGroupPriceLabel =
    state.cleaning.gbtPeopleMode === "3+"
      ? `${formatMoney(6500, currency)} / person`
      : state.cleaning.gbtPeopleMode === "2"
        ? `${formatMoney(14000, currency)} (₹7k/person)`
        : formatMoney(8000, currency);

  return (
    <div className="gd-estimator" id="fee-estimator">
      <div className="gd-estimator-head">
        <div>
          <span className="eyebrow">
            <Calculator size={14} /> INTERACTIVE 2026 PLAN &amp; FEE ESTIMATOR
          </span>
          <h3>Build your custom visit estimate</h3>
          <p>
            Select up to {MAX_ESTIMATOR_SELECTIONS} treatments across Session-Based &amp; Tooth-Based care to view
            2026 fees, consultation waivers, and combo privileges.
          </p>
        </div>

        <div className="gd-currency-toggle" role="group" aria-label="Currency toggle">
          {(Object.keys(CURRENCY_META) as EstimatorCurrency[]).map((code) => (
            <button
              key={code}
              type="button"
              className={currency === code ? "active" : undefined}
              onClick={() => {
                setCurrency(code);
                trackEvent("estimator_currency", { currency: code });
              }}
            >
              {CURRENCY_META[code].label}
            </button>
          ))}
        </div>
      </div>

      {limitNotice && (
        <div className="gd-est-limit-notice" role="status">
          {limitNotice}
        </div>
      )}

      <div className="gd-estimator-grid">
        <div className="gd-est-groups">
          {/* GROUP A: Session / Case-Based */}
          <div className="gd-est-group">
            <div className="gd-est-group-head">
              <span className="gd-est-group-pill">GROUP A</span>
              <h4>Session &amp; Case-Based Treatments</h4>
              <small>Single selection + tier toggle (no tooth stepper)</small>
            </div>

            <div className="gd-est-cards">
              {/* 1. Teeth Cleaning */}
              <div className={`gd-est-card${selected.includes("cleaning") ? " is-selected" : ""}`}>
                <button
                  type="button"
                  className="gd-est-card-top"
                  aria-pressed={selected.includes("cleaning")}
                  onClick={() => toggleItem("cleaning")}
                >
                  <span className="gd-est-check">
                    {selected.includes("cleaning") ? <Check size={14} /> : null}
                  </span>
                  <span className="gd-est-card-title">
                    <strong>1. Teeth Cleaning</strong>
                    <small>Ultrasonic Scaling or Swiss EMS GBT Airflow</small>
                  </span>
                  <span className="gd-est-card-price">
                    {state.cleaning.tier === "ultrasonic"
                      ? formatMoneyRange(1800, 2500, currency)
                      : cleaningGroupPriceLabel}
                  </span>
                </button>

                {selected.includes("cleaning") && (
                  <div className="gd-est-subpanel">
                    <div className="gd-est-seg">
                      <button
                        type="button"
                        className={state.cleaning.tier === "ultrasonic" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, cleaning: { ...p.cleaning, tier: "ultrasonic" } }))
                        }
                      >
                        Ultrasonic Scaling ({formatMoneyRange(1800, 2500, currency)})
                      </button>
                      <button
                        type="button"
                        className={state.cleaning.tier === "ems-gbt" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, cleaning: { ...p.cleaning, tier: "ems-gbt" } }))
                        }
                      >
                        Swiss EMS GBT ({formatMoney(8000, currency)})
                      </button>
                    </div>

                    {state.cleaning.tier === "ems-gbt" && (
                      <div className="gd-est-subrow">
                        <span className="gd-est-sublabel">Number of people:</span>
                        <div className="gd-est-mini-seg">
                          {(["1", "2", "3+"] as const).map((m) => (
                            <button
                              key={m}
                              type="button"
                              className={state.cleaning.gbtPeopleMode === m ? "active" : undefined}
                              onClick={() =>
                                setState((p) => ({
                                  ...p,
                                  cleaning: { ...p.cleaning, gbtPeopleMode: m },
                                }))
                              }
                            >
                              {m === "1" ? "1 Person" : m === "2" ? "2 People" : "3 & +"}
                            </button>
                          ))}
                        </div>
                        {state.cleaning.gbtPeopleMode === "3+" && (
                          <Stepper
                            label="number of people"
                            value={state.cleaning.gbtPeopleCount}
                            min={3}
                            max={10}
                            onChange={(n) =>
                              setState((p) => ({
                                ...p,
                                cleaning: { ...p.cleaning, gbtPeopleCount: n },
                              }))
                            }
                          />
                        )}
                        <p className="gd-est-hint">
                          {state.cleaning.gbtPeopleMode === "1"
                            ? `Individual session: ${formatMoney(8000, currency)}.`
                            : state.cleaning.gbtPeopleMode === "2"
                              ? `Duo rate: ${formatMoney(7000, currency)}/person (${formatMoney(14000, currency)} total — saving ${formatMoney(2000, currency)}!).`
                              : `Group rate: ${formatMoney(6500, currency)}/person — saving ${formatMoney(1500, currency)} per person!`}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 2. Teeth Whitening */}
              <div className={`gd-est-card${selected.includes("whitening") ? " is-selected" : ""}`}>
                <button
                  type="button"
                  className="gd-est-card-top"
                  aria-pressed={selected.includes("whitening")}
                  onClick={() => toggleItem("whitening")}
                >
                  <span className="gd-est-check">
                    {selected.includes("whitening") ? <Check size={14} /> : null}
                  </span>
                  <span className="gd-est-card-title">
                    <strong>2. Teeth Whitening</strong>
                    <small>Pola Office · Philips Dash · Zoom! WhiteSpeed LED</small>
                  </span>
                  <span className="gd-est-card-price">
                    {formatMoney(
                      state.whitening.tier === "pola"
                        ? 6000
                        : state.whitening.tier === "dash"
                          ? 8000
                          : 18000,
                      currency
                    )}
                  </span>
                </button>

                {selected.includes("whitening") && (
                  <div className="gd-est-subpanel">
                    <div className="gd-est-seg">
                      {(
                        [
                          ["pola", "Pola Office", 6000],
                          ["dash", "Philips Dash", 8000],
                          ["zoom", "Zoom! LED", 18000],
                        ] as const
                      ).map(([tier, label, price]) => (
                        <button
                          key={tier}
                          type="button"
                          className={state.whitening.tier === tier ? "active" : undefined}
                          onClick={() => setState((p) => ({ ...p, whitening: { tier } }))}
                        >
                          {label} ({formatMoney(price, currency)})
                        </button>
                      ))}
                    </div>

                    {hasWhitening && !hasCleaning && (
                      <div className="gd-est-upsell">
                        <Sparkles size={14} />
                        <span>Pair with cleaning for instant combo savings:</span>
                        <div className="gd-est-upsell-btns">
                          <button type="button" onClick={() => addCleaningQuick("ultrasonic")}>
                            + Ultrasonic Scaling (Save ₹1,000)
                          </button>
                          <button type="button" onClick={() => addCleaningQuick("ems-gbt")}>
                            + EMS GBT (Save ₹2,500)
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 3. Clear Aligners / Dental Braces */}
              <div className={`gd-est-card${selected.includes("braces") ? " is-selected" : ""}`}>
                <button
                  type="button"
                  className="gd-est-card-top"
                  aria-pressed={selected.includes("braces")}
                  onClick={() => toggleItem("braces")}
                >
                  <span className="gd-est-check">
                    {selected.includes("braces") ? <Check size={14} /> : null}
                  </span>
                  <span className="gd-est-card-title">
                    <strong>3. Clear Aligners / Dental Braces</strong>
                    <small>Metal · Ceramic · Novoalign · Invisalign®</small>
                  </span>
                  <span className="gd-est-card-price">
                    {state.braces.tier === "metal"
                      ? formatMoneyRange(35000, 40000, currency)
                      : state.braces.tier === "ceramic"
                        ? formatMoneyRange(45000, 50000, currency)
                        : state.braces.tier === "novoalign"
                          ? formatMoneyRange(80000, 130000, currency)
                          : `Up to ${formatMoney(250000, currency)}`}
                  </span>
                </button>

                {selected.includes("braces") && (
                  <div className="gd-est-subpanel">
                    <div className="gd-est-seg gd-est-seg-2">
                      {(
                        [
                          ["metal", `Metal Braces · ${formatMoneyRange(35000, 40000, currency)}`],
                          ["ceramic", `Ceramic Braces · ${formatMoneyRange(45000, 50000, currency)}`],
                          ["novoalign", `Novoalign · ${formatMoneyRange(80000, 130000, currency)}`],
                          ["invisalign", `Invisalign® · Up to ${formatMoney(250000, currency)}`],
                        ] as const
                      ).map(([tier, label]) => (
                        <button
                          key={tier}
                          type="button"
                          className={state.braces.tier === tier ? "active" : undefined}
                          onClick={() => setState((p) => ({ ...p, braces: { tier } }))}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="gd-est-inclusions">
                      <strong>Included in this package price:</strong>
                      <ul>
                        {(state.braces.tier === "metal" || state.braces.tier === "ceramic"
                          ? BRACES_INCLUSIONS.fixed
                          : BRACES_INCLUSIONS.aligners
                        ).map((inc) => (
                          <li key={inc}>
                            <CheckCircle2 size={13} aria-hidden="true" /> {inc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* GROUP B: Tooth-Based Items */}
          <div className="gd-est-group">
            <div className="gd-est-group-head">
              <span className="gd-est-group-pill gd-est-group-pill-navy">GROUP B</span>
              <h4>Tooth-Based Treatments</h4>
              <small>Includes − / + tooth or unit stepper when selected</small>
            </div>

            <div className="gd-est-cards">
              {/* 4. Root Canal Treatment */}
              <div className={`gd-est-card${selected.includes("rct") ? " is-selected" : ""}`}>
                <button
                  type="button"
                  className="gd-est-card-top"
                  aria-pressed={selected.includes("rct")}
                  onClick={() => toggleItem("rct")}
                >
                  <span className="gd-est-check">
                    {selected.includes("rct") ? <Check size={14} /> : null}
                  </span>
                  <span className="gd-est-card-title">
                    <strong>4. Root Canal Treatment (RCT)</strong>
                    <small>Standard Rotary or 25× Microscopic × teeth</small>
                  </span>
                  <span className="gd-est-card-price">
                    {state.rct.tier === "rotary"
                      ? `${formatMoneyRange(4500, 6500, currency)} / tooth`
                      : `${formatMoneyRange(8000, 12000, currency)} / tooth`}
                  </span>
                </button>

                {selected.includes("rct") && (
                  <div className="gd-est-subpanel">
                    <div className="gd-est-subrow">
                      <span className="gd-est-sublabel">Number of teeth:</span>
                      <Stepper
                        label="RCT teeth"
                        value={state.rct.qty}
                        min={1}
                        max={12}
                        onChange={(qty) => setState((p) => ({ ...p, rct: { ...p.rct, qty } }))}
                      />
                    </div>
                    <div className="gd-est-seg">
                      <button
                        type="button"
                        className={state.rct.tier === "rotary" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, rct: { ...p.rct, tier: "rotary" } }))
                        }
                      >
                        Standard Rotary
                      </button>
                      <button
                        type="button"
                        className={state.rct.tier === "microscopic" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, rct: { ...p.rct, tier: "microscopic" } }))
                        }
                      >
                        25× Microscopic
                      </button>
                    </div>

                    {state.rct.tier === "rotary" ? (
                      <div className="gd-est-seg">
                        {(
                          [
                            ["front", "Front Teeth", 4500],
                            ["premolar", "Premolars", 5500],
                            ["molar", "Molars", 6500],
                          ] as const
                        ).map(([zone, label, price]) => (
                          <button
                            key={zone}
                            type="button"
                            className={state.rct.toothZone === zone ? "active" : undefined}
                            onClick={() =>
                              setState((p) => ({ ...p, rct: { ...p.rct, toothZone: zone } }))
                            }
                          >
                            {label} ({formatMoney(price, currency)})
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="gd-est-seg gd-est-seg-2">
                        <button
                          type="button"
                          className={state.rct.microCase === "routine" ? "active" : undefined}
                          onClick={() =>
                            setState((p) => ({ ...p, rct: { ...p.rct, microCase: "routine" } }))
                          }
                        >
                          Routine / Missed Canals ({formatMoneyRange(8000, 10000, currency)})
                        </button>
                        <button
                          type="button"
                          className={state.rct.microCase === "retreat" ? "active" : undefined}
                          onClick={() =>
                            setState((p) => ({ ...p, rct: { ...p.rct, microCase: "retreat" } }))
                          }
                        >
                          Broken File / Re-RCT ({formatMoneyRange(10000, 12000, currency)})
                        </button>
                      </div>
                    )}

                    <p className="gd-est-hint">
                      No hidden cost — includes in-process digital X-rays (RVG) till final filling. Crown charges
                      extra as per choice of crown.
                    </p>
                  </div>
                )}
              </div>

              {/* 5. Dental Crown / Tooth Cap */}
              <div className={`gd-est-card${selected.includes("crown") ? " is-selected" : ""}`}>
                <button
                  type="button"
                  className="gd-est-card-top"
                  aria-pressed={selected.includes("crown")}
                  onClick={() => toggleItem("crown")}
                >
                  <span className="gd-est-check">
                    {selected.includes("crown") ? <Check size={14} /> : null}
                  </span>
                  <span className="gd-est-card-title">
                    <strong>5. Dental Crown / Tooth Cap</strong>
                    <small>PFM · Lab Zirconia / 3M™ · Same-Day CEREC</small>
                  </span>
                  <span className="gd-est-card-price">
                    {formatMoneyRange(6500, 14000, currency)} / tooth
                  </span>
                </button>

                {selected.includes("crown") && (
                  <div className="gd-est-subpanel">
                    <div className="gd-est-subrow">
                      <span className="gd-est-sublabel">Number of crowns:</span>
                      <Stepper
                        label="crowns"
                        value={state.crown.qty}
                        min={1}
                        max={20}
                        onChange={(qty) => setState((p) => ({ ...p, crown: { ...p.crown, qty } }))}
                      />
                    </div>
                    <div className="gd-est-seg">
                      <button
                        type="button"
                        className={state.crown.tier === "pfm" ? "active" : undefined}
                        onClick={() => setState((p) => ({ ...p, crown: { ...p.crown, tier: "pfm" } }))}
                      >
                        PFM ({formatMoney(6500, currency)})
                      </button>
                      <button
                        type="button"
                        className={state.crown.tier === "lab-zirconia" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, crown: { ...p.crown, tier: "lab-zirconia" } }))
                        }
                      >
                        Lab Zirconia / 3M™
                      </button>
                      <button
                        type="button"
                        className={state.crown.tier === "cerec" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, crown: { ...p.crown, tier: "cerec" } }))
                        }
                      >
                        Same-Day CEREC ({formatMoney(14000, currency)})
                      </button>
                    </div>

                    {state.crown.tier === "lab-zirconia" && (
                      <select
                        className="gd-est-select"
                        aria-label="Select Lab Zirconia or 3M crown option"
                        value={state.crown.labOption}
                        onChange={(e) =>
                          setState((p) => ({
                            ...p,
                            crown: {
                              ...p.crown,
                              labOption: e.target.value as EstimatorState["crown"]["labOption"],
                            },
                          }))
                        }
                      >
                        {(Object.keys(LAB_CROWN_OPTIONS) as Array<keyof typeof LAB_CROWN_OPTIONS>).map(
                          (key) => (
                            <option key={key} value={key}>
                              {LAB_CROWN_OPTIONS[key].label} — {formatMoney(LAB_CROWN_OPTIONS[key].price, currency)}
                            </option>
                          )
                        )}
                      </select>
                    )}

                    {state.crown.tier === "cerec" && (
                      <div className="gd-est-seg gd-est-seg-2">
                        <button
                          type="button"
                          className={state.crown.cerecOption === "ceramic-10" ? "active" : undefined}
                          onClick={() =>
                            setState((p) => ({
                              ...p,
                              crown: { ...p.crown, cerecOption: "ceramic-10" },
                            }))
                          }
                        >
                          Ceramic Crown (10 yrs) · {formatMoney(14000, currency)}
                        </button>
                        <button
                          type="button"
                          className={state.crown.cerecOption === "zirconia-10" ? "active" : undefined}
                          onClick={() =>
                            setState((p) => ({
                              ...p,
                              crown: { ...p.crown, cerecOption: "zirconia-10" },
                            }))
                          }
                        >
                          Zirconia Crown (10 yrs) · {formatMoney(14000, currency)}
                        </button>
                      </div>
                    )}

                    {state.crown.tier !== "pfm" && state.crown.qty >= 4 && (
                      <p className="gd-est-hint gd-est-hint-ok">
                        <Sparkles size={13} /> 5% multi-crown discount is applicable on 4+ crowns
                        {unlocked ? " — applied to your summary!" : " — unlock below to view discounted total!"}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* 6. Porcelain / CAD/CAM Veneers & Bonding */}
              <div className={`gd-est-card${selected.includes("veneers") ? " is-selected" : ""}`}>
                <button
                  type="button"
                  className="gd-est-card-top"
                  aria-pressed={selected.includes("veneers")}
                  onClick={() => toggleItem("veneers")}
                >
                  <span className="gd-est-check">
                    {selected.includes("veneers") ? <Check size={14} /> : null}
                  </span>
                  <span className="gd-est-card-title">
                    <strong>6. Porcelain / CAD/CAM Veneers &amp; Bonding</strong>
                    <small>10%+ Smile Makeover privilege at 4+ teeth</small>
                  </span>
                  <span className="gd-est-card-price">
                    {state.veneers.tier === "composite"
                      ? `${formatMoney(8000, currency)} / tooth`
                      : `${formatMoneyRange(14000, 18000, currency)} / tooth`}
                  </span>
                </button>

                {selected.includes("veneers") && (
                  <div className="gd-est-subpanel">
                    <div className="gd-est-subrow">
                      <span className="gd-est-sublabel">Number of teeth:</span>
                      <Stepper
                        label="veneers"
                        value={state.veneers.qty}
                        min={1}
                        max={20}
                        onChange={(qty) =>
                          setState((p) => ({ ...p, veneers: { ...p.veneers, qty } }))
                        }
                      />
                    </div>
                    <div className="gd-est-seg gd-est-seg-2">
                      <button
                        type="button"
                        className={state.veneers.tier === "composite" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, veneers: { ...p.veneers, tier: "composite" } }))
                        }
                      >
                        CAD/CAM Composite ({formatMoney(8000, currency)})
                      </button>
                      <button
                        type="button"
                        className={state.veneers.tier === "emax" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, veneers: { ...p.veneers, tier: "emax" } }))
                        }
                      >
                        E.max Porcelain ({formatMoneyRange(14000, 18000, currency)})
                      </button>
                    </div>
                    {state.veneers.qty >= 4 && (
                      <p className="gd-est-hint gd-est-hint-ok">
                        <Sparkles size={13} /> 10%+ Multi-Veneer Smile Makeover Privilege auto-applied!
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* 7. Tooth-Colored Filling */}
              <div className={`gd-est-card${selected.includes("filling") ? " is-selected" : ""}`}>
                <button
                  type="button"
                  className="gd-est-card-top"
                  aria-pressed={selected.includes("filling")}
                  onClick={() => toggleItem("filling")}
                >
                  <span className="gd-est-check">
                    {selected.includes("filling") ? <Check size={14} /> : null}
                  </span>
                  <span className="gd-est-card-title">
                    <strong>7. Tooth-Colored Filling</strong>
                    <small>Adults · Kids · Microscopic composite fillings</small>
                  </span>
                  <span className="gd-est-card-price">
                    {formatMoneyRange(1200, 4000, currency)} / tooth
                  </span>
                </button>

                {selected.includes("filling") && (
                  <div className="gd-est-subpanel">
                    <div className="gd-est-subrow">
                      <span className="gd-est-sublabel">Number of teeth:</span>
                      <Stepper
                        label="fillings"
                        value={state.filling.qty}
                        min={1}
                        max={16}
                        onChange={(qty) =>
                          setState((p) => ({ ...p, filling: { ...p.filling, qty } }))
                        }
                      />
                    </div>
                    <div className="gd-est-seg">
                      <button
                        type="button"
                        className={state.filling.tier === "adult" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, filling: { ...p.filling, tier: "adult" } }))
                        }
                      >
                        Adults ({formatMoneyRange(1200, 2500, currency)})
                      </button>
                      <button
                        type="button"
                        className={state.filling.tier === "kids" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, filling: { ...p.filling, tier: "kids" } }))
                        }
                      >
                        Kids ({formatMoneyRange(1500, 2000, currency)})
                      </button>
                      <button
                        type="button"
                        className={state.filling.tier === "microscopic" ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, filling: { ...p.filling, tier: "microscopic" } }))
                        }
                      >
                        Microscopic ({formatMoneyRange(2500, 4000, currency)})
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 8. Dental Implant + Implant Crown */}
              <div className={`gd-est-card${selected.includes("implant") ? " is-selected" : ""}`}>
                <button
                  type="button"
                  className="gd-est-card-top"
                  aria-pressed={selected.includes("implant")}
                  onClick={() => toggleItem("implant")}
                >
                  <span className="gd-est-check">
                    {selected.includes("implant") ? <Check size={14} /> : null}
                  </span>
                  <span className="gd-est-card-title">
                    <strong>8. Dental Implant + Implant Crown</strong>
                    <small>Israel · Korean · Swiss · German + Crown choice</small>
                  </span>
                  <span className="gd-est-card-price">
                    {formatMoney(
                      IMPLANT_BRANDS[state.implant.brand].price +
                        IMPLANT_CROWNS[state.implant.crown].price,
                      currency
                    )}{" "}
                    / unit
                  </span>
                </button>

                {selected.includes("implant") && (
                  <div className="gd-est-subpanel">
                    <div className="gd-est-subrow">
                      <span className="gd-est-sublabel">Number of implants:</span>
                      <Stepper
                        label="implants"
                        value={state.implant.qty}
                        min={1}
                        max={10}
                        onChange={(qty) =>
                          setState((p) => ({ ...p, implant: { ...p.implant, qty } }))
                        }
                      />
                    </div>
                    <div className="gd-est-two-selects">
                      <label>
                        <span className="gd-est-sublabel">Select Implant</span>
                        <select
                          className="gd-est-select"
                          value={state.implant.brand}
                          onChange={(e) =>
                            setState((p) => ({
                              ...p,
                              implant: {
                                ...p.implant,
                                brand: e.target.value as EstimatorState["implant"]["brand"],
                              },
                            }))
                          }
                        >
                          {(Object.keys(IMPLANT_BRANDS) as Array<keyof typeof IMPLANT_BRANDS>).map(
                            (k) => (
                              <option key={k} value={k}>
                                {IMPLANT_BRANDS[k].label} — {formatMoney(IMPLANT_BRANDS[k].price, currency)}
                              </option>
                            )
                          )}
                        </select>
                      </label>
                      <label>
                        <span className="gd-est-sublabel">Select Implant Crown</span>
                        <select
                          className="gd-est-select"
                          value={state.implant.crown}
                          onChange={(e) =>
                            setState((p) => ({
                              ...p,
                              implant: {
                                ...p.implant,
                                crown: e.target.value as EstimatorState["implant"]["crown"],
                              },
                            }))
                          }
                        >
                          {(Object.keys(IMPLANT_CROWNS) as Array<keyof typeof IMPLANT_CROWNS>).map(
                            (k) => (
                              <option key={k} value={k}>
                                {IMPLANT_CROWNS[k].label} — {formatMoney(IMPLANT_CROWNS[k].price, currency)}
                              </option>
                            )
                          )}
                        </select>
                      </label>
                    </div>
                    <p className="gd-est-hint">
                      Price indicated may vary depending on additional procedure if required (sinus lift, bone
                      grafting, CT-guided implant, etc.). Contact <a href="tel:+919310207552">9310207552</a> for
                      proper guidance.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 9th Card: Custom Quote Banner */}
          <button
            type="button"
            className="gd-est-custom-banner"
            onClick={() => {
              setQuoteModalOpen(true);
              trackEvent("custom_quote_open", { location: "estimator_9th_card" });
            }}
          >
            <div>
              <span className="gd-est-group-pill">9TH OPTION · CUSTOM QUOTE</span>
              <strong>Need a Custom Quote?</strong>
              <p>Surgery, All-on-4 Implants, Bridges, Dentures, Kids Care &amp; Full-Mouth Rehabilitation.</p>
            </div>
            <span className="gd-est-custom-arrow">
              Request Quote <ArrowUpRight size={17} />
            </span>
          </button>
        </div>

        {/* Sticky Live Summary Card with Unlock Gate */}
        <aside className="gd-estimator-summary" aria-label="Estimate summary">
          <span className="eyebrow eyebrow-light">
            {unlocked ? <Unlock size={13} /> : <Lock size={13} />} ESTIMATED CLINIC SUMMARY
          </span>

          <div className="gd-est-basket-count">
            {selected.length}/{MAX_ESTIMATOR_SELECTIONS} treatments selected
          </div>

          {summary.lines.length === 0 ? (
            <div className="gd-est-consult-row">
              <span>General Consultation</span>
              <strong>{formatMoney(500, currency)}</strong>
            </div>
          ) : (
            <ul className="gd-est-line-list">
              {summary.lines.map((line) => (
                <li key={line.id}>
                  <div>
                    <strong>{line.label}</strong>
                    <small>{line.detail}</small>
                  </div>
                  <span className={!unlocked ? "gd-est-blurred" : undefined}>
                    {line.perPersonNote
                      ? formatMoney(line.min, currency)
                      : formatMoneyRange(line.min, line.max, currency)}
                  </span>
                </li>
              ))}
              <li className="gd-est-consult-li">
                <div>
                  <strong>General Consultation</strong>
                  <small>{summary.consultationNote}</small>
                </div>
                {summary.consultationStatus === "waived" ? (
                  <span className="gd-est-waived">
                    <s>{formatMoney(500, currency)}</s> {formatMoney(0, currency)}
                  </span>
                ) : (
                  <span className={!unlocked ? "gd-est-blurred" : undefined}>
                    {formatMoney(summary.consultationFee, currency)}
                  </span>
                )}
              </li>
            </ul>
          )}

          {summary.discounts.length > 0 && (
            <div className="gd-est-discounts">
              {summary.discounts.map((d) => (
                <div key={d.id} className="gd-est-combo-pill">
                  <Sparkles size={14} /> <span>{d.badge}</span>
                </div>
              ))}
            </div>
          )}

          {!unlocked && summary.teaserHints.map((h) => (
            <p key={h} className="gd-est-teaser">{h}</p>
          ))}

          <div className="gd-est-total">
            <span>
              {summary.lines.length === 0 ? "Starting Consultation" : "Estimated Total"}
            </span>
            <strong className={!unlocked && summary.lines.length > 0 ? "gd-est-blurred-lg" : undefined}>
              {formatMoneyRange(summary.finalMin, summary.finalMax, currency)}
            </strong>
          </div>

          {!unlocked ? (
            <form onSubmit={handleUnlock} className="gd-est-gate" noValidate>
              <p className="gd-est-gate-title">
                <Lock size={14} /> Unlock your exact breakdown &amp; savings
              </p>
              <input
                type="text"
                required
                maxLength={80}
                placeholder="Full Name *"
                aria-label="Full Name to unlock estimate"
                value={gateName}
                onChange={(e) => setGateName(e.target.value)}
              />
              <div className="gd-est-gate-phone">
                <select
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
                  type="tel"
                  required
                  inputMode="numeric"
                  pattern={gateCountry === "+91" ? "[6-9][0-9]{9}" : undefined}
                  maxLength={countryCfg.maxDigits}
                  placeholder={gateCountry === "+91" ? "10-digit mobile *" : `${countryCfg.placeholder} *`}
                  aria-label="Mobile number to unlock estimate"
                  value={gatePhone}
                  onChange={(e) => setGatePhone(normalizePhoneInput(gateCountry, e.target.value))}
                />
              </div>
              <input
                type="email"
                required
                maxLength={120}
                placeholder="Valid Email ID *"
                aria-label="Email address to unlock estimate"
                value={gateEmail}
                onChange={(e) => setGateEmail(e.target.value)}
              />
              {gateError && (
                <p className="gd-est-gate-err" role="alert">
                  {gateError}
                </p>
              )}
              <button type="submit" disabled={gateBusy} className="button button-accent gd-est-unlock-btn">
                {gateBusy ? (
                  <>
                    <Loader2 size={15} className="gd-spin" /> Verifying...
                  </>
                ) : (
                  <>
                    <Unlock size={15} /> Unlock Exact Estimate
                  </>
                )}
              </button>
              <small className="gd-est-gate-note">
                <ShieldCheck size={12} /> Verified email &amp; mobile · Zero spam
              </small>
            </form>
          ) : (
            <>
              {(summary.showEmiNote || summary.showBracesPartPay) && (
                <div className="gd-est-payment-notes">
                  {summary.showEmiNote && <span>• Credit card EMI available</span>}
                  {summary.showBracesPartPay && <span>• Stage-wise part-payments available</span>}
                </div>
              )}

              <p className="gd-est-note">
                Exact written fee is confirmed after specialist examination &amp; X-ray.
                {currency !== "INR" && " Foreign currency amounts are approximate reference conversions."}
              </p>

              <div className="gd-est-actions">
                <button
                  type="button"
                  className="button button-accent"
                  onClick={() =>
                    openBookingModal({
                      note: `Estimator: ${summary.lines.map((i) => i.label).join(", ")}`.slice(0, 150),
                      source: "cost_estimator",
                    })
                  }
                >
                  Book With This Plan <ArrowUpRight size={16} />
                </button>
                <Link href="/fees" className="button button-light">
                  Full 2026 Fee Guide
                </Link>
              </div>
            </>
          )}
        </aside>
      </div>

      {quoteModalOpen && <CustomQuoteModal onClose={() => setQuoteModalOpen(false)} />}
    </div>
  );
}
