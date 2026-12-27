"use client";

import { useCallback, useRef, useState } from "react";
import {
  BadgeIndianRupee,
  Clock3,
  FileCheck2,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ConcernCard {
  id: string;
  pillLabel: string;
  concernTitle: string;
  solutionTitle: string;
  microCopy: string;
  iconKey: "pricing" | "continuity" | "comfort" | "speed" | "hygiene" | "records";
}

const ICONS: Record<ConcernCard["iconKey"], LucideIcon> = {
  pricing: BadgeIndianRupee,
  continuity: Stethoscope,
  comfort: HeartHandshake,
  speed: Clock3,
  hygiene: ShieldCheck,
  records: FileCheck2,
};

const CONCERN_CARDS: ConcernCard[] = [
  {
    id: "transparent-pricing",
    pillLabel: "Transparent Pricing & Ethics",
    concernTitle: "“Will I be overcharged or pushed into extra treatments?”",
    solutionTitle: "Need-First Care & Upfront Written Fees",
    microCopy:
      "We address the exact concern you came in for—never upselling unnecessary procedures. You receive a clear, itemized 2026 fee plan in writing before treatment begins and a summary of other dental issues if any.",
    iconKey: "pricing",
  },
  {
    id: "doctor-continuity",
    pillLabel: "Doctor Continuity",
    concernTitle: "“Will I see a different dentist every visit?”",
    solutionTitle: "Full-Time MDS Director Continuity",
    microCopy:
      "Unlike corporate chains with rotating staff, you are cared for full-time by Director Dr. Shikha Goel (MDS), supported by senior on-call MDS specialists under one roof.",
    iconKey: "continuity",
  },
  {
    id: "pain-anxiety",
    pillLabel: "Pain & Anxiety Control",
    concernTitle: "“Will my dental treatment hurt?”",
    solutionTitle: "Gentle, Sedation-Ready Dentistry",
    microCopy:
      "From topical numbing and warm-water Swiss EMS GBT cleaning to Nitrous Oxide laughing gas and hospital tie-ups for GA surgeries, your comfort comes first.",
    iconKey: "comfort",
  },
  {
    id: "one-stop-speed",
    pillLabel: "One-Stop Speed",
    concernTitle: "“Will I have to run around for X-rays, CT Scan and wait weeks for crowns?”",
    solutionTitle: "100% In-House Diagnostics & Same-Day Lab",
    microCopy:
      "With in-house Sirona RVG, OPG, 3D CBCT, CEREC milling, and deep material inventory, most root canals, fillings, crowns, inlays, implants, and veneers finish in a single visit.",
    iconKey: "speed",
  },
  {
    id: "hygiene-safety",
    pillLabel: "Hygiene & Safety",
    concernTitle: "“Are the instruments truly sterilized?”",
    solutionTitle: "QCI-Certified 7-Step Sterilization",
    microCopy:
      "We have a separate autoclave room. Every instrument goes through ultrasonic cleaning and Class-B vacuum autoclaving, sealed in individual pouches opened right in front of you.",
    iconKey: "hygiene",
  },
  {
    id: "digital-records",
    pillLabel: "Digital Records & Warranties",
    concernTitle: "“Will my treatment last—and is everything documented?”",
    solutionTitle: "Digital Consent, Records & Warranties",
    microCopy:
      "Electronic patient records, 3D smile previews, written informed consent, and warranties on crowns, veneers, and implants. We don't use warranties as marketing gimmicks and provide clear information on what is included or excluded.",
    iconKey: "records",
  },
];

export function PatientConcernsExplorer() {
  const [selectedId, setSelectedId] = useState<string>(CONCERN_CARDS[0].id);
  const [activeIdx, setActiveIdx] = useState(0);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rafRef = useRef<number | null>(null);

  const current = CONCERN_CARDS.find((c) => c.id === selectedId) ?? CONCERN_CARDS[0];
  const ActiveIcon = ICONS[current.iconKey];

  const centerPill = useCallback((idx: number) => {
    const strip = stripRef.current;
    const pill = pillRefs.current[idx];
    if (!strip || !pill) return;
    const left = pill.offsetLeft - (strip.clientWidth - pill.offsetWidth) / 2;
    strip.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, []);

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const strip = stripRef.current;
      if (!strip || !window.matchMedia("(max-width: 640px)").matches) return;
      const centerX = strip.scrollLeft + strip.clientWidth / 2;
      let closest = 0;
      let bestDist = Number.POSITIVE_INFINITY;
      pillRefs.current.forEach((pill, idx) => {
        if (!pill) return;
        const dist = Math.abs(pill.offsetLeft + pill.offsetWidth / 2 - centerX);
        if (dist < bestDist) {
          bestDist = dist;
          closest = idx;
        }
      });
      setActiveIdx(closest);
      setSelectedId(CONCERN_CARDS[closest].id);
    });
  }, []);

  return (
    <div className="about-concerns">
      <div
        ref={stripRef}
        className="about-concerns-pills"
        role="tablist"
        aria-label="Common patient concerns solved at Goel Dental"
        onScroll={handleScroll}
      >
        {CONCERN_CARDS.map((card, idx) => {
          const Icon = ICONS[card.iconKey];
          const isActive = card.id === selectedId;
          return (
            <button
              key={card.id}
              ref={(el) => {
                pillRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`about-concern-pill${isActive ? " is-active" : ""}`}
              onClick={() => {
                setSelectedId(card.id);
                setActiveIdx(idx);
                if (typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches) {
                  centerPill(idx);
                }
              }}
            >
              <span className="about-concern-pill-icon" aria-hidden="true">
                <Icon size={15} />
              </span>
              <span>{card.pillLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="about-concerns-mobile-indicator" aria-hidden="true">
        <div className="gd-triage-mobile-dots">
          {CONCERN_CARDS.map((card, idx) => (
            <span
              key={card.id}
              className={`gd-triage-mobile-dot${idx === activeIdx ? " active" : ""}`}
            />
          ))}
        </div>
        <span className="gd-triage-mobile-hint">
          {activeIdx + 1} / {CONCERN_CARDS.length} · Swipe
        </span>
      </div>

      <div className="about-concern-panel" role="tabpanel" aria-live="polite">
        <div className="about-concern-panel-top">
          <span className="about-concern-panel-badge">
            <ActiveIcon size={14} aria-hidden="true" /> {current.pillLabel}
          </span>
          <span className="about-concern-panel-num">
            {String(activeIdx + 1).padStart(2, "0")} / 06
          </span>
        </div>
        <p className="about-concern-question">{current.concernTitle}</p>
        <h3>{current.solutionTitle}</h3>
        <p className="about-concern-copy">{current.microCopy}</p>
      </div>
    </div>
  );
}
