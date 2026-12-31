"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { isPortraitClinicImage } from "@/data/clinic";

export interface StepPhotoItem {
  step?: string;
  src: string;
  alt: string;
  caption?: string;
  description?: string;
  descriptionNode?: ReactNode;
  contain?: boolean;
}

const READ_MORE_THRESHOLD = 88;
const READ_MORE_THRESHOLD_SINGLE_LINE = 36;

export function StepPhotosStrip({
  photos,
  clampLines = 2,
  fivePerRowScroll = false,
}: {
  photos: StepPhotoItem[];
  clampLines?: 1 | 2;
  fivePerRowScroll?: boolean;
}) {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  if (!photos.length) return null;

  const isFive = photos.length === 5 || fivePerRowScroll;
  const threshold = clampLines === 1 ? READ_MORE_THRESHOLD_SINGLE_LINE : READ_MORE_THRESHOLD;
  const clampClass = clampLines === 1 ? "is-clamped-1" : "is-clamped";

  const grid = (
    <div
      className={`gd-step-photos-grid${isFive ? " gd-step-photos-grid-5" : ""}${
        fivePerRowScroll ? " gd-step-photos-grid-5-scroll" : ""
      }`}
    >
      {photos.map((photo, idx) => {
        const cleanCaption = photo.caption
          ? photo.caption.replace(/^0?\d+\s*[·\-:]\s*/, "")
          : undefined;
        const cleanDesc = photo.description?.replace(/\s+/g, " ").trim();
        const needsToggle = Boolean(cleanDesc && cleanDesc.length > threshold);
        const isOpen = Boolean(expanded[idx]);
        const shouldContain = Boolean(photo.contain || isPortraitClinicImage(photo.src));

        return (
          <figure key={`${photo.src}-${idx}`} className="gd-step-photo-card">
            <div className="gd-step-photo-media">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={360}
                height={270}
                sizes={
                  fivePerRowScroll
                    ? "(max-width: 1080px) 220px, 20vw"
                    : "(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 25vw"
                }
                className={
                  photo.contain
                    ? "gd-media-contain-white"
                    : shouldContain
                      ? "gd-media-contain"
                      : undefined
                }
                loading="eager"
              />
              {photo.step && <span className="gd-step-photo-badge">{photo.step}</span>}
            </div>
            {(cleanCaption || cleanDesc) && (
              <figcaption className="gd-step-photo-body">
                {cleanCaption && (
                  <div className="gd-step-photo-head">
                    <span className="gd-step-photo-index">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="gd-step-photo-text">{cleanCaption}</span>
                  </div>
                )}
                {(cleanDesc || photo.descriptionNode) && (
                  <div className="gd-step-photo-desc-wrap">
                    <p
                      className={`gd-step-photo-desc${needsToggle && !isOpen ? ` ${clampClass}` : ""}`}
                    >
                      {photo.descriptionNode ?? cleanDesc}
                    </p>
                    {needsToggle && (
                      <button
                        type="button"
                        className="gd-step-photo-toggle"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                      >
                        {isOpen ? (
                          <>
                            Show less <ChevronUp size={13} aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            Read more <ChevronDown size={13} aria-hidden="true" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );

  if (fivePerRowScroll) {
    return (
      <div className="gd-step-photos-scroll-wrap">
        <div
          className="gd-step-photos-scroll"
          role="region"
          aria-label="Step-by-step procedure gallery"
        >
          {grid}
        </div>
        <p className="gd-step-photos-scroll-hint">
          Swipe horizontally to view all 5 steps in each row →
        </p>
      </div>
    );
  }

  return grid;
}

