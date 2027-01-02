import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Download, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { StepPhotosStrip } from "@/components/ui/step-photos-strip";
import { StepProcedureCarousel } from "@/components/treatments/step-procedure-carousel";
import {
  WarrantyCardVisual,
  type WarrantyCardVisualProps,
} from "@/components/ui/warranty-card-visual";
import { BlendedTreatmentHero } from "@/components/treatments/blended-treatment-hero";
import { Restoration3DPreview } from "@/components/treatments/restoration-3d-preview";
import {
  TreatmentEstimator,
  type TreatmentEstimatorPreset,
} from "@/components/treatments/treatment-estimator";
import { JsonLd } from "@/components/seo/json-ld";
import {
  InlineOfferLink,
  TreatmentCtaGroup,
} from "@/components/treatments/treatment-cta-group";
import { CLINIC_INFO, ensureMinThreeCases, isPortraitClinicImage } from "@/data/clinic";

export type OfferMode = "whitening" | "quote" | "veneers" | "rct" | "scaling";

export type RichToken =
  | string
  | { strong: string }
  | { em: string }
  | { strike: string }
  | { underline: string }
  | { link: { label: string; href: string } }
  | { modalOffer: { label: string; mode: OfferMode } };

export type RichContent = RichToken | RichToken[];

export interface TechStripSpec {
  title?: string;
  items: { src: string; alt: string; label?: string }[];
  cta?: { label: string; href: string };
}

export interface DedicatedTreatmentSpec {
  slug: string;
  disableAutoSchema?: boolean;
  schema: {
    name: string;
    description: string;
    procedureType: string;
    performers: { name: string; specialty: string }[];
  };
  hero: {
    parentCrumb?: { label: string; href: string };
    breadcrumbLabel: string;
    eyebrow: string;
    h1: string;
    lead: RichContent;
    heroImage: string;
    heroAlt: string;
    heroBadge?: string;
    cta: {
      bookLabel: string;
      bookEvent: string;
      category: string;
      concern?: string;
      note: string;
      whatsappText: string;
      whatsappButtonText?: string;
      checkOfferLabel?: string;
      checkOfferSublabel?: string;
      checkOfferMode?: OfferMode;
    };
  };
  quickAnswer: {
    eyebrow: string;
    question: string;
    answer: RichContent;
  };
  signs: {
    eyebrow: string;
    heading: string;
    intro: RichContent;
    subIntro?: RichContent;
    cards?: { num: string; title: string; detail: RichContent }[];
    bulletsHeading?: RichContent;
    bullets?: { title?: string; text: RichContent }[];
    subsections?: {
      heading?: RichContent;
      bullets: { title?: string; text: RichContent }[];
      cta?: {
        bookLabel?: string;
        whatsappButtonText?: string;
        whatsappText?: string;
        bookEvent?: string;
        note?: string;
      };
    }[];
    checklist?: { heading: RichContent; items: RichContent[]; note?: RichContent };
    checklistSideImage?: { src: string; alt: string; title?: string; footnote?: string };
    figure?: {
      src: string;
      alt: string;
      caption: RichContent;
      objectPosition?: "top" | "center";
      cta?: { label: string; href: string };
    };
  };
  steps: {
    eyebrow: string;
    heading: string;
    intro: RichContent;
    items: {
      num: string;
      title: string;
      detail: RichContent;
      subPoints?: { label: string; text: RichContent }[];
    }[];
    hideStepCards?: boolean;
    stepPhotos?: {
      step?: string;
      src: string;
      alt: string;
      caption?: string;
      description?: string;
      contain?: boolean;
    }[];
    stepPhotosNote?: string;
    stepPhotosClampLines?: 1 | 2;
    stepPhotosFivePerRowScroll?: boolean;
    stepPhotosLayout?: "strip" | "carousel";
    checklist?: { heading: RichContent; items: RichContent[]; note?: RichContent };
    interactiveWidget?: "restoration-3d";
    figures?: {
      src: string;
      alt: string;
      caption: RichContent;
      objectPosition?: "top" | "center";
      cta?: { label: string; href: string };
    }[];
    techStrip?: TechStripSpec;
  };
  pricing: {
    eyebrow: string;
    heading: string;
    intro: RichContent;
    estimatorPreset?: TreatmentEstimatorPreset;
    tables: {
      title?: RichContent;
      subtitle?: RichContent;
      headers: string[];
      rows: RichContent[][];
      afterNote?: RichContent;
      afterCta?: { label: string; href: string };
    }[];
    figure?: {
      src: string;
      alt: string;
      caption: RichContent;
      objectPosition?: "top" | "center";
      cta?: { label: string; href: string };
    };
    journey?: {
      heading: string;
      imageSrc: string;
      imageAlt: string;
      ctaLabel?: string;
      ctaHref?: string;
      download?: boolean;
    };
    warranty?: {
      heading: string;
      items: RichContent[];
      afterNote?: RichContent;
      warrantyCard?: WarrantyCardVisualProps;
      cta?: {
        bookLabel?: string;
        whatsappButtonText?: string;
        whatsappText?: string;
        bookEvent?: string;
        note?: string;
      };
    };
    banner?: {
      eyebrow: string;
      heading: string;
      copy: RichContent;
      bookLabel?: string;
      note?: string;
      whatsappText?: string;
      whatsappButtonText?: string;
      checkOfferLabel?: string;
      checkOfferMode?: OfferMode;
      ctaLink?: { label: string; href: string; download?: boolean };
    };
  };
  specialists: {
    eyebrow: string;
    heading: string;
    cards: {
      initials: string;
      name: string;
      image?: string;
      imageAlt: string;
      badge: string;
      title: string;
      qualifications: string;
      registration?: string;
      expertiseTitle: string;
      expertise: RichContent;
      profileHref: string;
      profileLabel: string;
    }[];
  };
  results: {
    eyebrow: string;
    heading: string;
    intro?: RichContent;
    sliders?: {
      id: string;
      title: string;
      system: string;
      shadeOrResult: string;
      summary: string;
      beforeImage: string;
      afterImage: string;
      beforeLabel: string;
      afterLabel: string;
      altBefore: string;
      altAfter: string;
    }[];
    showcase?: {
      src: string;
      alt: string;
      caption: RichContent;
      safetyBadge?: { title: string; detail: RichContent };
    };
    showcaseAfterReviews?: boolean;
    techStrip?: TechStripSpec;
    reviewsHeading?: string;
    reviews: { quote: string; cite: string }[];
  };
  infectionControl?: {
    id?: string;
    eyebrow?: string;
    heading: string;
    imageSrc: string;
    imageAlt: string;
    imageContain?: boolean;
    badgeTitle: string;
    detail: RichContent;
    linkHref?: string;
    linkLabel?: string;
  };
  faqs: {
    eyebrow: string;
    heading: string;
    items: { question: string; answer: RichContent; answerRich?: RichContent }[];
  };
  related: {
    eyebrow: string;
    heading: RichContent;
    intro?: RichContent;
    links: { badge: string; label: string; href: string }[];
  };
  finalCta: {
    heading: string;
    bookLabel?: string;
    note?: string;
    whatsappButtonText?: string;
    checkOfferLabel?: string;
    checkOfferMode?: OfferMode;
  };
}

