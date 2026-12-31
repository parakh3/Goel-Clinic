"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ProcedureCarouselSlide {
  step: string;
  title: string;
  description: string;
  descriptionNode?: ReactNode;
  src: string;
  alt: string;
  contain?: boolean;
}

interface StepProcedureCarouselProps {
  slides: ProcedureCarouselSlide[];
  ariaLabel: string;
  autoAdvanceMs?: number;
}

export function StepProcedureCarousel({
  slides,
  ariaLabel,
  autoAdvanceMs = 5500,
}: StepProcedureCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const userInteractedRef = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const total = slides.length;

  const selectSlide = useCallback(
    (idx: number, fromUser = true) => {
      if (fromUser) userInteractedRef.current = true;
      setActive((idx + total) % total);
    },
    [total]
  );

  const goPrev = useCallback(() => selectSlide(active - 1, true), [active, selectSlide]);
  const goNext = useCallback(() => selectSlide(active + 1, true), [active, selectSlide]);

  useEffect(() => {
    if (!autoAdvanceMs || total <= 1 || paused || userInteractedRef.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      if (userInteractedRef.current || document.visibilityState !== "visible") return;
      setActive((idx) => (idx + 1) % total);
    }, autoAdvanceMs);
    return () => window.clearInterval(id);
  }, [autoAdvanceMs, paused, total]);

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

  if (!total) return null;
  const current = slides[active] ?? slides[0];

  return (
    <div
      className="split-step-carousel gd-proc-carousel"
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
      {/* Main Split Carousel Card matching site design */}
      <div className="split-step-card gd-proc-carousel-card">
        <div className="split-step-media gd-proc-carousel-media">
          {slides.map((slide, idx) => {
            const isCurrent = idx === active;
            return (
              <div
                key={`${slide.step}-${slide.src}`}
                className={`split-step-slide-img${isCurrent ? " is-active" : ""}`}
                aria-hidden={!isCurrent}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className={`split-step-img${slide.contain ? " is-contain" : ""}`}
                />
              </div>
            );
          })}
          <span className="split-step-image-badge">{current.step}</span>
          <span className="split-step-image-counter" aria-live="polite">
            {active + 1} / {total}
          </span>
        </div>

        <div className="split-step-body">
          <div key={current.step} className="split-step-copy">
            <span className="eyebrow">{current.step} OF {String(total).padStart(2, "0")}</span>
            <h3>{current.title}</h3>
            <p>{current.descriptionNode ?? current.description}</p>
          </div>

          <div className="split-step-controls">
            <button
              type="button"
              className="split-step-arrow"
              onClick={goPrev}
              aria-label="Previous procedure step"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="split-step-dots" aria-hidden="true">
              {slides.map((slide, idx) => (
                <button
                  key={`${slide.step}-dot`}
                  type="button"
                  tabIndex={-1}
                  className={idx === active ? "is-active" : undefined}
                  onClick={() => selectSlide(idx, true)}
                />
              ))}
            </div>

            <button
              type="button"
              className="split-step-arrow"
              onClick={goNext}
              aria-label="Next procedure step"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* 5-per-row × 2 rows clickable thumbnail strip (scrolls cleanly on tablet/mobile) */}
      <div className="gd-proc-thumbs-outer">
        <div className="gd-proc-thumbs-wrap">
          <div
            className="gd-proc-thumbs"
            role="tablist"
            aria-label="Jump to any of the 10 procedure steps"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={`${slide.step}-thumb`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`gd-proc-thumb${isActive ? " is-active" : ""}`}
                  onClick={() => selectSlide(idx, true)}
                >
                  <div className="gd-proc-thumb-img">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      width={220}
                      height={150}
                      sizes="(max-width: 900px) 130px, 20vw"
                      className={slide.contain ? "is-contain" : undefined}
                    />
                    <span className="gd-proc-thumb-badge">{slide.step}</span>
                  </div>
                  <span className="gd-proc-thumb-title">{slide.title}</span>
                </button>
              );
            })}
          </div>
        </div>
        <p className="gd-step-photos-scroll-hint gd-proc-scroll-hint">
          Swipe thumbnails horizontally to jump to any step →
        </p>
      </div>
    </div>
  );
}
