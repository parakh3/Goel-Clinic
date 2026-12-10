"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, Check, Sparkles } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { useBookingModal } from "@/components/forms/booking-provider";

interface EstimatorOption {
  id: string;
  label: string;
  tag: string;
  minInr: number;
  maxInr: number;
  visits: string;
  abroadUsd: number;
  href: string;
}

const ESTIMATOR_ITEMS: EstimatorOption[] = [
  {
    id: "ems-gbt",
    label: "Swiss EMS GBT Airflow Cleaning",
    tag: "Preventive",
    minInr: 3500,
    maxInr: 4500,
    visits: "1 Visit (45m)",
    abroadUsd: 250,
    href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
  },
  {
    id: "zoom-whitening",
    label: "Philips Zoom! WhiteSpeed Whitening",
    tag: "Cosmetic",
    minInr: 18000,
    maxInr: 18000,
    visits: "1 Visit (60m)",
    abroadUsd: 650,
    href: "/treatments/teeth-whitening",
  },
  {
    id: "micro-rct",
    label: "Microscopic Root Canal (25×)",
    tag: "Endodontics",
    minInr: 8500,
    maxInr: 8500,
    visits: "1 Visit (60m)",
    abroadUsd: 1200,
    href: "/advanced-dentistry/microscopic-root-canal",
  },
  {
    id: "cerec-crown",
    label: "Same-Day CEREC Ceramic Crown",
    tag: "CAD/CAM",
    minInr: 12000,
    maxInr: 14000,
    visits: "1 Visit (90m)",
    abroadUsd: 1500,
    href: "/advanced-dentistry/same-day-cad-cam-crown",
  },
  {
    id: "implant-nobel",
    label: "Dental Implant + Ceramic Crown",
    tag: "Implantology",
    minInr: 25500,
    maxInr: 62000,
    visits: "2 Stages",
    abroadUsd: 4200,
    href: "/treatments/dental-implants",
  },
  {
    id: "dental-bonding",
    label: "Composite Dental Bonding (per tooth)",
    tag: "Cosmetic",
    minInr: 2500,
    maxInr: 2500,
    visits: "1 Visit (45m)",
    abroadUsd: 450,
    href: "/treatments/dental-bonding",
  },
  {
    id: "emax-veneer",
    label: "E.max / CAD/CAM Veneer (per tooth)",
    tag: "Smile Design",
    minInr: 8000,
    maxInr: 14000,
    visits: "1–2 Visits",
    abroadUsd: 1600,
    href: "/treatments/dental-veneers",
  },
];

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function SmileCostEstimator() {
  const [selected, setSelected] = useState<string[]>(["ems-gbt", "zoom-whitening"]);
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const { openBookingModal } = useBookingModal();

  const toggleItem = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    trackEvent("estimator_toggle", { item: id });
  };

  const activeItems = ESTIMATOR_ITEMS.filter((item) => selected.includes(item.id));
  const rawMin = activeItems.reduce((sum, i) => sum + i.minInr, 0);
  const rawMax = activeItems.reduce((sum, i) => sum + i.maxInr, 0);
  const abroadTotal = activeItems.reduce((sum, i) => sum + i.abroadUsd, 0);

  // Automatic Hygiene + Whitening Combo savings preview
  const hasWhiteningCombo =
    selected.includes("ems-gbt") && selected.includes("zoom-whitening");
  const comboDiscount = hasWhiteningCombo ? 2500 : 0;

  const finalMin = Math.max(0, rawMin - comboDiscount);
  const finalMax = Math.max(0, rawMax - comboDiscount);

  return (
    <div className="gd-estimator" id="fee-estimator">
      <div className="gd-estimator-head">
        <div>
          <span className="eyebrow">
            <Calculator size={14} /> INTERACTIVE 2026 PLAN &amp; FEE ESTIMATOR
          </span>
          <h3>Build your custom visit estimate</h3>
          <p>Select one or more procedures to preview published clinic fees and combo privileges.</p>
        </div>
        <div className="gd-currency-toggle" role="group" aria-label="Currency toggle">
          <button
            type="button"
            className={currency === "INR" ? "active" : undefined}
            onClick={() => setCurrency("INR")}
          >
            ₹ INR
          </button>
          <button
            type="button"
            className={currency === "USD" ? "active" : undefined}
            onClick={() => setCurrency("USD")}
          >
            $ US$
          </button>
        </div>
      </div>

      <div className="gd-estimator-grid">
        <div className="gd-estimator-list">
          {ESTIMATOR_ITEMS.map((item) => {
            const isChecked = selected.includes(item.id);
            return (
              <button
                type="button"
                key={item.id}
                aria-pressed={isChecked}
                onClick={() => toggleItem(item.id)}
                className={`gd-estimator-item${isChecked ? " selected" : ""}`}
              >
                <span className="gd-est-check">{isChecked ? <Check size={14} /> : null}</span>
                <span className="gd-est-info">
                  <strong>{item.label}</strong>
                  <small>
                    {item.tag} · {item.visits}
                  </small>
                </span>
                <span className="gd-est-price">
                  {currency === "INR"
                    ? item.minInr === item.maxInr
                      ? formatInr(item.minInr)
                      : `${formatInr(item.minInr)}–${formatInr(item.maxInr)}`
                    : `~$${Math.round(item.minInr / 84)}`}
                </span>
              </button>
            );
          })}
        </div>

        <aside className="gd-estimator-summary">
          <span className="eyebrow eyebrow-light">ESTIMATED CLINIC SUMMARY</span>
          {activeItems.length === 0 ? (
            <p className="gd-est-empty">Select treatments on the left to calculate your visit estimate.</p>
          ) : (
            <>
              <div className="gd-est-total">
                <span>Estimated Total ({activeItems.length} selected)</span>
                <strong>
                  {currency === "INR"
                    ? finalMin === finalMax
                      ? formatInr(finalMin)
                      : `${formatInr(finalMin)} – ${formatInr(finalMax)}`
                    : `~$${Math.round(finalMin / 84)} – $${Math.round(finalMax / 84)}`}
                </strong>
              </div>

              {hasWhiteningCombo && (
                <div className="gd-est-combo-pill">
                  <Sparkles size={14} /> Includes ₹2,500 EMS GBT + Whitening Combo Privilege!
                </div>
              )}

              <div className="gd-est-compare">
                <span>Typical US/UK/AU equivalent:</span>
                <strong>~${abroadTotal.toLocaleString("en-US")} USD</strong>
              </div>

              <p className="gd-est-note">
                Exact written fee is confirmed after specialist examination &amp; X-ray. Credit card EMI available.
              </p>

              <div className="gd-est-actions">
                <button
                  type="button"
                  className="button button-accent"
                  onClick={() =>
                    openBookingModal({
                      note: `Estimator: ${activeItems.map((i) => i.label).join(", ")}`.slice(0, 150),
                      source: "cost_estimator",
                    })
                  }
                >
                  Book With This Plan <ArrowUpRight size={16} />
                </button>
                <Link href="/fees" className="button button-light">
                  Unlock Full Fee Sheet
                </Link>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

