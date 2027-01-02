import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { StepPhotosStrip } from "@/components/ui/step-photos-strip";
import { TreatmentEstimator } from "@/components/treatments/treatment-estimator";
import { BlendedTreatmentHero } from "@/components/treatments/blended-treatment-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { TreatmentCtaGroup } from "@/components/treatments/treatment-cta-group";
import { CLINIC_INFO } from "@/data/clinic";

const VENEER_CONCERNS = [
  {
    num: "01",
    title: "Stubborn Fluorosis, Tetracycline, or Yellow Stains",
    detail: "Masks deep intrinsic discoloration that does not respond to chemical teeth bleaching.",
  },
  {
    num: "02",
    title: "Midline Gaps & Uneven Spacing",
    detail: "Closes spaces between front teeth harmoniously without braces or metal wires.",
  },
  {
    num: "03",
    title: "Chipped, Worn, or Fractured Front Tooth Edges",
    detail: "Restores youthful biting edges caused by accidental injury or enamel wear.",
  },
  {
    num: "04",
    title: "Small, Short, or Peg-Shaped Lateral Incisors",
    detail: "Rebuilds proportional width and symmetry across front teeth that look uneven in photos.",
  },
  {
    num: "05",
    title: "Mildly Crooked or Overlapping Front Teeth",
    detail: "Provides an \"instant alignment\" cosmetic correction when full orthodontics is not desired.",
  },
];

const VENEER_STEPS = [
  [
    "01",
    "3D Digital Smile Preview (See Your Result First)",
    "Before trimming a fraction of a millimeter of enamel, we capture digital photos and a 3D optical scan to design your ideal tooth shape, length, and shade on screen so you approve your new smile upfront.",
  ],
  [
    "02",
    "Ultra-Conservative Enamel Preparation (0.3–0.5 mm)",
    "Under gentle local comfort anesthesia, Dr. Shikha Goel minimally buffs only the front enamel layer—leaving the back and core of your tooth completely intact (and using no-prep / minimal-prep protocols whenever tooth position allows).",
  ],
  [
    "03",
    "In-House CEREC CAD/CAM Milling & Hand-Texturing",
    "We keep a full shade inventory of genuine Ivoclar Emax ceramic blocks and CAD/CAM Composite blocks in-house. Our CEREC milling unit carves your veneers in minutes, followed by custom surface micro-texturing and glazing so they reflect light like real enamel.",
  ],
  [
    "04",
    "Camouflage Resin Bonding & Final Polish",
    "Each veneer is permanently bonded using shade-matched camouflage luting cement and polished to a silky luster—you walk out ready to smile and eat the very same day.",
  ],
];

const VENEER_CASES = [
  {
    id: "gd-vn01",
    title: "2 Front Teeth Emax Veneers (Fluorosis Stains)",
    system: "Same-Day CEREC Emax Porcelain Veneers",
    shadeOrResult: "2 Front Teeth · 1 Day",
    summary:
      "2-tooth Emax fluorosis stain makeover matched to adjacent natural enamel translucency in a single digital visit.",
    beforeImage: "/images/clinic/ba-veneers-before.webp",
    afterImage: "/images/clinic/ba-veneers-after.webp",
    beforeLabel: "Before Veneers",
    afterLabel: "After 2 Emax Veneers",
    altBefore: "Before and after 2 front teeth Emax veneers for dental fluorosis at Goel Dental Delhi",
    altAfter: "Before and after 2 front teeth Emax veneers for dental fluorosis at Goel Dental Delhi",
  },
  {
    id: "gd-vn02",
    title: "6 Front Teeth Emax Press Veneers",
    system: "Digital Smile Design + Emax Press",
    shadeOrResult: "6 Front Teeth · Smile Makeover",
    summary:
      "6-tooth Emax smile restoration balancing lip curve, brightness, and natural surface anatomy.",
    beforeImage: "/images/clinic/ba-cleaning-before.webp",
    afterImage: "/images/clinic/ba-cleaning-after.webp",
    beforeLabel: "Before Makeover",
    afterLabel: "After 6 Emax Veneers",
    altBefore: "Before and after 6 porcelain veneers smile makeover in Malviya Nagar South Delhi",
    altAfter: "Before and after 6 porcelain veneers smile makeover in Malviya Nagar South Delhi",
  },
  {
    id: "gd-vn03",
    title: "Midline Gap Closure with Veneers",
    system: "Same-Day CEREC Porcelain Veneers",
    shadeOrResult: "Midline Diastema · 1 Visit",
    summary:
      "Single-visit midline gap closure planned on 3D Digital Smile Design without braces.",
    beforeImage: "/images/clinic/ba-invisalign-before.webp",
    afterImage: "/images/clinic/ba-invisalign-after.webp",
    beforeLabel: "Before Gap Closure",
    afterLabel: "After Emax Veneers",
    altBefore: "Before and after front teeth gap closure with same-day ceramic veneers in Delhi",
    altAfter: "Before and after front teeth gap closure with same-day ceramic veneers in Delhi",
  },
];

