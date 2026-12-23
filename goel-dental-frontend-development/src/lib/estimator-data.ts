export type EstimatorCurrency = "INR" | "USD" | "GBP" | "AUD";

export const CURRENCY_META: Record<
  EstimatorCurrency,
  { symbol: string; label: string; rateFromInr: number; prefix: string }
> = {
  INR: { symbol: "₹", label: "₹ INR", rateFromInr: 1, prefix: "" },
  USD: { symbol: "$", label: "$ USD", rateFromInr: 1 / 84, prefix: "~" },
  GBP: { symbol: "£", label: "£ GBP", rateFromInr: 1 / 106, prefix: "~" },
  AUD: { symbol: "A$", label: "A$ AUD", rateFromInr: 1 / 55, prefix: "~" },
};

export function formatMoney(amountInr: number, currency: EstimatorCurrency): string {
  const meta = CURRENCY_META[currency];
  if (currency === "INR") {
    return `₹${Math.round(amountInr).toLocaleString("en-IN")}`;
  }
  const converted = Math.round(amountInr * meta.rateFromInr);
  return `${meta.prefix}${meta.symbol}${converted.toLocaleString("en-US")}`;
}

export function formatMoneyRange(
  minInr: number,
  maxInr: number,
  currency: EstimatorCurrency
): string {
  if (Math.round(minInr) === Math.round(maxInr)) {
    return formatMoney(minInr, currency);
  }
  return `${formatMoney(minInr, currency)} – ${formatMoney(maxInr, currency)}`;
}

export type EstimatorItemId =
  | "cleaning"
  | "whitening"
  | "braces"
  | "rct"
  | "crown"
  | "veneers"
  | "filling"
  | "implant";

export const MAX_ESTIMATOR_SELECTIONS = 4;
export const GENERAL_CONSULTATION_FEE = 500;
export const CONSULTATION_WAIVER_THRESHOLD = 2000;
export const EMI_THRESHOLD = 50000;

export interface CleaningState {
  tier: "ultrasonic" | "ems-gbt";
  gbtPeopleMode: "1" | "2" | "3+";
  gbtPeopleCount: number; // used when gbtPeopleMode === "3+" (min 3)
}

export interface WhiteningState {
  tier: "pola" | "dash" | "zoom";
}

export interface BracesState {
  tier: "metal" | "ceramic" | "novoalign" | "invisalign";
}

export interface RctState {
  tier: "rotary" | "microscopic";
  toothZone: "front" | "premolar" | "molar";
  microCase: "routine" | "retreat";
  qty: number;
}

export interface CrownState {
  tier: "pfm" | "lab-zirconia" | "cerec";
  labOption: "lab-5" | "lab-10" | "3m-5" | "3m-10" | "3m-20";
  cerecOption: "ceramic-10" | "zirconia-10";
  qty: number;
}

export type VeneerTier = "bonding" | "composite" | "cerec_emax" | "lab_emax";

export interface VeneerOptionMeta {
  key: VeneerTier;
  name: string;
  shortName: string;
  tagline: string;
  unitPrice: number;
  unitLabel: "tooth" | "veneer";
  turnaround: string;
  warranty: string;
  discountEligible: boolean;
  mostChosen?: boolean;
}

export const VENEER_OPTIONS: Record<VeneerTier, VeneerOptionMeta> = {
  bonding: {
    key: "bonding",
    name: "Chairside Dental Bonding",
    shortName: "Dental Bonding",
    tagline: "Minor chips & tiny gaps",
    unitPrice: 2500,
    unitLabel: "tooth",
    turnaround: "Same Day - 1 Visit",
    warranty: "3-Year Warranty",
    discountEligible: false,
  },
  composite: {
    key: "composite",
    name: "CAD/CAM Composite Veneer",
    shortName: "CAD/CAM Composite",
    tagline: "Milled resin block",
    unitPrice: 8000,
    unitLabel: "veneer",
    turnaround: "Same Day - 1 Visit",
    warranty: "5-Year Warranty",
    discountEligible: false,
  },
  cerec_emax: {
    key: "cerec_emax",
    name: "CEREC Same-Day Emax Ceramic Veneer",
    shortName: "CEREC Emax",
    tagline: "Ultra-thin lithium disilicate",
    unitPrice: 14000,
    unitLabel: "tooth",
    turnaround: "Same Day - 1 Visit",
    warranty: "10-Year Warranty",
    discountEligible: true,
    mostChosen: true,
  },
  lab_emax: {
    key: "lab_emax",
    name: "Emax Lab-Pressed Veneer",
    shortName: "Lab Emax Press",
    tagline: "Master ceramist layered",
    unitPrice: 18000,
    unitLabel: "tooth",
    turnaround: "4–5 Working Days",
    warranty: "10-Year Warranty",
    discountEligible: true,
  },
};

