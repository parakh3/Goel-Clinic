"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Unlock,
  X,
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

interface ItemMeta {
  id: EstimatorItemId;
  num: string;
  title: string;
  subtitle: string;
}

const ESTIMATOR_CATALOG: ItemMeta[] = [
  {
    id: "cleaning",
    num: "01",
    title: "Teeth Cleaning",
    subtitle: "Ultrasonic Scaling or Swiss EMS GBT Airflow",
  },
  {
    id: "whitening",
    num: "02",
    title: "Teeth Whitening",
    subtitle: "Pola Office · Philips Dash · Zoom! WhiteSpeed LED",
  },
  {
    id: "braces",
    num: "03",
    title: "Clear Aligners / Dental Braces",
    subtitle: "Metal · Ceramic · Novoalign · Invisalign®",
  },
  {
    id: "rct",
    num: "04",
    title: "Root Canal Treatment (RCT)",
    subtitle: "Standard Rotary or 25× Microscopic · up to 20 teeth",
  },
  {
    id: "crown",
    num: "05",
    title: "Dental Crown / Tooth Cap",
    subtitle: "PFM · Lab Zirconia / 3M™ · Same-Day CEREC",
  },
  {
    id: "veneers",
    num: "06",
    title: "Porcelain / CAD/CAM Veneers & Bonding",
    subtitle: "Composite or E.max Porcelain · multi-tooth smile makeover",
  },
  {
    id: "filling",
    num: "07",
    title: "Tooth-Colored Filling",
    subtitle: "Adults · Kids · Microscopic composite fillings",
  },
  {
    id: "implant",
    num: "08",
    title: "Dental Implant + Implant Crown",
    subtitle: "Israel · Korean · Swiss · German + Crown choice",
  },
];

