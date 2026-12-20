import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { StepPhotosStrip } from "@/components/ui/step-photos-strip";
import { BlendedTreatmentHero } from "@/components/treatments/blended-treatment-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { BracesCtaGroup } from "@/components/treatments/braces-cta-group";
import { CLINIC_INFO } from "@/data/clinic";

const ALIGNMENT_ISSUES = [
  {
    num: "01",
    title: "Crowded, Crooked, or Overlapping Teeth",
    detail: "Teeth without adequate arch room overlap and twist, trapping plaque and making daily flossing difficult.",
  },
  {
    num: "02",
    title: "Gaps & Spacing Between Front Teeth",
    detail: "Visible midline diastema and spacing affecting smile harmony, bite balance, and speech clarity.",
  },
  {
    num: "03",
    title: "Protruding or Outward-Flared Upper Teeth",
    detail: "Forward-angled upper incisors that strain lip closure and remain prone to accidental enamel chipping.",
  },
  {
    num: "04",
    title: "Deep Overbite, Underbite, or Crossbite",
    detail: "Bite mismatches causing uneven tooth wear, gum trauma, or chronic jaw joint (TMJ) strain.",
  },
  {
    num: "05",
    title: "Impacted or High-Positioned Canines",
    detail: "Delayed or high-erupting canines requiring controlled orthodontic traction into the dental arch.",
  },
];

const JOURNEY_STEPS = [
  [
    "01",
    "Specialist Orthodontic Consultation & Bite Evaluation",
    "Dr. Prince Bedi (MDS Orthodontics) evaluates your facial profile, tooth crowding, gum health, and jaw relationship.",
  ],
  [
    "02",
    "In-House Digital OPG X-Ray & 3D Scan",
    "We capture a full-mouth Digital OPG X-ray, clinical photographs, lateral Ceph and a 3D digital model right inside our Malviya Nagar clinic to map exact root angles.",
  ],
  [
    "03",
    "Pre-Braces Hygiene & Customized Bracket Bonding",
    "After a preventive ultrasonic teeth cleaning (and up to 2 simple extractions if clinically required for severe crowding), precision brackets and gentle memory wires are bonded comfortably onto your teeth.",
  ],
  [
    "04",
    "3-to-4 Weekly Progress Adjustments",
    "Brief 15-to-20 minute visits every 3–4 weeks gradually guide your teeth into alignment while protecting enamel and gum health.",
  ],
  [
    "05",
    "Debonding & Same-Day In-House Retainers",
    "Once your bite is aligned, brackets are polished off and we fabricate custom clear retainers in-house within 24 hours on our German Erkoform 3D Motion machine.",
  ],
];

const QUOTE_INCLUSIONS = [
  "Comprehensive Specialist Orthodontic Consultation & Treatment Plan",
  "In-House Full-Mouth Digital OPG X-Ray, Clinical Photos & 3D Digital Scan",
  "Pre-Treatment Ultrasonic Scaling & Polishing",
  "Up to 2 Simple (Non-Surgical) Extractions if clinically required for space creation",
  "Complete Bracket Bonding, Regular Wire Adjustments & Final Debonding Polish",
  "Complimentary Re-Bonding of Loose Brackets during treatment (a nominal charge applies only if a bracket is lost or broken)",
  "1 Set of Custom In-House Retainers upon completion",
];

const BRACES_CASES = [
  {
    id: "gd-brz01",
    title: "Severe Crowding & Uneven Smile",
    system: "Fixed Orthodontic Braces",
    shadeOrResult: "Crowding Correction",
    summary:
      "Severe crowding and uneven smile aligned with fixed orthodontic braces (shared with written patient consent).",
    beforeImage: "/images/clinic/ba-invisalign-before.webp",
    afterImage: "/images/clinic/ba-invisalign-after.webp",
    beforeLabel: "Before Braces",
    afterLabel: "After Alignment",
    altBefore: "Before and after dental braces smile transformation in Malviya Nagar South Delhi",
    altAfter: "Before and after dental braces smile transformation in Malviya Nagar South Delhi",
  },
  {
    id: "gd-brz02",
    title: "Front Teeth Gap Closure & Arch Symmetry",
    system: "Tooth-Colored Ceramic Braces",
    shadeOrResult: "Gap Closure & Symmetry",
    summary:
      "Front teeth gap closure and arch symmetry correction using tooth-colored ceramic braces (shared with written patient consent).",
    beforeImage: "/images/clinic/ba-veneers-before.webp",
    afterImage: "/images/clinic/ba-veneers-after.webp",
    beforeLabel: "Before Ceramic",
    afterLabel: "After Braces",
    altBefore: "Before and after dental braces smile transformation in Malviya Nagar South Delhi",
    altAfter: "Before and after dental braces smile transformation in Malviya Nagar South Delhi",
  },
  {
    id: "gd-brz03",
    title: "Outward-Protruding Front Teeth & Bite Correction",
    system: "Precision Orthodontic Correction",
    shadeOrResult: "Bite Correction",
    summary:
      "Outward-protruding front teeth alignment and bite correction (shared with written patient consent).",
    beforeImage: "/images/clinic/ba-cleaning-before.webp",
    afterImage: "/images/clinic/ba-cleaning-after.webp",
    beforeLabel: "Before Bite Fix",
    afterLabel: "After Braces",
    altBefore: "Before and after dental braces smile transformation in Malviya Nagar South Delhi",
    altAfter: "Before and after dental braces smile transformation in Malviya Nagar South Delhi",
  },
];

