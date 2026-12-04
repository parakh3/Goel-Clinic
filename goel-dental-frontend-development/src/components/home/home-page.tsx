"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  BadgeCheck,
  Check,
  Clock,
  Globe,
  HeartHandshake,
  MapPin,
  Microscope,
  Phone,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ConcernTriage } from "@/components/ui/concern-triage";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { IconCard } from "@/components/ui/icon-card";
import { SectionHeader } from "@/components/ui/section-header";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { ClinicStatusBadge } from "@/components/ui/clinic-status-badge";
import { SmileCostEstimator } from "@/components/ui/smile-cost-estimator";
import { ReviewsGrid } from "@/components/ui/reviews-grid";
import { VideoTestimonialsGrid } from "@/components/ui/video-testimonials-grid";
import { JsonLd } from "@/components/seo/json-ld";
import {
  BEFORE_AFTER_CASES,
  CLINIC_INFO,
  DOCTORS,
} from "@/data/clinic";

const FEATURED_TREATMENTS = [
  {
    title: "Teeth Cleaning & EMS GBT",
    category: "Preventive",
    popular: true,
    icon: HeartHandshake,
    price: "₹1,500 – ₹4,500",
    detail: "Ultrasonic scaling and warm-water Swiss EMS Airflow to clear plaque and tobacco/coffee stains.",
    href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
  },
  {
    title: "Teeth Whitening",
    category: "Cosmetic",
    popular: true,
    icon: Sparkles,
    price: "₹6,000 – ₹18,000",
    detail: "Dentist-supervised Pola Office, Philips Dash & Zoom! WhiteSpeed LED whitening in 45–60 mins.",
    href: "/treatments/teeth-whitening",
  },
  {
    title: "Microscopic Root Canal",
    category: "Restorative",
    popular: true,
    icon: Microscope,
    price: "₹4,500 – ₹8,500",
    detail: "Single-sitting & 25× microscope-assisted root canals with rotary NiTi files and 3D warm seal.",
    href: "/advanced-dentistry/microscopic-root-canal",
  },
  {
    title: "Dental Implants",
    category: "Restorative",
    popular: true,
    icon: ShieldCheck,
    price: "₹17,000 onward",
    detail: "Free CBCT consult, Claronav robotic placement, and Adin, Osstem, Nobel Biocare & Straumann.",
    href: "/treatments/dental-implants",
  },
  {
    title: "Same-Day CAD/CAM Crowns",
    category: "Restorative",
    popular: true,
    icon: Stethoscope,
    price: "₹8,000 – ₹14,000",
    detail: "3D optical scan and chairside CEREC ceramic/zirconia crowns delivered permanently in 1 visit.",
    href: "/advanced-dentistry/same-day-cad-cam-crown",
  },
  {
    title: "E.max Porcelain Veneers",
    category: "Cosmetic",
    popular: true,
    icon: Sparkles,
    price: "₹10,000 – ₹14,000",
    detail: "Ultra-thin stain-proof porcelain veneers with RayFace 3D smile preview and 10-year warranty.",
    href: "/treatments/dental-veneers",
  },
  {
    title: "Invisalign & Clear Aligners",
    category: "Cosmetic",
    popular: false,
    icon: Smile,
    price: "₹80,000 onward",
    detail: "Removable invisible aligner therapy planned with radiation-free 3D intraoral digital scanning.",
    href: "/treatments/invisalign",
  },
  {
    title: "Tooth-Coloured Fillings",
    category: "Preventive",
    popular: false,
    icon: Check,
    price: "₹800 onward",
    detail: "Mercury-free nano-hybrid composite restorations shade-matched to blend seamlessly.",
    href: "/treatments/tooth-coloured-fillings",
  },
];

const FILTER_TABS = ["Popular", "All", "Cosmetic", "Restorative", "Preventive"] as const;