export function SmileCostEstimator() {
  const [selected, setSelected] = useState<EstimatorItemId[]>([]);
  const [expandedId, setExpandedId] = useState<EstimatorItemId | null>(null);
  const [state, setState] = useState<EstimatorState>(INITIAL_ESTIMATOR_STATE);
  const [currency, setCurrency] = useState<EstimatorCurrency>("INR");
  const [limitNotice, setLimitNotice] = useState("");
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  // Unlock popup modal state
  const storedUnlocked = useSyncExternalStore(
    subscribeUnlock,
    getUnlockSnapshot,
    getServerUnlockSnapshot
  );
  const [localUnlocked, setLocalUnlocked] = useState(false);
  const unlocked = storedUnlocked || localUnlocked;
  const [gateModalOpen, setGateModalOpen] = useState(false);
  const [pendingItemId, setPendingItemId] = useState<EstimatorItemId | null>(null);
  const [gateName, setGateName] = useState("");
  const [gateCountry, setGateCountry] = useState("+91");
  const [gatePhone, setGatePhone] = useState("");
  const [gateEmail, setGateEmail] = useState("");
  const [gateError, setGateError] = useState("");
  const [gateBusy, setGateBusy] = useState(false);
  const loadedAtRef = useRef<number>(0);

  const { openBookingModal } = useBookingModal();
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

  const openUnlockModal = (itemId: EstimatorItemId | null = null) => {
    setPendingItemId(itemId);
    setGateError("");
    setGateModalOpen(true);
    trackEvent("estimator_gate_open", { trigger_item: itemId ?? "summary_button" });
  };

  const toggleItem = (id: EstimatorItemId) => {
    if (!unlocked) {
      openUnlockModal(id);
      return;
    }
    setLimitNotice("");
    setSelected((prev) => {
      if (prev.includes(id)) {
        if (expandedId === id) setExpandedId(null);
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= MAX_ESTIMATOR_SELECTIONS) {
        setLimitNotice(
          `You can combine up to ${MAX_ESTIMATOR_SELECTIONS} treatments per estimate. Use "Need a Custom Quote?" below for full-mouth plans.`
        );
        return prev;
      }
      setExpandedId(id);
      trackEvent("estimator_toggle", { item: id });
      return [...prev, id];
    });
  };

  const handleRowExpand = (id: EstimatorItemId) => {
    if (!unlocked) {
      openUnlockModal(id);
      return;
    }
    setLimitNotice("");
    if (!selected.includes(id)) {
      if (selected.length >= MAX_ESTIMATOR_SELECTIONS) {
        setLimitNotice(
          `You can combine up to ${MAX_ESTIMATOR_SELECTIONS} treatments per estimate. Use "Need a Custom Quote?" below for full-mouth plans.`
        );
        return;
      }
      setSelected((prev) => [...prev, id]);
      setExpandedId(id);
      trackEvent("estimator_toggle", { item: id });
      return;
    }
    setExpandedId((prev) => (prev === id ? null : id));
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
    setExpandedId("cleaning");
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

  const removeItem = (id: EstimatorItemId) => {
    setLimitNotice("");
    setSelected((prev) => prev.filter((x) => x !== id));
    if (expandedId === id) setExpandedId(null);
  };

  const editItem = (id: EstimatorItemId) => {
    setExpandedId(id);
    const el = document.getElementById(`gd-est-card-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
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
      const targetMeta = ESTIMATOR_CATALOG.find((c) => c.id === pendingItemId);

      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "estimator_unlock",
          name: trimmedName,
          countryCode: gateCountry,
          mobile: phoneCheck.digits,
          email: trimmedEmail,
          treatment: targetMeta ? `Fee Estimator — ${targetMeta.title}` : "2026 Fee Estimator Unlock",
          message: `Unlocked 2026 Fee Estimator${targetMeta ? ` (clicked ${targetMeta.title})` : ""}`,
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
        // Ignore storage access errors
      }

      // Seamlessly select and expand whichever treatment the user clicked
      if (pendingItemId) {
        setSelected((prev) =>
          prev.includes(pendingItemId) || prev.length >= MAX_ESTIMATOR_SELECTIONS
            ? prev
            : [...prev, pendingItemId]
        );
        setExpandedId(pendingItemId);
        setPendingItemId(null);
      }

      trackEvent("estimator_unlock", { trigger_item: pendingItemId ?? "summary_button" });
    } catch {
      setGateError("Could not verify details right now. Please try again.");
    } finally {
      setGateBusy(false);
    }
  };

  const getHeaderPrice = (id: EstimatorItemId): string => {
    if (id === "cleaning") {
      if (state.cleaning.tier === "ultrasonic") return formatMoneyRange(1800, 2500, currency);
      if (state.cleaning.gbtPeopleMode === "3+") return `${formatMoney(6500, currency)} / person`;
      if (state.cleaning.gbtPeopleMode === "2") return formatMoney(14000, currency);
      return formatMoney(8000, currency);
    }
    if (id === "whitening") {
      return formatMoney(
        state.whitening.tier === "pola" ? 6000 : state.whitening.tier === "dash" ? 8000 : 18000,
        currency
      );
    }
    if (id === "braces") {
      if (state.braces.tier === "metal") return formatMoneyRange(35000, 40000, currency);
      if (state.braces.tier === "ceramic") return formatMoneyRange(45000, 50000, currency);
      if (state.braces.tier === "novoalign") return formatMoneyRange(80000, 130000, currency);
      return `Up to ${formatMoney(250000, currency)}`;
    }
    if (id === "rct") {
      if (state.rct.tier === "rotary") {
        const zp =
          state.rct.toothZone === "front" ? 4500 : state.rct.toothZone === "premolar" ? 5500 : 6500;
        return formatMoney(zp * state.rct.qty, currency);
      }
      const [lo, hi] = state.rct.microCase === "routine" ? [8000, 10000] : [10000, 12000];
      return formatMoneyRange(lo * state.rct.qty, hi * state.rct.qty, currency);
    }
    if (id === "crown") {
      const cr = state.crown;
      const unit =
        cr.tier === "pfm"
          ? 6500
          : cr.tier === "lab-zirconia"
            ? LAB_CROWN_OPTIONS[cr.labOption].price
            : 14000;
      return formatMoney(unit * cr.qty, currency);
    }
    if (id === "veneers") {
      const [lo, hi] = state.veneers.tier === "composite" ? [8000, 8000] : [14000, 18000];
      return formatMoneyRange(lo * state.veneers.qty, hi * state.veneers.qty, currency);
    }
    if (id === "filling") {
      const map = {
        adult: [1200, 2500],
        kids: [1500, 2000],
        microscopic: [2500, 4000],
      };
      const [lo, hi] = map[state.filling.tier];
      return formatMoneyRange(lo * state.filling.qty, hi * state.filling.qty, currency);
    }
    // implant
    const unit = IMPLANT_BRANDS[state.implant.brand].price + IMPLANT_CROWNS[state.implant.crown].price;
    return formatMoney(unit * state.implant.qty, currency);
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
      return state.rct.tier === "rotary"
        ? `Rotary · ${state.rct.qty} ${state.rct.qty > 1 ? "teeth" : "tooth"}`
        : `Microscopic · ${state.rct.qty} ${state.rct.qty > 1 ? "teeth" : "tooth"}`;
    }
    if (id === "crown") {
      return `${state.crown.tier === "pfm" ? "PFM" : state.crown.tier === "cerec" ? "CEREC" : "Lab/3M"} · ${state.crown.qty} ${state.crown.qty > 1 ? "crowns" : "crown"}`;
    }
    if (id === "veneers") {
      return `${state.veneers.tier === "composite" ? "Composite" : "E.max"} · ${state.veneers.qty} ${state.veneers.qty > 1 ? "teeth" : "tooth"}`;
    }
    if (id === "filling") {
      return `${state.filling.tier} · ${state.filling.qty} ${state.filling.qty > 1 ? "teeth" : "tooth"}`;
    }
    return `${IMPLANT_BRANDS[state.implant.brand].origin} · ${state.implant.qty} implant${state.implant.qty > 1 ? "s" : ""}`;
  };

  const renderPanelBody = (id: EstimatorItemId) => {
    if (id === "cleaning") {
      return (
        <div className="gd-est-subpanel">
          <div className="gd-est-seg gd-est-seg-2">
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
      );
    }

    if (id === "whitening") {
      return (
        <div className="gd-est-subpanel">
          <div className="gd-est-seg gd-est-seg-3">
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

          {!selected.includes("cleaning") && (
            <div className="gd-est-upsell">
              <span>Pair with cleaning for instant combo savings:</span>
              <div className="gd-est-upsell-btns">
                <button type="button" onClick={() => addCleaningQuick("ultrasonic")}>
                  + Ultrasonic Scaling (Save {formatMoney(1000, currency)})
                </button>
                <button type="button" onClick={() => addCleaningQuick("ems-gbt")}>
                  + EMS GBT (Save {formatMoney(2500, currency)})
                </button>
              </div>
            </div>
          )}
        </div>
      );
    }

    if (id === "braces") {
      return (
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
      );
    }

    if (id === "rct") {
      return (
        <div className="gd-est-subpanel">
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
              Standard Rotary
            </button>
            <button
              type="button"
              className={state.rct.tier === "microscopic" ? "active" : undefined}
              onClick={() => setState((p) => ({ ...p, rct: { ...p.rct, tier: "microscopic" } }))}
            >
              25× Microscopic
            </button>
          </div>

          {state.rct.tier === "rotary" ? (
            <div className="gd-est-seg gd-est-seg-3">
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
                  onClick={() => setState((p) => ({ ...p, rct: { ...p.rct, toothZone: zone } }))}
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
      );
    }

    if (id === "crown") {
      return (
        <div className="gd-est-subpanel">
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
              onClick={() => setState((p) => ({ ...p, crown: { ...p.crown, tier: "cerec" } }))}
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
              <Sparkles size={13} /> 5% multi-crown discount applied on 4+ crowns!
            </p>
          )}
        </div>
      );
    }

    if (id === "veneers") {
      return (
        <div className="gd-est-subpanel">
          <div className="gd-est-subrow gd-est-stepper-line">
            <span className="gd-est-sublabel">Number of teeth (up to 20):</span>
            <Stepper
              label="veneers"
              value={state.veneers.qty}
              min={1}
              max={20}
              onChange={(qty) => setState((p) => ({ ...p, veneers: { ...p.veneers, qty } }))}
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
              onClick={() => setState((p) => ({ ...p, veneers: { ...p.veneers, tier: "emax" } }))}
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
      );
    }

    if (id === "filling") {
      return (
        <div className="gd-est-subpanel">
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
              onClick={() => setState((p) => ({ ...p, filling: { ...p.filling, tier: "adult" } }))}
            >
              Adults ({formatMoneyRange(1200, 2500, currency)})
            </button>
            <button
              type="button"
              className={state.filling.tier === "kids" ? "active" : undefined}
              onClick={() => setState((p) => ({ ...p, filling: { ...p.filling, tier: "kids" } }))}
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
      );
    }

    return (
      <div className="gd-est-subpanel">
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
              {(Object.keys(IMPLANT_BRANDS) as Array<keyof typeof IMPLANT_BRANDS>).map((k) => (
                <option key={k} value={k}>
                  {IMPLANT_BRANDS[k].label} — {formatMoney(IMPLANT_BRANDS[k].price, currency)}
                </option>
              ))}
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
              {(Object.keys(IMPLANT_CROWNS) as Array<keyof typeof IMPLANT_CROWNS>).map((k) => (
                <option key={k} value={k}>
                  {IMPLANT_CROWNS[k].label} — {formatMoney(IMPLANT_CROWNS[k].price, currency)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="gd-est-hint">
          Price indicated may vary depending on additional procedure if required (sinus lift, bone
          grafting, CT-guided implant, etc.). Contact <a href="tel:+919310207552">9310207552</a> for
          proper guidance.
        </p>
      </div>
    );
  };

  return (
    <div className="gd-estimator" id="fee-estimator">
      <div className="gd-estimator-head">
        <div>
          <h3>Build your custom visit estimate</h3>
          <p>
            {unlocked
              ? `Select up to ${MAX_ESTIMATOR_SELECTIONS} treatments — tap any card to customize options and view live 2026 fees.`
              : "Tap any treatment below to fill a quick form and unlock exact 2026 prices & combo privileges."}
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

      {unlocked && selected.length > 0 && (
        <div className="gd-est-mobile-bar" role="region" aria-label="Live estimate bar">
          <div className="gd-est-mobile-bar-info">
            <span className="gd-est-mobile-bar-meta">
              {selected.length}/{MAX_ESTIMATOR_SELECTIONS} selected
              {totalSavings > 0 && (
                <em className="gd-est-mobile-save">Save {formatMoney(totalSavings, currency)}</em>
              )}
            </span>
            <strong>{formatMoneyRange(summary.finalMin, summary.finalMax, currency)}</strong>
          </div>
          <div className="gd-est-mobile-bar-actions">
            <button
              type="button"
              className="gd-est-mb-ghost"
              onClick={() => summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              Details ↓
            </button>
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
          </div>
        </div>
      )}

      <div className="gd-estimator-grid">
        <div className="gd-est-groups">
          {/* Single clean collapsible accordion list (no Group A / B clutter, zero prices when locked) */}
          <div className="gd-est-cards" role="region" aria-label="Treatment options">
            {ESTIMATOR_CATALOG.map((item) => {
              const isSelected = selected.includes(item.id);
              const isExpanded = unlocked && expandedId === item.id;
              const tag = unlocked ? getSelectedTag(item.id) : null;

              return (
                <div
                  key={item.id}
                  id={`gd-est-card-${item.id}`}
                  className={`gd-est-card${isSelected ? " is-selected" : ""}${isExpanded ? " is-expanded" : ""}`}
                >
                  <div className="gd-est-card-row">
                    <button
                      type="button"
                      className="gd-est-check-btn"
                      aria-label={
                        !unlocked
                          ? `Unlock form to select ${item.title}`
                          : isSelected
                            ? `Deselect ${item.title}`
                            : `Select ${item.title}`
                      }
                      aria-pressed={isSelected}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span className="gd-est-check">
                        {unlocked ? (
                          isSelected ? (
                            <Check size={13} />
                          ) : null
                        ) : (
                          <Lock size={11} />
                        )}
                      </span>
                    </button>

                    <button
                      type="button"
                      className="gd-est-row-main"
                      aria-expanded={isExpanded}
                      onClick={() => handleRowExpand(item.id)}
                    >
                      <span className="gd-est-card-title">
                        <strong>
                          <span className="gd-est-num">{item.num}</span> {item.title}
                        </strong>
                        <small>{tag ? tag : item.subtitle}</small>
                      </span>

                      <span className="gd-est-row-right">
                        {unlocked ? (
                          <span className="gd-est-card-price">{getHeaderPrice(item.id)}</span>
                        ) : (
                          <span className="gd-est-lock-pill">
                            <Lock size={11} aria-hidden="true" /> Unlock
                          </span>
                        )}
                        <ChevronDown
                          size={16}
                          className={`gd-est-chevron${isExpanded ? " rotated" : ""}`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </div>

                  {isExpanded && renderPanelBody(item.id)}
                </div>
              );
            })}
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
              <span className="gd-est-group-pill">CUSTOM QUOTE</span>
              <strong>Need a Custom Quote?</strong>
              <p>Surgery, All-on-4 Implants, Bridges, Dentures, Kids Care &amp; Full-Mouth Rehabilitation.</p>
            </div>
            <span className="gd-est-custom-arrow">
              Request Quote <ArrowUpRight size={17} />
            </span>
          </button>
        </div>

        {/* Interactive Sticky Summary Panel — compact, above-the-fold, zero dock overlap */}
        <aside ref={summaryRef} className="gd-estimator-summary gd-est-summary-v2" aria-label="Estimate summary">
          <div className="gd-est-sum-top">
            <span className="eyebrow eyebrow-light">
              {unlocked ? <Unlock size={12} /> : <Lock size={12} />} ESTIMATED CLINIC SUMMARY
            </span>
            {unlocked && selected.length > 0 && (
              <button
                type="button"
                className="gd-est-clear-btn"
                onClick={() => {
                  setSelected([]);
                  setExpandedId(null);
                  setLimitNotice("");
                }}
              >
                Clear
              </button>
            )}
          </div>

          {!unlocked ? (
            <div className="gd-est-locked-panel">
              <h4>Unlock 2026 Fee Calculator</h4>
              <p>
                Fill in your quick details once to select treatments, view exact 2026 fees, and unlock
                automatic combo savings.
              </p>
              <ul className="gd-est-locked-perks">
                <li>
                  <CheckCircle2 size={14} aria-hidden="true" /> Live price breakdown for 8 core treatments
                </li>
                <li>
                  <CheckCircle2 size={14} aria-hidden="true" /> Automatic combo &amp; multi-tooth savings
                </li>
                <li>
                  <CheckCircle2 size={14} aria-hidden="true" /> Consultation waiver eligibility check
                </li>
              </ul>
              <button
                type="button"
                className="button button-accent gd-est-unlock-btn"
                onClick={() => openUnlockModal(null)}
              >
                <Unlock size={15} /> Unlock Prices &amp; Start
              </button>
              <small className="gd-est-gate-note">
                <ShieldCheck size={12} aria-hidden="true" /> Verified email &amp; mobile · Zero spam
              </small>
            </div>
          ) : (
            <>
              {/* 4-Slot Interactive Progress Meter */}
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

              {/* Elevated Total + Total Savings Card pinned near top */}
              <div className="gd-est-total-card">
                <div className="gd-est-total-head">
                  <span>{summary.lines.length === 0 ? "Starting Consultation" : "Estimated Total"}</span>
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

              {/* Compact Side-by-Side CTAs always visible above the floating dock */}
              <div className="gd-est-actions-v2">
                <button
                  type="button"
                  className="button button-accent gd-est-cta-main"
                  onClick={() =>
                    openBookingModal({
                      note: `Estimator: ${summary.lines.map((i) => i.label).join(", ")}`.slice(0, 150),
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

              {/* Active Combo / Discount Badges */}
              {summary.discounts.length > 0 && (
                <div className="gd-est-discounts">
                  {summary.discounts.map((d) => (
                    <div key={d.id} className="gd-est-combo-pill">
                      <Sparkles size={13} /> <span>{d.badge}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Compact Interactive Breakdown (click to edit, × to remove) */}
              <ul className="gd-est-line-list gd-est-line-list-v2">
                {summary.lines.length === 0 ? (
                  <li className="gd-est-consult-li">
                    <div>
                      <strong>General Consultation</strong>
                      <small>Tap any treatment on the left to build your plan</small>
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

      {/* Friendly Unlock Gate Popup Modal */}
      {gateModalOpen && (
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
              aria-label="Close unlock form"
              onClick={() => setGateModalOpen(false)}
            >
              <X size={18} />
            </button>

            <div className="gd-est-gate-modal-head">
              <span className="gd-est-gate-icon" aria-hidden="true">
                <Lock size={19} />
              </span>
              <h3 id="gd-est-gate-modal-title">Please Fill the Form to View Prices</h3>
              <p>
                Enter your name, mobile number, and email once to unlock all 2026 treatment prices,
                select options, and see your personalized estimate.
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
                    <Loader2 size={16} className="gd-spin" /> Verifying...
                  </>
                ) : (
                  <>
                    <Unlock size={16} /> Unlock Prices &amp; Start Estimating
                  </>
                )}
              </button>

              <span className="gd-quickcall-trust">
                <ShieldCheck size={12} aria-hidden="true" /> Verified email &amp; 10-digit mobile · Zero spam
              </span>
            </form>
          </div>
        </div>
      )}

      {quoteModalOpen && <CustomQuoteModal onClose={() => setQuoteModalOpen(false)} />}
    </div>
  );
}
