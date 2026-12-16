"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Film, Play, X } from "lucide-react";

export interface ClinicVideoShowcaseProps {
  posterSrc: string;
  posterAlt: string;
  youtubeId: string;
  badgeLabel: string;
  title: string;
  caption: ReactNode;
  cta?: { label: string; href: string };
}

export function ClinicVideoShowcase({
  posterSrc,
  posterAlt,
  youtubeId,
  badgeLabel,
  title,
  caption,
  cta,
}: ClinicVideoShowcaseProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="whitening-diagnostic-visual gd-video-showcase" style={{ marginTop: 22 }}>
      <div className="gd-video-showcase-media">
        {playing ? (
          <div className="gd-video-showcase-frame">
            <iframe
              title={title}
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
            <button
              type="button"
              className="gd-video-close-btn"
              aria-label={`Close video preview: ${title}`}
              onClick={() => setPlaying(false)}
            >
              <X size={15} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="gd-video-poster-btn"
            aria-label={`Play clinic video: ${title}`}
            onClick={() => setPlaying(true)}
          >
            <Image src={posterSrc} alt={posterAlt} width={360} height={220} />
            <span className="gd-video-poster-scrim" aria-hidden="true" />
            <span className="gd-video-poster-badge">
              <Film size={13} aria-hidden="true" /> {badgeLabel}
            </span>
            <span className="gd-video-poster-play" aria-hidden="true">
              <Play size={22} fill="currentColor" />
            </span>
          </button>
        )}
      </div>
      <div className="gd-video-showcase-copy">
        {caption}
        {cta && (
          <div style={{ marginTop: 14 }}>
            <Link href={cta.href} className="button button-primary">
              {cta.label} <ArrowUpRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

