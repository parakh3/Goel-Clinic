import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BlendedTreatmentHero } from "@/components/treatments/blended-treatment-hero";
import { TreatmentCtaGroup } from "@/components/treatments/treatment-cta-group";
import {
  SplitStepCarousel,
  type SplitStepSlide,
} from "@/components/treatments/split-step-carousel";
import { StepPhotosStrip } from "@/components/ui/step-photos-strip";
import {
  TechnologyCarousel,
  type TechnologySlide,
} from "@/components/home/technology-carousel";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { CLINIC_INFO } from "@/data/clinic";

const PAGE_SLUG = "same-day-cad-cam-porcelain-ceramic-zirconia-veneer";
const PAGE_URL = `https://www.goeldentalcare.com/advanced-dentistry/${PAGE_SLUG}`;
const WHATSAPP_TEXT =
  "Hi Goel Dental, I would like to book Same-Day CAD/CAM Porcelain, Ceramic or Zirconia Veneers in Malviya Nagar.";

export const metadata: Metadata = {
  title: {
    absolute: "Same Day CAD CAM Ceramic & Zirconia Veneers Delhi | Goel Dental",
  },
  description:
    "Get permanent chairside CAD/CAM Porcelain, E.max, Ceramic & Zirconia veneers in 1 visit with zero putty molds or temporary veneers in Malviya Nagar, South Delhi.",
  alternates: { canonical: `/advanced-dentistry/${PAGE_SLUG}` },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title: "Same Day CAD CAM Ceramic & Zirconia Veneers Delhi | Goel Dental",
    description:
      "Get permanent chairside CAD/CAM Porcelain, E.max, Ceramic & Zirconia veneers in 1 visit with zero putty molds or temporary veneers in Malviya Nagar, South Delhi.",
  },
};

