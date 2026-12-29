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
}

const READ_MORE_THRESHOLD = 88;

export function StepPhotosStrip({ photos }: { photos: StepPhotoItem[] }) {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  if (!photos.length) return null;

  const isFive = photos.length === 5;
  return (
    <div className={`gd-step-photos-grid${isFive ? " gd-step-photos-grid-5" : ""}`}>
      {photos.map((photo, idx) => {
        const cleanCaption = photo.caption
          ? photo.caption.replace(/^0?\d+\s*[·\-:]\s*/, "")
          : undefined;
        const cleanDesc = photo.description?.replace(/\s+/g, " ").trim();
        const needsToggle = Boolean(cleanDesc && cleanDesc.length > READ_MORE_THRESHOLD);
        const isOpen = Boolean(expanded[idx]);

        return (
          <figure key={`${photo.src}-${idx}`} className="gd-step-photo-card">
            <div className="gd-step-photo-media">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={360}
                height={270}
                sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 25vw"
                className={isPortraitClinicImage(photo.src) ? "gd-media-contain" : undefined}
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
                      className={`gd-step-photo-desc${needsToggle && !isOpen ? " is-clamped" : ""}`}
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
}