export const VENEER_TIER_ORDER: VeneerTier[] = [
  "bonding",
  "composite",
  "cerec_emax",
  "lab_emax",
];

export const FREE_NIGHT_GUARD_VALUE = 5000;

export function getVeneerPricing(tier: VeneerTier, qty: number) {
  const safeQty = Math.min(20, Math.max(1, Math.round(qty)));
  const option = VENEER_OPTIONS[tier];
  const subtotal = option.unitPrice * safeQty;
  const discountPct = !option.discountEligible
    ? 0
    : safeQty >= 6
      ? 15
      : safeQty >= 4
        ? 10
        : 0;
  const hasNightGuard = option.discountEligible && safeQty >= 6;
  const discountAmount = Math.round(subtotal * (discountPct / 100));
  const finalTotal = subtotal - discountAmount;

  return {
    option,
    qty: safeQty,
    subtotal,
    discountPct,
    discountAmount,
    hasNightGuard,
    finalTotal,
  };
}

export interface VeneersState {
  tier: VeneerTier;
  qty: number;
}

export interface FillingState {
  tier: "adult" | "kids" | "microscopic";
  qty: number;
}

export interface ImplantState {
  brand: "adin" | "alphabio" | "osstem" | "straumann" | "nobel";
  crown: "pfm" | "zirconia" | "tibase";
  qty: number;
}

export interface EstimatorState {
  cleaning: CleaningState;
  whitening: WhiteningState;
  braces: BracesState;
  rct: RctState;
  crown: CrownState;
  veneers: VeneersState;
  filling: FillingState;
  implant: ImplantState;
}

export const INITIAL_ESTIMATOR_STATE: EstimatorState = {
  cleaning: { tier: "ems-gbt", gbtPeopleMode: "1", gbtPeopleCount: 3 },
  whitening: { tier: "dash" },
  braces: { tier: "novoalign" },
  rct: { tier: "rotary", toothZone: "molar", microCase: "routine", qty: 1 },
  crown: { tier: "lab-zirconia", labOption: "lab-10", cerecOption: "zirconia-10", qty: 1 },
  veneers: { tier: "cerec_emax", qty: 4 },
  filling: { tier: "adult", qty: 1 },
  implant: { brand: "osstem", crown: "zirconia", qty: 1 },
};

export const LAB_CROWN_OPTIONS: Record<
  CrownState["labOption"],
  { label: string; warranty: string; price: number }
> = {
  "lab-5": { label: "Lab Zirconia / Ceramic (5 yrs warranty)", warranty: "5 Years", price: 8000 },
  "lab-10": { label: "Lab Zirconia / Ceramic (10 yrs warranty)", warranty: "10 Years", price: 10000 },
  "3m-5": { label: "3M™ Crown (5 yrs warranty)", warranty: "5 Years", price: 12000 },
  "3m-10": { label: "3M™ Crown (10 yrs warranty)", warranty: "10 Years", price: 13000 },
  "3m-20": { label: "3M™ Crown (20 yrs warranty)", warranty: "20 Years", price: 14000 },
};

export const IMPLANT_BRANDS: Record<
  ImplantState["brand"],
  { origin: string; label: string; price: number }
