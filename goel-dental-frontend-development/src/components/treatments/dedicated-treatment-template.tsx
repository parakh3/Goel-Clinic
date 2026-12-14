import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ChevronDown, ShieldCheck, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { JsonLd } from "@/components/seo/json-ld";
import { TreatmentCtaGroup } from "@/components/treatments/treatment-cta-group";
import { CLINIC_INFO } from "@/data/clinic";

export type RichToken =
  | string
  | { strong: string }
  | { em: string }
  | { link: { label: string; href: string } };

export type RichContent = RichToken | RichToken[];

export interface DedicatedTreatmentSpec {
  slug: string;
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
    heroBadge: string;
    cta: {
      bookLabel: string;
      bookEvent: string;
      category: string;
      concern?: string;
      note: string;
      whatsappText: string;
      checkOfferLabel?: string;
      checkOfferSublabel?: string;
      checkOfferMode?: "whitening" | "quote" | "veneers" | "rct" | "scaling";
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
    cards?: { num: string; title: string; detail: RichContent }[];
    subsections?: { heading?: string; bullets: { title?: string; text: RichContent }[] }[];
    checklist?: { heading: string; items: RichContent[]; note?: RichContent };
    figure?: { src: string; alt: string; caption: RichContent };
  };
  steps: {
    eyebrow: string;
    heading: string;
    intro: RichContent;
    items: { num: string; title: string; detail: RichContent }[];
    checklist?: { heading: string; items: RichContent[]; note?: RichContent };
    figures?: { src: string; alt: string; caption: RichContent }[];
  };
  pricing: {
    eyebrow: string;
    heading: string;
    intro: RichContent;
    tables: {
      title?: string;
      subtitle?: RichContent;
      headers: string[];
      rows: RichContent[][];
      afterNote?: RichContent;
    }[];
    figure?: { src: string; alt: string; caption: RichContent };
    warranty?: { heading: string; items: RichContent[]; afterNote?: RichContent };
    banner?: {
      eyebrow: string;
      heading: string;
      copy: RichContent;
      bookLabel?: string;
      note?: string;
      whatsappText?: string;
      checkOfferLabel?: string;
      checkOfferMode?: "whitening" | "quote" | "veneers" | "rct" | "scaling";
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
    reviews: { quote: string; cite: string }[];
  };
  faqs: {
    eyebrow: string;
    heading: string;
    items: { question: string; answer: string }[];
  };
  related: {
    eyebrow: string;
    heading: string;
    links: { badge: string; label: string; href: string }[];
  };
  finalCta: {
    heading: string;
    bookLabel?: string;
    note?: string;
    checkOfferLabel?: string;
    checkOfferMode?: "whitening" | "quote" | "veneers" | "rct" | "scaling";
  };
}

function RichText({ content }: { content: RichContent }) {
  const tokens = Array.isArray(content) ? content : [content];
  return (
    <>
      {tokens.map((token, idx) => {
        if (typeof token === "string") return <Fragment key={idx}>{token}</Fragment>;
        if ("strong" in token) return <strong key={idx}>{token.strong}</strong>;
        if ("em" in token) return <em key={idx}>{token.em}</em>;
        return (
          <Link key={idx} href={token.link.href} className="text-link">
            {token.link.label} <ArrowUpRight size={14} />
          </Link>
        );
      })}
    </>
  );
}

export function DedicatedTreatmentTemplate({ spec }: { spec: DedicatedTreatmentSpec }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: spec.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.question.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: { "@type": "Answer", text: item.answer },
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
        {/* Block 1: Hero Section (Above the Fold) */}
        <section className="whitening-hero">
          <div className="container whitening-hero-grid">
            <div className="whitening-hero-copy">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  spec.hero.parentCrumb ?? { label: "Treatments", href: "/treatments" },
                  { label: spec.hero.breadcrumbLabel },
                ]}
              />
              <span className="eyebrow">
                <span className="eyebrow-dot" /> {spec.hero.eyebrow}
              </span>
              <h1>{spec.hero.h1}</h1>
              <p>
                <RichText content={spec.hero.lead} />
              </p>

              <div className="whitening-actions">
                <TreatmentCtaGroup
                  location="hero"
                  variant="hero"
                  bookLabel={heroCta.bookLabel}
                  bookEvent={heroCta.bookEvent}
                  category={heroCta.category}
                  concern={heroCta.concern}
                  note={heroCta.note}
                  whatsappText={heroCta.whatsappText}
                  checkOfferLabel={heroCta.checkOfferLabel}
                  checkOfferSublabel={heroCta.checkOfferSublabel}
                  checkOfferMode={heroCta.checkOfferMode}
                />
              </div>
            </div>

            <div className="whitening-hero-visual">
              <Image
                src={spec.hero.heroImage}
                alt={spec.hero.heroAlt}
                width={640}
                height={480}
                priority
                fetchPriority="high"
              />
              <div className="whitening-image-label">
                <Sparkles size={17} /> {spec.hero.heroBadge}
              </div>
            </div>
          </div>
        </section>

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

            {spec.signs.subsections &&
              spec.signs.subsections.map((sub, idx) => (
                <div key={idx} className="braces-inclusions-box">
                  {sub.heading && <h3>{sub.heading}</h3>}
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
                </div>
              ))}

            {spec.signs.checklist && (
              <div className="braces-inclusions-box">
                <h3>{spec.signs.checklist.heading}</h3>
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
            )}

            {spec.signs.figure && (
              <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
                <Image
                  src={spec.signs.figure.src}
                  alt={spec.signs.figure.alt}
                  width={320}
                  height={190}
                />
                <figcaption>
                  <RichText content={spec.signs.figure.caption} />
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

            <div className="whitening-protocol-grid">
              {spec.steps.items.map((step) => (
                <article key={step.num}>
                  <span>{step.num}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>
                      <RichText content={step.detail} />
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {spec.steps.checklist && (
              <div className="braces-inclusions-box">
                <h3>{spec.steps.checklist.heading}</h3>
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
              <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
                <Image
                  src={spec.steps.figures[0].src}
                  alt={spec.steps.figures[0].alt}
                  width={320}
                  height={190}
                />
                <figcaption>
                  <RichText content={spec.steps.figures[0].caption} />
                </figcaption>
              </figure>
            )}

            {spec.steps.figures && spec.steps.figures.length > 1 && (
              <div className="treatment-visual-pair" style={{ marginTop: 22 }}>
                {spec.steps.figures.map((fig) => (
                  <figure key={fig.alt} className="whitening-diagnostic-visual">
                    <Image src={fig.src} alt={fig.alt} width={320} height={190} />
                    <figcaption>
                      <RichText content={fig.caption} />
                    </figcaption>
                  </figure>
                ))}
              </div>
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
                    {table.title}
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
              </div>
            ))}

            {spec.pricing.figure && (
              <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
                <Image
                  src={spec.pricing.figure.src}
                  alt={spec.pricing.figure.alt}
                  width={320}
                  height={190}
                />
                <figcaption>
                  <RichText content={spec.pricing.figure.caption} />
                </figcaption>
              </figure>
            )}

            {spec.pricing.warranty && (
              <div className="braces-inclusions-box">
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
                      checkOfferLabel={spec.pricing.banner.checkOfferLabel}
                      checkOfferMode={spec.pricing.banner.checkOfferMode}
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

        {/* Block 7: Before & After Showcase / Sterilization Assurance + Reviews */}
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
                {spec.results.sliders.map((slider) => (
                  <BeforeAfterSlider key={slider.id} {...slider} />
                ))}
              </div>
            )}

            {spec.results.showcase && (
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

                {spec.results.showcase.safetyBadge && (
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

            {spec.results.reviews.map((review) => (
              <blockquote key={review.cite} className="whitening-review">
                <div aria-label="5 out of 5 stars">★★★★★</div>
                <p>&ldquo;{review.quote}&rdquo;</p>
                <cite>{review.cite}</cite>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Block 8: Dentist-Reviewed FAQs */}
        <section className="section-pad whitening-faq">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{spec.faqs.eyebrow}</span>
                <h2>{spec.faqs.heading}</h2>
              </div>
            </div>
            <div className="whitening-faq-list">
              {spec.faqs.items.map((item) => (
                <details key={item.question}>
                  <summary>
                    {item.question}
                    <ChevronDown size={18} />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Related Treatments Callout */}
        <section className="section-pad whitening-related">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">{spec.related.eyebrow}</span>
                <h2>{spec.related.heading}</h2>
              </div>
            </div>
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
              checkOfferLabel={spec.finalCta.checkOfferLabel}
              checkOfferMode={spec.finalCta.checkOfferMode}
            />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={procedureSchema} />
      <JsonLd data={faqSchema} />
    </>
  );
}
