"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock3,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ClinicCtaBanner } from "@/components/ui/clinic-cta-banner";
import { GatedOfferModal } from "@/components/ui/gated-offer-modal";
import { BookAppointmentButton } from "@/components/forms/booking-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { CLINIC_INFO, DOCTORS } from "@/data/clinic";
import type { TreatmentItem } from "@/data/treatments";
import { trackEvent } from "@/lib/analytics";

type TabKey = "overview" | "procedure" | "benefits" | "faqs";

export function TreatmentDetailView({ treatment }: { treatment: TreatmentItem }) {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [offerOpen, setOfferOpen] = useState(false);

  const specialist =
    DOCTORS.find((doc) => doc.slug === treatment.specialistSlug) ?? DOCTORS[0];

  const parentLabel =
    treatment.kind === "advanced" ? "Advanced Dentistry" : "Treatments";
  const parentHref =
    treatment.kind === "advanced" ? "/advanced-dentistry" : "/treatments";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: treatment.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: treatment.title,
    description: treatment.summary,
    procedureType: treatment.group,
    howPerformed: treatment.procedure.map((s) => `${s.title}: ${s.detail}`).join(" "),
    performer: {
      "@type": "Physician",
      name: specialist.name,
      medicalSpecialty: specialist.role,
    },
    availableAtOrFrom: {
      "@type": "Dentist",
      name: "Goel Dental",
      telephone: CLINIC_INFO.phoneRaw,
    },
  };

  return (
    <>
      <SiteHeader />
      <main id="top">
        {/* Hero with Breadcrumb matching UI Design System */}
        <section className="td-hero">
          <div className="container td-hero-grid">
            <div className="td-hero-copy">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: parentLabel, href: parentHref },
                  { label: treatment.shortTitle },
                ]}
              />

              <span className="eyebrow">
                <span className="eyebrow-dot" /> {treatment.eyebrow}
              </span>
              <h1>{treatment.title}</h1>
              <p className="td-hero-lead">{treatment.summary}</p>

              <div className="td-meta-strip">
                <div>
                  <span>Published Fee</span>
                  <strong>{treatment.priceLabel}</strong>
                </div>
                <div>
                  <span>Typical Duration</span>
                  <strong>
                    <Clock3 size={14} /> {treatment.duration}
                  </strong>
                </div>
                <div>
                  <span>Lead Specialist</span>
                  <strong>{specialist.name}</strong>
                </div>
              </div>

              <div className="td-hero-actions">
                <BookAppointmentButton
                  className="button button-primary"
                  note={treatment.shortTitle}
                  source={`treatment_${treatment.slug}`}
                  onClickBefore={() => trackEvent("book_treatment_click", { treatment: treatment.slug })}
                >
                  Book Consultation <ArrowUpRight size={16} />
                </BookAppointmentButton>
                <a
                  href={`${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
                    `Hi Goel Dental, I would like to ask about ${treatment.shortTitle}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-outline"
                  onClick={() => trackEvent("whatsapp_us", { treatment: treatment.slug })}
                >
                  <MessageCircle size={16} /> WhatsApp Clinic
                </a>
              </div>

              {treatment.hasComboOffer && (
                <button
                  type="button"
                  className="whitening-offer-trigger"
                  onClick={() => {
                    setOfferOpen(true);
                    trackEvent("check_offer_click", { treatment: treatment.slug });
                  }}
                >
                  Check Offer <span>{treatment.comboOfferSummary}</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>

            <div className="td-hero-visual">
              <div className="td-hero-image-box">
                <Image
                  src={treatment.heroImage}
                  alt={treatment.heroAlt}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                  className="td-hero-img"
                />
              </div>
              <div className="td-hero-badge">
                <BadgeCheck size={16} /> Written fee confirmed before treatment
              </div>
            </div>
          </div>
        </section>

        {/* Tabbed Clinical Breakdown (Overview | Procedure | Benefits | FAQs) */}
        <section className="section-pad td-tabs-section">
          <div className="container">
            <div className="td-tabs-bar" role="tablist" aria-label="Treatment details tabs">
              {(
                [
                  ["overview", "Overview"],
                  ["procedure", "Procedure"],
                  ["benefits", "Benefits"],
                  ["faqs", "FAQs"],
                ] as [TabKey, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === key}
                  className={`td-tab${activeTab === key ? " active" : ""}`}
                  onClick={() => setActiveTab(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="td-main-layout">
              <div className="td-tab-content">
                {activeTab === "overview" && (
                  <div className="td-panel">
                    <h2>Clinical Overview</h2>
                    {treatment.overview.map((paragraph) => (
                      <p key={paragraph} className="td-prose">
                        {paragraph}
                      </p>
                    ))}
                    <div className="td-highlights">
                      <h3>Key Clinical Highlights</h3>
                      <ul>
                        {treatment.highlights.map((item) => (
                          <li key={item}>
                            <CheckCircle2 size={17} /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === "procedure" && (
                  <div className="td-panel">
                    <h2>Step-by-Step Procedure at Goel Dental</h2>
                    <div className="td-steps-grid">
                      {treatment.procedure.map((step) => (
                        <article key={step.step} className="td-step-card">
                          <span>{step.step}</span>
                          <h3>{step.title}</h3>
                          <p>{step.detail}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "benefits" && (
                  <div className="td-panel">
                    <h2>Why Patients Choose Goel Dental</h2>
                    <div className="td-benefits-grid">
                      {treatment.benefits.map((b) => (
                        <article key={b.title} className="td-benefit-card">
                          <Sparkles size={18} />
                          <h3>{b.title}</h3>
                          <p>{b.detail}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "faqs" && (
                  <div className="td-panel">
                    <h2>Frequently Asked Questions</h2>
                    <div className="whitening-faq-list">
                      {treatment.faqs.map((faq) => (
                        <details key={faq.question} open>
                          <summary>
                            {faq.question} <ChevronDown size={18} />
                          </summary>
                          <p>{faq.answer}</p>
                        </details>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Specialist & Quote Sidebar */}
              <aside className="td-sidebar">
                <div className="td-specialist-card">
                  <div className="td-specialist-photo">
                    {specialist.image ? (
                      <Image
                        src={specialist.image}
                        alt={specialist.name}
                        width={92}
                        height={92}
                      />
                    ) : (
                      <div className="team-photo-placeholder" style={{ width: 92, height: 92, borderRadius: "50%" }}>
                        <span className="team-initials" style={{ width: 64, height: 64, fontSize: 20 }}>
                          {specialist.initials}
                        </span>
                      </div>
                    )}
                  </div>
                  <span className="eyebrow">LEAD SPECIALIST</span>
                  <h3>{specialist.name}</h3>
                  <p className="td-spec-role">{specialist.role}</p>
                  <p className="td-spec-qual">{specialist.qualifications}</p>
                  <Link href={`/about/team#${specialist.slug}`} className="text-link">
                    View Specialist Profile <ArrowUpRight size={15} />
                  </Link>
                </div>

                <div className="td-quote-box">
                  <span className="eyebrow">TRANSPARENT PRICING</span>
                  <h3>Written Estimate Before Starting</h3>
                  <p>
                    Estimated range: <strong>{treatment.priceLabel}</strong>. Unlock our full 2026 published fee schedule or claim clinic offers.
                  </p>
                  <button
                    type="button"
                    className="button button-primary"
                    onClick={() => setOfferOpen(true)}
                  >
                    Unlock 2026 Fee Guide <ArrowUpRight size={16} />
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Cross-Linked Treatments & Technologies */}
        <section className="section-pad td-related-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CONNECTED CARE &amp; SPECIALISTS</span>
                <h2>
                  Related treatments &amp; <em>technology.</em>
                </h2>
              </div>
              <Link href={parentHref} className="button button-outline">
                All {parentLabel} <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="whitening-related-grid">
              {treatment.internalLinks.map((link) => (
                <Link key={link.href + link.label} href={link.href}>
                  <strong>{link.label}</strong>
                  <span>
                    {link.description} <ArrowUpRight size={16} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Always-Visible Summary FAQs for SEO crawlers */}
        <section className="section-pad td-seo-faq">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">PATIENT QUESTIONS</span>
                <h2>
                  {treatment.shortTitle} FAQs <em>in South Delhi.</em>
                </h2>
              </div>
            </div>
            <div className="whitening-faq-list">
              {treatment.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    {faq.question} <ChevronDown size={18} />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <ClinicCtaBanner
          heading={`Ready for an honest specialist opinion on ${treatment.shortTitle}?`}
        />
      </main>
      <SiteFooter />
      {offerOpen && (
        <GatedOfferModal
          mode={treatment.slug.includes("ems-gbt") || treatment.slug.includes("scaling") ? "whitening" : "quote"}
          defaultTreatment={treatment.shortTitle}
          onClose={() => setOfferOpen(false)}
        />
      )}
      <JsonLd data={procedureSchema} />
      <JsonLd data={faqSchema} />
    </>
  );
}