> = {
  adin: { origin: "Israel", label: "Adin (Israel)", price: 17000 },
  alphabio: { origin: "Israel", label: "Alpha Bio (Israel)", price: 25000 },
  osstem: { origin: "Korean", label: "Osstem / Dentium (Korean)", price: 35000 },
  straumann: { origin: "Swiss", label: "Straumann (Swiss)", price: 45000 },
  nobel: { origin: "German", label: "Nobel Biocare (German)", price: 45000 },
};

export const IMPLANT_CROWNS: Record<ImplantState["crown"], { label: string; price: number }> = {
  pfm: { label: "PFM Crown", price: 6500 },
  zirconia: { label: "Metal-Free (Zirconia / Ceramic)", price: 10000 },
  tibase: { label: "Tibase Digital Metal-Free Crown", price: 14000 },
};

export const BRACES_INCLUSIONS = {
  fixed: [
    "Specialist Consultation (worth ₹500)",
    "Full Mouth X-Ray / OPG (worth ₹500)",
    "Up to 2 Non-Surgical Extractions if required (worth ₹3,000)",
    "Pre & Post Ultrasonic Cleaning (worth ₹3,600)",
    "1 Set of Post-Braces Retainers (worth ₹3,500)",
  ],
  aligners: [
    "Specialist Consultation (worth ₹500)",
    "Full Mouth X-Ray / OPG (worth ₹500)",
    "3D Intraoral Smile Scan (worth ₹9,000)",
    "Up to 2 Non-Surgical Extractions if required (worth ₹3,000)",
    "Pre-Treatment Ultrasonic Cleaning (worth ₹1,800)",
    "Post-Treatment EMS GBT Advanced Cleaning (worth ₹8,000)",
    "1 Set of Post-Aligner Retainers (worth ₹3,500)",
  ],
};

export interface EstimatorLineItem {
  id: EstimatorItemId;
  label: string;
  detail: string;
  min: number;
  max: number;
  perPersonNote?: string;
  bonusNote?: string;
}

export interface DiscountItem {
  id: string;
  badge: string;
  amount: number;
}

export interface EstimatorSummary {
  lines: EstimatorLineItem[];
  rawMin: number;
  rawMax: number;
  consultationFee: number;
  consultationStatus: "included" | "waived" | "capped-scaling";
  consultationNote: string;
  discounts: DiscountItem[];
  teaserHints: string[];
  totalDiscount: number;
  finalMin: number;
  finalMax: number;
  showEmiNote: boolean;
  showBracesPartPay: boolean;
}

