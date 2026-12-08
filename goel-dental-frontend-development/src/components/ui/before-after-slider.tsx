"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BeforeAfterSliderProps {
  title: string;
  href?: string;
  system: string;
  shadeOrResult: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  altBefore: string;
  altAfter: string;
}

export function BeforeAfterSlider({
  title,
  href,
  system,
  shadeOrResult,
  summary,
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
  altBefore,
  altAfter,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <article className="ba-card">
      <div className="ba-frame" style={{ ["--ba-pos" as string]: `${position}%` }}>
        <Image
          src={beforeImage}
          alt={altBefore}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="ba-img"
        />
        <div className="ba-after-layer" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
          <Image
            src={afterImage}
            alt={altAfter}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="ba-img"
          />
        </div>
        <span className="ba-badge ba-badge-before">{beforeLabel}</span>
        <span className="ba-badge ba-badge-after">{afterLabel}</span>
        <div className="ba-divider" style={{ left: `${position}%` }} aria-hidden="true">
          <span className="ba-handle">‹ ›</span>
        </div>
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={`Before and after comparison slider for ${title}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="ba-range"
        />
      </div>
      <div className="ba-copy">
        <div className="ba-meta">
          <span>{system}</span>
          <strong>{shadeOrResult}</strong>
        </div>
        <h3>
          {href ? (
            <Link href={href} className="ba-title-link">
              {title} <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          ) : (
            title
          )}
        </h3>
        <p>{summary}</p>
      </div>
    </article>
  );
}
