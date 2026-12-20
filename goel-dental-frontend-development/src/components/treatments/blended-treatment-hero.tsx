import type { ReactNode } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";
import { HeroTrustStrips } from "@/components/ui/hero-trust-strips";
import { QuickCallbackForm } from "@/components/forms/quick-callback-form";

interface BlendedTreatmentHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: ReactNode;
  heroBadge?: ReactNode;
  h1: ReactNode;
  lead: ReactNode;
  heroImage: string;
  heroAlt: string;
  actions?: ReactNode;
  extraMeta?: ReactNode;
}

export function BlendedTreatmentHero({
  breadcrumbs,
  eyebrow,
  heroBadge,
  h1,
  lead,
  heroImage,
  heroAlt,
  actions,
  extraMeta,
}: BlendedTreatmentHeroProps) {
  return (
    <section className="whitening-hero whitening-hero-blended gd-unified-hero">
      <div className="gd-unified-hero-stage">
        <div className="whitening-hero-backdrop" aria-hidden="true">
          <Image
            src={heroImage}
            alt={heroAlt}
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
              <span className="gd-hero-eyebrow-pill">
                <span className="eyebrow-dot" /> {eyebrow}
              </span>
              {heroBadge && (
                <span className="gd-hero-badge-pill">
                  <Sparkles size={13} aria-hidden="true" /> {heroBadge}
                </span>
              )}
            </div>
            <h1>{h1}</h1>
            <p>{lead}</p>
            {extraMeta}
            {actions && <div className="whitening-actions">{actions}</div>}
          </div>

          <QuickCallbackForm
            defaultTopic={breadcrumbs[breadcrumbs.length - 1]?.label || "Dental Consultation"}
          />
        </div>
      </div>

      <HeroTrustStrips />
    </section>
  );
}