export function computeEstimatorSummary(
  selected: EstimatorItemId[],
  state: EstimatorState
): EstimatorSummary {
  const lines: EstimatorLineItem[] = [];
  const discounts: DiscountItem[] = [];
  const teaserHints: string[] = [];

  for (const id of selected) {
    if (id === "cleaning") {
      const c = state.cleaning;
      if (c.tier === "ultrasonic") {
        lines.push({
          id,
          label: "Ultrasonic Scaling & Polishing",
          detail: "Single visit · Full-mouth plaque & stain removal",
          min: 1800,
          max: 2500,
        });
      } else if (c.gbtPeopleMode === "1") {
        lines.push({
          id,
          label: "Swiss EMS GBT Airflow Cleaning",
          detail: "1 Person · Warm-water guided biofilm therapy",
          min: 8000,
          max: 8000,
        });
      } else if (c.gbtPeopleMode === "2") {
        lines.push({
          id,
          label: "Swiss EMS GBT Airflow Cleaning (Duo)",
          detail: "2 People · ₹7,000/person (Saving ₹2,000 total)",
          min: 14000,
          max: 14000,
        });
      } else {
        const n = Math.max(3, c.gbtPeopleCount);
        lines.push({
          id,
          label: `Swiss EMS GBT Airflow Cleaning (${n} People)`,
          detail: `₹6,500/person · Saving ₹1,500 per person`,
          min: 6500 * n,
          max: 6500 * n,
          perPersonNote: "₹6,500 / person",
        });
      }
    }

    if (id === "whitening") {
      const map = {
        pola: { label: "Pola Office Whitening", price: 6000 },
        dash: { label: "Philips Dash Whitening", price: 8000 },
        zoom: { label: "Philips Zoom! WhiteSpeed LED", price: 18000 },
      };
      const w = map[state.whitening.tier];
      lines.push({
        id,
        label: w.label,
        detail: "1 Visit · In-clinic LED teeth brightening",
        min: w.price,
        max: w.price,
      });
    }

    if (id === "braces") {
      const map = {
        metal: { label: "Metal Braces Package", min: 35000, max: 40000 },
        ceramic: { label: "Ceramic Braces Package", min: 45000, max: 50000 },
        novoalign: { label: "Novoalign Clear Aligners", min: 80000, max: 130000 },
        invisalign: { label: "Invisalign® Clear Aligners", min: 80000, max: 250000 },
      };
      const b = map[state.braces.tier];
      lines.push({
        id,
        label: b.label,
        detail:
          state.braces.tier === "invisalign"
            ? "Up to ₹2,50,000 · Includes 3D scan, EMS GBT & retainers"
            : state.braces.tier === "novoalign"
              ? "Includes 3D scan, EMS GBT, X-ray & retainers"
              : "Includes X-ray, pre/post scaling & retainers",
        min: b.min,
        max: b.max,
      });
    }

    if (id === "rct") {
      const r = state.rct;
      if (r.tier === "rotary") {
        const zonePrice =
          r.toothZone === "front" ? 4500 : r.toothZone === "premolar" ? 5500 : 6500;
        const zoneLabel =
          r.toothZone === "front"
            ? "Front Tooth"
            : r.toothZone === "premolar"
              ? "Premolar"
              : "Molar";
        lines.push({
          id,
          label: `Standard Rotary RCT (${r.qty}× ${zoneLabel})`,
          detail: "Includes digital RVG X-rays till final filling (crown extra)",
          min: zonePrice * r.qty,
          max: zonePrice * r.qty,
        });
      } else {
        const range =
          r.microCase === "routine" ? [8000, 10000] : [10000, 12000];
        const caseLabel =
          r.microCase === "routine" ? "Routine / Missed Canals" : "Broken File / Re-RCT";
        lines.push({
          id,
          label: `25× Microscopic RCT (${r.qty}× Tooth)`,
          detail: `${caseLabel} · Includes in-process RVG X-rays`,
          min: range[0] * r.qty,
          max: range[1] * r.qty,
        });
      }
    }

    if (id === "crown") {
      const cr = state.crown;
      let unitPrice = 6500;
      let label = `PFM Crown (${cr.qty}×)`;
      let detail = "Standard porcelain-fused-to-metal tooth cap";
      let eligibleForFivePercent = false;

      if (cr.tier === "lab-zirconia") {
        const opt = LAB_CROWN_OPTIONS[cr.labOption];
        unitPrice = opt.price;
        label = `${opt.label.split(" (")[0]} (${cr.qty}×)`;
        detail = `${opt.warranty} warranty`;
        eligibleForFivePercent = true;
      } else if (cr.tier === "cerec") {
        unitPrice = 14000;
        label = `Same-Day CEREC ${cr.cerecOption === "ceramic-10" ? "Ceramic" : "Zirconia"} Crown (${cr.qty}×)`;
        detail = "10 Years warranty · 1-visit CAD/CAM";
        eligibleForFivePercent = true;
      }

      const subtotal = unitPrice * cr.qty;
      lines.push({ id, label, detail, min: subtotal, max: subtotal });

      if (eligibleForFivePercent && cr.qty >= 4) {
        const off = Math.round(subtotal * 0.05);
        discounts.push({
          id: "multi-crown-5",
          badge: "5% Multi-Crown Privilege Applied!",
          amount: off,
        });
        teaserHints.push("5% Multi-Crown discount applicable (4+ teeth) — unlock to view final savings!");
      }
    }

    if (id === "veneers") {
      const v = state.veneers;
      const vp = getVeneerPricing(v.tier, v.qty);
      lines.push({
        id,
        label: `${vp.option.name} (${vp.qty}×)`,
        detail: `₹${vp.option.unitPrice.toLocaleString("en-IN")} / ${vp.option.unitLabel} · ${vp.option.turnaround} · ${vp.option.warranty}`,
        min: vp.subtotal,
        max: vp.subtotal,
        bonusNote: vp.hasNightGuard
          ? `Bonus: FREE Custom Night Guard (Worth ₹${FREE_NIGHT_GUARD_VALUE.toLocaleString("en-IN")})`
          : undefined,
      });

      if (vp.discountPct >= 15) {
        discounts.push({
          id: "multi-veneer-15",
          badge: "15% OFF + FREE Custom Night Guard (Worth ₹5,000)!",
          amount: vp.discountAmount,
        });
        teaserHints.push(
          "15% OFF + FREE Custom Night Guard unlocked (6+ Emax veneers)!"
        );
      } else if (vp.discountPct >= 10) {
        discounts.push({
          id: "multi-veneer-10",
          badge: "10% OFF Multi-Veneer Smile Privilege Applied!",
          amount: vp.discountAmount,
        });
        teaserHints.push(
          "10% Multi-Veneer Smile Makeover savings active (4–5 Emax teeth)!"
        );
      }
    }

    if (id === "filling") {
      const f = state.filling;
      const map = {
        adult: { label: "Routine Tooth Filling (Adults)", min: 1200, max: 2500 },
        kids: { label: "Routine Tooth Filling (Kids)", min: 1500, max: 2000 },
        microscopic: { label: "Microscopic Tooth Filling", min: 2500, max: 4000 },
      };
      const opt = map[f.tier];
      lines.push({
        id,
        label: `${opt.label} (${f.qty}×)`,
        detail: "Tooth-colored composite restoration",
        min: opt.min * f.qty,
        max: opt.max * f.qty,
      });
    }

    if (id === "implant") {
      const im = state.implant;
      const b = IMPLANT_BRANDS[im.brand];
      const cr = IMPLANT_CROWNS[im.crown];
      const unit = b.price + cr.price;
      lines.push({
        id,
        label: `${b.label} + ${cr.label} (${im.qty}×)`,
        detail: `Implant ₹${b.price.toLocaleString("en-IN")} + Crown ₹${cr.price.toLocaleString("en-IN")} per tooth`,
        min: unit * im.qty,
        max: unit * im.qty,
      });
    }
  }

  // Combo privileges (Cleaning + Whitening)
  const hasCleaning = selected.includes("cleaning");
  const hasWhitening = selected.includes("whitening");
  if (hasCleaning && hasWhitening) {
    if (state.cleaning.tier === "ems-gbt") {
      discounts.push({
        id: "combo-gbt-whitening",
        badge: "₹2,500 EMS GBT + Whitening Combo Privilege Applied!",
        amount: 2500,
      });
    } else {
      discounts.push({
        id: "combo-scaling-whitening",
        badge: "₹1,000 Scaling + Whitening Combo Privilege Applied!",
        amount: 1000,
      });
    }
  }

  const rawMin = lines.reduce((s, l) => s + l.min, 0);
  const rawMax = lines.reduce((s, l) => s + l.max, 0);
  const totalDiscount = discounts.reduce((s, d) => s + d.amount, 0);

  // Consultation Waiver Rule
  const isUltrasonicAlone =
    selected.length === 1 && selected[0] === "cleaning" && state.cleaning.tier === "ultrasonic";

  let consultationFee = GENERAL_CONSULTATION_FEE;
  let consultationStatus: EstimatorSummary["consultationStatus"] = "included";
  let consultationNote = "Pre-loaded General Consultation (waived automatically on care above ₹2,000).";

  if (selected.length === 0) {
    consultationFee = GENERAL_CONSULTATION_FEE;
    consultationStatus = "included";
  } else if (isUltrasonicAlone) {
    consultationFee = 200; // ₹1,800 + ₹200 = capped at ₹2,000 (saves ₹300 vs ₹500 consult)
    consultationStatus = "capped-scaling";
    consultationNote = "Ultrasonic Scaling + Consultation capped at ₹2,000 (saving ₹300)!";
  } else if (rawMin > CONSULTATION_WAIVER_THRESHOLD || rawMax > CONSULTATION_WAIVER_THRESHOLD) {
    consultationFee = 0;
    consultationStatus = "waived";
    consultationNote = "Waived on care above ₹2,000.";
  }

  const finalMin = isUltrasonicAlone
    ? 2000
    : Math.max(0, rawMin + consultationFee - totalDiscount);
  const finalMax = isUltrasonicAlone
    ? Math.max(2500, rawMax)
    : Math.max(0, rawMax + consultationFee - totalDiscount);

  const showEmiNote = finalMax > EMI_THRESHOLD;
  const showBracesPartPay =
    selected.includes("braces") &&
    (state.braces.tier === "metal" || state.braces.tier === "ceramic");

  return {
    lines,
    rawMin,
    rawMax,
    consultationFee,
    consultationStatus,
    consultationNote,
    discounts,
    teaserHints,
    totalDiscount,
    finalMin,
    finalMax,
    showEmiNote,
    showBracesPartPay,
  };
}

