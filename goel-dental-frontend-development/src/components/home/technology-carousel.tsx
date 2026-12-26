"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";

export interface TechnologySlide {
  src: string;
  title?: string;
  caption: string;
  alt: string;
}

export const TECHNOLOGY_SLIDES: TechnologySlide[] = [
  {
    src: "/images/technology/dentsply-sirona-cerec-cad-cam-suite.webp",
    caption: "CEREC® CAD/CAM Suite — Permanent crowns in 1 visit",
    alt: "Dentsply Sirona CEREC Primescan intraoral scanner Primemill and SpeedFire furnace for same-day crowns in South Delhi",
  },
  {
    src: "/images/technology/swiss-ems-gbt-airflow-prophylaxis-master.webp",
    caption: "Swiss EMS GBT — Warm-water stain & plaque removal",
    alt: "Swiss EMS Airflow Prophylaxis Master machine for Guided Biofilm Therapy teeth cleaning in Malviya Nagar Delhi",
  },
  {
    src: "/images/technology/labomed-25x-dental-operating-microscope.webp",
    caption: "Labomed 25× Microscope — Saves complex & failed teeth",
    alt: "Labomed 25x surgical dental operating microscope for microscopic root canals and fillings at Goel Dental Delhi",
  },
  {
    src: "/images/technology/philips-zoom-whitespeed-teeth-whitening.webp",
    caption: "Philips Zoom! LED — Up to 8 shades brighter in 1 visit",
    alt: "Philips Zoom WhiteSpeed Blue LED teeth whitening system at Goel Dental Malviya Nagar South Delhi",
  },
  {
    src: "/images/technology/german-erkodent-erkoform-3d-motion.webp",
    caption: "German Erkoform® — 24-hr night guards & retainers",
    alt: "German Erkodent Erkoform 3D Motion thermoforming unit for 24-hour custom night guards retainers and sports guards in South Delhi",
  },
  {
    src: "/images/technology/ivoclar-programat-cs4-ceramic-furnace.webp",
    caption: "Programat® CS4 — Natural glaze for same-day crowns",
    alt: "Ivoclar Programat CS4 crystallization and glazing furnace for same-day ceramic crowns and veneers in Delhi",
  },
  {
    src: "/images/technology/dentsply-sirona-x-smart-pro-plus-endomotor.webp",
    caption: "X-Smart® Pro+ — Smooth, quiet rotary root canals",
    alt: "Dentsply Sirona X-Smart Pro Plus endodontic motor with integrated apex locator at Goel Dental South Delhi",
  },
  {
    src: "/images/technology/electronic-apex-locator-root-canal.webp",
    caption: "Electronic Apex Locator — 0.1 mm root-tip precision",
    alt: "Digital electronic apex locator for precise root canal length measurement at Goel Dental Delhi",
  },
  {
    src: "/images/technology/sybronendo-elements-system-b-obturation.webp",
    caption: "Elements™ System B — 3D warm root canal seal",
    alt: "SybronEndo Elements System B 3D warm gutta-percha obturation unit for root canal sealing in South Delhi",
  },
];

const AUTO_ADVANCE_MS = 4500;

export interface TechnologyCarouselProps {
  slides?: TechnologySlide[];
  ariaLabel?: string;
  className?: string;
}

export function TechnologyCarousel({
  slides = TECHNOLOGY_SLIDES,
  ariaLabel = "Goel Dental in-house clinical technology",
  className,
}: TechnologyCarouselProps = {}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = slides.length;

  const goPrev = useCallback(() => {
    setActive((idx) => (idx - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActive((idx) => (idx + 1) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [paused, goNext]);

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

  const current = slides[active] ?? slides[0];

  return (
    <div
      className={`tech-carousel${className ? ` ${className}` : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="tech-carousel-stage">
        {slides.map((slide, idx) => {
          const isCurrent = idx === active;
          return (
            <div
              key={`${slide.src}-${idx}`}
              className={`tech-carousel-slide${isCurrent ? " is-active" : ""}`}
              aria-hidden={!isCurrent}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 960px) 100vw, 48vw"
                loading="lazy"
                className="tech-carousel-img"
              />
            </div>
          );
        })}

        <span className="tech-carousel-counter" aria-live="polite">
          {active + 1} / {total}
        </span>

        <button
          type="button"
          className="tech-carousel-nav tech-carousel-prev"
          onClick={goPrev}
          aria-label="Previous technology slide"
        >
          <ChevronLeft size={19} />
        </button>
        <button
          type="button"
          className="tech-carousel-nav tech-carousel-next"
          onClick={goNext}
          aria-label="Next technology slide"
        >
          <ChevronRight size={19} />
        </button>

        <div className="tech-carousel-caption">
          <span>
            <BadgeCheck size={15} aria-hidden="true" />
            <span className="tech-carousel-caption-text">
              {current.title ? <strong>{current.title} — </strong> : null}
              {current.caption}
            </span>
          </span>
        </div>
      </div>

      <div className="tech-carousel-dots" role="tablist" aria-label="Select technology slide">
        {slides.map((slide, idx) => (
          <button
            key={`${slide.src}-dot-${idx}`}
            type="button"
            role="tab"
            aria-selected={idx === active}
            aria-label={`View ${slide.title ?? slide.caption}`}
            className={idx === active ? "is-active" : undefined}
            onClick={() => setActive(idx)}
          />
        ))}
      </div>
    </div>
  );
}