export function richContentToText(content: RichContent): string {
  const tokens = Array.isArray(content) ? content : [content];
  return tokens
    .map((token) => {
      if (typeof token === "string") return token;
      if ("strong" in token) return token.strong;
      if ("em" in token) return token.em;
      if ("strike" in token) return token.strike;
      if ("underline" in token) return token.underline;
      if ("modalOffer" in token) return token.modalOffer.label;
      return token.link.label;
    })
    .join("");
}

function RichText({ content }: { content: RichContent }) {
  const tokens = Array.isArray(content) ? content : [content];
  return (
    <>
      {tokens.map((token, idx) => {
        if (typeof token === "string") return <Fragment key={idx}>{token}</Fragment>;
        if ("strong" in token) return <strong key={idx}>{token.strong}</strong>;
        if ("em" in token) return <em key={idx}>{token.em}</em>;
        if ("strike" in token) {
          return (
            <s key={idx} className="gd-text-strike">
              {token.strike}
            </s>
          );
        }
        if ("underline" in token) {
          return (
            <span key={idx} className="gd-text-underline">
              {token.underline}
            </span>
          );
        }
        if ("modalOffer" in token) {
          return (
            <InlineOfferLink
              key={idx}
              label={token.modalOffer.label}
              mode={token.modalOffer.mode}
            />
          );
        }
        return (
          <Link key={idx} href={token.link.href} className="text-link">
            {token.link.label} <ArrowUpRight size={14} />
          </Link>
        );
      })}
    </>
  );
}

