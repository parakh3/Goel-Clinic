import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  BadgeCheck,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ConcernTriage } from "@/components/ui/concern-triage";
import { TreatmentsShowcase } from "@/components/home/treatments-showcase";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { SectionHeader } from "@/components/ui/section-header";
import { BookAppointmentButton } from "@/components/forms/booking-provider";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { ClinicStatusBadge } from "@/components/ui/clinic-status-badge";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { SmileCostEstimator } from "@/components/ui/smile-cost-estimator";
import { TechnologyCarousel } from "@/components/home/technology-carousel";
import { ReviewsGrid } from "@/components/ui/reviews-grid";
import { VideoTestimonialsGrid } from "@/components/ui/video-testimonials-grid";
import { InternationalBanner } from "@/components/home/international-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { HeroTrustStrips } from "@/components/ui/hero-trust-strips";
import { QuickCallbackForm } from "@/components/forms/quick-callback-form";
import {
  BEFORE_AFTER_CASES,
  CLINIC_INFO,
  DOCTORS,
} from "@/data/clinic";

const HOME_FAQS = [
  {
    question: "Are fees shared in writing before starting any treatment?",
    answer:
      "Yes—after your specialist examination and any digital X-ray/scan, we present a clear written treatment plan with exact fee options before beginning.",
  },
  {
    question: "Is Goel Dental open on Sundays, and how fast do you confirm bookings?",
    answer:
      "Yes, we are open Saturday through Thursday (9:30 AM – 8:00 PM), including Sundays (closed on Fridays). Our front desk confirms requests within 30 minutes during clinic hours.",
  },
  {
    question: "How do you keep root canals and extractions comfortable for anxious patients?",
    answer:
      "Every procedure starts with topical numbing gel and targeted local anesthesia, plus optional Nitrous Oxide (laughing gas) conscious sedation for nervous adults and children.",
  },
  {
    question: "How are dental instruments sterilized between patients?",
    answer:
      "All instruments follow a QCI-certified 7-step sterilization protocol using Class-B vacuum autoclaves, individually sealed pouches, and chairside opening in front of each patient.",
  },
  {
    question: "How do I find a trusted dentist near me in Malviya Nagar for same-day appointments?",
    answer:
      "If you are searching for a trusted dentist near me in Malviya Nagar, Goel Dental is conveniently located on Main Shivalik Road (14/185-186, Lower Ground Floor, Malviya Nagar, New Delhi 110017), just minutes from Saket, Hauz Khas, Green Park, Panchsheel Park, and Khirki Extension. Led by Dr. Shikha Goel with a team of MDS specialists, our QCI-certified clinic offers painless single-sitting root canals, dental implants, teeth cleaning, and urgent toothache relief—online appointment booking and same-day walk-in slots available.",
  },
];

