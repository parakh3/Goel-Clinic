import type { ReactNode } from "react";
import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { HeroTrustStrips } from "@/components/ui/hero-trust-strips";
import { QuickCallbackForm } from "@/components/forms/quick-callback-form";

interface HeroBannerProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: ReactNode;
  title: ReactNode;
  lead: string;
  actions?: ReactNode;
  showTrustStrips?: boolean;
  quickCallDefaultTopic?: string;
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
  showTrustStrips = true,
  quickCallDefaultTopic,
  image,
}: HeroBannerProps) {
  const bgSrc = image?.src ?? "/images/clinic/hero-reception.webp";
  const bgAlt =
    image?.alt ?? "Goel Dental Multispeciality Clinic reception in Malviya Nagar, South Delhi";

  return (
    <section className="whitening-hero whitening-hero-blended gd-unified-hero">
      <div className="gd-unified-hero-stage">
        <div className="whitening-hero-backdrop" aria-hidden="true">
          <Image
            src={bgSrc}
            alt={bgAlt}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 100vw, min(98vw, 1460px)"
            className="whitening-hero-bg-img"
          />
          <div className="whitening-hero-scrim" />
        </div>

        <div className="container whitening-hero-foreground">
          <div className="whitening-hero-copy">
            <Breadcrumbs items={breadcrumbs} />
            <div className="whitening-hero-meta">
              <span className="gd-hero-eyebrow-pill">{eyebrow}</span>
              {image?.badge && <span className="gd-hero-badge-pill">{image.badge}</span>}
            </div>
            <h1>{title}</h1>
            <p className="td-hero-lead">{lead}</p>
            {actions && <div className="td-hero-actions">{actions}</div>}
          </div>

          <QuickCallbackForm
            defaultTopic={
              quickCallDefaultTopic ??
              (breadcrumbs[breadcrumbs.length - 1]?.label || "General Enquiry")
            }
          />
        </div>
      </div>

      {showTrustStrips && <HeroTrustStrips />}
    </section>
  );
}