function TechMarqueeStrip({ techStrip }: { techStrip: TechStripSpec }) {
  return (
    <div className="gd-tech-strip-wrap">
      {techStrip.title && <h3 className="gd-tech-strip-title">{techStrip.title}</h3>}
      <div
        className="gd-tech-marquee"
        aria-label={techStrip.title ?? "Clinic equipment and technology showcase"}
      >
        <div className="gd-tech-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="gd-tech-marquee-group" aria-hidden={dup === 1}>
              {techStrip.items.map((item, idx) => (
                <figure key={`${dup}-${item.src}-${idx}`} className="gd-tech-marquee-card">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={280}
                    height={190}
                    sizes="240px"
                    className={isPortraitClinicImage(item.src) ? "gd-media-contain" : undefined}
                    loading="eager"
                  />
                  {item.label && <figcaption>{item.label}</figcaption>}
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
      {techStrip.cta && (
        <div className="gd-tech-strip-cta">
          <Link href={techStrip.cta.href} className="button button-primary">
            {techStrip.cta.label} <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}

export function DedicatedTreatmentTemplate({ spec }: { spec: DedicatedTreatmentSpec }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: spec.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.question.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: {
        "@type": "Answer",
        text:
          typeof item.answer === "string"
            ? item.answer
            : richContentToText(item.answer),
      },
    })),
  };

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: spec.schema.name,
    description: spec.schema.description,
    procedureType: spec.schema.procedureType,
    performer: spec.schema.performers.map((p) => ({
      "@type": "Physician",
      name: p.name,
      medicalSpecialty: p.specialty,
    })),
    availableAtOrFrom: {
      "@type": "Dentist",
      name: "Goel Dental",
      telephone: CLINIC_INFO.phoneRaw,
    },
  };

  const heroCta = spec.hero.cta;

  return (
    <>
      <SiteHeader />
      <main className="whitening-page" id="top">
        {/* Block 1: Unified Blended Full-Bleed Hero Section + Shared Hero Trust Strips */}
        <BlendedTreatmentHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            spec.hero.parentCrumb ?? { label: "Treatments", href: "/treatments" },
            { label: spec.hero.breadcrumbLabel },
          ]}
          eyebrow={spec.hero.eyebrow}
          heroBadge={spec.hero.heroBadge}
          h1={spec.hero.h1}
          lead={<RichText content={spec.hero.lead} />}
          heroImage={spec.hero.heroImage}
          heroAlt={spec.hero.heroAlt}
          actions={
            <TreatmentCtaGroup
              location="hero"
              variant="hero"
              bookLabel={heroCta.bookLabel}
              bookEvent={heroCta.bookEvent}
              category={heroCta.category}
              concern={heroCta.concern}
              note={heroCta.note}
              whatsappText={heroCta.whatsappText}
              whatsappButtonText={heroCta.whatsappButtonText}
              checkOfferLabel={heroCta.checkOfferLabel}
              checkOfferSublabel={heroCta.checkOfferSublabel}
              checkOfferMode={heroCta.checkOfferMode}
            />
          }
        />

        {/* Block 2: 45-Word Quick Answer Box */}
        <section className="whitening-quick">
          <div className="container whitening-quick-box">
            <span className="eyebrow">{spec.quickAnswer.eyebrow}</span>
            <h2>{spec.quickAnswer.question}</h2>
            <p>
              <RichText content={spec.quickAnswer.answer} />
            </p>
          </div>
        </section>

        {/* Block 3: Signs / Conditions Corrected */}
        <section className="section-pad whitening-diagnostic">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{spec.signs.eyebrow}</span>
                <h2>{spec.signs.heading}</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              <RichText content={spec.signs.intro} />
            </p>
            {spec.signs.subIntro && (
              <p className="whitening-section-intro" style={{ marginTop: -8 }}>
                <RichText content={spec.signs.subIntro} />
              </p>
            )}

            {spec.signs.cards && spec.signs.cards.length > 0 && (
              <div className="braces-issues-grid">
                {spec.signs.cards.map((card) => (
                  <article key={card.num} className="braces-issue-card">
                    <span className="whitening-number">{card.num}</span>
                    <h3>{card.title}</h3>
                    <p>
                      <RichText content={card.detail} />
                    </p>
                  </article>
                ))}
              </div>
            )}

            {spec.signs.bullets && spec.signs.bullets.length > 0 && (
              <div className="braces-inclusions-box">
                {spec.signs.bulletsHeading && (
                  <h3>
                    <RichText content={spec.signs.bulletsHeading} />
                  </h3>
                )}
                <ul>
                  {spec.signs.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>
                      <CheckCircle2 size={17} />
                      <span>
                        {bullet.title && <strong>{bullet.title}: </strong>}
                        <RichText content={bullet.text} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {spec.signs.subsections &&
              spec.signs.subsections.map((sub, idx) => (
                <div key={idx} className="braces-inclusions-box">
                  {sub.heading && (
                    <h3>
                      <RichText content={sub.heading} />
                    </h3>
                  )}
                  <ul>
                    {sub.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        <CheckCircle2 size={17} />
                        <span>
                          {bullet.title && <strong>{bullet.title}: </strong>}
                          <RichText content={bullet.text} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {sub.cta && (
                    <div style={{ marginTop: 18 }}>
                      <TreatmentCtaGroup
                        location="signs_block"
                        variant="inline"
                        bookLabel={sub.cta.bookLabel ?? heroCta.bookLabel}
                        bookEvent={sub.cta.bookEvent ?? heroCta.bookEvent}
                        category={heroCta.category}
                        concern={heroCta.concern}
                        note={sub.cta.note ?? heroCta.note}
                        whatsappText={sub.cta.whatsappText ?? heroCta.whatsappText}
                        whatsappButtonText={sub.cta.whatsappButtonText}
                      />
                    </div>
                  )}
                </div>
              ))}

            {spec.signs.checklist && (
              spec.signs.checklistSideImage ? (
                <div className="gd-checklist-split">
                  <div className="braces-inclusions-box">
                    <h3>
                      <RichText content={spec.signs.checklist.heading} />
                    </h3>
                    <ul>
                      {spec.signs.checklist.items.map((item, idx) => (
                        <li key={idx}>
                          <CheckCircle2 size={17} />
                          <span>
                            <RichText content={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                    {spec.signs.checklist.note && (
                      <p className="braces-aligner-note">
                        <RichText content={spec.signs.checklist.note} />
                      </p>
                    )}
                  </div>
                  <div className="gd-checklist-split-media">
                    {spec.signs.checklistSideImage.title && (
                      <p className="gd-checklist-split-title">
                        {spec.signs.checklistSideImage.title}
                      </p>
                    )}
                    <Image
                      src={spec.signs.checklistSideImage.src}
                      alt={spec.signs.checklistSideImage.alt}
                      width={1200}
                      height={675}
                      sizes="(max-width: 960px) 100vw, 48vw"
                      className="gd-checklist-split-img"
                    />
                    {spec.signs.checklistSideImage.footnote && (
                      <p className="gd-checklist-split-footnote">
                        {spec.signs.checklistSideImage.footnote}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="braces-inclusions-box">
                  <h3>
                    <RichText content={spec.signs.checklist.heading} />
                  </h3>
                  <ul>
                    {spec.signs.checklist.items.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={17} />
                        <span>
                          <RichText content={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {spec.signs.checklist.note && (
                    <p className="braces-aligner-note">
                      <RichText content={spec.signs.checklist.note} />
                    </p>
                  )}
                </div>
              )
            )}

            {spec.signs.figure && (
              <figure
                className={`whitening-diagnostic-visual${
                  isPortraitClinicImage(spec.signs.figure.src) ? " gd-visual-portrait" : ""
                }`}
                style={{ marginTop: 22 }}
              >
                <Image
                  src={spec.signs.figure.src}
                  alt={spec.signs.figure.alt}
                  width={320}
                  height={240}
                  sizes="(max-width: 640px) 100vw, 300px"
                  className={spec.signs.figure.objectPosition === "top" ? "gd-img-top" : undefined}
                />
                <figcaption>
                  <RichText content={spec.signs.figure.caption} />
                  {spec.signs.figure.cta && (
                    <div style={{ marginTop: 12 }}>
                      <Link href={spec.signs.figure.cta.href} className="button button-primary">
                        {spec.signs.figure.cta.label} <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  )}
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        {/* Block 4: Step-by-Step Procedure & Technology */}
        <section className="section-pad whitening-protocol">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{spec.steps.eyebrow}</span>
                <h2>{spec.steps.heading}</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              <RichText content={spec.steps.intro} />
            </p>

            {!spec.steps.hideStepCards && (
              <div className="whitening-protocol-grid">
                {spec.steps.items.map((step) => (
                  <article key={step.num}>
                    <span>{step.num}</span>
                    <div>
                      <h3>{step.title}</h3>
                      {step.detail && (
                        <p>
                          <RichText content={step.detail} />
                        </p>
                      )}
                      {step.subPoints && step.subPoints.length > 0 && (
                        <ul style={{ marginTop: 8, paddingLeft: 18, display: "grid", gap: 6, fontSize: 13.5, lineHeight: 1.55, color: "#364a60" }}>
                          {step.subPoints.map((sp) => (
                            <li key={sp.label}>
                              <strong>{sp.label}: </strong>
                              <RichText content={sp.text} />
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}

            {spec.steps.stepPhotos && spec.steps.stepPhotos.length > 0 && (
              <>
                {spec.steps.stepPhotosLayout === "carousel" ? (
                  <StepProcedureCarousel
                    ariaLabel={spec.steps.heading}
                    slides={spec.steps.stepPhotos.map((photo, idx) => ({
                      step: photo.step ?? `STEP ${String(idx + 1).padStart(2, "0")}`,
                      title: photo.caption ?? spec.steps.items[idx]?.title ?? `Step ${idx + 1}`,
                      description:
                        photo.description ??
                        (spec.steps.items[idx]
                          ? richContentToText(spec.steps.items[idx].detail)
                          : ""),
                      descriptionNode: spec.steps.items[idx]?.detail ? (
                        <RichText content={spec.steps.items[idx].detail} />
                      ) : undefined,
                      src: photo.src,
                      alt: photo.alt,
                      contain: photo.contain,
                    }))}
                  />
                ) : (
                  <StepPhotosStrip
                    clampLines={spec.steps.stepPhotosClampLines}
                    fivePerRowScroll={spec.steps.stepPhotosFivePerRowScroll}
                    photos={spec.steps.stepPhotos.map((photo, idx) => ({
                      ...photo,
                      description:
                        photo.description ??
                        (spec.steps.items[idx]
                          ? richContentToText(spec.steps.items[idx].detail)
                          : undefined),
                      descriptionNode: spec.steps.items[idx]?.detail ? (
                        <RichText content={spec.steps.items[idx].detail} />
                      ) : undefined,
                    }))}
                  />
                )}
                {spec.steps.stepPhotosNote && (
                  <p className="gd-step-photos-note">{spec.steps.stepPhotosNote}</p>
                )}
              </>
            )}

            {spec.steps.interactiveWidget === "restoration-3d" && <Restoration3DPreview />}

            {spec.steps.checklist && (
              <div className="braces-inclusions-box">
                <h3>
                  <RichText content={spec.steps.checklist.heading} />
                </h3>
                <ul>
                  {spec.steps.checklist.items.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={17} />
                      <span>
                        <RichText content={item} />
                      </span>
                    </li>
                  ))}
                </ul>
                {spec.steps.checklist.note && (
                  <p className="braces-aligner-note">
                    <RichText content={spec.steps.checklist.note} />
                  </p>
                )}
              </div>
            )}

            {spec.steps.figures && spec.steps.figures.length === 1 && (
              <figure
                className={`whitening-diagnostic-visual${
                  isPortraitClinicImage(spec.steps.figures[0].src) ? " gd-visual-portrait" : ""
                }`}
                style={{ marginTop: 22 }}
              >
                <Image
                  src={spec.steps.figures[0].src}
                  alt={spec.steps.figures[0].alt}
                  width={320}
                  height={240}
                  sizes="(max-width: 640px) 100vw, 300px"
                  className={spec.steps.figures[0].objectPosition === "top" ? "gd-img-top" : undefined}
                />
                <figcaption>
                  <RichText content={spec.steps.figures[0].caption} />
                  {spec.steps.figures[0].cta && (
                    <div style={{ marginTop: 12 }}>
                      <Link href={spec.steps.figures[0].cta.href} className="button button-primary">
                        {spec.steps.figures[0].cta.label} <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  )}
                </figcaption>
              </figure>
            )}

            {spec.steps.figures && spec.steps.figures.length > 1 && (
              <div className="treatment-visual-pair" style={{ marginTop: 22 }}>
                {spec.steps.figures.map((fig) => (
                  <figure
                    key={fig.alt}
                    className={`whitening-diagnostic-visual${
                      isPortraitClinicImage(fig.src) ? " gd-visual-portrait" : ""
                    }`}
                  >
                    <Image
                      src={fig.src}
                      alt={fig.alt}
                      width={320}
                      height={240}
                      sizes="(max-width: 640px) 100vw, 480px"
                      className={fig.objectPosition === "top" ? "gd-img-top" : undefined}
                    />
                    <figcaption>
                      <RichText content={fig.caption} />
                      {fig.cta && (
                        <div style={{ marginTop: 12 }}>
                          <Link href={fig.cta.href} className="button button-primary">
                            {fig.cta.label} <ArrowUpRight size={16} />
                          </Link>
                        </div>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            {spec.steps.techStrip && (
              <TechMarqueeStrip techStrip={spec.steps.techStrip} />
            )}
          </div>
        </section>

        {/* Block 5: Pricing Tables, Comparison & Offer/Call Banner */}
        <section className="section-pad whitening-pricing">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{spec.pricing.eyebrow}</span>
                <h2>{spec.pricing.heading}</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              <RichText content={spec.pricing.intro} />
            </p>

            {spec.pricing.tables.map((table, tIdx) => (
              <div key={tIdx} style={{ marginTop: tIdx === 0 ? 0 : 28 }}>
                {table.title && (
                  <h3 style={{ font: "700 20px/1.3 var(--heading)", marginBottom: table.subtitle ? 6 : 14 }}>
                    <RichText content={table.title} />
                  </h3>
                )}
                {table.subtitle && (
                  <p className="whitening-section-intro" style={{ marginBottom: 14, fontStyle: "italic" }}>
                    <RichText content={table.subtitle} />
                  </p>
                )}
                <div className="whitening-table-wrap">
                  <table className="whitening-table">
                    <thead>
                      <tr>
                        {table.headers.map((header) => (
                          <th key={header}>{header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>
                              <RichText content={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {table.afterNote && (
                  <p className="whitening-section-intro" style={{ marginTop: 14, marginBottom: 0 }}>
                    <RichText content={table.afterNote} />
                  </p>
                )}
                {table.afterCta && (
                  <div style={{ marginTop: 14 }}>
                    <Link href={table.afterCta.href} className="text-link">
                      {table.afterCta.label} <ArrowUpRight size={16} />
                    </Link>
                  </div>
                )}
              </div>
            ))}

            {(() => {
              const autoPreset: TreatmentEstimatorPreset | undefined =
                spec.pricing.estimatorPreset ??
                (spec.slug === "dental-crowns" || spec.slug === "dental-bridges"
                  ? "crowns-bridges"
                  : spec.slug === "root-canal-treatment"
                    ? "rct-crown"
                    : spec.slug === "ems-gbt-airflow-teeth-cleaning"
                      ? "gbt-whitening"
                      : undefined);
              return autoPreset ? <TreatmentEstimator preset={autoPreset} /> : null;
            })()}

            {spec.pricing.figure && (
              <figure
                className={`whitening-diagnostic-visual${
                  isPortraitClinicImage(spec.pricing.figure.src) ? " gd-visual-portrait" : ""
                }`}
                style={{ marginTop: 22 }}
              >
                <Image
                  src={spec.pricing.figure.src}
                  alt={spec.pricing.figure.alt}
                  width={320}
                  height={240}
                  sizes="(max-width: 640px) 100vw, 300px"
                  className={spec.pricing.figure.objectPosition === "top" ? "gd-img-top" : undefined}
                />
                <figcaption>
                  <RichText content={spec.pricing.figure.caption} />
                  {spec.pricing.figure.cta && (
                    <div style={{ marginTop: 12 }}>
                      <Link href={spec.pricing.figure.cta.href} className="button button-primary">
                        {spec.pricing.figure.cta.label} <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  )}
                </figcaption>
              </figure>
            )}

            {spec.pricing.journey && (
              <div className="gd-journey-section">
                <h2>{spec.pricing.journey.heading}</h2>
                <div className="gd-journey-media">
                  <Image
                    src={spec.pricing.journey.imageSrc}
                    alt={spec.pricing.journey.imageAlt}
                    width={1344}
                    height={756}
                    sizes="(max-width: 960px) 100vw, 1140px"
                    className="gd-journey-img"
                  />
                </div>
                {spec.pricing.journey.ctaLabel && spec.pricing.journey.ctaHref && (
                  <div className="gd-journey-cta">
                    <a
                      href={spec.pricing.journey.ctaHref}
                      download={spec.pricing.journey.download ? true : undefined}
                      target={spec.pricing.journey.download ? undefined : "_blank"}
                      rel={spec.pricing.journey.download ? undefined : "noopener noreferrer"}
                      className="button button-primary"
                    >
                      <Download size={16} aria-hidden="true" /> {spec.pricing.journey.ctaLabel}
                    </a>
                  </div>
                )}
              </div>
            )}

            {spec.pricing.warranty && (
              <div
                className={`braces-inclusions-box${
                  spec.pricing.warranty.warrantyCard ? " gd-warranty-split" : ""
                }`}
              >
                <div className="gd-warranty-copy">
                  <h3>{spec.pricing.warranty.heading}</h3>
                  <ul>
                    {spec.pricing.warranty.items.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={17} />
                        <span>
                          <RichText content={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {spec.pricing.warranty.afterNote && (
                    <p className="braces-aligner-note">
                      <RichText content={spec.pricing.warranty.afterNote} />
                    </p>
                  )}
                  {spec.pricing.warranty.cta && (
                    <div style={{ marginTop: 18 }}>
                      <TreatmentCtaGroup
                        location="pricing_warranty"
                        variant="inline"
                        bookLabel={spec.pricing.warranty.cta.bookLabel ?? heroCta.bookLabel}
                        bookEvent={spec.pricing.warranty.cta.bookEvent ?? heroCta.bookEvent}
                        category={heroCta.category}
                        concern={heroCta.concern}
                        note={spec.pricing.warranty.cta.note ?? heroCta.note}
                        whatsappText={spec.pricing.warranty.cta.whatsappText ?? heroCta.whatsappText}
                        whatsappButtonText={spec.pricing.warranty.cta.whatsappButtonText}
                      />
                    </div>
                  )}
                </div>
                {spec.pricing.warranty.warrantyCard && (
                  <WarrantyCardVisual {...spec.pricing.warranty.warrantyCard} />
                )}
              </div>
            )}

            {spec.pricing.banner && (
              <div className="whitening-combo braces-payment-banner">
                <div>
                  <span className="eyebrow eyebrow-light">{spec.pricing.banner.eyebrow}</span>
                  <h3>{spec.pricing.banner.heading}</h3>
                  <p>
                    <RichText content={spec.pricing.banner.copy} />
                  </p>
                  <div style={{ marginTop: 18 }}>
                    <TreatmentCtaGroup
                      location="pricing_block"
                      variant="dark"
                      bookLabel={spec.pricing.banner.bookLabel ?? heroCta.bookLabel}
                      bookEvent={heroCta.bookEvent}
                      category={heroCta.category}
                      concern={heroCta.concern}
                      note={spec.pricing.banner.note ?? heroCta.note}
                      whatsappText={spec.pricing.banner.whatsappText ?? heroCta.whatsappText}
                      whatsappButtonText={spec.pricing.banner.whatsappButtonText}
                      checkOfferLabel={spec.pricing.banner.checkOfferLabel}
                      checkOfferMode={spec.pricing.banner.checkOfferMode}
                      ctaLink={spec.pricing.banner.ctaLink}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Block 6: Lead Specialist Card(s) */}
        <section className="section-pad whitening-specialist">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{spec.specialists.eyebrow}</span>
                <h2>{spec.specialists.heading}</h2>
              </div>
            </div>

            <div className={spec.specialists.cards.length > 1 ? "braces-team-pair" : undefined}>
              {spec.specialists.cards.map((doc) => (
                <article key={doc.name + doc.title} className="whitening-specialist-grid braces-team-card">
                  {doc.image ? (
                    <Image
                      src={doc.image}
                      alt={doc.imageAlt}
                      width={320}
                      height={400}
                    />
                  ) : (
                    <div
                      className="team-photo-placeholder braces-team-placeholder"
                      aria-label={doc.imageAlt}
                    >
                      <span className="team-initials">{doc.initials}</span>
                      <span className="team-placeholder-label">{doc.name}</span>
                    </div>
                  )}
                  <div>
                    <span className="eyebrow">{doc.badge}</span>
                    <h3>{doc.title}</h3>
                    <p>
                      <strong>Qualifications:</strong> {doc.qualifications}
                    </p>
                    {doc.registration && (
                      <p>
                        <strong>Registration:</strong> Delhi State Dental Council Reg. No.{" "}
                        <strong>{doc.registration}</strong>
                      </p>
                    )}
                    <p>
                      <strong>{doc.expertiseTitle}:</strong> <RichText content={doc.expertise} />
                    </p>
                    <Link href={doc.profileHref} className="text-link">
                      {doc.profileLabel} <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Block 7: Before & After Showcase First, Followed by Patient Reviews */}
        <section className="section-pad whitening-gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{spec.results.eyebrow}</span>
                <h2>{spec.results.heading}</h2>
              </div>
            </div>

            {spec.results.intro && (
              <p className="whitening-section-intro">
                <RichText content={spec.results.intro} />
              </p>
            )}

            {spec.results.sliders && spec.results.sliders.length > 0 && (
              <div className="ba-grid">
                {ensureMinThreeCases(spec.results.sliders, 3).map((slider) => (
                  <BeforeAfterSlider key={slider.id} {...slider} />
                ))}
              </div>
            )}

            {spec.results.showcase && !spec.results.showcaseAfterReviews && (
              <>
                <figure
                  className={`whitening-diagnostic-visual${
                    isPortraitClinicImage(spec.results.showcase.src) ? " gd-visual-portrait" : ""
                  }`}
                >
                  <Image
                    src={spec.results.showcase.src}
                    alt={spec.results.showcase.alt}
                    width={320}
                    height={240}
                    sizes="(max-width: 640px) 100vw, 300px"
                  />
                  <figcaption>
                    <RichText content={spec.results.showcase.caption} />
                  </figcaption>
                </figure>

                {!spec.infectionControl && spec.results.showcase.safetyBadge && (
                  <div className="braces-inclusions-box">
                    <h3>{spec.results.showcase.safetyBadge.title}</h3>
                    <ul>
                      <li>
                        <ShieldCheck size={17} />
                        <span>
                          <RichText content={spec.results.showcase.safetyBadge.detail} />
                        </span>
                      </li>
                    </ul>
                  </div>
                )}
              </>
            )}

            {spec.results.reviews.length > 0 && (
              <div className="gd-results-reviews-block">
                <span className="gd-results-reviews-eyebrow">Verified Google Reviews · 4.8★ ({CLINIC_INFO.googleReviewCount}+ Reviews)</span>
                <h3 className="gd-results-reviews-heading">
                  {spec.results.reviewsHeading || "Read Real Reviews from Real People"}
                </h3>
                {spec.results.reviews.map((review, idx) => (
                  <blockquote
                    key={review.cite + idx}
                    className="whitening-review"
                    style={idx === 0 ? { marginTop: 0 } : undefined}
                  >
                    <div aria-label="5 out of 5 stars">★★★★★</div>
                    <p>&ldquo;{review.quote}&rdquo;</p>
                    <cite>{review.cite}</cite>
                  </blockquote>
                ))}
              </div>
            )}

            {spec.results.showcase && spec.results.showcaseAfterReviews && (
              <>
                <figure className="whitening-diagnostic-visual">
                  <Image
                    src={spec.results.showcase.src}
                    alt={spec.results.showcase.alt}
                    width={320}
                    height={190}
                  />
                  <figcaption>
                    <RichText content={spec.results.showcase.caption} />
                  </figcaption>
                </figure>

                {!spec.infectionControl && spec.results.showcase.safetyBadge && (
                  <div className="braces-inclusions-box">
                    <h3>{spec.results.showcase.safetyBadge.title}</h3>
                    <ul>
                      <li>
                        <ShieldCheck size={17} />
                        <span>
                          <RichText content={spec.results.showcase.safetyBadge.detail} />
                        </span>
                      </li>
                    </ul>
                  </div>
                )}
              </>
            )}

            {spec.results.techStrip && (
              <TechMarqueeStrip techStrip={spec.results.techStrip} />
            )}
          </div>
        </section>

        {/* Dedicated Sterilization & Infection Control Section */}
        {spec.infectionControl && (
          <section
            id={spec.infectionControl.id ?? "strict-infection-control"}
            className="section-pad gd-sterilization-block"
          >
            <div className="container">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">
                    {spec.infectionControl.eyebrow ?? "STRICT INFECTION CONTROL & SAFETY"}
                  </span>
                  <h2>{spec.infectionControl.heading}</h2>
                </div>
              </div>

              <div className="gd-sterilization-card">
                <div className="gd-sterilization-media">
                  <Image
                    src={spec.infectionControl.imageSrc}
                    alt={spec.infectionControl.imageAlt}
                    width={420}
                    height={spec.infectionControl.imageContain ? 420 : 280}
                    className={spec.infectionControl.imageContain ? "is-contain" : undefined}
                  />
                </div>
                <div className="gd-sterilization-body">
                  <h3>
                    <ShieldCheck size={20} aria-hidden="true" />{" "}
                    {spec.infectionControl.badgeTitle}
                  </h3>
                  <p>
                    <RichText content={spec.infectionControl.detail} />
                  </p>
                  <Link
                    href={spec.infectionControl.linkHref ?? "/about/sterilization"}
                    className="text-link"
                  >
                    {spec.infectionControl.linkLabel ??
                      "Explore Our 7-Step Sterilization Protocol"}{" "}
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Block 8: Dentist-Reviewed FAQs */}
        <section className="section-pad whitening-faq">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{spec.faqs.eyebrow}</span>
                <h2>{spec.faqs.heading}</h2>
              </div>
            </div>
            <FaqAccordion
              renderedItems={spec.faqs.items.map((item) => ({
                question: item.question,
                content: <RichText content={item.answerRich ?? item.answer} />,
              }))}
            />
          </div>
        </section>

        {/* Related Treatments Callout */}
        <section className="section-pad whitening-related">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{spec.related.eyebrow}</span>
                <h2>
                  <RichText content={spec.related.heading} />
                </h2>
              </div>
            </div>
            {spec.related.intro && (
              <p className="whitening-section-intro">
                <RichText content={spec.related.intro} />
              </p>
            )}
            <div className="whitening-related-grid">
              {spec.related.links.map((item) => (
                <Link key={item.href + item.label} href={item.href}>
                  <strong>{item.badge}</strong>
                  <span>
                    {item.label} <ArrowUpRight size={16} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="whitening-final-cta">
          <div className="container">
            <span className="eyebrow eyebrow-light">
              <ShieldCheck size={14} /> GOEL DENTAL · MALVIYA NAGAR, SOUTH DELHI
            </span>
            <h2>{spec.finalCta.heading}</h2>
            <p>Visit Goel Dental at {CLINIC_INFO.malviyaNagar.shortAddress}</p>
            <p>Clinic Hours: {CLINIC_INFO.hoursPrimary} (Sunday Open · Closed on Fridays)</p>
            <TreatmentCtaGroup
              location="final_cta"
              variant="dark"
              bookLabel={spec.finalCta.bookLabel ?? heroCta.bookLabel}
              bookEvent={heroCta.bookEvent}
              category={heroCta.category}
              concern={heroCta.concern}
              note={spec.finalCta.note ?? heroCta.note}
              whatsappText={heroCta.whatsappText}
              whatsappButtonText={spec.finalCta.whatsappButtonText}
              checkOfferLabel={spec.finalCta.checkOfferLabel}
              checkOfferMode={spec.finalCta.checkOfferMode}
            />
          </div>
        </section>
      </main>
      <SiteFooter />
      {!spec.disableAutoSchema && <JsonLd data={procedureSchema} />}
      {!spec.disableAutoSchema && <JsonLd data={faqSchema} />}
    </>
  );
}