const VENEER_FAQS = [
  [
    "1. How much do veneers cost?",
    "CAD/CAM Composite veneers are ₹8,000/tooth (5-year warranty), while Emax Porcelain veneers are ₹14,000/tooth (10-year warranty). Click the \"Check Offer\" button on this page to reveal multi-veneer privileges (4+ teeth).",
  ],
  [
    "2. What is the difference between Emax and Composite?",
    "Emax is high-strength lithium disilicate ceramic that resists stains and lasts up to 20 years, whereas composite uses milled resin blocks with a budget-friendly price point.",
  ],
  [
    "3. Do veneers shave down natural teeth?",
    "Minimal-prep protocols remove only an ultra-thin 0.3mm to 0.5mm layer of the front enamel surface.",
  ],
  [
    "4. Are porcelain veneers permanent?",
    "Yes, because surface enamel is lightly modified to bond the custom ceramic shell.",
  ],
  [
    "5. Veneers, bonding, or crowns?",
    "Use chairside Dental Bonding (₹2,500/tooth, 3-year warranty) for tiny chips or single small gaps, veneers for front-surface aesthetics on healthy teeth, and crowns for heavily decayed or root-canal-treated teeth.",
  ],
  [
    "6. Can veneers fix crooked teeth?",
    "They provide an instant cosmetic fix for mild misalignments, though aligners are recommended for severe crowding.",
  ],
  [
    "7. How do I protect my veneers?",
    "Maintain normal oral hygiene and wear a custom night guard if you grind your teeth.",
  ],
];