const BLOCK_3_SLIDES: SplitStepSlide[] = [
  {
    stepLabel: "Step 1",
    title: "Zero Temporary Plastic Veneers",
    description:
      "Because your permanent ceramic or zirconia veneers are milled and glazed inside our clinic the same day, your prepared enamel is never left exposed under temporary acrylic shells.",
    highlight: "1-Visit Delivery · No fragile temps or 7–10 day lab wait",
    src: "/images/clinic/ba-veneers-after.webp",
    alt: "Same day CAD CAM porcelain veneers without messy putty impressions or temporary veneers in Delhi",
  },
  {
    stepLabel: "Step 2",
    title: "No Messy Putty Impressions",
    description:
      "Our CEREC Primescan® 3D optical wand captures a 20-micron-accurate digital model of your teeth and lip line in under 3 minutes—with zero gagging or impression distortion.",
    highlight: "20-Micron Digital Scan · Zero alginate trays or gagging",
    src: "/images/clinic/tour-digital-zone.webp",
    alt: "CEREC Primescan 3D optical intraoral scanner replacing putty impressions in Malviya Nagar South Delhi",
  },
  {
    stepLabel: "Step 3",
    title: "Live Chairside Shade & Texture Customization",
    description:
      "Dr. Shikha Goel and Dr. Loveleen Gupta match translucency, halo incisal edges, and micro-surface texture directly beside your natural teeth before firing the final glaze.",
    highlight: "Chairside Artistry · Custom shade-matched before final firing",
    src: "/images/technology/ivoclar-programat-cs4-ceramic-furnace.webp",
    alt: "Ivoclar ceramic furnace glazing hand-tinted CAD CAM veneers chairside at Goel Dental Delhi",
    contain: true,
  },
  {
    stepLabel: "Step 4",
    title: "Ideal for Busy Professionals, Weddings & International Travelers",
    description:
      "Complete 2 to 8 front-tooth veneers in a single dedicated appointment instead of stretching treatment across multiple weeks.",
    highlight: "Fast-Track Smile Makeover · 2 to 8 veneers in one visit",
    src: "/images/clinic/tour-consultation.webp",
    alt: "Patient consultation suite for single-visit wedding and NRI smile makeovers at Goel Dental South Delhi",
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "3D Digital Smile Simulation & Optical Scan (10 Mins)",
    detail:
      "Before touching any enamel, we scan your upper and lower arches in 3D and preview tooth proportions on screen so you approve the shape and length first.",
    photo: {
      step: "Step 01",
      src: "/images/clinic/tour-digital-zone.webp",
      alt: "3D digital smile simulation and CEREC Primescan optical scan at Goel Dental",
      caption: "3D Smile Simulation & Optical Scan",
    },
  },
  {
    num: "02",
    title: "Ultra-Thin Enamel Smoothing (15 Mins)",
    detail:
      "Where required, only a whisper-thin 0.3–0.5 mm front enamel layer is gently buffed under local comfort care—or zero-prep protocols are used when tooth spacing allows.",
    photo: {
      step: "Step 02",
      src: "/images/clinic/tour-operatories.webp",
      alt: "Gentle minimal-prep dental operatory suite for ultra-thin CAD CAM veneers",
      caption: "Ultra-Thin Enamel Smoothing",
    },
  },
  {
    num: "03",
    title: "In-House CEREC Primemill® Carving (10–15 Mins per Veneer)",
    detail:
      "Our chairside milling chamber carves each veneer from a solid ceramic, zirconia, or composite block with diamond burs to micrometric margin precision.",
    photo: {
      step: "Step 03",
      src: "/images/technology/dentsply-sirona-cerec-cad-cam-suite.webp",
      alt: "Dentsply Sirona CEREC CAD CAM milling suite fabricating same day ceramic veneers in South Delhi",
      caption: "CEREC Primemill® Carving",
    },
  },
  {
    num: "04",
    title: "Custom Shade Characterization & Furnace Glazing (20 Mins)",
    detail:
      "Our specialists hand-tint subtle enamel translucency and fire the veneers in our Ivoclar Programat® CS4 furnace for permanent glass-like luster.",
    photo: {
      step: "Step 04",
      src: "/images/technology/ivoclar-programat-cs4-ceramic-furnace.webp",
      alt: "Ivoclar Programat ceramic furnace glazing translucent same day veneers at Goel Dental",
      caption: "Shade Tinting & Furnace Glazing",
    },
  },
  {
    num: "05",
    title: "Try-In Approval & Camouflage Resin Bonding (15–20 Mins)",
    detail:
      "You inspect your veneers in natural light before they are permanently bonded with shade-matched resin cement and micro-polished.",
    photo: {
      step: "Step 05",
      src: "/images/clinic/ba-veneers-after.webp",
      alt: "Translucent hand-glazed same day CAD CAM ceramic veneers crafted at Goel Dental Delhi",
      caption: "Try-In & Resin Bonding",
    },
  },
];

const BLOCK_MATERIALS = [
  {
    material: "IPS e.max® CAD (Lithium Disilicate Porcelain)",
    bestFor:
      "Best for natural front-tooth translucency and lifelike enamel light reflection.",
    fee: "₹14,000 / veneer",
    timelineWarranty: "1 visit · 10-Year Warranty",
  },
  {
    material: "CEREC Tessera® (Advanced Glass-Ceramic)",
    bestFor:
      "Combines rapid chairside firing with high biaxial strength and glossy translucency for front and premolar smiles.",
    fee: "₹14,000 / veneer",
    timelineWarranty: "1 visit · 10-Year Warranty",
  },
  {
    material: "Ultra-Thin Aesthetic Zirconia Veneers",
    bestFor:
      "Ideal when masking severe dark internal tooth discoloration (deep tetracycline or non-vital tooth darkening) where maximum opacity and high strength are needed.",
    fee: "₹14,000 / veneer",
    timelineWarranty: "1 visit · 10-Year Warranty",
  },
  {
    material: "CAD/CAM Composite Veneer Blocks",
    bestFor:
      "Pre-polymerized high-strength resin blocks milled digitally on CEREC for a smart, budget-friendly same-day upgrade.",
    fee: "₹8,000 / veneer",
    timelineWarranty: "1 visit · 5-Year Warranty",
  },
];

