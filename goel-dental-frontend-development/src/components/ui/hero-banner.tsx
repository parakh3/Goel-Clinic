import type { ReactNode } from "react";
import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";

interface HeroBannerProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: ReactNode;
  title: ReactNode;
  lead: string;
  actions?: ReactNode;
  image?: {
    src: string;
    alt: string;
    badge?: ReactNode;
  };
}

export function HeroBanner({
  breadcrumbs,
  eyebrow,
  title,
  lead,
  actions,
  image,
}: HeroBannerProps) {
  return (
    <section className="td-hero">
      <div className={`container${image ? " td-hero-grid" : ""}`}>
        <div className="td-hero-copy">
          <Breadcrumbs items={breadcrumbs} />
          <span className="eyebrow">{eyebrow}</span>
          {image ? (
            <h1>{title}</h1>
          ) : (
            <h1 className="gd-subpage-h1">{title}</h1>
          )}
          <p className="td-hero-lead">{lead}</p>
          {actions && <div className="td-hero-actions">{actions}</div>}
        </div>

        {image && (
          <div className="td-hero-visual">
            <div className="td-hero-image-box">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(max-width: 960px) 100vw, 45vw"
                className="td-hero-img"
              />
            </div>
            {image.badge && <div className="td-hero-badge">{image.badge}</div>}
          </div>
        )}
      </div>
    </section>
  );
}