const BRACES_FAQS = [
  [
    "1. How much do metal, ceramic, and lingual braces cost in South Delhi?",
    "At Goel Dental in Malviya Nagar, all-inclusive Metal Braces start at ₹35,000, Tooth-Colored Ceramic Braces start at ₹45,000, and Hidden Lingual Braces start at ₹75,000. Convenient part-payment plans are available across the course of your treatment, with your exact payment schedule confirmed after clinical discussion.",
  ],
  [
    "2. Which is better: Metal braces or Ceramic braces?",
    "Both straighten teeth using the exact same proven bracket-and-wire mechanics. Metal braces (₹35,000+) are slightly smaller, extra durable for complex bite corrections, and the most economical option, while Ceramic braces (₹45,000+) use tooth-colored brackets that blend naturally with your enamel—making them a favorite among adults and college students.",
  ],
  [
    "3. How do Lingual (behind-the-teeth) braces differ from clear aligners?",
    "Lingual braces (₹75,000+) use fixed brackets bonded to the inner (tongue) side of your teeth, making them 100% invisible from the front without needing to remember to wear removable trays. While effective for complex movements, lingual brackets require a 1–2 week adaptation period for speech and tongue comfort compared to smooth Invisalign® & Clear Aligners.",
  ],
  [
    "4. Are dental braces painful, and what if a bracket comes loose?",
    "Attaching braces is completely painless with zero drilling or injections, with only mild tightness for 2–3 days after adjustments. If a bracket comes loose during normal wear, Goel Dental re-attaches it complimentary—a nominal fee applies only if a bracket is lost or broken.",
  ],
  [
    "5. What foods should I avoid, and how do I clean my teeth with braces?",
    "Avoid biting directly into hard, sticky, or crunchy foods—such as whole apples, nuts, popcorn, hard crusts, and sticky candies—which can dislodge or break brackets. Use a soft orthodontic V-trim toothbrush, interdental proxy brush, and water flosser after meals to keep brackets and gums spotless.",
  ],
  [
    "6. Will I need a retainer after my braces are removed?",
    "Yes—wearing a retainer keeps your teeth locked in their new positions while the surrounding jawbone stabilizes. Your Goel Dental braces package includes 1 set of custom retainers fabricated in-house within 24 hours on our German Erkoform 3D Motion machine.",
  ],
];

