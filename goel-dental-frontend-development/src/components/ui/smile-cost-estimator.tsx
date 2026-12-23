"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Droplets,
  Info,
  Loader2,
  Minus,
  Plus,
  ShieldCheck,
  Smile,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import {
  BRACES_INCLUSIONS,
  computeEstimatorSummary,
  CURRENCY_META,
  formatMoney,
  formatMoneyRange,
  getVeneerPricing,
  IMPLANT_BRANDS,
  IMPLANT_CROWNS,
  INITIAL_ESTIMATOR_STATE,
  LAB_CROWN_OPTIONS,
  MAX_ESTIMATOR_SELECTIONS,
  VENEER_OPTIONS,
  VENEER_TIER_ORDER,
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

interface ItemMeta {
  id: EstimatorItemId;
  category: string;
  title: string;
  subtitle: string;
  accent: string;
  bg: string;
  border: string;
  icon: LucideIcon;
}

// Styled cleanly after our Advanced Dentistry cluster cards (zero prices, zero lock icons)
const ESTIMATOR_CATALOG: ItemMeta[] = [
  {
    id: "cleaning",
    category: "Preventive Care",
    title: "Teeth Cleaning",
    subtitle: "Ultrasonic Scaling or Swiss EMS GBT",
    accent: "#127c42",
    bg: "#eef9f2",
    border: "#bde2cb",
    icon: Droplets,
  },
  {
    id: "whitening",
    category: "Cosmetic",
    title: "Teeth Whitening",
    subtitle: "Pola Office · Philips Dash · Zoom! LED",
    accent: "#9b5e00",
    bg: "#fef7e6",
    border: "#ecd396",
    icon: Sparkles,
  },
  {
    id: "braces",
    category: "Orthodontics",
    title: "Aligners & Braces",
    subtitle: "Metal · Ceramic · Novoalign · Invisalign®",
    accent: "#5d3587",
    bg: "#f5effc",
    border: "#d7c5ec",
    icon: Smile,
  },
  {
    id: "rct",
    category: "Endodontics",
    title: "Root Canal (RCT)",
    subtitle: "Rotary or 25× Microscopic · up to 20 teeth",
    accent: "#a83c17",
    bg: "#fff3eb",
    border: "#f0c7b0",
    icon: Activity,
  },
  {
    id: "crown",
    category: "Restorative",
    title: "Dental Crowns",
    subtitle: "PFM · Lab Zirconia / 3M™ · CEREC",
    accent: "#155091",
    bg: "#edf4fc",
    border: "#bfd8f1",
    icon: Crown,
  },
  {
    id: "veneers",
    category: "Smile Design",
    title: "Veneers & Bonding",
    subtitle: "Bonding · Composite · CEREC & Lab Emax",
    accent: "#9d174d",
    bg: "#fdf0f5",
    border: "#f2c6d8",
    icon: Sparkles,
  },
  {
    id: "filling",
    category: "Tooth Repair",
    title: "Tooth Fillings",
    subtitle: "Adults · Kids · Microscopic composite",
    accent: "#0f766e",
    bg: "#ebf8f6",
    border: "#b3e0da",
    icon: Wrench,
  },
  {
    id: "implant",
    category: "Implantology",
    title: "Dental Implants",
    subtitle: "Israel · Korean · Swiss · German + Crown",
    accent: "#0b2b4a",
    bg: "#eef2f7",
    border: "#c2cfde",
    icon: ShieldCheck,
  },
];

// Clean inclusion copy without rupee numbers on the left configurator side
const CLEAN_BRACES_INCLUSIONS = {
  fixed: BRACES_INCLUSIONS.fixed.map((s) => s.replace(/\s*\(worth [^)]+\)/i, "")),
  aligners: BRACES_INCLUSIONS.aligners.map((s) => s.replace(/\s*\(worth [^)]+\)/i, "")),
};

