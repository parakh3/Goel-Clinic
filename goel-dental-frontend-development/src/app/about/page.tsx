import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Building2,
  Clock3,
  Hospital,
  MessageCircle,
  Microscope,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { SectionHeader } from "@/components/ui/section-header";
import { IconCard } from "@/components/ui/icon-card";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { BookAppointmentButton } from "@/components/forms/booking-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { PatientConcernsExplorer } from "@/components/about/patient-concerns-explorer";
import { EvolutionComparisonSlider } from "@/components/about/evolution-comparison-slider";
import { AboutVideoWall } from "@/components/about/about-video-wall";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: { absolute: "About Goel Dental | MDS-Led Dental Clinic in South Delhi" },
  description:
    "Discover Goel Dental in Malviya Nagar, South Delhi. Full-time MDS-led care by Dr. Shikha Goel, upfront written fees, QCI sterilization, and same-day CEREC dentistry.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "https://www.goeldentalcare.com/about",
    title: "About Goel Dental | MDS-Led Dental Clinic in South Delhi",
    description:
      "Discover Goel Dental in Malviya Nagar, South Delhi. Full-time MDS-led care by Dr. Shikha Goel, upfront written fees, QCI sterilization, and same-day CEREC dentistry.",
  },
};

const ABOUT_BA_SLIDERS = [
  {
    id: "about-ba-veneers",
    title: "Midline Gap Closure • 6 CEREC E.max Veneers in 2 Days",
    href: "/advanced-dentistry/same-day-cad-cam-porcelain-ceramic-zirconia-veneer",
    system: "CEREC E.max® Veneers",
    shadeOrResult: "2 Days • Gap Closure",
    summary: "Natural tooth proportions and gap closure crafted chairside with zero temporary shells.",
    beforeImage: "/images/clinic/ba-veneers-before.webp",
    afterImage: "/images/clinic/ba-veneers-after.webp",
    beforeLabel: "BEFORE VENEERS",
    afterLabel: "AFTER E.MAX",
    altBefore: "Before E.max porcelain veneers showing front midline gap at Goel Dental South Delhi",
    altAfter: "After 6 CEREC E.max veneers closing front midline gap in Malviya Nagar Delhi",
  },
  {
    id: "about-ba-gbt",
    title: "Heavy Stain Removal • 1-Session Swiss EMS GBT + Whitening",
    href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
    system: "Swiss EMS GBT + Whitening",
    shadeOrResult: "1 Session • Stain Lift",
    summary: "Stubborn coffee, tea, and tobacco deposits lifted gently with warm-water Airflow.",
    beforeImage: "/images/clinic/ba-cleaning-before.webp",
    afterImage: "/images/clinic/ba-cleaning-after.webp",
    beforeLabel: "BEFORE CLEANING",
    afterLabel: "AFTER EMS GBT",
    altBefore: "Before Swiss EMS GBT cleaning showing heavy coffee and tea stains",
    altAfter: "After 1-session Swiss EMS GBT and whitening at Goel Dental South Delhi",
  },
  {
    id: "about-ba-invisalign",
    title: "Wire-Free Alignment • 3D-Planned Invisalign® Clear Aligners",
    href: "/treatments/invisalign-clear-aligners",
    system: "Invisalign® Clear Aligners",
    shadeOrResult: "Wire-Free • 3D Planned",
    summary: "Discreet arch alignment planned digitally from a 3D optical scan with zero metal brackets.",
    beforeImage: "/images/clinic/ba-invisalign-before.webp",
    afterImage: "/images/clinic/ba-invisalign-after.webp",
    beforeLabel: "BEFORE ALIGNERS",
    afterLabel: "AFTER INVISALIGN",
    altBefore: "Before Invisalign clear aligners showing tooth spacing at Goel Dental Delhi",
    altAfter: "After 3D-planned Invisalign clear aligner treatment in South Delhi",
  },
];

const TRAINING_BADGES = [
  "Advanced Training – Germany",
  "Ceramic & Smile Design Specialist",
  "3D Guided Implantology",
  "Robotic & Digital Dentistry",
];

const SAFETY_STANDARDS = [
  { icon: BadgeCheck, label: "Strict MDS Selection Criteria" },
  { icon: Hospital, label: "Hospital Tie-Ups for GA Surgeries" },
  { icon: Clock3, label: "Minimal Waiting Time Scheduling" },
];

const ABOUT_CARDS = [
  {
    icon: Users,
    title: "Team of 8 MDS Dentists",
    text: "Meet our full-time directors and visiting MDS specialists.",
    href: "/about/team",
    cta: "Meet the Team",
  },
  {
    icon: Microscope,
    title: "19 In-House Clinical Systems",
    text: "Tour our CEREC CAD/CAM, 25× Microscope, 3D CBCT & EMS GBT suites.",
    href: "/about/technology",
    cta: "Explore Technology",
  },
  {
    icon: ShieldCheck,
    title: "7-Step QCI Sterilization",
    text: "See our Class-B autoclaves and chairside pouch safety protocol.",
    href: "/about/sterilization",
    cta: "View Hygiene Standards",
  },
  {
    icon: Building2,
    title: "Clinic Images & Tour",
    text: "Step inside our ground-floor Main Shivalik Road clinic & kids' suite.",
    href: "/about/clinic-tour",
    cta: "Take Virtual Tour",
  },
  {
    icon: Award,
    title: "Credibility, Reviews & Warranties",
    text: "Read 2,400+ verified reviews and check our 10-year treatment warranties.",
    href: "/about/credibility",
    cta: "See Proof & Reviews",
  },
];