const EQUIPMENT_SLIDES: TechnologySlide[] = [
  {
    src: "/images/clinic/tour-digital-zone.webp",
    title: "CEREC Digital Scanner",
    caption: "World's best 3D intraoral scanner for digital image of your teeth.",
    alt: "CEREC Primescan 3D digital intraoral scanner at Goel Dental Malviya Nagar South Delhi",
  },
  {
    src: "/images/technology/dentsply-sirona-cerec-cad-cam-suite.webp",
    title: "CEREC CAD/CAM",
    caption: "German CAD/CAM milling unit that carves out veneers from solid blocks.",
    alt: "Dentsply Sirona CEREC CAD CAM milling unit fabricating same day ceramic veneers in Delhi",
  },
  {
    src: "/images/technology/ivoclar-programat-cs4-ceramic-furnace.webp",
    title: "SpeedFire Sintering Unit",
    caption: "Furnace that fires the veneer to enhance its strength and beauty.",
    alt: "Chairside SpeedFire sintering furnace for zirconia and ceramic veneers at Goel Dental Delhi",
  },
  {
    src: "/images/technology/ivoclar-programat-cs4-ceramic-furnace.webp",
    title: "Programat CS6 Furnace",
    caption: "Specialized furnace from Ivoclar that pairs with E.max veneers.",
    alt: "Ivoclar Programat CS6 glazing furnace for IPS e.max CAD veneers at Goel Dental South Delhi",
  },
  {
    src: "/images/clinic/tour-operatories.webp",
    title: "Renfert Sand Blasting Unit",
    caption: "In-house system for blasting the back surface of the veneer to improve adhesion.",
    alt: "In-house Renfert sand blasting preparation unit for bonding porcelain and zirconia veneers",
  },
  {
    src: "/images/technology/dentsply-sirona-cerec-cad-cam-suite.webp",
    title: "Different Veneer Blocks",
    caption: "Goel Dental maintains inventory of all shades of veneer blocks so you never have to wait.",
    alt: "IPS e.max CAD CEREC Tessera and Zirconia veneer blocks inventory at Goel Dental Malviya Nagar South Delhi",
  },
];

const VENEER_FAQS = [
  {
    question: "1. What is the difference between Porcelain (E.max), Ceramic, and Zirconia veneers?",
    answer:
      "IPS e.max® and CEREC Tessera® are glass-ceramics prized for natural enamel translucency on healthy front teeth, whereas Zirconia veneers offer higher opacity and strength—making them ideal for masking dark, heavily discolored teeth or patients with stronger bites.",
  },
  {
    question: "2. Can multiple veneers really be completed on the same day?",
    answer:
      "Yes. Because our 3D scanner, CAD design software, CEREC milling chamber, and Ivoclar glazing furnace are all inside our Malviya Nagar clinic, 2 to 6 front veneers are routinely scanned, milled, glazed, and bonded in one visit.",
  },
  {
    question: "3. Will I have to wear temporary plastic veneers?",
    answer:
      "No. Chairside CAD/CAM eliminates the 7–10 day external lab wait, so you never have to wear fragile temporary veneers or deal with temporary sensitivity.",
  },
  {
    question: "4. Are messy putty impressions used for CAD/CAM veneers?",
    answer:
      "No. We use a 3D optical intraoral scanner wand that captures a digital impression of your teeth in under 3 minutes—zero gagging or putty trays.",
  },
  {
    question: "5. How much do same-day CAD/CAM veneers cost at Goel Dental?",
    answer:
      "Chairside CAD/CAM Composite veneers are ₹8,000 per tooth (5-year warranty), and chairside CEREC Porcelain, Ceramic, or Zirconia veneers are ₹14,000 per tooth (10-year warranty). You can preview multi-tooth discounts on our Dental Veneers page.",
  },
  {
    question: "6. How long do CEREC porcelain and zirconia veneers last?",
    answer:
      "With daily brushing, flossing, and wearing a custom night guard if you clench at night, milled porcelain and zirconia veneers routinely last 10 to 15+ years and carry up to a 10-year written clinic warranty.",
  },
];

