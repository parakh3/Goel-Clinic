import { Play } from "lucide-react";
import { VIDEO_TESTIMONIALS } from "@/data/clinic";

export function VideoTestimonialsGrid() {
  return (
    <div className="patient-video-grid">
      {VIDEO_TESTIMONIALS.map((video) => (
        <article className="patient-video-card" key={video.id}>
          <div className="patient-video-frame">
            <iframe
              title={video.title}
              src={`https://www.youtube.com/embed/${video.id}?autoplay=0`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              loading="lazy"
              className="patient-video-iframe"
            />
          </div>
          <div className="patient-video-copy">
            <span className="eyebrow">
              <Play size={12} /> VIDEO STORY
            </span>
            <h3>{video.title}</h3>
            <p>{video.summary}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

