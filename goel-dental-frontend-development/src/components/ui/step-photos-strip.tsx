import Image from "next/image";
import { isPortraitClinicImage } from "@/data/clinic";

export interface StepPhotoItem {
  step?: string;
  src: string;
  alt: string;
  caption?: string;
}

export function StepPhotosStrip({ photos }: { photos: StepPhotoItem[] }) {
  if (!photos.length) return null;

  const isFive = photos.length === 5;
  return (
    <div className={`gd-step-photos-grid${isFive ? " gd-step-photos-grid-5" : ""}`}>
      {photos.map((photo, idx) => (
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
          {photo.caption && <figcaption>{photo.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

