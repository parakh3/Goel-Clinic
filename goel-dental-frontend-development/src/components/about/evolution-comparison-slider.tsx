"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { CheckCircle2, ChevronLeft, ChevronRight, ImageIcon, XCircle } from "lucide-react";

interface EvolutionItem {
  num: string;
  category: string;
  oldWay: string;
  goelStandard: string;
  image?: string;
  imageAlt?: string;
  contain?: boolean;
  placeholderLabel: string;
}

const EVOLUTION_ITEMS: EvolutionItem[] = [
  {
    num: "01",
    category: "Teeth Cleaning",
    oldWay: "Cold, scraping ultrasonic scaling",
    goelStandard: "Swiss EMS GBT Airflow — Warm-water, zero-sensitivity biofilm removal",
    image: "/images/technology/swiss-ems-gbt-airflow-prophylaxis-master.webp",
    imageAlt: "Swiss EMS GBT Airflow Prophylaxis Master system at Goel Dental South Delhi",
    contain: true,
    placeholderLabel: "Swiss EMS GBT Airflow Unit",
  },
  {
    num: "02",
    category: "Diagnostics",
    oldWay: "Blurry 2D film X-rays & outside scan trips",
    goelStandard: "In-House Sirona RVG, OPG & 3D CBCT — Instant, low-radiation 3D clarity",
    image: "/images/clinic/opg-machine.webp",
    imageAlt: "In-house Digital OPG and 3D CBCT diagnostic imaging suite at Goel Dental",
    contain: true,
    placeholderLabel: "In-House OPG & 3D CBCT Suite",
  },
  {
    num: "03",
    category: "Precision",
    oldWay: "Naked-eye drilling & guesswork",
    goelStandard: "25× Surgical Dental Microscope — Ultra-conservative, tooth-saving accuracy",
    image: "/images/technology/labomed-25x-dental-operating-microscope.webp",
    imageAlt: "Labomed 25x surgical dental operating microscope for precision endodontics",
    contain: true,
    placeholderLabel: "25× Surgical Dental Microscope",
  },
  {
    num: "04",
    category: "Crowns & Veneers",
    oldWay: "Metal / PFM caps & 10-day outside lab waits",
    goelStandard: "Same-Day CEREC E.max & Zirconia — Digital scan-to-smile in 1 appointment",
    image: "/images/technology/dentsply-sirona-cerec-cad-cam-suite.webp",
    imageAlt: "Dentsply Sirona CEREC CAD CAM same-day crown and veneer milling suite",
    contain: true,
    placeholderLabel: "CEREC CAD/CAM Same-Day Suite",
  },
  {
    num: "05",
    category: "Dental Implants",
    oldWay: "Freehand placement from 2D X-rays",
    goelStandard: "3D CBCT Computer-Guided Surgery — Keyhole precision with global implant brands",
    image: "/images/clinic/implant-model.webp",
    imageAlt: "3D CBCT computer-guided dental implant model at Goel Dental Malviya Nagar",
    contain: true,
    placeholderLabel: "3D Guided Implant System",
  },
  {
    num: "06",
    category: "Gum Procedures",
    oldWay: "Scalpel incisions & stitches",
    goelStandard: "Bloodless Dental Laser — Pain-free soft-tissue care with faster healing",
    image: "/images/clinic/scaling-polishing.webp",
    imageAlt: "Gentle soft-tissue gum procedure at Goel Dental Malviya Nagar South Delhi",
    placeholderLabel: "Bloodless Dental Laser Gum Care",
  },
  {
    num: "07",
    category: "Appointments",
    oldWay: "4 to 5 visits spread over weeks",
    goelStandard: "Single-Sitting RCT, Crowns & Inlays — Backed by deep in-house inventory",
    image: "/images/clinic/tour-operatories.webp",
    imageAlt: "Modern single-sitting dental operatory room at Goel Dental Malviya Nagar",
    placeholderLabel: "Single-Sitting Operatory Suite",
  },
];

export function EvolutionComparisonSlider() {
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = EVOLUTION_ITEMS.length;
  const current = EVOLUTION_ITEMS[active];

  const goPrev = useCallback(() => {
    setActive((idx) => (idx - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActive((idx) => (idx + 1) % total);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      className="evolution-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Old Way versus Goel Dental Today comparison"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="evolution-tabs" role="tablist" aria-label="Select clinical upgrade">
        {EVOLUTION_ITEMS.map((item, idx) => (
          <button
            key={item.num}
            type="button"
            role="tab"
            aria-selected={idx === active}
            className={`evolution-tab${idx === active ? " is-active" : ""}`}
            onClick={() => setActive(idx)}
          >
            <span>{item.num}</span> {item.category}
          </button>
        ))}
      </div>

      <article className="evolution-card">
        <div className="evolution-media">
          {current.image ? (
            <Image
              key={current.image}
              src={current.image}
              alt={current.imageAlt ?? current.category}
              fill
              sizes="(max-width: 900px) 100vw, 44vw"
              className={current.contain ? "evolution-img is-contain" : "evolution-img"}
            />
          ) : (
            <div className="evolution-placeholder" aria-label={current.placeholderLabel}>
              <ImageIcon size={32} aria-hidden="true" />
              <strong>{current.category}</strong>
              <span>{current.placeholderLabel}</span>
            </div>
          )}
          <span className="evolution-media-badge">
            {current.num} / 0{total}
          </span>
        </div>

        <div className="evolution-body">
          <div key={current.num} className="evolution-copy">
            <h3>
              <span>{current.num}.</span> {current.category}
            </h3>

            <div className="evolution-compare-grid">
              <div className="evolution-side is-old">
                <span className="evolution-side-label">
                  <XCircle size={14} aria-hidden="true" /> Traditional Dentistry (Old Way)
                </span>
                <p>{current.oldWay}</p>
              </div>
              <div className="evolution-side is-new">
                <span className="evolution-side-label">
                  <CheckCircle2 size={14} aria-hidden="true" /> Goel Dental Today
                </span>
                <p>{current.goelStandard}</p>
              </div>
            </div>
          </div>

          <div className="evolution-controls">
            <button
              type="button"
              className="split-step-arrow"
              onClick={goPrev}
              aria-label="Previous comparison card"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="split-step-dots" aria-hidden="true">
              {EVOLUTION_ITEMS.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  tabIndex={-1}
                  className={idx === active ? "is-active" : undefined}
                  onClick={() => setActive(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="split-step-arrow"
              onClick={goNext}
              aria-label="Next comparison card"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