export function HomePage() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTER_TABS)[number]>("Popular");

  const visibleTreatments = FEATURED_TREATMENTS.filter((item) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Popular") return item.popular;
    return item.category === activeFilter;
  });

  const dentistSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Goel Dental",
    url: "https://www.goeldentalcare.com/",
    telephone: "+919310207552",
    email: "info@goeldentalcare.com",
    priceRange: "₹₹",
    medicalSpecialty: [
      "Endodontics",
      "Cosmetic Dentistry",
      "Implantology",
      "Orthodontics",
      "Pediatric Dentistry",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "14/185, Ground Floor, Main Shivalik Road",
      addressLocality: "Malviya Nagar, New Delhi",
      postalCode: "110017",
      addressRegion: "Delhi",
      addressCountry: "IN",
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
      reviewCount: "719",
    },
  };

  return (
    <>
      <SiteHeader />
      <main id="top">
        {/* Seamless Blended Full-Bleed Hero matching UI Design System */}
        <section className="gd-hero-shell">
          <div className="gd-hero-backdrop">
            <Image
              src="/goel-reference-hero.png"
              alt="Happy patient smiling during dental care at Goel Dental South Delhi"
              fill
              priority
              sizes="100vw"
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

              <h1>
                Expert Dental Care with Advanced Technology
              </h1>
              <p>
                World-class dental treatments, advanced technology and a patient-centric experience – all in one trusted clinic in Malviya Nagar &amp; Kalkaji, South Delhi.
              </p>

              <div className="gd-hero-actions">
                <Link href="/contact" className="button button-primary">
                  Book Appointment <ArrowRight size={17} />
                </Link>
                <Link href="/treatments" className="button button-secondary">
                  Explore Treatments
                </Link>
              </div>
            </div>
          </div>

          <div className="gd-hero-strip">
            <div className="container gd-hero-strip-grid">
              <Link href="/about/technology" className="gd-hero-strip-item">
                <span className="gd-strip-icon">
                  <Microscope size={20} />
                </span>
                <div>
                  <strong>Advanced Technology</strong>
                  <span>CEREC, Zeiss Microscope &amp; Robotic</span>
                </div>
              </Link>
              <Link href="/international-patients" className="gd-hero-strip-item">
                <span className="gd-strip-icon">
                  <Globe size={20} />
                </span>
                <div>
                  <strong>International Patients</strong>
                  <span>Dedicated travel &amp; 1-trip plans</span>
                </div>
              </Link>
              <Link href="/advanced-dentistry/same-day-cad-cam-crown" className="gd-hero-strip-item">
                <span className="gd-strip-icon">
                  <Clock size={20} />
                </span>
                <div>
                  <strong>Same Day Treatments</strong>
                  <span>Single-sitting RCT &amp; CAD/CAM</span>
                </div>
              </Link>
              <Link href="/about/team" className="gd-hero-strip-item">
                <span className="gd-strip-icon">
                  <Users size={20} />
                </span>
                <div>
                  <strong>Experienced Dentists</strong>
                  <span>8 MDS specialists under one roof</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive Symptom / Concern Triage */}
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
                  Founded by Dr. Shikha Goel (MDS, former Research Officer at AIIMS), Goel Dental brings MDS specialists from every branch of dentistry together in Malviya Nagar and Kalkaji.
                </p>
                <p>
                  Whether you need painless EMS GBT stain removal, a microscope-assisted single-sitting root canal, same-day CEREC porcelain crowns, or robotic-guided dental implants, every treatment starts with honest diagnosis and a written fee estimate before anything begins.
                </p>
                <div className="general-points">
                  <span>
                    <BadgeCheck size={17} /> 16+ years serving South Delhi families &amp; global visitors
                  </span>
                  <span>
                    <BadgeCheck size={17} /> Transparent 2026 fee schedule with zero counter surprises
                  </span>
                  <span>
                    <BadgeCheck size={17} /> Dedicated Class-B sterilization &amp; child-friendly suite
                  </span>
                </div>
                <Link href="/about" className="text-link">
                  Read our story &amp; credentials <ArrowUpRight size={16} />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* Treatments Icon Card Grid with Category Filter Tabs */}
        <section className="treatments-section section-pad" id="services">
          <div className="container">
            <RevealOnScroll>
              <SectionHeader
                eyebrow="CARE FOR EVERY SMILE"
                title={
                  <>
                    Find the care <em>you need.</em>
                  </>
                }
                action={
                  <Link href="/treatments" className="button button-outline">
                    View All 21 Treatments <ArrowUpRight size={16} />
                  </Link>
                }
              />

              <div className="filter-pills" role="tablist" aria-label="Filter treatments by category">
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === tab}
                    className={`filter-pill${activeFilter === tab ? " active" : ""}`}
                    onClick={() => setActiveFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="general-service-grid">
                {visibleTreatments.map((item, i) => (
                  <IconCard
                    key={item.title}
                    href={item.href}
                    icon={item.icon}
                    title={item.title}
                    price={item.price}
                    subtitle={item.detail}
                    index={i}
                  />
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* Interactive 2026 Cost & Combo Estimator */}
        <section className="section-pad">
          <div className="container">
            <RevealOnScroll>
              <SmileCostEstimator />
            </RevealOnScroll>
          </div>
        </section>

        {/* The Goel Approach (Navy Contrast Section) */}
        <section className="difference-section section-pad">
          <div className="container difference-grid">
            <RevealOnScroll>
              <div className="difference-copy">
                <span className="eyebrow eyebrow-light">THE GOEL APPROACH</span>
                <h2>
                  Thoughtful details.
                  <br />
                  <em>Meaningful care.</em>
                </h2>
                <p>
                  We bring together specialist training, 19 world-class clinical technologies, and honest guidance so every visit feels calm and transparent.
                </p>
                <Link href="/about/sterilization" className="button button-light">
                  Our 7-Step Sterilization <ArrowUpRight size={16} />
                </Link>
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <div className="benefit-list">
                {[
                  {
                    icon: Microscope,
                    title: "25× Microscopic & Robotic Precision",
                    text: "Dental operating microscopes and Claronav EVO robotic navigation protect healthy enamel, nerves, and bone.",
                  },
                  {
                    icon: HeartHandshake,
                    title: "Honest Written Treatment Plans",
                    text: "Every option—from conservative bonding to E.max veneers—is explained clearly with written fees upfront.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "QCI-Certified Hygiene & Comfort",
                    text: "Class-B vacuum autoclaves, dedicated kids' suite, and Nitrous Oxide relaxation for nervous patients.",
                  },
                ].map(({ icon: Icon, title, text }, i) => (
                  <div className="benefit-item" key={title}>
                    <span className="benefit-number">0{i + 1}</span>
                    <span className="benefit-icon">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                    <Check size={17} className="benefit-check" />
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* Technology Showcase */}
        <section className="technology-section section-pad">
          <div className="container technology-grid">
            <RevealOnScroll>
              <div className="technology-image">
                <Image
                  src="/images/clinic/tour-digital-zone.webp"
                  alt="CEREC CAD/CAM digital dentistry studio at Goel Dental Malviya Nagar"
                  fill
                  sizes="(max-width: 960px) 100vw, 48vw"
                />
                <div className="technology-image-overlay">
                  <span>
                    <BadgeCheck size={16} /> 19 ADVANCED SYSTEMS IN-HOUSE
                  </span>
                </div>
              </div>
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
                  From 3D RayFace smile previews and no-putty intraoral scans to same-day CEREC ceramic milling and Swiss EMS GBT warm-water cleaning, our equipment makes visits faster and gentler.
                </p>
                <ul>
                  <li>
                    <BadgeCheck size={17} /> CEREC CAD/CAM Same-Day Ceramic &amp; Zirconia Crowns
                  </li>
                  <li>
                    <BadgeCheck size={17} /> Claronav EVO Robotic Implant Guidance &amp; 3D CBCT
                  </li>
                  <li>
                    <BadgeCheck size={17} /> Philips Zoom! LED Whitening &amp; EMS GBT Airflow
                  </li>
                  <li>
                    <BadgeCheck size={17} /> RayFace 3D Smile Analysis &amp; 3D Printing Lab
                  </li>
                </ul>
                <Link href="/about/technology" className="text-link">
                  Explore all 19 technologies <ArrowUpRight size={16} />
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
                  alt="Child smiling in Goel Dental's dedicated kids dentistry suite"
                  fill
                  sizes="(max-width: 960px) 100vw, 45vw"
                />
              </div>
              <div className="experience-card">
                <span>DEDICATED KIDS SUITE</span>
                <strong>
                  Gentle care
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
                Goel Dental features a separate child-friendly operatory led by Dr. Loveleen Gupta (MDS Pedodontics).
              </p>
              <p>
                Designed to help children feel relaxed around dental instruments, many kids undergo cavity fillings, pulpectomies, and habit appliances comfortably with Nitrous Oxide laughing-gas relaxation when needed.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                <Link href="/treatments/kids-fillings" className="text-link">
                  Kids Fillings <ArrowUpRight size={15} />
                </Link>
                <Link href="/treatments/kids-root-canal" className="text-link">
                  Kids Root Canal <ArrowUpRight size={15} />
                </Link>
                <Link href="/treatments/kids-orthodontics" className="text-link">
                  Kids Orthodontics <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Specialist Team Preview */}
        <section className="section-pad" id="team">
          <div className="container">
            <SectionHeader
              eyebrow="SPECIALIST TEAM"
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
                    <Image
                      src={doctor.image}
                      alt={`${doctor.name} — ${doctor.role}`}
                      fill
                      sizes="(max-width: 900px) 50vw, 33vw"
                    />
                  </div>
                  <div className="team-card-body">
                    <h3>{doctor.name}</h3>
                    <div className="team-role">{doctor.role}</div>
                    <div className="team-qual">{doctor.qualifications}</div>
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
              eyebrow="4.8★ ON GOOGLE · 719+ PATIENT REVIEWS"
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
            <div className="intl-banner">
              <div>
                <span className="eyebrow eyebrow-light">
                  <Globe size={14} /> YOUR SMILE HAS NO BORDERS
                </span>
                <h2>Travelling to India for dental implants or a smile makeover?</h2>
                <p>
                  Save 65–75% compared to US, UK, and Australian fees with CEREC same-day crowns, Claronav robotic implants, video pre-consults, airport transfers, and dedicated Malviya Nagar stay support.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 22 }}>
                  <Link href="/international-patients" className="button button-light">
                    International Patients Guide <ArrowUpRight size={16} />
                  </Link>
                  <Link href="/fees" className="button button-accent">
                    Compare 2026 Fees <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
              <div className="intl-stats">
                <div className="intl-stat-card">
                  <strong>65–75%</strong>
                  <span>Typical savings vs US/UK/AU</span>
                </div>
                <div className="intl-stat-card">
                  <strong>1–5 Days</strong>
                  <span>Same-day CEREC &amp; fast-track smiles</span>
                </div>
                <div className="intl-stat-card">
                  <strong>QCI</strong>
                  <span>Certified sterilization standards</span>
                </div>
                <div className="intl-stat-card">
                  <strong>Free</strong>
                  <span>Online video &amp; X-ray pre-assessment</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visit & Quick Booking Form */}
        <section className="section-pad" style={{ background: "#fff3e9" }} id="appointment">
          <div className="container td-main-layout" style={{ alignItems: "center" }}>
            <div>
              <span className="eyebrow">VISIT US IN SOUTH DELHI</span>
              <h2 style={{ font: "700 clamp(30px, 3.6vw, 44px)/1.15 var(--heading)", margin: "12px 0 18px" }}>
                Your best smile starts with{" "}
                <em style={{ fontFamily: "var(--serif)", color: "var(--primary)", fontWeight: 500 }}>hello.</em>
              </h2>
              <div style={{ display: "grid", gap: 16 }}>
                <div className="gd-card">
                  <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <MapPin size={18} color="#ed741f" /> {CLINIC_INFO.malviyaNagar.name}
                  </h3>
                  <p>{CLINIC_INFO.malviyaNagar.address}</p>
                  <p style={{ fontSize: 12, marginTop: 4 }}>{CLINIC_INFO.malviyaNagar.landmark}</p>
                </div>
                <div className="gd-card">
                  <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <MapPin size={18} color="#ed741f" /> {CLINIC_INFO.kalkaji.name}
                  </h3>
                  <p>{CLINIC_INFO.kalkaji.address}</p>
                </div>
                <div className="gd-card">
                  <h3>Hours &amp; Direct Helpline</h3>
                  <p>
                    {CLINIC_INFO.hoursPrimary} · {CLINIC_INFO.hoursNote}
                  </p>
                  <p style={{ marginTop: 6, fontWeight: 700, color: "#0b2b4a" }}>
                    Appointments: {CLINIC_INFO.phoneDisplay} · Emergency: {CLINIC_INFO.emergencyPhoneDisplay}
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
    </>
  );
}