export function DentalBracesContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BRACES_FAQS.map(([q, a]) => ({
      "@type": "Question",
      name: q.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: "Dental Braces in Malviya Nagar, South Delhi (Metal, Ceramic & Lingual)",
    description:
      "All-inclusive specialist orthodontic braces at Goel Dental starting at ₹35,000 (Metal), ₹45,000 (Ceramic), and ₹75,000 (Lingual) with OPG X-ray, 3D scan, cleaning, retainers & part-payment plans.",
    procedureType: "Orthodontics",
    performer: [
      {
        "@type": "Physician",
        name: "Dr. Prince Bedi",
        medicalSpecialty: "Orthodontics & Dentofacial Orthopedics",
      },
      {
        "@type": "Physician",
        name: "Dr. Shikha Goel",
        medicalSpecialty: "Conservative Dentistry & Endodontics",
      },
    ],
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
            { label: "Dental Braces" },
          ]}
          eyebrow="SPECIALIST ORTHODONTICS · MALVIYA NAGAR"
          heroBadge="Metal, Ceramic & Lingual Braces · Starting ₹35,000+"
          h1="Dental Braces in Malviya Nagar, South Delhi (Metal, Ceramic & Lingual)"
          heroImage="/images/clinic/invisalign-case.webp"
          heroAlt="Metal ceramic and lingual dental braces treatment options at Goel Dental Malviya Nagar South Delhi"
          lead={
            <>
              Achieve a balanced, healthy, and confident smile for children, teenagers, or adults with specialist
              orthodontic care led by <strong>Dr. Prince Bedi (MDS Orthodontics)</strong> and{" "}
              <strong>Dr. Shikha Goel (MDS, Endodontics)</strong>. Choose from durable{" "}
              <strong>Metal Braces (starting ₹35,000)</strong>, discreet{" "}
              <strong>Tooth-Colored Ceramic Braces (starting ₹45,000)</strong>, or hidden{" "}
              <strong>Lingual Braces (starting ₹75,000)</strong>—with all-inclusive diagnostic X-rays, pre-braces
              cleaning, post-treatment retainers, and convenient <strong>part-payment plans</strong> on Main Shivalik
              Road.
            </>
          }
          actions={<BracesCtaGroup location="hero" variant="hero" />}
        />

        {/* Block 2: 45-Word Quick Answer Box */}
        <section className="whitening-quick">
          <div className="container whitening-quick-box">
            <span className="eyebrow">QUICK ANSWER · 2026 SOUTH DELHI PRICING</span>
            <h2>How much do dental braces cost in South Delhi, and what is included?</h2>
            <p>
              At Goel Dental in Malviya Nagar, South Delhi, all-inclusive orthodontic braces start at{" "}
              <strong>₹35,000 for Metal Braces</strong>, <strong>₹45,000 for Ceramic Braces</strong>, and{" "}
              <strong>₹75,000 for Lingual Braces</strong>, with flexible part-payment plans. Fees cover consultation,
              in-house OPG X-ray, 3D scan, cleaning, simple extractions, and custom retainers.
            </p>
          </div>
        </section>

        {/* Block 3: Signs You Need Orthodontic Braces (Kids, Teens & Adults) */}
        <section className="section-pad whitening-diagnostic">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">WHO BRACES HELP · ALL AGES</span>
                <h2>Dental Alignment &amp; Bite Issues Corrected with Orthodontic Braces</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Modern low-profile brackets are smaller, smoother, and far more comfortable than older wire
              designs—delivering predictable root-and-crown control at every age:
            </p>

            <div className="braces-inclusions-box">
              <ul>
                {ALIGNMENT_ISSUES.map((issue) => (
                  <li key={issue.num}>
                    <CheckCircle2 size={17} />
                    <span>
                      <strong>{issue.title}: </strong>
                      {issue.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="braces-age-block">
              <h3>Orthodontic Solutions Tailored for Children, Teenagers &amp; Adults</h3>
              <div className="braces-age-grid">
                <article className="braces-age-card">
                  <span className="eyebrow">CHILDREN</span>
                  <h4>Early Interceptive &amp; Growth Modification</h4>
                  <p>
                    Evaluating jaw development early takes advantage of pliable growing bone—using{" "}
                    <strong>growth modification appliances</strong> when needed to guide jaw alignment and make room
                    for erupting permanent teeth.
                  </p>
                  <Link href="/treatments/kids-orthodontics" className="text-link">
                    Visit Kids Orthodontics <ArrowUpRight size={15} />
                  </Link>
                </article>

                <article className="braces-age-card">
                  <span className="eyebrow">TEENAGERS</span>
                  <h4>Comprehensive Adolescent Alignment</h4>
                  <p>
                    Ideal window while permanent teeth and jaws finish developing for efficient, predictable alignment
                    and bite balance.
                  </p>
                </article>

                <article className="braces-age-card">
                  <span className="eyebrow">ADULTS · SOUTH DELHI</span>
                  <h4>Adult Orthodontics Without Compromise</h4>
                  <p>
                    You are never too old for a straighter smile—sleek <strong>3M™ Ceramic</strong> and{" "}
                    <strong>behind-the-teeth Lingual</strong> brackets let working professionals straighten teeth
                    discreetly.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* Block 4: Step-by-Step Orthodontic Journey & In-House Diagnostics */}
        <section className="section-pad whitening-protocol">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ALL DIAGNOSTICS UNDER ONE ROOF</span>
                <h2>Step-by-Step Braces Treatment Journey at Goel Dental</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Because Goel Dental houses <strong>Digital OPG X-ray</strong>,{" "}
              <strong>3D intraoral scanning</strong>, <strong>ultrasonic scaling</strong>, and{" "}
              <strong>Erkoform retainer fabrication</strong> under one roof, you never have to visit outside scan
              centers before starting:
            </p>

            <div className="whitening-protocol-grid">
              {JOURNEY_STEPS.map(([num, title, detail]) => (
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
                  src: "/images/clinic/tour-consultation.webp",
                  alt: "Specialist orthodontic consultation and facial bite evaluation at Goel Dental",
                  caption: "01 · MDS Consultation & Bite Check",
                  description:
                    "Dr. Prince Bedi assesses crowding, spacing, jaw balance, and smile profile to recommend Metal, Ceramic, Self-Ligating, or Lingual options.",
                },
                {
                  step: "Step 02",
                  src: "/images/clinic/opg-machine.webp",
                  alt: "In-house Digital OPG X-ray and 3D orthodontic model scanning",
                  caption: "02 · Digital OPG & 3D Scan",
                  description:
                    "Instant in-house panoramic X-rays and 3D digital arch models map root positions safely with zero outside lab visits or messy putty trays.",
                },
                {
                  step: "Step 03",
                  src: "/images/clinic/scaling-polishing.webp",
                  alt: "Pre-braces ultrasonic hygiene cleaning and customized bracket bonding",
                  caption: "03 · Hygiene & Bracket Bonding",
                  description:
                    "Enamel is gently cleaned and polished before precision bracket placement and light-cured bonding for comfortable, accurate tooth movement.",
                },
                {
                  step: "Step 04",
                  src: "/images/clinic/dr-shikha-reception.webp",
                  alt: "Monthly 15-minute wire progression adjustment appointments",
                  caption: "04 · 3–4 Week Wire Adjustments",
                  description:
                    "Quick 15–20 minute progress reviews update archwires gently while monitoring gum health and oral hygiene throughout your plan.",
                },
                {
                  step: "Step 05",
                  src: "/images/clinic/invisalign-case.webp",
                  alt: "In-house German Erkoform 3D Motion post-braces retainers",
                  caption: "05 · Post-Braces Erkoform Retainers",
                  description:
                    "Custom crystal-clear German Erkoform retainers fabricated in-house lock your aligned smile in place so teeth never drift back.",
                },
              ]}
            />

            <figure className="whitening-diagnostic-visual braces-opg-figure gd-visual-portrait">
              <Image
                src="/images/clinic/opg-machine.webp"
                alt="In-house digital OPG X-ray and 3D orthodontic scan for braces treatment in South Delhi"
                width={420}
                height={520}
                className="braces-opg-img"
              />
              <figcaption>
                <strong>In-House Digital OPG, Lateral Ceph &amp; 3D Scanner:</strong> Capture all diagnostic X-rays and
                digital 3D tooth models in minutes on Main Shivalik Road—no external scan-center visits required.
                <div style={{ marginTop: 12 }}>
                  <Link href="/about/technology#opg-cbct" className="button button-primary">
                    See our Diagnostic Suite <ArrowUpRight size={16} />
                  </Link>
                </div>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Block 5: Braces Types, Transparent Inclusions & Part-Payment Flexibility */}
        <section className="section-pad whitening-pricing">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">TRANSPARENT 2026 PACKAGES</span>
                <h2>Compare Metal, Ceramic &amp; Lingual Braces Costs in South Delhi</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Unlike clinics that advertise a low base rate and charge extra later for X-rays, cleanings, loose
              brackets, or retainers, Goel Dental provides a transparent, all-inclusive package:
            </p>

            <div className="whitening-table-wrap">
              <table className="whitening-table">
                <thead>
                  <tr>
                    <th>Braces Type</th>
                    <th>Appearance &amp; Bracket Design</th>
                    <th>Best For</th>
                    <th>Typical Duration</th>
                    <th>Starting Fee (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Metallic Braces <em>(Conventional)</em>
                    </td>
                    <td>Sleek, low-profile medical-grade stainless steel brackets</td>
                    <td>
                      Children, teenagers &amp; complex bite corrections needing maximum strength and efficient tooth
                      movement
                    </td>
                    <td>6 – 18 Months</td>
                    <td>₹35,000 onwards</td>
                  </tr>
                  <tr>
                    <td>
                      Ceramic (Tooth-Colored) Braces <em>(Most Chosen by Adults)</em>
                    </td>
                    <td>Translucent, stain-resistant ceramic brackets that blend with natural tooth shade</td>
                    <td>
                      College students &amp; working adults wanting discreet front-side braces with full bracket
                      precision
                    </td>
                    <td>8 – 20 Months</td>
                    <td>₹45,000 onwards</td>
                  </tr>
                  <tr>
                    <td>Lingual (Hidden) Braces</td>
                    <td>Custom-fitted brackets bonded behind the teeth (tongue side)—100% hidden from view</td>
                    <td>
                      Select adult cases wanting zero front visibility without removable aligner trays{" "}
                      <em>(requires brief tongue/speech adaptation)</em>
                    </td>
                    <td>12 – 24 Months</td>
                    <td>₹75,000 onwards</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
              <Image
                src="/images/clinic/invisalign-case.webp"
                alt="Tooth-colored ceramic braces vs metal braces cost and appearance comparison in Delhi"
                width={320}
                height={190}
              />
              <figcaption>
                Compare discreet tooth-colored Ceramic brackets, slim stainless-steel brackets, and custom clear
                retainers inside our Malviya Nagar orthodontic suite.
              </figcaption>
            </figure>

            <div className="braces-inclusions-box">
              <h3>Everything Included in Your Goel Dental Braces Quote (Zero Hidden Extras)</h3>
              <ul>
                {QUOTE_INCLUSIONS.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} /> <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="braces-aligner-note">
                Prefer wire-free, removable transparent trays? Compare fixed brackets with{" "}
                <Link href="/treatments/invisalign-clear-aligners" className="text-link">
                  Invisalign® &amp; Novoalign Clear Aligners <ArrowUpRight size={14} />
                </Link>
              </p>
            </div>

            <div className="whitening-combo braces-payment-banner">
              <div>
                <span className="eyebrow eyebrow-light">FLEXIBLE STAGE-WISE PAYMENTS</span>
                <h3>Convenient Part-Payment Plans During Your Treatment</h3>
                <p>
                  You do not have to pay the entire braces fee upfront. Goel Dental offers flexible{" "}
                  <strong>stage-wise part-payments</strong> spread across the course of your treatment, with your exact
                  payment plan confirmed after a one-on-one clinical discussion.
                </p>
                <div style={{ marginTop: 18 }}>
                  <BracesCtaGroup location="pricing_block" variant="dark" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Block 6: Lead Orthodontic & Smile Design Team Card ( Trust Signal) */}
        <section className="section-pad whitening-specialist">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow"> CLINICAL SPECIALISTS</span>
                <h2>Meet Your Orthodontic &amp; Smile Alignment Team in Malviya Nagar</h2>
              </div>
            </div>

            <div className="braces-team-pair">
              <article className="whitening-specialist-grid braces-team-card">
                <div
                  className="team-photo-placeholder braces-team-placeholder"
                  aria-label="Dr. Prince Bedi MDS Orthodontist and Dr. Shikha Goel at Goel Dental Malviya Nagar South Delhi"
                >
                  <span className="team-initials">PB</span>
                  <span className="team-placeholder-label">Dr. Prince Bedi</span>
                </div>
                <div>
                  <span className="eyebrow">CONSULTANT ORTHODONTIST</span>
                  <h3>Dr. Prince Bedi — Consultant Orthodontist &amp; Dentofacial Orthopedist</h3>
                  <p>
                    <strong>Qualifications:</strong> BDS, MDS (Orthodontics)
                  </p>
                  <p>
                    <strong>Registration:</strong> Delhi State Dental Council Reg. No. <strong>A-17146</strong>
                  </p>
                  <p>
                    <strong>Orthodontic Expertise:</strong> Dr. Prince Bedi leads orthodontic care at Goel Dental across{" "}
                    <strong>Metal, Ceramic, Lingual braces, and Clear Aligners</strong>, alongside{" "}
                    <strong>growth modification appliances</strong> for growing children and teenagers. His treatment
                    philosophy focuses on healthy jaw balance, gentle force mechanics, and stable long-term bite
                    alignment.
                  </p>
                  <Link href="/about/team#dr-prince-bedi" className="text-link">
                    Know more about Dr. Prince Bedi <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>

              <article className="whitening-specialist-grid braces-team-card">
                <Image
                  src="/images/clinic/dr-shikha-portrait.webp"
                  alt="Dr. Prince Bedi MDS Orthodontist and Dr. Shikha Goel at Goel Dental Malviya Nagar South Delhi"
                  width={320}
                  height={400}
                />
                <div>
                  <span className="eyebrow">DIRECTOR &amp; RESTORATIVE SMILE DESIGNER</span>
                  <h3>Dr. Shikha Goel — Director &amp; Restorative Smile Designer</h3>
                  <p>
                    <strong>Qualifications:</strong> BDS, MDS (Conservative Dentistry &amp; Endodontics)
                  </p>
                  <p>
                    <strong>Registration:</strong> Delhi State Dental Council Reg. No. <strong>A-15208</strong>
                  </p>
                  <p>
                    <strong>Collaborative Smile Design:</strong> With 16+ years of experience and over{" "}
                    <strong>5,000+ smile transformations</strong> in South Delhi, Dr. Shikha Goel works closely
                    alongside Dr. Prince Bedi to manage pre-orthodontic tooth health, in-house digital diagnostics, and
                    post-braces aesthetic enamel finishing.
                  </p>
                  <Link href="/about/team#dr-shikha-goel" className="text-link">
                    Know more about Dr. Shikha Goel <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Block 7: Before & After Braces Slider + Patient Review */}
        <section className="section-pad whitening-gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">VERIFIED CLINICAL RESULTS</span>
                <h2>Real Dental Braces Transformations at Goel Dental</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Drag the sliders to compare orthodontic alignment, gap closure, and bite transformations shared with
              written patient consent:
            </p>
            <div className="ba-grid">
              {BRACES_CASES.map((item) => (
                <BeforeAfterSlider key={item.id} {...item} />
              ))}
            </div>
            <div className="gd-results-reviews-block">
              <span className="gd-results-reviews-eyebrow">Verified Google Review · 4.8★ (719+ Reviews)</span>
              <h3 className="gd-results-reviews-heading">Read Real Reviews from Real People</h3>
              <blockquote className="whitening-review" style={{ marginTop: 0 }}>
                <div aria-label="5 out of 5 stars">★★★★★</div>
                <p>
                  &ldquo;My son is currently undergoing treatment for teeth alignment with Dr. Shikha Goel, and I
                  couldn&apos;t be more satisfied with the care he&apos;s receiving. Dr. Shikha Goel is both humble and
                  extremely knowledgeable. Thank you so much for your excellent service.&rdquo;
                </p>
                <cite>— Richa Hora, South Delhi (★★★★★) · Verified Google Review (719+ Clinic Reviews)</cite>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Block 8: 6 Dentist-Reviewed FAQs (With FAQPage Schema) */}
        <section className="section-pad whitening-faq">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">DENTIST-REVIEWED ANSWERS</span>
                <h2>Metal, Ceramic &amp; Lingual Braces Cost &amp; Care FAQs in Delhi</h2>
              </div>
            </div>
            <FaqAccordion
              items={BRACES_FAQS.map(([question, answer]) => ({ question, answer }))}
            />
          </div>
        </section>

        {/* Bottom Related Orthodontic Treatments Callout */}
        <section className="section-pad whitening-related">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ORTHODONTIC &amp; ALIGNMENT OPTIONS</span>
                <h2>Explore All Orthodontic &amp; Alignment Options at Goel Dental</h2>
              </div>
            </div>
            <div className="whitening-related-grid">
              <Link href="/treatments/invisalign-clear-aligners">
                <strong>Wire-Free Transparent Trays</strong>
                <span>
                  Invisalign® &amp; Novoalign Clear Aligners (Free 3D Scan) <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/kids-orthodontics">
                <strong>Early Jaw &amp; Growth Modification for Children</strong>
                <span>
                  Kids Orthodontics in Malviya Nagar <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/teeth-retainers">
                <strong>Post-Braces Smile Protection</strong>
                <span>
                  In-House Custom Teeth Retainers (24-Hour Delivery) <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/about/technology">
                <strong>In-House Digital Diagnostics</strong>
                <span>
                  Digital OPG X-Ray, 3D Scanner &amp; Erkoform Lab <ArrowUpRight size={16} />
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
            <h2>Start your smile transformation with specialist-supervised braces in South Delhi.</h2>
            <p>Visit Goel Dental at {CLINIC_INFO.malviyaNagar.address}</p>
            <p>Clinic Hours: Saturday – Thursday, 9:30 AM – 8:00 PM (Closed on Fridays)</p>
            <BracesCtaGroup location="final_cta" variant="dark" />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={procedureSchema} />
      <JsonLd data={faqSchema} />
    </>
  );
}

