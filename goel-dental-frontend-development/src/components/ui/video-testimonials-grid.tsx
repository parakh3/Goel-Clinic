"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { VIDEO_TESTIMONIALS } from "@/data/clinic";

export function VideoTestimonialsGrid() {
  const [activeVideos, setActiveVideos] = useState<Record<string, boolean>>({});

  const activateVideo = (id: string) => {
    setActiveVideos((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="patient-video-grid">
      {VIDEO_TESTIMONIALS.map((video) => {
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
                  aria-label={`Play patient video story: ${video.title}`}
                  onClick={() => activateVideo(video.id)}
                >
                  {/* Native img avoids extra Next/Image domain setup for dynamic YouTube CDN thumbnails while preserving lazy loading */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={`${video.title} — Goel Dental patient testimonial`}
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
              <p>{video.summary}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
