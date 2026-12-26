"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface SplitStepSlide {
  stepLabel: string;
  title: string;
  description: string;
  highlight?: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

interface SplitStepCarouselProps {
  slides: SplitStepSlide[];
  ariaLabel: string;
  autoAdvanceMs?: number;
}

export function SplitStepCarousel({
  slides,
  ariaLabel,
  autoAdvanceMs = 6000,
}: SplitStepCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const userInteractedRef = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const total = slides.length;

  const selectSlide = useCallback((idx: number, fromUser = true) => {
    if (fromUser) userInteractedRef.current = true;
    setActive((idx + total) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    selectSlide(active - 1, true);
  }, [active, selectSlide]);

  const goNext = useCallback(() => {
    selectSlide(active + 1, true);
  }, [active, selectSlide]);

  useEffect(() => {
    if (!autoAdvanceMs || total <= 1 || paused || userInteractedRef.current) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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

  const current = slides[active] ?? slides[0];

  return (
    <div
      className="split-step-carousel"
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
      {/* Top clickable Step 1..4 tabs */}
      <div className="split-step-tabs" role="tablist" aria-label="Select advantage step">
        {slides.map((slide, idx) => (
          <button
            key={slide.stepLabel}
            type="button"
            role="tab"
            aria-selected={idx === active}
            className={`split-step-tab${idx === active ? " is-active" : ""}`}
            onClick={() => selectSlide(idx, true)}
          >
            {slide.stepLabel}
          </button>
        ))}
      </div>

      {/* Main split card: Image Left, Synchronized Copy Right */}
      <div className="split-step-card">
        <div className="split-step-media">
          {slides.map((slide, idx) => {
            const isCurrent = idx === active;
            return (
              <div
                key={`${slide.stepLabel}-${slide.src}`}
                className={`split-step-slide-img${isCurrent ? " is-active" : ""}`}
                aria-hidden={!isCurrent}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="split-step-img"
                  style={{ objectPosition: slide.objectPosition ?? "center" }}
                />
              </div>
            );
          })}
          <span className="split-step-image-badge">{current.stepLabel}</span>
          <span className="split-step-image-counter" aria-live="polite">
            {active + 1} / {total}
          </span>
        </div>

        <div className="split-step-body">
          <div key={current.stepLabel} className="split-step-copy">
            <span className="split-step-eyebrow">{current.stepLabel}</span>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
            {current.highlight && (
              <div className="split-step-highlight">{current.highlight}</div>
            )}
          </div>

          <div className="split-step-controls">
            <button
              type="button"
              className="split-step-arrow"
              onClick={goPrev}
              aria-label="Previous step"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="split-step-dots" aria-hidden="true">
              {slides.map((slide, idx) => (
                <button
                  key={`${slide.stepLabel}-dot`}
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
              aria-label="Next step"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