const RELATED_LINKS = [
  {
    badge: "Interactive Veneer Cost Slider & Multi-Tooth Offers",
    label: "Dental Veneers Cost in Malviya Nagar",
    href: "/treatments/dental-veneers",
  },
  {
    badge: "Preview Your Tooth & Gum Proportions First",
    label: "Digital Smile Design",
    href: "/advanced-dentistry/digital-smile-design",
  },
  {
    badge: "Complete Front-Smile Makeovers",
    label: "Front Teeth Cosmetic Dentistry",
    href: "/advanced-dentistry/front-teeth-cosmetic-dentistry",
  },
  {
    badge: "Single-Visit Metal-Free Tooth Caps",
    label: "Same Day CAD CAM Ceramic / Zirconia Crown",
    href: "/advanced-dentistry/same-day-cad-cam-crown",
  },
];

export default function SameDayCadCamVeneerPage() {
  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: "Same-Day CAD/CAM Porcelain, Ceramic & Zirconia Veneers",
    description:
      "Permanent chairside CAD/CAM IPS e.max porcelain, CEREC Tessera glass-ceramic, zirconia, and composite veneers milled and bonded in 1 visit in Malviya Nagar, South Delhi.",
    procedureType: "Chairside CAD/CAM Cosmetic Dentistry",
    performer: [
      {
        "@type": "Physician",
        name: "Dr. Shikha Goel",
        medicalSpecialty: "Conservative Dentistry & Cosmetic CAD/CAM",
      },
      {
        "@type": "Physician",
        name: "Dr. Loveleen Gupta",
        medicalSpecialty: "Prosthodontics & Smile Rehabilitation",
      },
    ],
    availableAtOrFrom: {
      "@type": "Dentist",
      name: "Goel Dental",
      telephone: CLINIC_INFO.phoneRaw,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: VENEER_FAQS.map((item) => ({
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
        name: "Advanced Dentistry",
        item: "https://www.goeldentalcare.com/advanced-dentistry",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Same-Day CAD/CAM Veneers",
        item: PAGE_URL,
      },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main className="whitening-page" id="top">
        {/* Block 1: Hero Section + Global Standard Trust Strip */}
        <BlendedTreatmentHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Advanced Dentistry", href: "/advanced-dentistry" },
            { label: "Same-Day CAD/CAM Veneers" },
          ]}
          eyebrow="CHAIRSIDE CEREC® SAME-DAY SUITE · 1-VISIT VENEERS"
          heroBadge="Zero Putty Molds · No Temporary Veneers · Up to 10-Year Warranty"
          h1="Same-Day CAD/CAM Porcelain, Ceramic & Zirconia Veneers in Malviya Nagar, South Delhi"
          lead={
            <>
              Walk out with permanent,{" "}
              <strong>custom-milled Porcelain, E.max Ceramic, or Zirconia veneers in a single visit</strong>
              —with <strong>zero messy putty impressions</strong>, no fragile temporary plastic shells,
              and no 7-day external lab wait. Using our in-house <strong>CEREC® CAD/CAM suite</strong>{" "}
              and <strong>Ivoclar Programat® CS6 glazing furnace</strong>, we digitally scan, mill,
              characterize, and bond natural-looking veneers chairside on Main Shivalik Road with up to a{" "}
              <strong>10-year warranty</strong>.
            </>
          }
          heroImage="/images/technology/dentsply-sirona-cerec-cad-cam-suite.webp"
          heroAlt="Dentsply Sirona CEREC CAD CAM milling suite fabricating same day ceramic veneers in South Delhi"
          actions={
            <TreatmentCtaGroup
              location="hero"
              variant="hero"
              bookLabel="Book Same-Day Veneers"
              bookEvent="book_same_day_veneers"
              category="same_day_cad_cam_veneer"
              concern="Veneers/Crowns"
              note="Same-Day CAD/CAM Porcelain / Ceramic / Zirconia Veneers"
              whatsappText={WHATSAPP_TEXT}
              whatsappButtonText="WhatsApp Us (+91 9310207552)"
            />
          }
        />

        {/* Block 2: 45-Word "Quick Answer" Box */}
        <section className="whitening-quick">
          <div className="container whitening-quick-box">
            <span className="eyebrow">QUICK ANSWER · SAME-DAY VENEERS</span>
            <h2>How are same-day CAD/CAM porcelain and zirconia veneers made in one visit?</h2>
            <p>
              At Goel Dental in Malviya Nagar, South Delhi, our in-house{" "}
              <strong>Dentsply Sirona CEREC CAD/CAM suite</strong> captures a 2-minute 3D optical scan
              (zero putty trays), mills ultra-thin{" "}
              <strong>IPS e.max®, CEREC Tessera®, or Zirconia veneers</strong> chairside, and glazes
              them in our Ivoclar furnace—delivering permanent veneers in <strong>1 visit</strong>.
            </p>
          </div>
        </section>

        {/* Block 3: Why Chairside CEREC Veneers Beat Outsourced Lab Veneers (4-Step Carousel) */}
        <section className="section-pad whitening-diagnostic">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">WHY CHAIRSIDE CEREC VENEERS BEAT OUTSOURCED LAB VENEERS</span>
                <h2>Zero Temporary Veneers, No Messy Putty Molds &amp; Micrometric Digital Fit</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              In conventional veneer workflows, a dentist takes physical putty impressions, places rough
              plastic temporaries that can pop off or stain over 7–10 days, and relies on an outside
              technician who has never seen your face. Chairside CAD/CAM changes every step:
            </p>

            <SplitStepCarousel
              slides={BLOCK_3_SLIDES}
              ariaLabel="4 advantages of chairside CAD/CAM veneers over outsourced lab veneers"
            />
          </div>
        </section>

        {/* Block 4: Step-by-Step Chairside CAD/CAM Veneer Workflow */}
        <section className="section-pad whitening-protocol">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">STEP-BY-STEP CHAIRSIDE CAD/CAM VENEER WORKFLOW</span>
                <h2>How Your Porcelain, Ceramic, or Zirconia Veneers Are Milled in One Visit</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              From 3D smile preview to permanent resin bonding in one unhurried appointment at our
              Malviya Nagar digital suite:
            </p>

            <div className="whitening-protocol-grid">
              {WORKFLOW_STEPS.map((step) => (
                <article key={step.num}>
                  <span>{step.num}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            <StepPhotosStrip
              photos={WORKFLOW_STEPS.map((step) => ({
                ...step.photo,
                description: step.detail,
              }))}
            />
          </div>
        </section>

        {/* Block 5: Chairside CAD/CAM Veneer Block Materials & Transparent Fees */}
        <section className="section-pad whitening-pricing">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CHAIRSIDE CAD/CAM VENEER BLOCK MATERIALS &amp; TRANSPARENT FEES</span>
                <h2>Porcelain vs. Ceramic vs. Zirconia vs. Composite CAD/CAM Blocks</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Different smiles call for different block chemistry—here is how our specialists match the
              right chairside block to your teeth:
            </p>

            <div className="whitening-table-wrap">
              <table className="whitening-table">
                <thead>
                  <tr>
                    <th>CAD/CAM Block Material</th>
                    <th>Best Clinical Indication</th>
                    <th>2027 Fee</th>
                    <th>Timeline &amp; Warranty</th>
                  </tr>
                </thead>
                <tbody>
                  {BLOCK_MATERIALS.map((row) => (
                    <tr key={row.material}>
                      <td>
                        <strong>{row.material}</strong>
                      </td>
                      <td>{row.bestFor}</td>
                      <td>
                        <strong>{row.fee}</strong>
                      </td>
                      <td>{row.timelineWarranty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="whitening-section-intro" style={{ marginTop: 18 }}>
              <em>
                Want to calculate exact multi-tooth totals for 2 to 20 veneers, compare Lab E.max Press
                at ₹18,000, or unlock 10–15% multi-veneer savings? Use the interactive calculator on our{" "}
                <Link href="/treatments/dental-veneers" className="text-link">
                  Dental Veneers Cost &amp; Smile Makeover Guide <ArrowUpRight size={14} />
                </Link>
              </em>
            </p>

            <div className="whitening-combo braces-payment-banner" style={{ marginTop: 22 }}>
              <div>
                <span className="eyebrow eyebrow-light">SINGLE-VISIT SMILE UPGRADE</span>
                <h3>Ready to Transform Your Smile in a Single Visit Without Temporary Veneers?</h3>
                <div style={{ marginTop: 16 }}>
                  <TreatmentCtaGroup
                    location="pricing_block"
                    variant="dark"
                    bookLabel="Book Same-Day Veneers"
                    bookEvent="book_same_day_veneers"
                    category="same_day_cad_cam_veneer"
                    concern="Veneers/Crowns"
                    note="Same-Day CAD/CAM Veneers Fee Guide Inquiry"
                    whatsappText={WHATSAPP_TEXT}
                    whatsappButtonText="WhatsApp +91 9310207552"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Block 6: Lead CAD/CAM & Prosthodontic Specialists */}
        <section className="section-pad whitening-specialist">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">LEAD CAD/CAM &amp; PROSTHODONTIC SPECIALISTS</span>
                <h2>Meet Your Chairside CAD/CAM Veneer Specialists in South Delhi</h2>
              </div>
            </div>

            <div className="braces-team-pair">
              <article className="whitening-specialist-grid braces-team-card">
                <Image
                  src="/images/clinic/dr-shikha-goel.webp"
                  alt="Dr. Shikha Goel MDS (Reg. A-15208) Clinical Director and Cosmetic CAD CAM veneer specialist in South Delhi"
                  width={320}
                  height={400}
                />
                <div>
                  <span className="eyebrow">CLINICAL DIRECTOR · FULL-TIME ON-SITE</span>
                  <h3>Dr. Shikha Goel — Clinical Director &amp; Cosmetic Dentist</h3>
                  <p>
                    <strong>Qualifications:</strong> BDS, MDS (Conservative Dentistry &amp; Endodontics)
                  </p>
                  <p>
                    <strong>Registration:</strong> Delhi State Dental Council Reg. No.{" "}
                    <strong>A-15208</strong>
                  </p>
                  <p>
                    <strong>Chairside Expertise:</strong> Trained in Ceramics and Digital Smile Design
                    (Germany) with 16+ years in South Delhi, she leads minimal-prep CEREC veneer artistry
                    and natural shade matching.
                  </p>
                  <Link href="/about/team#dr-shikha-goel" className="text-link">
                    View Full Profile &amp; Credentials <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>

              <article className="whitening-specialist-grid braces-team-card">
                <Image
                  src="/images/clinic/dr-loveleen-gupta.webp"
                  alt="Dr. Loveleen Gupta MDS Prosthodontist specializing in CAD CAM ceramic and zirconia veneers at Goel Dental"
                  width={320}
                  height={400}
                />
                <div>
                  <span className="eyebrow">IN-HOUSE FULL-TIME · PROSTHODONTIST</span>
                  <h3>Dr. Loveleen Gupta — Prosthodontist &amp; Full-Mouth Rehabilitation</h3>
                  <p>
                    <strong>Qualifications:</strong> BDS, MDS (Prosthodontics &amp; Crown/Bridge)
                  </p>
                  <p>
                    <strong>Chairside Expertise:</strong> Full-time in-house Prosthodontist specializing
                    in precision porcelain &amp; zirconia restorations, bite harmony, translucency
                    calibration, and durable esthetic smile rehabilitation.
                  </p>
                  <Link href="/about/team#dr-loveleen-gupta" className="text-link">
                    View Full Profile &amp; Credentials <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Block 7: Technology Showcase (6-Image Equipment Carousel) & Verified Patient Feedback */}
        <section className="section-pad whitening-gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">TECHNOLOGY SHOWCASE &amp; VERIFIED PATIENT FEEDBACK</span>
                <h2>Crafted In-House With German &amp; Swiss Digital Dentistry</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Swipe or use the arrows below to explore the 6 in-house digital systems and ceramic block
              inventory powering your single-visit veneer makeover:
            </p>

            <div className="cadcam-tech-showcase">
              <TechnologyCarousel
                slides={EQUIPMENT_SLIDES}
                ariaLabel="In-house German and Swiss digital dentistry equipment for same-day CAD/CAM veneers"
              />
            </div>

            <div className="gd-results-reviews-block" style={{ marginTop: 36 }}>
              <span className="gd-results-reviews-eyebrow">
                Verified Google Reviews · 4.8★ ({CLINIC_INFO.googleReviewCount}+ Reviews)
              </span>
              <h3 className="gd-results-reviews-heading">Verified Patient Feedback</h3>
              <blockquote className="whitening-review" style={{ marginTop: 0 }}>
                <div aria-label="5 out of 5 stars">★★★★★</div>
                <p>
                  &ldquo;I had been wanting a perfect smile for a long time... Dr. Shikha Goel gave me a
                  natural celebrity smile with ceramic veneers, and I don&rsquo;t hesitate smiling for
                  the camera anymore.&rdquo;
                </p>
                <cite>Priyanshi Bindal, New Delhi (★★★★★)</cite>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Block 8: 6 Dentist-Reviewed FAQs (With FAQPage Schema) */}
        <section className="section-pad whitening-faq">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">6 DENTIST-REVIEWED FAQS</span>
                <h2>Same-Day CAD/CAM Porcelain, Ceramic &amp; Zirconia Veneer FAQs</h2>
              </div>
            </div>
            <FaqAccordion
              renderedItems={VENEER_FAQS.map((item) => ({
                question: item.question,
                content: <>{item.answer}</>,
              }))}
            />
          </div>
        </section>

        {/* Related Digital Smile & Same-Day Care */}
        <section className="section-pad whitening-related">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">INTERNAL CARE LINKS</span>
                <h2>Explore Related Digital Smile &amp; Same-Day Care</h2>
              </div>
            </div>
            <div className="whitening-related-grid">
              {RELATED_LINKS.map((item) => (
                <Link key={item.href} href={item.href}>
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
            <h2>Preview your veneered smile in 3D before starting treatment.</h2>
            <p>
              Visit Goel Dental at 14/185-186, Lower Ground Floor, Main Shivalik Road, Malviya Nagar,
              New Delhi – 110017
            </p>
            <p>Clinic Hours: Saturday – Thursday, 9:30 AM – 8:00 PM (Closed on Fridays)</p>
            <TreatmentCtaGroup
              location="final_cta"
              variant="dark"
              bookLabel="Book Free 3D Smile Scan"
              bookEvent="book_same_day_veneers"
              category="same_day_cad_cam_veneer"
              concern="Veneers/Crowns"
              note="Free 3D Smile Scan — Same-Day CAD/CAM Veneers"
              whatsappText={WHATSAPP_TEXT}
              whatsappButtonText="WhatsApp +91 9310207552"
            />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={procedureSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