export function downloadPrivilegeVoucher(params: {
  title: string;
  referenceCode: string;
  patientName: string;
  patientPhone: string;
  summary: string;
  savingsLabel: string;
  validDays?: number;
}): void {
  const validDays = params.validDays ?? 15;
  const issued = new Date();
  const expires = new Date(issued.getTime() + validDays * 86_400_000);
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

  const esc = (s: string) =>
    s.replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c
    );

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="440" viewBox="0 0 840 440">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d3257"/>
      <stop offset="100%" stop-color="#071e35"/>
    </linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ed741f"/>
      <stop offset="100%" stop-color="#ffb879"/>
    </linearGradient>
  </defs>
  <rect width="840" height="440" rx="22" fill="url(#bg)"/>
  <rect x="0" y="0" width="840" height="10" fill="url(#bar)"/>
  <rect x="28" y="28" width="784" height="384" rx="16" fill="none" stroke="rgba(255,184,121,0.45)" stroke-dasharray="8 6" stroke-width="1.5"/>
  <text x="60" y="84" fill="#ffb879" font-family="Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="2">GOEL DENTAL · MALVIYA NAGAR, SOUTH DELHI</text>
  <text x="60" y="132" fill="#ffffff" font-family="Arial, sans-serif" font-size="30" font-weight="800">${esc(params.title)}</text>
  <rect x="60" y="156" width="380" height="46" rx="10" fill="#ed741f"/>
  <text x="80" y="185" fill="#ffffff" font-family="Arial, sans-serif" font-size="18" font-weight="800">${esc(params.savingsLabel)}</text>
  <text x="60" y="246" fill="#d7e3ee" font-family="Arial, sans-serif" font-size="16" font-weight="600">${esc(params.summary)}</text>
  <line x1="60" y1="280" x2="780" y2="280" stroke="rgba(255,255,255,0.2)"/>
  <text x="60" y="318" fill="#ffb879" font-family="Arial, sans-serif" font-size="12" font-weight="700">ISSUED TO</text>
  <text x="60" y="344" fill="#ffffff" font-family="Arial, sans-serif" font-size="16" font-weight="700">${esc(params.patientName)} (${esc(params.patientPhone)})</text>
  <text x="420" y="318" fill="#ffb879" font-family="Arial, sans-serif" font-size="12" font-weight="700">VOUCHER CODE</text>
  <text x="420" y="344" fill="#ffffff" font-family="monospace" font-size="18" font-weight="800">${esc(params.referenceCode)}</text>
  <text x="640" y="318" fill="#ffb879" font-family="Arial, sans-serif" font-size="12" font-weight="700">VALID UNTIL</text>
  <text x="640" y="344" fill="#ffffff" font-family="Arial, sans-serif" font-size="16" font-weight="700">${esc(fmt(expires))}</text>
  <text x="60" y="390" fill="#a8b9cb" font-family="Arial, sans-serif" font-size="12">Issued ${esc(fmt(issued))} · Present at reception: 14/185-186 Main Shivalik Road, Malviya Nagar · Call +91 93102 07552</text>
</svg>`;

  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Goel-Dental-Voucher-${params.referenceCode}.svg`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