export function SmileCostEstimator() {
  const [selected, setSelected] = useState<EstimatorItemId[]>([]);
  const [activeConfigId, setActiveConfigId] = useState<EstimatorItemId | null>(null);
  const [state, setState] = useState<EstimatorState>(INITIAL_ESTIMATOR_STATE);
  const [currency, setCurrency] = useState<EstimatorCurrency>("INR");
  const [limitNotice, setLimitNotice] = useState("");
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  // Unlock form popup modal (triggered cleanly when user requests their estimate)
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
  const loadedAtRef = useRef<number>(0);

  const { openBookingModal } = useBookingModal();
  const configRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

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

  const handleCardClick = (id: EstimatorItemId) => {
    setLimitNotice("");
    if (selected.includes(id)) {
      if (activeConfigId === id) {
        setActiveConfigId(null);
      } else {
        setActiveConfigId(id);
        requestAnimationFrame(() =>
          configRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
        );
      }
      return;
    }

    if (selected.length >= MAX_ESTIMATOR_SELECTIONS) {
      setLimitNotice(
        `You can combine up to ${MAX_ESTIMATOR_SELECTIONS} treatments per estimate. Use "Need a Custom Quote?" below for full-mouth plans.`
      );
      return;
    }

    setSelected((prev) => [...prev, id]);
    setActiveConfigId(id);
    trackEvent("estimator_toggle", { item: id });
    requestAnimationFrame(() =>
      configRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    );
  };

  const removeItem = (id: EstimatorItemId) => {
    setLimitNotice("");
    setSelected((prev) => prev.filter((x) => x !== id));
    if (activeConfigId === id) setActiveConfigId(null);
  };

  const editItem = (id: EstimatorItemId) => {
    setActiveConfigId(id);
    requestAnimationFrame(() =>
      configRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
    );
  };

  const addCleaningQuick = (tier: "ultrasonic" | "ems-gbt") => {
    setState((prev) => ({ ...prev, cleaning: { ...prev.cleaning, tier } }));
    setSelected((prev) => {
      if (prev.includes("cleaning")) return prev;
      if (prev.length >= MAX_ESTIMATOR_SELECTIONS) {
        setLimitNotice(
          `Remove one item to add ${tier === "ems-gbt" ? "EMS GBT" : "Ultrasonic Scaling"}.`
        );
        return prev;
      }
      return [...prev, "cleaning"];
    });
    setActiveConfigId("cleaning");
  };

  const summary = useMemo(() => computeEstimatorSummary(selected, state), [selected, state]);
  const consultSaving =
    summary.consultationStatus === "waived"
      ? 500
      : summary.consultationStatus === "capped-scaling"
        ? 300
        : 0;
  const totalSavings = summary.totalDiscount + consultSaving;
  const countryCfg = COUNTRY_CODES.find((c) => c.code === gateCountry) ?? COUNTRY_CODES[0];

  const openUnlockModal = () => {
    setGateError("");
    setGateModalOpen(true);
    trackEvent("estimator_gate_open", { selected_count: selected.length });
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
      setGateModalOpen(false);
      try {
        window.sessionStorage.setItem(UNLOCK_STORAGE_KEY, "1");
        window.dispatchEvent(new Event(UNLOCK_EVENT));
      } catch {
        // Ignore storage errors
      }
      trackEvent("estimator_unlock", { items: selected.length, total_min: summary.finalMin });
      requestAnimationFrame(() =>
        summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
      );
    } catch {
      setGateError("Could not verify details right now. Please try again.");
    } finally {
      setGateBusy(false);
    }
  };

  const getSelectedTag = (id: EstimatorItemId): string | null => {
    if (!selected.includes(id)) return null;
    if (id === "cleaning") {
      if (state.cleaning.tier === "ultrasonic") return "Ultrasonic Scaling";
      if (state.cleaning.gbtPeopleMode === "2") return "EMS GBT · 2 People";
      if (state.cleaning.gbtPeopleMode === "3+")
        return `EMS GBT · ${Math.max(3, state.cleaning.gbtPeopleCount)} People`;
      return "EMS GBT · 1 Person";
    }
    if (id === "whitening") {
      return state.whitening.tier === "pola"
        ? "Pola Office"
        : state.whitening.tier === "dash"
          ? "Philips Dash"
          : "Zoom! LED";
    }
    if (id === "braces") {
      return state.braces.tier === "metal"
        ? "Metal Braces"
        : state.braces.tier === "ceramic"
          ? "Ceramic Braces"
          : state.braces.tier === "novoalign"
            ? "Novoalign"
            : "Invisalign®";
    }
    if (id === "rct") {
      return `${state.rct.tier === "rotary" ? "Rotary" : "Microscopic"} · ${state.rct.qty} ${state.rct.qty > 1 ? "teeth" : "tooth"}`;
    }
    if (id === "crown") {
      return `${state.crown.tier === "pfm" ? "PFM" : state.crown.tier === "cerec" ? "CEREC" : "Lab / 3M"} · ${state.crown.qty} ${state.crown.qty > 1 ? "crowns" : "crown"}`;
    }
    if (id === "veneers") {
      const opt = VENEER_OPTIONS[state.veneers.tier];
      return `${opt.shortName} · ${state.veneers.qty} ${state.veneers.qty > 1 ? "teeth" : "tooth"}`;
    }
    if (id === "filling") {
      const lbl =
        state.filling.tier === "adult"
          ? "Adults"
          : state.filling.tier === "kids"
            ? "Kids"
            : "Microscopic";
      return `${lbl} · ${state.filling.qty} ${state.filling.qty > 1 ? "teeth" : "tooth"}`;
    }
    return `${IMPLANT_BRANDS[state.implant.brand].origin} · ${state.implant.qty} implant${state.implant.qty > 1 ? "s" : ""}`;
  };

  // Left-side configurator intentionally displays ZERO prices (all calculations live in Summary)
  const renderConfigurator = (id: EstimatorItemId) => {
    const meta = ESTIMATOR_CATALOG.find((c) => c.id === id)!;
    const Icon = meta.icon;

    return (
      <div
        ref={configRef}
        className="gd-est-config-box"
        style={{ borderColor: meta.border }}
        aria-label={`Customize ${meta.title}`}
      >
        <div
          className="gd-est-config-head"
          style={{ background: meta.bg, color: meta.accent, borderBottomColor: meta.border }}
        >
          <span className="gd-est-config-title">
            <Icon size={15} aria-hidden="true" />
            <span>Customize: {meta.title}</span>
          </span>
          <div className="gd-est-config-actions">
            <button
              type="button"
              className="gd-est-cfg-remove"
              onClick={() => removeItem(id)}
            >
              Remove
            </button>
            <button
              type="button"
              className="gd-est-cfg-done"
              onClick={() => setActiveConfigId(null)}
            >
              Done
            </button>
          </div>
        </div>

        <div className="gd-est-config-body">
          {id === "cleaning" && (
            <>
              <div className="gd-est-seg gd-est-seg-2">
                <button
                  type="button"
                  className={state.cleaning.tier === "ultrasonic" ? "active" : undefined}
                  onClick={() =>
                    setState((p) => ({ ...p, cleaning: { ...p.cleaning, tier: "ultrasonic" } }))
                  }
                >
                  Ultrasonic Scaling &amp; Polishing
                </button>
                <button
                  type="button"
                  className={state.cleaning.tier === "ems-gbt" ? "active" : undefined}
                  onClick={() =>
                    setState((p) => ({ ...p, cleaning: { ...p.cleaning, tier: "ems-gbt" } }))
                  }
                >
                  Swiss EMS GBT Airflow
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
                      ? "Individual warm-water Guided Biofilm Therapy session."
                      : state.cleaning.gbtPeopleMode === "2"
                        ? "Duo group privilege applied automatically in your summary."
                        : "Group privilege rate per person applied automatically in your summary."}
                  </p>
                </div>
              )}
            </>
          )}

          {id === "whitening" && (
            <>
              <div className="gd-est-seg gd-est-seg-3">
                {(
                  [
                    ["pola", "Pola Office"],
                    ["dash", "Philips Dash"],
                    ["zoom", "Philips Zoom! LED"],
                  ] as const
                ).map(([tier, label]) => (
                  <button
                    key={tier}
                    type="button"
                    className={state.whitening.tier === tier ? "active" : undefined}
                    onClick={() => setState((p) => ({ ...p, whitening: { tier } }))}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {!selected.includes("cleaning") && (
                <div className="gd-est-upsell">
                  <span>Pair with Teeth Cleaning for automatic combo savings:</span>
                  <div className="gd-est-upsell-btns">
                    <button type="button" onClick={() => addCleaningQuick("ultrasonic")}>
                      + Add Ultrasonic Scaling
                    </button>
                    <button type="button" onClick={() => addCleaningQuick("ems-gbt")}>
                      + Add Swiss EMS GBT
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {id === "braces" && (
            <>
              <div className="gd-est-seg gd-est-seg-2">
                {(
                  [
                    ["metal", "Metal Braces"],
                    ["ceramic", "Ceramic Braces"],
                    ["novoalign", "Novoalign Clear Aligners"],
                    ["invisalign", "Invisalign® Clear Aligners"],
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
                <strong>Included in this package:</strong>
                <ul>
                  {(state.braces.tier === "metal" || state.braces.tier === "ceramic"
                    ? CLEAN_BRACES_INCLUSIONS.fixed
                    : CLEAN_BRACES_INCLUSIONS.aligners
                  ).map((inc) => (
                    <li key={inc}>
                      <CheckCircle2 size={13} aria-hidden="true" /> {inc}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {id === "rct" && (
            <>
              <div className="gd-est-subrow gd-est-stepper-line">
                <span className="gd-est-sublabel">Number of teeth (up to 20):</span>
                <Stepper
                  label="RCT teeth"
                  value={state.rct.qty}
                  min={1}
                  max={20}
                  onChange={(qty) => setState((p) => ({ ...p, rct: { ...p.rct, qty } }))}
                />
              </div>
              <div className="gd-est-seg gd-est-seg-2">
                <button
                  type="button"
                  className={state.rct.tier === "rotary" ? "active" : undefined}
                  onClick={() => setState((p) => ({ ...p, rct: { ...p.rct, tier: "rotary" } }))}
                >
                  Standard Rotary RCT
                </button>
                <button
                  type="button"
                  className={state.rct.tier === "microscopic" ? "active" : undefined}
                  onClick={() =>
                    setState((p) => ({ ...p, rct: { ...p.rct, tier: "microscopic" } }))
                  }
                >
                  25× Microscopic RCT
                </button>
              </div>
              {state.rct.tier === "rotary" ? (
                <div className="gd-est-seg gd-est-seg-3">
                  {(
                    [
                      ["front", "Front Teeth"],
                      ["premolar", "Premolars"],
                      ["molar", "Molars"],
                    ] as const
                  ).map(([zone, label]) => (
                    <button
                      key={zone}
                      type="button"
                      className={state.rct.toothZone === zone ? "active" : undefined}
                      onClick={() =>
                        setState((p) => ({ ...p, rct: { ...p.rct, toothZone: zone } }))
                      }
                    >
                      {label}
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
                    Routine / Missed Canals
                  </button>
                  <button
                    type="button"
                    className={state.rct.microCase === "retreat" ? "active" : undefined}
                    onClick={() =>
                      setState((p) => ({ ...p, rct: { ...p.rct, microCase: "retreat" } }))
                    }
                  >
                    Broken File / Re-Root Canal
                  </button>
                </div>
              )}
              <p className="gd-est-hint">
                Includes in-process digital X-rays (RVG) till final filling. Crown charges extra as
                per choice of crown.
              </p>
            </>
          )}

          {id === "crown" && (
            <>
              <div className="gd-est-subrow gd-est-stepper-line">
                <span className="gd-est-sublabel">Number of crowns (up to 20):</span>
                <Stepper
                  label="crowns"
                  value={state.crown.qty}
                  min={1}
                  max={20}
                  onChange={(qty) => setState((p) => ({ ...p, crown: { ...p.crown, qty } }))}
                />
              </div>
              <div className="gd-est-seg gd-est-seg-3">
                <button
                  type="button"
                  className={state.crown.tier === "pfm" ? "active" : undefined}
                  onClick={() => setState((p) => ({ ...p, crown: { ...p.crown, tier: "pfm" } }))}
                >
                  PFM Crown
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
                  onClick={() => setState((p) => ({ ...p, crown: { ...p.crown, tier: "cerec" } }))}
                >
                  Same-Day CEREC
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
                        {LAB_CROWN_OPTIONS[key].label}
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
                    Ceramic Crown (10 yrs warranty)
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
                    Zirconia Crown (10 yrs warranty)
                  </button>
                </div>
              )}
              {state.crown.tier !== "pfm" && state.crown.qty >= 4 && (
                <p className="gd-est-hint gd-est-hint-ok">
                  <Sparkles size={13} /> Multi-crown privilege eligible on 4+ crowns!
                </p>
              )}
            </>
          )}

          {id === "veneers" && (() => {
            const vp = getVeneerPricing(state.veneers.tier, state.veneers.qty);
            const sliderPct = ((vp.qty - 1) / 19) * 100;
            const zonePresets = [
              { n: 2, label: "2 Front" },
              { n: 4, label: "4 Smile" },
              { n: 6, label: "6 Upper" },
              { n: 8, label: "8 Full" },
              { n: 10, label: "10 Wide" },
              { n: 12, label: "12 Both" },
            ];
            return (
              <div className="gd-est-veneer-cfg">
                <div className="gd-est-veneer-grid" role="radiogroup" aria-label="Select veneer or bonding option">
                  {VENEER_TIER_ORDER.map((tierKey) => {
                    const opt = VENEER_OPTIONS[tierKey];
                    const active = state.veneers.tier === tierKey;
                    return (
                      <button
                        key={tierKey}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className={`gd-est-veneer-card${active ? " is-active" : ""}`}
                        onClick={() =>
                          setState((p) => ({ ...p, veneers: { ...p.veneers, tier: tierKey } }))
                        }
                      >
                        <div className="gd-est-veneer-card-top">
                          <strong>{opt.name}</strong>
                          {opt.mostChosen && (
                            <span className="gd-est-veneer-popular">Most Chosen</span>
                          )}
                        </div>
                        <span className="gd-est-veneer-tagline">{opt.tagline}</span>
                        <div className="gd-est-veneer-pills">
                          <span>
                            <Clock size={11} aria-hidden="true" /> {opt.turnaround}
                          </span>
                          <span>
                            <ShieldCheck size={11} aria-hidden="true" /> {opt.warranty}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="gd-est-veneer-slider-block">
                  <div className="gd-est-subrow gd-est-stepper-line">
                    <span className="gd-est-sublabel">
                      Number of teeth:{" "}
                      <span className="gd-est-teeth-pill">
                        {vp.qty} {vp.qty === 1 ? "Tooth" : "Teeth"}
                      </span>
                    </span>
                    <Stepper
                      label="veneers"
                      value={vp.qty}
                      min={1}
                      max={20}
                      onChange={(qty) =>
                        setState((p) => ({ ...p, veneers: { ...p.veneers, qty } }))
                      }
                    />
                  </div>

                  <div className="gd-ven-presets" role="group" aria-label="Quick smile presets">
                    {zonePresets.map((preset) => (
                      <button
                        key={preset.n}
                        type="button"
                        className={vp.qty === preset.n ? "active" : undefined}
                        onClick={() =>
                          setState((p) => ({ ...p, veneers: { ...p.veneers, qty: preset.n } }))
                        }
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <div className="gd-ven-range-wrap">
                    <input
                      type="range"
                      min={1}
                      max={20}
                      step={1}
                      value={vp.qty}
                      aria-label="Number of teeth slider"
                      className="gd-ven-range"
                      style={{
                        background: `linear-gradient(90deg, #ed741f 0%, #ed741f ${sliderPct}%, #d5dee8 ${sliderPct}%, #d5dee8 100%)`,
                      }}
                      onChange={(e) =>
                        setState((p) => ({
                          ...p,
                          veneers: { ...p.veneers, qty: Number(e.target.value) },
                        }))
                      }
                    />
                    <div className="gd-ven-range-ticks" aria-hidden="true">
                      {Array.from({ length: 20 }, (_, i) => (
                        <span key={i + 1} className={vp.qty === i + 1 ? "is-curr" : undefined}>
                          {i + 1}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {!vp.option.discountEligible ? (
                  <p className="gd-ven-tier-hint is-info">
                    <Info size={14} aria-hidden="true" />
                    <span>
                      10% &amp; 15% + FREE Custom Night Guard privileges apply exclusively to Emax
                      Porcelain Veneers (CEREC or Lab-Pressed).
                    </span>
                  </p>
                ) : vp.qty >= 6 ? (
                  <p className="gd-ven-tier-hint is-success">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>
                      Maximum Privilege Unlocked: <strong>15% OFF + FREE Custom Night Guard</strong>{" "}
                      — reveal estimate on the right!
                    </span>
                  </p>
                ) : vp.qty >= 4 ? (
                  <p className="gd-ven-tier-hint is-success">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>
                      <strong>10% Multi-Veneer Privilege Unlocked!</strong> Select 6+ teeth to
                      upgrade to 15% OFF + a FREE Custom Night Guard.
                    </span>
                  </p>
                ) : (
                  <p className="gd-ven-tier-hint is-amber">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>
                      Select <strong>4+ teeth</strong> on Emax veneers for 10% OFF, or{" "}
                      <strong>6+ teeth</strong> for 15% OFF + a FREE Custom Night Guard!
                    </span>
                  </p>
                )}
              </div>
            );
          })()}

          {id === "filling" && (
            <>
              <div className="gd-est-subrow gd-est-stepper-line">
                <span className="gd-est-sublabel">Number of teeth (up to 16):</span>
                <Stepper
                  label="fillings"
                  value={state.filling.qty}
                  min={1}
                  max={16}
                  onChange={(qty) => setState((p) => ({ ...p, filling: { ...p.filling, qty } }))}
                />
              </div>
              <div className="gd-est-seg gd-est-seg-3">
                <button
                  type="button"
                  className={state.filling.tier === "adult" ? "active" : undefined}
                  onClick={() =>
                    setState((p) => ({ ...p, filling: { ...p.filling, tier: "adult" } }))
                  }
                >
                  Adults
                </button>
                <button
                  type="button"
                  className={state.filling.tier === "kids" ? "active" : undefined}
                  onClick={() =>
                    setState((p) => ({ ...p, filling: { ...p.filling, tier: "kids" } }))
                  }
                >
                  Kids
                </button>
                <button
                  type="button"
                  className={state.filling.tier === "microscopic" ? "active" : undefined}
                  onClick={() =>
                    setState((p) => ({ ...p, filling: { ...p.filling, tier: "microscopic" } }))
                  }
                >
                  Microscopic
                </button>
              </div>
            </>
          )}

          {id === "implant" && (
            <>
              <div className="gd-est-subrow gd-est-stepper-line">
                <span className="gd-est-sublabel">Number of implants (1–10):</span>
                <Stepper
                  label="implants"
                  value={state.implant.qty}
                  min={1}
                  max={10}
                  onChange={(qty) => setState((p) => ({ ...p, implant: { ...p.implant, qty } }))}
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
                          {IMPLANT_BRANDS[k].label}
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
                          {IMPLANT_CROWNS[k].label}
                        </option>
                      )
                    )}
                  </select>
                </label>
              </div>
              <p className="gd-est-hint">
                Final estimate may vary if additional procedures are required (sinus lift, bone
                grafting, CT-guided implant, etc.). Contact{" "}
                <a href="tel:+919310207552">9310207552</a> for guidance.
              </p>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="gd-estimator" id="fee-estimator">
      <div className="gd-estimator-head">
        <div>
          <h3>Build your custom visit estimate</h3>
          <p>
            Choose up to {MAX_ESTIMATOR_SELECTIONS} treatments below to customize your plan and see
            your tailored 2026 fee summary on the right.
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
                  trackEvent("estimator_currency", { currency: code });
                }}
              >
                {CURRENCY_META[code].label}
              </button>
            ))}
          </div>
        )}
      </div>

      {limitNotice && (
        <div className="gd-est-limit-notice" role="status">
          {limitNotice}
        </div>
      )}

      {selected.length > 0 && (
        <div className="gd-est-mobile-bar" role="region" aria-label="Live estimate bar">
          <div className="gd-est-mobile-bar-info">
            <span className="gd-est-mobile-bar-meta">
              {selected.length}/{MAX_ESTIMATOR_SELECTIONS} selected
              {unlocked && totalSavings > 0 && (
                <em className="gd-est-mobile-save">Save {formatMoney(totalSavings, currency)}</em>
              )}
            </span>
            <strong>
              {unlocked
                ? formatMoneyRange(summary.finalMin, summary.finalMax, currency)
                : "Ready to calculate"}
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
                    note: `Estimator: ${summary.lines.map((i) => i.label).join(", ")}`.slice(0, 150),
                    source: "cost_estimator_mobile_bar",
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
      )}

      <div className="gd-estimator-grid">
        <div className="gd-est-groups">
          {/* 8 Advanced-Menu-Style Colored Header Cards (zero lock icons, zero left-side prices) */}
          <div className="gd-est-tile-grid" role="region" aria-label="Select treatments">
            {ESTIMATOR_CATALOG.map((item) => {
              const Icon = item.icon;
              const isSelected = selected.includes(item.id);
              const isActive = activeConfigId === item.id;
              const tag = getSelectedTag(item.id);

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCardClick(item.id)}
                  className={`gd-est-tile${isSelected ? " is-selected" : ""}${isActive ? " is-active" : ""}`}
                  style={{
                    borderColor: isSelected ? item.accent : item.border,
                  }}
                >
                  <div
                    className="gd-est-tile-head"
                    style={{
                      background: item.bg,
                      color: item.accent,
                      borderBottomColor: item.border,
                    }}
                  >
                    <span className="gd-est-tile-cat">
                      <Icon size={13} aria-hidden="true" />
                      <span>{item.category}</span>
                    </span>
                    <span
                      className={`gd-est-tile-mark${isSelected ? " is-checked" : ""}`}
                      style={isSelected ? { background: item.accent, borderColor: item.accent } : undefined}
                    >
                      {isSelected ? <Check size={11} /> : <Plus size={11} />}
                    </span>
                  </div>
                  <div className="gd-est-tile-body">
                    <strong>{item.title}</strong>
                    <small>{tag ?? item.subtitle}</small>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Single active configurator box right below grid (zero prices, zero shifting grid) */}
          {activeConfigId && renderConfigurator(activeConfigId)}

          {/* 9th Option: Custom Quote Banner */}
          <button
            type="button"
            className="gd-est-custom-banner"
            onClick={() => {
              setQuoteModalOpen(true);
              trackEvent("custom_quote_open", { location: "estimator_9th_card" });
            }}
          >
            <div>
              <span className="gd-est-group-pill">CUSTOM QUOTE</span>
              <strong>Need a Custom Quote?</strong>
              <p>
                Surgery, All-on-4 Implants, Bridges, Dentures, Kids Care &amp; Full-Mouth
                Rehabilitation.
              </p>
            </div>
            <span className="gd-est-custom-arrow">
              Request Quote <ArrowUpRight size={17} />
            </span>
          </button>
        </div>

        {/* Section-wise Summary Panel */}
        <aside
          ref={summaryRef}
          className="gd-estimator-summary gd-est-summary-v2"
          aria-label="Estimate summary"
        >
          <div className="gd-est-sum-top">
            <span className="eyebrow eyebrow-light">ESTIMATED CLINIC SUMMARY</span>
            {selected.length > 0 && (
              <button
                type="button"
                className="gd-est-clear-btn"
                onClick={() => {
                  setSelected([]);
                  setActiveConfigId(null);
                  setLimitNotice("");
                }}
              >
                Clear
              </button>
            )}
          </div>

          <div className="gd-est-meter-wrap">
            <div className="gd-est-meter" aria-hidden="true">
              {Array.from({ length: MAX_ESTIMATOR_SELECTIONS }, (_, i) => (
                <span key={i} className={i < selected.length ? "filled" : undefined} />
              ))}
            </div>
            <span className="gd-est-meter-label">
              {selected.length}/{MAX_ESTIMATOR_SELECTIONS} selected
            </span>
          </div>

          {!unlocked ? (
            <>
              <div className="gd-est-total-card gd-est-ready-card">
                <strong>
                  {selected.length === 0
                    ? "Your Custom Estimate"
                    : `${selected.length} Treatment${selected.length > 1 ? "s" : ""} Ready`}
                </strong>
                <p className="gd-est-ready-sub">
                  Enter your details once to view your section-wise 2026 calculation, savings, and
                  final estimate.
                </p>
              </div>

              <button
                type="button"
                className="button button-accent gd-est-unlock-btn"
                onClick={openUnlockModal}
              >
                Reveal My Exact Estimate <ArrowUpRight size={15} />
              </button>

              {selected.length > 0 && (
                <ul className="gd-est-line-list gd-est-line-list-v2">
                  {summary.lines.map((line) => (
                    <li key={line.id} className="gd-est-line-card">
                      <button
                        type="button"
                        className="gd-est-line-edit"
                        onClick={() => editItem(line.id)}
                      >
                        <strong>{line.label}</strong>
                        <small>
                          {line.detail.includes("₹")
                            ? "Selected — tap to edit options"
                            : line.detail}
                        </small>
                      </button>
                      <button
                        type="button"
                        className="gd-est-line-del"
                        aria-label={`Remove ${line.label}`}
                        onClick={() => removeItem(line.id)}
                      >
                        <X size={13} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <small className="gd-est-gate-note">
                <ShieldCheck size={12} aria-hidden="true" /> Verified email &amp; mobile · Zero spam
              </small>
            </>
          ) : (
            <>
              <div className="gd-est-total-card">
                <div className="gd-est-total-head">
                  <span>
                    {summary.lines.length === 0 ? "Starting Consultation" : "Estimated Total"}
                  </span>
                  {totalSavings > 0 && (
                    <span className="gd-est-save-chip">
                      <Sparkles size={11} /> Save {formatMoney(totalSavings, currency)}
                    </span>
                  )}
                </div>
                <strong className="gd-est-total-amount">
                  {formatMoneyRange(summary.finalMin, summary.finalMax, currency)}
                </strong>
                {(summary.showEmiNote || summary.showBracesPartPay) && (
                  <div className="gd-est-pay-pills">
                    {summary.showEmiNote && <span>✓ Credit card EMI available</span>}
                    {summary.showBracesPartPay && <span>✓ Stage-wise part-payments</span>}
                  </div>
                )}
              </div>

              <div className="gd-est-actions-v2">
                <button
                  type="button"
                  className="button button-accent gd-est-cta-main"
                  onClick={() =>
                    openBookingModal({
                      note: `Estimator: ${summary.lines.map((i) => i.label).join(", ")}`.slice(
                        0,
                        150
                      ),
                      source: "cost_estimator",
                    })
                  }
                >
                  Book Plan <ArrowUpRight size={15} />
                </button>
                <Link href="/fees" className="button gd-est-cta-sec">
                  Fee Guide
                </Link>
              </div>

              {summary.discounts.length > 0 && (
                <div className="gd-est-discounts">
                  {summary.discounts.map((d) => (
                    <div key={d.id} className="gd-est-combo-pill">
                      <Sparkles size={13} /> <span>{d.badge}</span>
                    </div>
                  ))}
                </div>
              )}

              <ul className="gd-est-line-list gd-est-line-list-v2">
                {summary.lines.length === 0 ? (
                  <li className="gd-est-consult-li gd-est-line-card">
                    <div>
                      <strong>General Consultation</strong>
                      <small>Select a treatment card to calculate your plan</small>
                    </div>
                    <span>{formatMoney(500, currency)}</span>
                  </li>
                ) : (
                  <>
                    {summary.lines.map((line) => (
                      <li key={line.id} className="gd-est-line-card">
                        <button
                          type="button"
                          className="gd-est-line-edit"
                          onClick={() => editItem(line.id)}
                          title="Tap to edit options"
                        >
                          <strong>{line.label}</strong>
                          <small>{line.detail}</small>
                          {line.bonusNote && (
                            <small className="gd-est-line-bonus">
                              <Sparkles size={11} aria-hidden="true" /> {line.bonusNote}
                            </small>
                          )}
                        </button>
                        <div className="gd-est-line-right">
                          <span>
                            {line.perPersonNote
                              ? formatMoney(line.min, currency)
                              : formatMoneyRange(line.min, line.max, currency)}
                          </span>
                          <button
                            type="button"
                            className="gd-est-line-del"
                            aria-label={`Remove ${line.label}`}
                            onClick={() => removeItem(line.id)}
                          >
                            <X size={13} />
                          </button>
                        </div>
                      </li>
                    ))}
                    <li className="gd-est-consult-li gd-est-line-card">
                      <div>
                        <strong>General Consultation</strong>
                        <small>{summary.consultationNote}</small>
                      </div>
                      {summary.consultationStatus === "waived" ? (
                        <span className="gd-est-waived">
                          <s>{formatMoney(500, currency)}</s> {formatMoney(0, currency)}
                        </span>
                      ) : (
                        <span>{formatMoney(summary.consultationFee, currency)}</span>
                      )}
                    </li>
                  </>
                )}
              </ul>

              <p className="gd-est-note-v2">
                Final written fee confirmed after exam &amp; X-ray.
                {currency !== "INR" && " Foreign currency values are approx."}
              </p>
            </>
          )}
        </aside>
      </div>

      {/* Quick Form Modal to Reveal Section-Wise Prices (portaled to body to avoid stacking traps) */}
      {gateModalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="gd-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gd-est-gate-modal-title"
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
              <h3 id="gd-est-gate-modal-title">Get Your Exact 2026 Fee Estimate</h3>
              <p>
                Enter your name, mobile number, and email to reveal your section-wise fee breakdown,
                combo savings, and final total instantly.
              </p>
            </div>

            <form onSubmit={handleUnlock} className="gd-est-modal-form" noValidate>
              <label className="gd-field">
                <span>Full Name *</span>
                <input
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Your full name *"
                  value={gateName}
                  onChange={(e) => setGateName(e.target.value)}
                />
              </label>

              <label className="gd-field">
                <span>Mobile / WhatsApp Number *</span>
                <div className="gd-phone-intl-wrap">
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
                    autoComplete="tel-national"
                    pattern={gateCountry === "+91" ? "[6-9][0-9]{9}" : undefined}
                    maxLength={countryCfg.maxDigits}
                    placeholder={
                      gateCountry === "+91" ? "10-digit mobile no. *" : `${countryCfg.placeholder} *`
                    }
                    value={gatePhone}
                    onChange={(e) => setGatePhone(normalizePhoneInput(gateCountry, e.target.value))}
                  />
                </div>
              </label>

              <label className="gd-field">
                <span>Email Address *</span>
                <input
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
                <ShieldCheck size={12} aria-hidden="true" /> Verified email &amp; 10-digit mobile ·
                Zero spam
              </span>
            </form>
          </div>
        </div>,
          document.body
        )}

      {quoteModalOpen && <CustomQuoteModal onClose={() => setQuoteModalOpen(false)} />}
    </div>
  );
}
