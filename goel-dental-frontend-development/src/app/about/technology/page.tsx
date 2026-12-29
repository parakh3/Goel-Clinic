import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, ImageIcon, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { SectionHeader } from "@/components/ui/section-header";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { BookAppointmentButton } from "@/components/forms/booking-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { CLINIC_INFO, TECHNOLOGIES } from "@/data/clinic";

export const metadata: Metadata = {
  title: { absolute: "Advanced Dental Technology (21 Systems) | Goel Dental Delhi" },
  description:
    "Explore Goel Dental's 21 in-house clinical technologies: Dental Microscope, CEREC Same-Day CAD/CAM, Claronav EVO Robot, Swiss EMS GBT, OPG/CBCT, W&H Physiodispenser & Runyes Class-B Autoclave.",
  alternates: { canonical: "/about/technology" },
};

const TECHNOLOGY_FAQS = [
  {
    question: "1. Do you charge extra for using the 25× dental microscope or digital scanners?",
    answer:
      "No. Digital RVG X-rays, intraoral 3D scans, and magnification are part of our standard diagnostic and clinical precision—never billed as surprise add-ons. When a specialized procedure like microscopic root canal therapy or a 3D CBCT scan is recommended, the exact fee is shared in writing before you approve treatment.",
  },
  {
    question: "2. How safe are your 3D CBCT and digital RVG X-ray machines?",
    answer:
      "Our Sirona Digital RVG sensors and ultra-low-dose 3D CBCT systems reduce radiation exposure by up to 80% compared to traditional film X-rays. Having them in-house also means you get instant 3D diagnostic clarity during your appointment without travelling to an outside scan center.",
  },
  {
    question: "3. Can I really get a permanent crown or veneer in a single visit?",
    answer:
      "Yes. Because our chairside CEREC Primescan camera, Primemill milling unit, Ivoclar glazing furnace, and extensive ceramic block inventory are all on-site in Malviya Nagar, permanent lithium disilicate (E.max) and zirconia crowns, inlays, and veneers are routinely completed in one sitting.",
  },
  {
    question: "4. How is Swiss EMS Guided Biofilm Therapy (GBT) different from regular scaling?",
    answer:
      "Traditional ultrasonic scaling uses cold water and metal tips that can feel sensitive on exposed roots. Swiss EMS GBT uses body-temperature warm water and a gentle erythritol powder jet to lift coffee, tea, and tobacco stains painlessly without scratching natural enamel or dental implants.",
  },
  {
    question: "5. Are all handpieces and surgical instruments sterilized between patients?",
    answer:
      "Yes. Every handpiece, ultrasonic tip, and surgical tool goes through our QCI-certified 7-step sterilization protocol using Runyes Class-B vacuum autoclaves and is sealed in an individual pouch opened chairside in front of you.",
  },
];

