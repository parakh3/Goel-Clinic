"use client";

import { useState } from "react";
import { Play } from "lucide-react";

const ABOUT_VIDEOS = [
  {
    id: "0XhW_brDmqM",
    title: "Single-Sitting RCT + 1-Hour Crown",
    quote: "“Saved me multiple visits and zero pain.”",
  },
  {
    id: "ACdc0AxKlW8",
    title: "2-Day E.max Veneer Makeover",
    quote: "“Natural smile transformation without hiding.”",
  },
  {
    id: "A037mZx18MI",
    title: "Tear-Free Family & Kids Care",
    quote: "“Honest advice and gentle hands.”",
  },
];

export function AboutVideoWall() {
  const [activeVideos, setActiveVideos] = useState<Record<string, boolean>>({});

  return (
    <div className="patient-video-grid">
      {ABOUT_VIDEOS.map((video) => {
        const isPlaying = Boolean(activeVideos[video.id]);
        return (
          <article className="patient-video-card" key={video.id}>
            <div className="patient-video-frame">
              {isPlaying ? (
                <iframe
                  title={video.title}
                  src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="patient-video-iframe"
                />
              ) : (
                <button
                  type="button"
                  className="patient-video-facade"
                  aria-label={`Play video story: ${video.title}`}
                  onClick={() => setActiveVideos((prev) => ({ ...prev, [video.id]: true }))}
                >
                  {/* Native img avoids extra Next/Image domain setup for YouTube CDN thumbnails */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={`${video.title} — Goel Dental patient story`}
                    loading="lazy"
                    decoding="async"
                    width={480}
                    height={360}
                    className="patient-video-thumb"
                  />
                  <span className="patient-video-scrim" aria-hidden="true" />
                  <span className="patient-video-play" aria-hidden="true">
                    <Play size={22} fill="currentColor" />
                  </span>
                </button>
              )}
            </div>
            <div className="patient-video-copy">
              <span className="eyebrow">
                <Play size={12} /> VIDEO STORY
              </span>
              <h3>{video.title}</h3>
              <p>{video.quote}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