const ABOUT_FAQS = [
  {
    question: "1. Will Dr. Shikha Goel handle my case personally?",
    answer:
      "Yes—she leads diagnoses and treatment plans full-time, bringing in our visiting MDS specialists only when your procedure calls for orthodontics, periodontics, pedodontics, or oral surgery.",
  },
  {
    question: "2. How do you ensure I am not overcharged?",
    answer:
      "We focus strictly on the problem you came in for and give you a written, itemized fee sheet to approve before any work begins. Most of our prices are listed on the website in the fees section.",
  },
  {
    question: "3. Can complex treatments really finish in one day?",
    answer:
      "Yes—because our 3D scans, CEREC milling suite, and large material stock are all on-site, single-visit root canals, crowns, inlays, and veneers are routine.",
  },
  {
    question: "4. What options do you offer for nervous patients or complex surgeries?",
    answer:
      "We provide gentle topical numbing, laughing-gas sedation right in the chair, and accredited hospital tie-ups whenever general anesthesia is needed.",
  },
];

export default function AboutPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ABOUT_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.goeldentalcare.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About Goel Dental",
        item: "https://www.goeldentalcare.com/about",
      },
    ],
  };

  const clinicSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Goel Dental",
    url: "https://www.goeldentalcare.com/about",
    telephone: CLINIC_INFO.phoneRaw,
    foundingDate: "2010",
    founder: {
      "@type": "Person",
      name: "Dr. Shikha Goel",
      jobTitle: "Founder & Clinical Director",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "14/185-186, Lower Ground Floor, Main Shivalik Road",
      addressLocality: "Malviya Nagar, New Delhi",
      postalCode: "110017",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "719",
      bestRating: "5",
    },
  };

  return (
    <>
      <SiteHeader />
      <main id="top">
        {/* Section 1: Hero Banner (Split Visual + Trust Strip) */}
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "About Goel Dental" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> MALVIYA NAGAR, SOUTH DELHI • EST. 2010
            </>
          }
          title="Dentistry Built Around Your Concerns—Not Corporate Targets."
          lead="Full-time MDS-led dental care designed to eliminate overcharging, painful procedures, outside scan runs, and multi-visit delays."
          actions={
            <>
              <BookAppointmentButton className="button button-primary" source="about_hero">
                Book Consultation <ArrowUpRight size={16} />
              </BookAppointmentButton>
              <a
                href={CLINIC_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-outline"
              >
                <Play size={15} /> Watch Clinic Story (45s)
              </a>
            </>
          }
          image={{
            src: "/images/clinic/dr-shikha-reception.webp",
            alt: "Dr. Shikha Goel at Goel Dental reception in Malviya Nagar South Delhi",
            badge: (
              <>
                <BadgeCheck size={16} /> 4.8★ Google (719+ Reviews) • QCI Certified
              </>
            ),
          }}
        />

        <div className="about-trust-strip" aria-label="Clinic credentials summary">
          <div className="container about-trust-strip-inner">
            <span>
              <BadgeCheck size={15} /> 4.8★ Google (719+ Reviews)
            </span>
            <span>
              <ShieldCheck size={15} /> QCI Certified
            </span>
            <span>
              <Clock3 size={15} /> 16+ Years in South Delhi
            </span>
            <span>
              <Microscope size={15} /> Same-Day CAD/CAM Lab
            </span>
          </div>
        </div>

        {/* Section 2: Patient Concerns -> How We Solved Them (6 Interactive Pills) */}
        <section className="section-pad about-concerns-section">
          <div className="container">
            <SectionHeader
              eyebrow="OUR PROMISE"
              title={
                <>
                  Every detail curated to <em>ease your worries.</em>
                </>
              }
              subtitle="Tap any concern to see how Goel Dental protects your time, comfort, and wallet."
            />
            <PatientConcernsExplorer />
          </div>
        </section>

        {/* Section 3: Interactive Evolution Slider (Old Way vs. Goel Dental Today) */}
        <section className="section-pad">
          <div className="container">
            <SectionHeader
              eyebrow="16 YEARS OF CLINICAL EVOLUTION"
              title={
                <>
                  How we upgraded <em>every step of your care.</em>
                </>
              }
            />
            <EvolutionComparisonSlider />
          </div>
        </section>

        {/* Section 4: Real Patient Stories & Video Wall */}
        <section className="section-pad about-stories-section">
          <div className="container">
            <SectionHeader
              eyebrow="ORDINARY PEOPLE, EXTRAORDINARY SMILES"
              title={
                <>
                  Built on patient trust—<em>not paid awards.</em>
                </>
              }
            />
            <p className="about-philosophy-copy">
              Our reputation has never relied on celebrity endorsements, sponsored plaques, or fake claims
              of treating million-plus patients. Since 2010, over{" "}
              <strong>50,000 everyday patients and families</strong> from Delhi NCR and abroad have
              trusted us to get their treatment right the first time—and referred their loved ones.
            </p>

            <AboutVideoWall />

            <div className="about-ba-heading">
              <span className="eyebrow">REAL TRANSFORMATIONS</span>
              <h3>
                Drag to compare <em>verified results.</em>
              </h3>
            </div>
            <div className="ba-grid">
              {ABOUT_BA_SLIDERS.map((item) => (
                <BeforeAfterSlider key={item.id} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Clinical Leadership & Standards */}
        <section className="section-pad">
          <div className="container">
            <SectionHeader
              eyebrow="CLINICAL LEADERSHIP"
              title={
                <>
                  Led full-time by <em>Dr. Shikha Goel (MDS).</em>
                </>
              }
            />

            <div className="about-leader-card">
              <div className="about-leader-portrait-col">
                <div className="about-leader-portrait">
                  <Image
                    src="/images/clinic/dr-shikha-portrait.webp"
                    alt="Dr. Shikha Goel MDS Founder and Clinical Director at Goel Dental South Delhi"
                    fill
                    sizes="(max-width: 900px) 100vw, 340px"
                  />
                </div>
                <div className="about-training-badges">
                  {TRAINING_BADGES.map((label) => (
                    <span key={label}>
                      <Sparkles size={13} aria-hidden="true" /> {label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="about-leader-copy">
                <span className="eyebrow">FOUNDER &amp; CLINICAL DIRECTOR · REG. NO. A-15208</span>
                <h3>Dr. Shikha Goel</h3>
                <p className="about-leader-qual">
                  BDS, MDS (Conservative Dentistry &amp; Endodontics) · 16+ Years Experience
                </p>
                <p>
                  Founder &amp; Clinical Director (BDS, MDS Conservative Dentistry &amp; Endodontics,
                  Reg. No. A-15208). With 16+ years of clinical experience and international training in{" "}
                  <strong>Germany, Ceramics, Implantology, and Robotic Dentistry</strong>, Dr. Shikha
                  personally oversees diagnostics and collaborates with our visiting MDS Orthodontists,
                  Periodontists, Pedodontists, and Oral Surgeons.
                </p>

                <div className="about-safety-pills">
                  {SAFETY_STANDARDS.map(({ icon: Icon, label }) => (
                    <span key={label} className="about-safety-pill">
                      <Icon size={16} aria-hidden="true" /> {label}
                    </span>
                  ))}
                </div>

                <Link href="/about/team#dr-shikha-goel" className="text-link">
                  View Full Credentials &amp; Team <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Explore Goel Dental in Depth (5 Visual Hub Cards) */}
        <section className="section-pad about-hub-section">
          <div className="container">
            <SectionHeader
              eyebrow="INSIDE THE PRACTICE"
              title={
                <>
                  Explore Goel Dental <em>in depth.</em>
                </>
              }
            />
            <div className="gd-grid-3">
              {ABOUT_CARDS.map(({ icon, title, text, href, cta }, i) => (
                <IconCard
                  key={title}
                  href={href}
                  icon={icon}
                  title={title}
                  subtitle={text}
                  ctaLabel={cta}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Compact FAQ Accordion (4 Questions) */}
        <section className="section-pad">
          <div className="container">
            <SectionHeader
              eyebrow="QUICK ANSWERS"
              title={
                <>
                  Common questions <em>before you visit.</em>
                </>
              }
            />
            <FaqAccordion
              renderedItems={ABOUT_FAQS.map((item) => ({
                question: item.question,
                content: <>{item.answer}</>,
              }))}
            />
          </div>
        </section>

        {/* Section 8: Closing Location & Booking Card */}
        <section className="whitening-final-cta">
          <div className="container">
            <span className="eyebrow eyebrow-light">VISIT US IN SOUTH DELHI</span>
            <h2>
              Experience unhurried, <em>honest dental care.</em>
            </h2>
            <p>
              Lower Ground-floor clinic on Shivalik Road, Malviya Nagar—10 minutes from Gate 1 of
              Malviya Nagar Metro, with dedicated parking and wheelchair access.
            </p>
            <p>
              Open Saturday through Thursday, 9:30 AM – 8:00 PM (closed Fridays; emergency slots by
              prior call).
            </p>
            <div>
              <BookAppointmentButton className="button button-primary" source="about_final_cta">
                Book Consultation <ArrowUpRight size={16} />
              </BookAppointmentButton>
              <Link href="/fees" className="button button-light">
                View 2026 Fee Guide
              </Link>
              <a
                href={`${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
                  "Hi Goel Dental, I'd like to book a consultation in Malviya Nagar."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="whitening-call-link"
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={clinicSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