export default function TechnologyPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: TECHNOLOGY_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SiteHeader />
      <main id="top">
        {/* Section 1: Hero Banner (Quick Call defaults to General Dental Checkup) */}
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "About Goel Dental", href: "/about" },
            { label: "Technology" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> 21 CLINICAL SYSTEMS UNDER ONE ROOF
            </>
          }
          title="Precision-driven dental technology for safer, faster care."
          lead="Every tool in our Malviya Nagar operatory is chosen for tangible patient benefit: sharper diagnosis, less drilling, zero messy putty impressions, and single-visit convenience."
          quickCallDefaultTopic="General Dental Checkup"
        />

        {/* Section 2: Intro Section */}
        <section className="section-pad tech-intro-section">
          <div className="container">
            <div className="tech-intro-card">
              <span className="eyebrow">
                <span className="eyebrow-dot" /> 21 IN-HOUSE CLINICAL SYSTEMS
              </span>
              <h2>
                Technology chosen for <em>gentler, single-visit care.</em>
              </h2>
              <p>
                We don&rsquo;t invest in machines for show—every system in our Malviya Nagar clinic
                exists to eliminate outside scan trips, multi-week lab waits, and guesswork. Explore
                the exact diagnostic, microscopic, and same-day digital tools behind your treatment.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Advanced Dental Technology at a Glance (21 Cards) */}
        <section className="section-pad">
          <div className="container">
            <SectionHeader
              eyebrow="IN-HOUSE EQUIPMENT DIRECTORY"
              title={
                <>
                  Advanced Dental Technology <em>at a Glance</em>
                </>
              }
            />

            <div className="gd-grid-3 tech-directory-grid">
              {TECHNOLOGIES.map((tech, idx) => (
                <article id={tech.id} key={tech.id} className="tour-card tech-system-card">
                  <div
                    className={`tour-card-img tech-card-media${
                      tech.imageDarkBg ? " is-dark" : tech.imageFit === "contain" ? " is-contain" : ""
                    }`}
                  >
                    {tech.image ? (
                      <Image
                        src={tech.image}
                        alt={tech.imageAlt ?? tech.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                        className={tech.imageFit === "contain" ? "tech-card-img is-contain" : "tech-card-img"}
                        style={tech.imagePosition ? { objectPosition: tech.imagePosition } : undefined}
                      />
                    ) : (
                      <div
                        className="tech-card-placeholder"
                        aria-label={tech.imageAlt ?? `${tech.name} image placeholder`}
                      >
                        <ImageIcon size={30} aria-hidden="true" />
                        <strong>{tech.name}</strong>
                        <span>Image coming soon</span>
                      </div>
                    )}
                  </div>

                  <div className="tour-card-body tech-card-body">
                    <span className="eyebrow" style={{ marginBottom: 6 }}>
                      {String(idx + 1).padStart(2, "0")} · {tech.category}
                    </span>
                    <h3>{tech.name}</h3>
                    <p className="tech-card-summary">{tech.summary}</p>
                    <p className="tech-card-benefit">
                      <BadgeCheck size={15} color="#ed741f" aria-hidden="true" />
                      <span>{tech.clinicalBenefit}</span>
                    </p>
                    {tech.ctaHref && tech.ctaLabel && (
                      <Link href={tech.ctaHref} className="text-link tech-card-link">
                        {tech.ctaLabel} <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Technology FAQ Section */}
        <section className="section-pad tech-faq-section">
          <div className="container">
            <SectionHeader
              eyebrow="TECHNOLOGY & CARE FAQS"
              title={
                <>
                  Common questions <em>about our clinical systems.</em>
                </>
              }
            />
            <FaqAccordion
              renderedItems={TECHNOLOGY_FAQS.map((item) => ({
                question: item.question,
                content: <>{item.answer}</>,
              }))}
            />
          </div>
        </section>

        {/* Section 5: Prefooter CTA Section */}
        <section className="whitening-final-cta">
          <div className="container">
            <span className="eyebrow eyebrow-light">PRECISION DENTISTRY IN SOUTH DELHI</span>
            <h2>
              Want to see how 3D scans, microscopy, or CEREC{" "}
              <em>can save your natural tooth?</em>
            </h2>
            <p>
              Visit our Malviya Nagar studio for a detailed MDS consultation and written 2026
              treatment plan—no outside scan runs or multi-week lab delays.
            </p>
            <p>
              {CLINIC_INFO.malviyaNagar.address} • Open Sat–Thu (9:30 AM – 8:00 PM)
            </p>
            <div>
              <BookAppointmentButton className="button button-primary" source="technology_final_cta">
                Book Consultation <ArrowUpRight size={16} />
              </BookAppointmentButton>
              <Link href="/fees" className="button button-light">
                View 2026 Fee Guide
              </Link>
              <a className="whitening-call-link" href={`tel:${CLINIC_INFO.phoneRaw}`}>
                <Phone size={16} /> Call {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={faqSchema} />
    </>
  );
}