export function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const dentistSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": "https://www.goeldentalcare.com/#dentist",
    name: "Goel Dental",
    alternateName: "Goel Dental Care",
    description:
      "QCI-certified multispecialty dental clinic on Main Shivalik Road, Malviya Nagar, South Delhi. Led by Dr. Shikha Goel (MDS) offering same-day appointments, microscopic root canals, dental implants, CEREC crowns, veneers, EMS GBT cleaning, and Invisalign.",
    url: "https://www.goeldentalcare.com/",
    image: "https://www.goeldentalcare.com/images/clinic/tour-reception.webp",
    logo: "https://www.goeldentalcare.com/goel-dental-logo.png",
    hasMap: CLINIC_INFO.malviyaNagar.mapUrl,
    telephone: "+919310207552",
    email: "info@goeldentalcare.com",
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    founder: {
      "@type": "Person",
      name: "Dr. Shikha Goel",
      jobTitle: "Founder & Clinical Director",
      image: "https://www.goeldentalcare.com/images/clinic/dr-shikha-goel.webp",
    },
    areaServed: [
      { "@type": "Place", name: "Malviya Nagar, New Delhi" },
      { "@type": "Place", name: "Shivalik, New Delhi" },
      { "@type": "Place", name: "Saket, New Delhi" },
      { "@type": "Place", name: "Hauz Khas, New Delhi" },
      { "@type": "Place", name: "Green Park, New Delhi" },
      { "@type": "Place", name: "Panchsheel Park, New Delhi" },
      { "@type": "Place", name: "Khirki Extension, New Delhi" },
      { "@type": "Place", name: "Sheikh Sarai, New Delhi" },
      { "@type": "Place", name: "Greater Kailash, New Delhi" },
      { "@type": "AdministrativeArea", name: "South Delhi" },
    ],
    medicalSpecialty: [
      "Endodontics",
      "Cosmetic Dentistry",
      "Implantology",
      "Orthodontics",
      "Prosthodontics",
      "Periodontics",
      "Oral Surgery",
      "Pediatric Dentistry",
    ],
    availableService: [
      { "@type": "MedicalProcedure", name: "Single-Sitting & Microscopic Root Canal Treatment" },
      { "@type": "MedicalProcedure", name: "Dental Implants (3D CBCT-Guided)" },
      { "@type": "MedicalProcedure", name: "Teeth Cleaning & Swiss EMS GBT Airflow" },
      { "@type": "MedicalProcedure", name: "Same-Day CEREC CAD/CAM Crowns & Veneers" },
      { "@type": "MedicalProcedure", name: "Invisalign & Clear Aligners" },
      { "@type": "MedicalProcedure", name: "Philips Zoom! Teeth Whitening" },
      { "@type": "MedicalProcedure", name: "Wisdom Tooth Extraction" },
      { "@type": "MedicalProcedure", name: "Emergency Dental Care" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "14/185-186, Lower Ground Floor, Main Shivalik Road, Malviya Nagar",
      addressLocality: "New Delhi",
      postalCode: "110017",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.5355,
      longitude: 77.2116,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:30",
        closes: "20:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: String(CLINIC_INFO.googleReviewCount),
      bestRating: "5",
    },
    sameAs: [
      CLINIC_INFO.social.facebook,
      CLINIC_INFO.social.instagram,
      CLINIC_INFO.social.youtube,
      CLINIC_INFO.malviyaNagar.mapUrl,
    ],
  };

  return (
    <>
      <SiteHeader />
      <main id="top">
        {/* Seamless Blended Full-Bleed Hero */}
        <section className="gd-hero-shell">
          <div className="gd-unified-hero-stage">
            <div className="gd-hero-backdrop">
              <Image
                src="/goel-reference-hero.webp"
                alt="Happy patient smiling during dental care at Goel Dental Malviya Nagar, South Delhi"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1460px) 100vw, 1460px"
                className="gd-hero-bg-img"
              />
              <div className="gd-hero-gradient" aria-hidden="true" />
            </div>

            <div className="container gd-hero-foreground">
              <div className="gd-hero-copy">
                <div className="gd-hero-badges">
                  <span className="gd-pill-badge">Outstanding Patient Experience</span>
                  <ClinicStatusBadge />
                </div>

                <h1>Trusted Dentist &amp; Dental Clinic Near Me in Malviya Nagar, South Delhi</h1>
                <p>
                  Experience world-class, painless dental care with advanced digital technology, QCI-certified
                  sterilization, and 8 MDS specialists under one roof on Main Shivalik Road.
                </p>

                <ul className="gd-hero-local-strip" aria-label="Local clinic highlights">
                  <li>
                    <Star size={14} fill="currentColor" aria-hidden="true" />
                    <span>4.8★ ({CLINIC_INFO.googleReviewCount}+ Google Reviews)</span>
                  </li>
                  <li>
                    <MapPin size={14} aria-hidden="true" />
                    <span>Main Shivalik Rd · Near Saket &amp; Hauz Khas</span>
                  </li>
                  <li>
                    <Clock size={14} aria-hidden="true" />
                    <span>Same-Day Slots · Open Sunday</span>
                  </li>
                </ul>

                <div className="gd-hero-actions">
                  <BookAppointmentButton className="button button-primary" source="hero">
                    Book Appointment <ArrowRight size={17} />
                  </BookAppointmentButton>
                  <Link href="/treatments" className="button button-secondary">
                    Explore Treatments
                  </Link>
                </div>

                <div className="gd-hero-local-links">
                  <a href={`tel:${CLINIC_INFO.phoneRaw}`}>
                    <Phone size={13} aria-hidden="true" />
                    Call {CLINIC_INFO.phoneShort}
                  </a>
                  <a
                    href={CLINIC_INFO.malviyaNagar.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin size={13} aria-hidden="true" />
                    Get Directions
                  </a>
                </div>
              </div>

              <QuickCallbackForm defaultTopic="General Dental Checkup" />
            </div>
          </div>

          <HeroTrustStrips />
        </section>

        {/* 11-Tab Interactive Symptom Guide */}
        <section className="section-pad gd-triage-section">
          <div className="container">
            <RevealOnScroll>
              <SectionHeader
                eyebrow="START HERE · INTERACTIVE SYMPTOM GUIDE"
                title={
                  <>
                    What brings you <em>in today?</em>
                  </>
                }
                action={
                  <Link href="/emergency-dental-care" className="button button-outline">
                    In severe pain? Emergency Care <ArrowUpRight size={16} />
                  </Link>
                }
              />
              <ConcernTriage />
            </RevealOnScroll>
          </div>
        </section>

        {/* Welcome / About Practice */}
        <section className="section-pad" id="welcome">
          <div className="container welcome-grid">
            <RevealOnScroll>
              <div className="welcome-visual">
                <div className="welcome-photo">
                  <Image
                    src="/images/clinic/tour-reception.webp"
                    alt="Goel Dental clinic reception and waiting lounge in Malviya Nagar"
                    fill
                    sizes="(max-width: 960px) 100vw, 45vw"
                  />
                </div>
                <div className="experience-card">
                  <span>16+ YEARS IN SOUTH DELHI</span>
                  <strong>
                    Care that
                    <br />
                    <em>feels different.</em>
                  </strong>
                  <span className="experience-rule" />
                </div>
                <div className="round-stamp">
                  <Sparkles size={18} />
                  <span>
                    QCI
                    <br />
                    CERTIFIED
                  </span>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={100}>
              <div className="welcome-copy">
                <span className="eyebrow">WELCOME TO GOEL DENTAL</span>
                <h2>
                  Where clinical precision meets a <em>gentler touch.</em>
                </h2>
                <p className="lead">
                  Founded by Dr. Shikha Goel (BDS, MDS Conservative Dentistry &amp; Endodontics, Reg. No. A-15208), Goel
                  Dental brings MDS specialists from every branch of dentistry together under one roof in Malviya Nagar,
                  South Delhi.
                </p>
                <p>
                  Whether you need gentle Swiss EMS GBT stain removal, a microscope-assisted single-sitting root canal,
                  same-day CEREC porcelain crowns, or 3D CBCT-guided dental implants, every visit begins with an honest
                  diagnosis and a clear written fee plan before treatment starts.
                </p>
                <div className="general-points">
                  <span>
                    <BadgeCheck size={17} /> 16+ years serving Delhi, NCR &amp; international visitors with full-time
                    Director care
                  </span>
                  <span>
                    <BadgeCheck size={17} /> In-house 3D CBCT, CEREC &amp; Erkoform lab — zero outside scan trips or
                    multi-week lab delays
                  </span>
                  <span>
                    <BadgeCheck size={17} /> QCI-certified Class-B sterilization &amp; gentle pediatric care
                  </span>
                </div>
                <Link href="/about" className="text-link">
                  Read our story &amp; credentials <ArrowUpRight size={16} />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* 6-Tab Treatment Cards (100% Synced With Locked 2027 Fees + Mobile Horizontal Scroll) */}
        <section className="treatments-section section-pad" id="services">
          <div className="container">
            <RevealOnScroll>
              <SectionHeader
                eyebrow="23 SPECIALIST TREATMENTS UNDER ONE ROOF"
                title={
                  <>
                    Specialist Treatments. <em>Transparent 2027 Fees.</em>
                  </>
                }
                action={
                  <Link href="/treatments" className="button button-outline">
                    View All Treatments <ArrowUpRight size={16} />
                  </Link>
                }
              />
              <TreatmentsShowcase />
            </RevealOnScroll>
          </div>
        </section>

        {/* Interactive 2027 Cost & Combo Estimator */}
        <section className="section-pad">
          <div className="container">
            <RevealOnScroll>
              <SmileCostEstimator />
            </RevealOnScroll>
          </div>
        </section>

        {/* The Goel Dental Approach (Navy Contrast Section + Quick Patient FAQs) */}
        <section className="difference-section section-pad">
          <div className="container">
            <div className="difference-grid">
              <RevealOnScroll>
                <div className="difference-copy">
                  <span className="eyebrow eyebrow-light">THE GOEL DENTAL APPROACH</span>
                  <h2>
                    Thoughtful details.
                    <br />
                    <em>Meaningful dental care.</em>
                  </h2>
                  <p>
                    We bring together experienced MDS dentists, advanced digital &amp; microscopic technology, and clear
                    guidance so every visit feels calm and transparent.
                  </p>
                  <div className="difference-actions">
                    <Link href="/about/sterilization" className="button button-light">
                      Our 7-Step Sterilization <ArrowUpRight size={16} />
                    </Link>
                    <Link href="/resources/faqs" className="button difference-outline-btn">
                      Browse All FAQs <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
              <RevealOnScroll delay={100}>
                <div className="difference-faq-wrap difference-faq-inline">
                  <div className="difference-faq-head">
                    <span className="eyebrow eyebrow-light">QUICK ANSWERS BEFORE YOUR VISIT</span>
                    <h3>Common Questions Patients Ask Goel Dental</h3>
                  </div>
                  <div className="difference-faq-dark">
                    <FaqAccordion items={HOME_FAQS} />
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* Technology Showcase */}
        <section className="technology-section section-pad">
          <div className="container technology-grid">
            <RevealOnScroll>
              <TechnologyCarousel />
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <div className="technology-copy">
                <span className="eyebrow">THE FUTURE OF DENTISTRY</span>
                <h2>
                  Smarter technology.
                  <br />
                  <em>More comfortable care.</em>
                </h2>
                <p>
                  From 3D digital smile previews and no-putty intraoral scans to same-day CEREC E.max milling and Swiss
                  EMS GBT warm-water cleaning, our in-house diagnostic and digital lab makes visits faster, gentler, and
                  free of outside scan-center delays.
                </p>
                <ul>
                  <li>
                    <BadgeCheck size={17} /> CEREC CAD/CAM Same-Day E.max Crowns, Inlays &amp; Veneers
                  </li>
                  <li>
                    <BadgeCheck size={17} /> In-House 3D CBCT, Digital OPG &amp; 3D-Printed Implant Guides
                  </li>
                  <li>
                    <BadgeCheck size={17} /> 25× Dental Operating Microscope &amp; Rotary Endodontics
                  </li>
                  <li>
                    <BadgeCheck size={17} /> Swiss EMS GBT Airflow, Philips Zoom! &amp; German Erkoform 3D &amp; Sand
                    Blasting Lab
                  </li>
                </ul>
                <Link href="/about/technology" className="text-link">
                  Explore our clinic technology <ArrowUpRight size={16} />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* Kids Dentistry Highlight */}
        <section className="section-pad" style={{ background: "#fff3e9" }}>
          <div className="container welcome-grid">
            <div className="welcome-visual">
              <div className="welcome-photo">
                <Image
                  src="/images/clinic/kids-checkup.webp"
                  alt="Gentle pediatric dental checkup for children at Goel Dental Malviya Nagar South Delhi"
                  fill
                  sizes="(max-width: 960px) 100vw, 45vw"
                />
              </div>
              <div className="experience-card">
                <span>GENTLE KIDS DENTISTRY</span>
                <strong>
                  Tear-free care
                  <br />
                  <em>for little smiles.</em>
                </strong>
                <span className="experience-rule" />
              </div>
              <div className="round-stamp">
                <Baby size={20} />
                <span>
                  KIDS
                  <br />
                  DENTISTRY
                </span>
              </div>
            </div>
            <div className="welcome-copy">
              <span className="eyebrow">PEDIATRIC DENTISTRY</span>
              <h2>
                A calm, welcoming space for <em>children.</em>
              </h2>
              <p className="lead">
                Pediatric care at Goel Dental is led by Dr. Pravesh Bhardwaj (MDS Pedodontics, Reg. No. A-13171) alongside
                full-time pulp specialist Dr. Shikha Goel (MDS Endodontics) and Dr. Prince Bedi (MDS Orthodontics).
              </p>
              <p>
                Using playful Tell-Show-Do guidance—and mild Nitrous Oxide (laughing gas) comfort care when
                needed—children undergo fluoride and colorful glitter fillings, gentle kids root canals, and early
                jaw-growth guidance without fear.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                <Link href="/treatments/kids-fillings" className="text-link">
                  Kids Fillings <ArrowUpRight size={15} />
                </Link>
                <Link href="/treatments/kids-root-canal-treatment" className="text-link">
                  Kids Root Canal <ArrowUpRight size={15} />
                </Link>
                <Link href="/treatments/kids-orthodontics" className="text-link">
                  Kids Orthodontics <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Specialist Team Preview (6 Doctors in 2 Rows) */}
        <section className="section-pad" id="team">
          <div className="container">
            <SectionHeader
              eyebrow="OUR SPECIALIST TEAM"
              title={
                <>
                  Meet the MDS doctors <em>behind your smile.</em>
                </>
              }
              action={
                <Link href="/about/team" className="button button-outline">
                  View All {DOCTORS.length} Specialists <ArrowUpRight size={16} />
                </Link>
              }
            />
            <div className="general-service-grid team-grid">
              {DOCTORS.slice(0, 6).map((doctor) => (
                <article className="team-card" key={doctor.slug}>
                  <div className="team-card-photo">
                    {doctor.image ? (
                      <Image
                        src={doctor.image}
                        alt={`${doctor.name} — ${doctor.role}`}
                        fill
                        sizes="(max-width: 900px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="team-photo-placeholder" aria-label={`${doctor.name} portrait placeholder`}>
                        <span className="team-initials">{doctor.initials}</span>
                        <span className="team-placeholder-label">{doctor.name}</span>
                      </div>
                    )}
                    <span
                      className={`team-employment-badge${doctor.employmentBadge === "IN-HOUSE FULL-TIME" ? " full-time" : ""
                        }`}
                    >
                      {doctor.employmentBadge}
                    </span>
                  </div>
                  <div className="team-card-body">
                    <h3>{doctor.name}</h3>
                    <div className="team-role">{doctor.role}</div>
                    <div className="team-qual">
                      {doctor.qualifications}
                      {doctor.registration ? ` · ${doctor.registration}` : ""}
                    </div>
                    <p>{doctor.bio}</p>
                    <div className="team-card-actions">
                      <a className="team-phone" href={`tel:${CLINIC_INFO.phoneRaw}`}>
                        <Phone size={14} /> {doctor.phone}
                      </a>
                      <Link className="team-read-more" href={`/about/team#${doctor.slug}`}>
                        Full Profile &amp; Credentials <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="team-mobile-swipe-hint" aria-hidden="true">
              Swipe to explore all 6 specialists →
            </p>
          </div>
        </section>

        {/* Real Smile Transformations (Interactive Sliders) */}
        <section className="section-pad" style={{ background: "#fff3e9" }}>
          <div className="container">
            <SectionHeader
              eyebrow="REAL PATIENT RESULTS"
              title={
                <>
                  Drag to compare <em>transformations.</em>
                </>
              }
              action={
                <Link href="/gallery" className="button button-outline">
                  Open Full Gallery &amp; Tour <ArrowUpRight size={16} />
                </Link>
              }
            />
            <div className="ba-grid">
              {BEFORE_AFTER_CASES.map((item) => (
                <BeforeAfterSlider key={item.id} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* Google Reviews & Video Testimonials */}
        <section className="section-pad" id="testimonials">
          <div className="container">
            <SectionHeader
              eyebrow={`4.8★ ON GOOGLE • ${CLINIC_INFO.googleReviewCount}+ PATIENT REVIEWS`}
              title={
                <>
                  Real experiences. <em>More reasons to smile.</em>
                </>
              }
              action={
                <Link href="/about/credibility" className="button button-outline">
                  Credibility &amp; Reviews <ArrowUpRight size={16} />
                </Link>
              }
            />

            <div style={{ display: "grid", gap: 28 }}>
              <ReviewsGrid />
              <VideoTestimonialsGrid />
            </div>
          </div>
        </section>

        {/* International Patients Banner */}
        <section className="section-pad" style={{ paddingTop: 0 }}>
          <div className="container">
            <InternationalBanner />
          </div>
        </section>

        {/* Visit & Direct Clinic Scheduling */}
        <section className="section-pad" style={{ background: "#fff3e9" }} id="appointment">
          <div className="container gd-visit-layout">
            <div className="gd-visit-left">
              <span className="eyebrow">VISIT US IN SOUTH DELHI</span>
              <h2 className="gd-visit-h2">
                Your best smile starts with <em>hello.</em>
              </h2>

              <div className="gd-map-card">
                <iframe
                  title="Goel Dental Malviya Nagar Google Business Profile Map"
                  src={CLINIC_INFO.malviyaNagar.mapEmbedUrl}
                  loading="eager"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="gd-map-iframe"
                />
              </div>

              <div className="gd-card gd-location-details">
                <h3 className="gd-location-title">
                  <MapPin size={18} color="#ed741f" /> {CLINIC_INFO.malviyaNagar.name}
                </h3>
                <p className="gd-location-addr">{CLINIC_INFO.malviyaNagar.address}</p>
                <p className="gd-location-landmark">{CLINIC_INFO.malviyaNagar.landmark}</p>

                <div className="gd-location-rating">
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  <strong>Goel Dental · 4.8★ ({CLINIC_INFO.googleReviewCount}+ Reviews)</strong>
                </div>

                <ul className="gd-location-bullets">
                  {CLINIC_INFO.malviyaNagar.facilities.map((item) => (
                    <li key={item}>
                      <Check size={14} color="#ed741f" /> {item}
                    </li>
                  ))}
                </ul>

                <p className="gd-location-areas">
                  <strong>Serving nearby:</strong> Malviya Nagar, Shivalik, Saket, Hauz Khas, Green Park, Panchsheel
                  Park, Khirki Extension &amp; Greater Kailash — same-day &amp; walk-in slots available.
                </p>

                <a
                  href={CLINIC_INFO.malviyaNagar.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-outline gd-directions-btn"
                >
                  Get Directions <ArrowUpRight size={15} />
                </a>

                <div className="gd-timings-block">
                  <h4>Timings &amp; Contact Details</h4>
                  <p>
                    <Clock size={14} /> {CLINIC_INFO.hoursPrimary} · Friday: Closed · Sunday: Open
                  </p>
                  <p>
                    <Phone size={14} />{" "}
                    <a href={`tel:${CLINIC_INFO.phoneRaw}`}>{CLINIC_INFO.phoneDisplay}</a>,{" "}
                    <a href={`tel:${CLINIC_INFO.emergencyPhoneRaw}`}>{CLINIC_INFO.emergencyPhoneDisplay}</a>
                  </p>
                  <p className="gd-landline-note">
                    Landline:{" "}
                    <a href={`tel:${CLINIC_INFO.landlineRaw}`}>{CLINIC_INFO.landlineDisplay}</a> (Only for calls made
                    in business hours)
                  </p>
                  <p>
                    <Mail size={14} /> <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
                  </p>
                </div>
              </div>
            </div>

            <AppointmentForm />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={dentistSchema} />
      <JsonLd data={faqSchema} />
    </>
  );
}