export function DentalVeneersContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: VENEER_FAQS.map(([q, a]) => ({
      "@type": "Question",
      name: q.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: "Dental Veneers in Malviya Nagar, South Delhi (Emax & CAD/CAM)",
    description:
      "Same-day CEREC Emax Porcelain (₹14,000), Lab Emax Press (₹12,000), and CAD/CAM Composite Veneers (₹8,000) with 3D Digital Smile Design and up to 10-year warranty.",
    procedureType: "Cosmetic Dentistry",
    performer: {
      "@type": "Physician",
      name: "Dr. Shikha Goel",
      medicalSpecialty: "Conservative Dentistry & Endodontics",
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
      <main className="whitening-page" id="top">
        {/* Block 1: Unified Blended Hero Section + Hero Trust Strips */}
        <BlendedTreatmentHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Treatments", href: "/treatments" },
            { label: "Dental Veneers" },
          ]}
          eyebrow="3D DIGITAL SMILE DESIGN · CEREC CAD/CAM"
          heroBadge="CEREC Emax & CAD/CAM Veneers · 1-Day Smile Makeover"
          h1="Dental Veneers in Malviya Nagar, South Delhi (Emax & CAD/CAM)"
          heroImage="/images/clinic/ba-veneers-after.webp"
          heroAlt="Ultra-thin Emax porcelain veneers for natural smile makeover at Goel Dental Malviya Nagar South Delhi"
          lead={
            <>
              Transform gapped, stained, chipped, or uneven front teeth into a natural, camera-ready smile in{" "}
              <strong>just one day</strong>. Using <strong>3D Digital Smile Design</strong> and our in-house{" "}
              <strong>Dentsply Sirona CEREC CAD/CAM</strong> system, <strong>Dr. Shikha Goel (MDS)</strong>{" "}
              previews your new smile <em>before</em> touching a single tooth—crafting precision{" "}
              <strong>Emax Porcelain</strong> and <strong>CAD/CAM Composite</strong> veneers on Main Shivalik Road
              starting at <strong>₹8,000 per tooth</strong> with up to a <strong>10-year warranty</strong>.
            </>
          }
          actions={
            <TreatmentCtaGroup
              location="hero"
              variant="hero"
              bookLabel="Book 3D Smile Preview"
              bookEvent="book_3d_smile_preview"
              category="dental_veneers"
              concern="Veneers/Crowns"
              note="3D Smile Preview for Dental Veneers"
              whatsappText="Hi Goel Dental, I would like to book a 3D Smile Preview for Dental Veneers (Emax / CAD/CAM) in Malviya Nagar."
              checkOfferLabel="Check Offer"
              checkOfferMode="veneers"
            />
          }
        />

        {/* Block 2: 45-Word Quick Answer Box */}
        <section className="whitening-quick">
          <div className="container whitening-quick-box">
            <span className="eyebrow">QUICK ANSWER · 2027 SOUTH DELHI PRICING</span>
            <h2>How much do dental veneers cost in South Delhi, and how fast are they placed?</h2>
            <p>
              At Goel Dental in Malviya Nagar, South Delhi, custom veneers cost{" "}
              <strong>₹8,000/tooth for CAD/CAM Composite</strong> (5-year warranty) and{" "}
              <strong>₹14,000 per tooth for CEREC Emax Porcelain</strong> (10-year warranty)—or{" "}
              <strong>₹16,000 to ₹28,000 total for 2 front teeth</strong>. Chairside CEREC veneers finish in{" "}
              <strong>1 day</strong>.
            </p>
          </div>
        </section>

        {/* Block 3: Smile Concerns Fixed with Minimal-Prep Veneers */}
        <section className="section-pad whitening-diagnostic">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">MINIMAL-PREP COSMETIC COVERAGE</span>
                <h2>Cosmetic Smile Imperfections Corrected with Dental Veneers</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Unlike braces that take 12–18 months or teeth whitening that cannot remove deep internal stains,
              ultra-thin veneers (0.3 mm to 0.5 mm) correct multiple aesthetic flaws simultaneously while preserving
              healthy tooth structure:
            </p>

            <div className="braces-inclusions-box">
              <ul>
                {VENEER_CONCERNS.map((item) => (
                  <li key={item.num}>
                    <CheckCircle2 size={17} />
                    <span>
                      <strong>{item.title}: </strong>
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Block 4: Step-by-Step 1-Day CEREC Veneer Procedure */}
        <section className="section-pad whitening-protocol">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">IN-HOUSE CEREC DIGITAL WORKFLOW</span>
                <h2>How Same-Day CEREC Veneers Work at Goel Dental (Zero Lab Waiting)</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Most clinics send impressions to outside dental labs—forcing you to wear bulky temporary plastic veneers
              for 7 to 10 days. At Goel Dental, our chairside digital suite delivers permanent veneers in{" "}
              <strong>one single day</strong>:
            </p>

            <div className="whitening-protocol-grid">
              {VENEER_STEPS.map(([num, title, detail]) => (
                <article key={num}>
                  <span>{num}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </article>
              ))}
            </div>

            <StepPhotosStrip
              photos={[
                {
                  step: "Step 01",
                  src: "/images/clinic/tour-digital-zone.webp",
                  alt: "3D digital smile simulation preview before dental veneers in South Delhi",
                  caption: "01 · 3D Digital Smile Preview",
                  description:
                    "Preview tooth length, shape, and natural smile proportions on-screen using digital photography and 3D smile design before touching a single tooth.",
                },
                {
                  step: "Step 02",
                  src: "/images/clinic/tour-consultation.webp",
                  alt: "Ultra-conservative 0.3 to 0.5 mm enamel smoothing and 3D optical scan",
                  caption: "02 · Minimal-Prep & 3D Scan",
                  description:
                    "Gentle enamel contouring (0.3–0.5 mm) keeps healthy tooth structure intact, followed by a mess-free 3-minute 3D optical impression scan.",
                },
                {
                  step: "Step 03",
                  src: "/images/clinic/tour-operatories.webp",
                  alt: "In-house CEREC CAD CAM machine milling same-day Emax veneers in Malviya Nagar Delhi",
                  caption: "03 · Chairside CEREC Milling",
                  description:
                    "Your custom E.max porcelain veneers are precision-milled inside our in-house CAD/CAM suite for tight margins, translucency, and same-day speed.",
                },
                {
                  step: "Step 04",
                  src: "/images/clinic/ba-veneers-after.webp",
                  alt: "Hand-glazed and bonded permanent porcelain veneers on Main Shivalik Road",
                  caption: "04 · Shade Glazing & Bonding",
                  description:
                    "Each veneer is hand-characterised, glazed to match adjacent enamel light reflection, tried in for your approval, and permanently bonded.",
                },
              ]}
            />
          </div>
        </section>

        {/* Block 5: Veneer Types, 2-Tooth & 4-Tooth Pricing, Cross-Page Sync & Warranties */}
        <section className="section-pad whitening-pricing">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">2027 VENEER OPTIONS &amp; WARRANTIES</span>
                <h2>Dental Veneers Cost in South Delhi (Per Tooth, 2 Front Teeth &amp; Smile Packages)</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              You do not always need 8 or 10 veneers—many patients achieve a dramatic, natural transformation with just{" "}
              <strong>2 or 4 front teeth</strong>:
            </p>

            <TreatmentEstimator preset="veneers" />

            <div className="whitening-table-wrap">
              <table className="whitening-table">
                <thead>
                  <tr>
                    <th>Veneer Material &amp; System</th>
                    <th>Clinical Advantage &amp; Warranty</th>
                    <th>Turnaround Time</th>
                    <th>Cost Per Tooth</th>
                    <th>2 Front Teeth Total</th>
                    <th>4 Front Teeth Total (Eligible for Offer)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      In-House CEREC Same-Day Emax Porcelain Veneers <em>(Most Chosen)</em>
                    </td>
                    <td>
                      <strong>10-Year Warranty</strong>; ultra-thin lithium disilicate ceramic with lifelike
                      translucency &amp; stain immunity
                    </td>
                    <td>1 Day (Single Visit)</td>
                    <td>₹14,000</td>
                    <td>₹28,000</td>
                    <td>₹56,000</td>
                  </tr>
                  <tr>
                    <td>Lab-Fabricated Emax Press Veneers</td>
                    <td>
                      <strong>10-Year Warranty</strong>; custom layered by master ceramists for multi-tooth smile
                      makeovers
                    </td>
                    <td>2 Visits (3–5 working days)</td>
                    <td>₹18,000</td>
                    <td>₹36,000</td>
                    <td>₹72,000</td>
                  </tr>
                  <tr>
                    <td>
                      CAD/CAM Composite Veneers <em>(Smart Budget Alternative)</em>
                    </td>
                    <td>
                      <strong>5-Year Warranty</strong>; milled on our CEREC machine from high-strength composite
                      blocks—same digital fit at a lower cost
                    </td>
                    <td>1 Day (Single Visit)</td>
                    <td>₹8,000</td>
                    <td>₹16,000</td>
                    <td>₹32,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="braces-inclusions-box">
              <h3>Looking for a Conservative, Single-Visit Repair for a Tiny Chip or Small Gap?</h3>
              <p className="whitening-section-intro" style={{ marginBottom: 10 }}>
                For minor edge repairs that do not require full-surface veneers, explore our chairside{" "}
                <Link href="/treatments/dental-bonding" className="text-link">
                  Dental Bonding in Malviya Nagar <ArrowUpRight size={14} />
                </Link>{" "}
                page (<strong>starting at ₹2,500 per tooth</strong>, backed by a 3-year warranty).
              </p>
            </div>

            <div className="whitening-combo braces-payment-banner">
              <div>
                <span className="eyebrow eyebrow-light">MULTI-VENEER SMILE MAKEOVER OFFER</span>
                <h3>Planning 4 or More Veneers for a Complete Smile Makeover?</h3>
                <p>
                  Enter your name and mobile number to reveal your private clinic privilege when planning{" "}
                  <strong>4 or more veneers</strong> at Goel Dental.
                </p>
                <div style={{ marginTop: 18 }}>
                  <TreatmentCtaGroup
                    location="offer_banner"
                    variant="dark"
                    bookLabel="Book 3D Smile Preview"
                    bookEvent="book_3d_smile_preview"
                    category="dental_veneers"
                    concern="Veneers/Crowns"
                    note="4+ Veneers Smile Makeover Consultation"
                    whatsappText="Hi Goel Dental, I would like to enquire about multi-veneer smile makeover privileges on 4+ Veneers."
                    checkOfferLabel="Check Offer"
                    checkOfferMode="veneers"
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: 32 }}>
              <h3 style={{ font: "700 21px/1.3 var(--heading)", marginBottom: 14 }}>
                Dental Veneers vs. Dental Crowns — Which Do You Need?
              </h3>
              <div className="whitening-table-wrap">
                <table className="whitening-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Porcelain / CAD/CAM Veneers</th>
                      <th>Dental Crowns (Tooth Caps)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Tooth Coverage</td>
                      <td>
                        Covers <strong>only the front visible surface</strong> (0.3–0.5 mm thin shell)
                      </td>
                      <td>
                        Covers the <strong>entire tooth 360 degrees</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>Enamel Preservation</td>
                      <td>
                        <strong>Maximum preservation</strong> of healthy natural tooth structure
                      </td>
                      <td>Requires more circumferential shaping</td>
                    </tr>
                    <tr>
                      <td>Best Used For</td>
                      <td>Healthy front teeth with stains, gaps, chips, or uneven shapes</td>
                      <td>Teeth with large decay, fractures, or past Root Canal Treatment</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <figure className="whitening-diagnostic-visual" style={{ marginTop: 20 }}>
                <Image
                  src="/images/clinic/rct-model.webp"
                  alt="Difference between porcelain dental veneer and full tooth crown preparation diagram"
                  width={320}
                  height={190}
                />
                <figcaption>
                  Compare conservative front-surface Porcelain Veneer coverage (0.3–0.5 mm) against 360° full{" "}
                  <Link href="/treatments/dental-crowns" className="text-link">
                    Dental Crown <ArrowUpRight size={14} />
                  </Link>{" "}
                  coverage.
                </figcaption>
              </figure>
            </div>

            <div className="braces-inclusions-box">
              <h3>Veneer Warranty Coverage at Goel Dental</h3>
              <ul>
                <li>
                  <CheckCircle2 size={17} />
                  <span>
                    <strong>10-Year Warranty (Emax Porcelain Veneers — CEREC &amp; Lab):</strong> Covers
                    discoloration, chipping, and dislodgement for <strong>10 years</strong>.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={17} />
                  <span>
                    <strong>5-Year Warranty (CAD/CAM Composite Veneers):</strong> Covers structural chipping and
                    dislodgement for <strong>5 years</strong>.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={17} />
                  <span>
                    <strong>Standard Exclusions:</strong> Breakage due to underlying tooth decay/loss, accidental
                    trauma/injury, hard biting (such as ice, bones, fingernails, or hard nuts), gum or bone disease,
                    tobacco chewing, or dental work/general anesthesia performed at another clinic.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Block 6: Lead Cosmetic Dentist Card ( Trust Signal) */}
        <section className="section-pad whitening-specialist">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow"> CLINICAL SPECIALIST</span>
                <h2>Meet Your Cosmetic &amp; Digital Smile Design Specialist in Malviya Nagar</h2>
              </div>
            </div>

            <article className="whitening-specialist-grid braces-team-card">
              <Image
                src="/images/clinic/dr-shikha-goel.webp"
                alt="Dr. Shikha Goel MDS cosmetic dentist and porcelain veneer specialist in Malviya Nagar South Delhi"
                width={320}
                height={400}
              />
              <div>
                <span className="eyebrow">DIRECTOR · COSMETIC DENTIST &amp; ENDODONTIST</span>
                <h3>Dr. Shikha Goel — Director, Cosmetic Dentist &amp; Endodontist</h3>
                <p>
                  <strong>Qualifications:</strong> BDS, MDS (Conservative Dentistry &amp; Endodontics)
                </p>
                <p>
                  <strong>Registration:</strong> Delhi State Dental Council Reg. No. <strong>A-15208</strong>
                </p>
                <p>
                  <strong>Cosmetic &amp; Veneer Artistry:</strong> With 16+ years of experience in South Delhi,
                  international training in <strong>Ceramics and Digital Smile Design (Germany)</strong>, and over{" "}
                  <strong>5,000+ smiles transformed</strong>, Dr. Shikha Goel approaches veneers with a conservative,
                  tooth-preserving philosophy—never over-preparing healthy enamel when 2 or 4 precision-milled Emax
                  veneers can achieve facial harmony.
                </p>
                <Link href="/about/team#dr-shikha-goel" className="text-link">
                  Know more about Dr. Shikha Goel <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Block 7: Before & After Veneer Gallery + Patient Reviews */}
        <section className="section-pad whitening-gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">VERIFIED CLINICAL RESULTS</span>
                <h2>Real Veneer Smile Makeovers at Goel Dental</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Features real patient cases including 2-tooth Emax fluorosis stain makeovers, 6-tooth Emax press smile
              restorations, and single-visit midline gap closures performed by Dr. Shikha Goel:
            </p>
            <div className="ba-grid">
              {VENEER_CASES.map((item) => (
                <BeforeAfterSlider key={item.id} {...item} />
              ))}
            </div>
            <div className="gd-results-reviews-block">
              <span className="gd-results-reviews-eyebrow">Verified Google Review · 4.8★ ({CLINIC_INFO.googleReviewCount}+ Reviews)</span>
              <h3 className="gd-results-reviews-heading">Hear from our Smiling Patients</h3>
              <blockquote className="whitening-review" style={{ marginTop: 0 }}>
                <div aria-label="5 out of 5 stars">★★★★★</div>
                <p>
                  &ldquo;Praised by South Delhi patients for painless precision, natural celebrity aesthetics, and
                  advanced CEREC digital technology—I got my front smile restored seamlessly in one sitting without
                  feeling rushed.&rdquo;
                </p>
                <cite>— Verified Google Patient Review · Goel Dental Malviya Nagar (4.8★ across {CLINIC_INFO.googleReviewCount}+ reviews)</cite>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Block 8: 7 Dentist-Reviewed FAQs (With FAQPage Schema) */}
        <section className="section-pad whitening-faq">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">DENTIST-REVIEWED ANSWERS</span>
                <h2>Porcelain &amp; Composite Veneers Cost, Safety &amp; Care FAQs in Delhi</h2>
              </div>
            </div>
            <FaqAccordion
              items={VENEER_FAQS.map(([question, answer]) => ({ question, answer }))}
            />
          </div>
        </section>

        {/* Bottom Related Treatments Callout */}
        <section className="section-pad whitening-related">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">RELATED SMILE ENHANCEMENT OPTIONS</span>
                <h2>Explore Related Smile Enhancement Options at Goel Dental</h2>
              </div>
            </div>
            <div className="whitening-related-grid">
              <Link href="/treatments/dental-bonding">
                <strong>Tiny Chips or Gaps (₹2,500/tooth)</strong>
                <span>
                  Single-Visit Composite Dental Bonding <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/dental-crowns">
                <strong>Full 360° Tooth Cap Protection</strong>
                <span>
                  Dental Crowns &amp; Same-Day CEREC Caps <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/invisalign-clear-aligners">
                <strong>Straighten Natural Teeth Without Preparation</strong>
                <span>
                  Invisalign® &amp; Novoalign Clear Aligners <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/night-guard">
                <strong>Protect Veneers While Sleeping</strong>
                <span>
                  In-House Custom Night Guard <ArrowUpRight size={16} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="whitening-final-cta">
          <div className="container">
            <span className="eyebrow eyebrow-light">
              <ShieldCheck size={14} /> GOEL DENTAL · MALVIYA NAGAR, SOUTH DELHI
            </span>
            <h2>Preview your future smile in 3D in just one day at Goel Dental.</h2>
            <p>Visit Goel Dental at 14/185, Ground Floor, Main Shivalik Road, Malviya Nagar, South Delhi</p>
            <p>Clinic Hours: Saturday – Thursday, 9:30 AM – 8:00 PM (Closed on Fridays)</p>
            <TreatmentCtaGroup
              location="final_cta"
              variant="dark"
              bookLabel="Book 3D Smile Preview"
              bookEvent="book_3d_smile_preview"
              category="dental_veneers"
              concern="Veneers/Crowns"
              note="3D Smile Preview for Dental Veneers"
              whatsappText="Hi Goel Dental, I would like to book a 3D Smile Preview for Dental Veneers in Malviya Nagar."
              checkOfferLabel="Check Offer"
              checkOfferMode="veneers"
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

