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

const EARLY_ORTHO_BENEFITS = [
  {
    num: "01",
    title: "Prevents Permanent Tooth Extractions & Surgery",
    detail:
      "Widening a narrow upper jaw or guiding a recessed lower jaw early creates natural space—often eliminating the need to pull healthy adult teeth later.",
  },
  {
    num: "02",
    title: "Supports Healthy Nasal Breathing & Airway Space",
    detail:
      "Expanding a constricted upper palate improves tongue posture and nasal airflow, helping reduce chronic mouth breathing and snoring.",
  },
  {
    num: "03",
    title: "Protects Protruding Front Teeth From Playground Falls",
    detail:
      "Gently bringing flared upper incisors back into alignment lowers the risk of accidental tooth fractures during sports.",
  },
  {
    num: "04",
    title: "Improves Speech Clarity & Self-Confidence",
    detail:
      "Correcting crossbites, open bites, and severe front crowding helps children speak clearly and smile without self-consciousness.",
  },
];

const WARNING_SIGNS = [
  "Crowded, overlapping, or blocked-out front teeth as adult incisors start coming in",
  "Early or unusually late loss of milk teeth (or an adult tooth erupting behind a baby tooth)",
  "Persistent thumb-sucking, finger-sucking, or tongue-thrusting past age 5",
  "Mouth breathing, snoring, or difficulty chewing/biting food evenly",
  "Upper front teeth sticking far out or lower teeth biting outside the upper teeth (crossbite / underbite)",
];

const AGE_GROUPS = [
  {
    eyebrow: "AGES 4 – 6 · STAGE 0",
    title: "Preventive & Habit-Interception Stage",
    bullets: [
      "Habit-Breaking Appliances: Gentle fixed or removable cribs/shields that help children stop thumb-sucking or tongue-thrusting comfortably before it reshapes the front jawbone.",
      "Space Maintainers: When a baby molar is lost prematurely due to deep decay, a custom metal or acrylic space maintainer holds the exact gap open so neighboring teeth do not drift and block the adult tooth underneath.",
    ],
  },
  {
    eyebrow: "AGES 7 – 11 · PHASE 1",
    title: "Bone Growth Manipulation & Invisalign® First",
    bullets: [
      "Bone Growth Modification Appliances (Palatal Expanders & Functional Appliances): While upper and lower jaw sutures are still pliable, orthopedic appliances (such as rapid/slow palatal expanders, Twin Block, or Headgear/Facemask therapy) gently widen a narrow upper arch or encourage balanced lower jaw growth.",
      "Invisalign® First Clear Aligners: Designed specifically for growing children with a mix of baby and permanent teeth. Features custom eruption tabs for incoming adult teeth and blue wear-indicator dots—offering wire-free comfort, easy brushing, and zero food restrictions.",
    ],
  },
  {
    eyebrow: "AGES 12 – 16+ · PHASE 2",
    title: "Comprehensive Adolescent Alignment Stage",
    bullets: [
      "Teen Clear Aligners or Low-Profile Braces: Once all permanent teeth erupt, fine-tuning alignment with Invisalign® Teen, Novoalign, or Metal / Tooth-Colored Ceramic Braces takes significantly less time when Phase-1 jaw foundation work was completed earlier.",
    ],
  },
];

const KIDS_ORTHO_CASES = [
  {
    id: "gd-ko01",
    title: "Early Arch Guidance Showcase (Ages 7–11)",
    system: "Phase-1 Jaw Expansion & Invisalign® First",
    shadeOrResult: "Guided Mixed-Dentition Arch",
    summary:
      "Phase-1 jaw expansion and Invisalign® First alignment at Goel Dental—creating natural room for erupting permanent teeth.",
    beforeImage: "/images/clinic/ba-invisalign-before.webp",
    afterImage: "/images/clinic/ba-invisalign-after.webp",
    beforeLabel: "Before Early Guidance",
    afterLabel: "After Arch Expansion",
    altBefore: "Before and after early kids orthodontic alignment transformation in Malviya Nagar South Delhi",
    altAfter: "Before and after early kids orthodontic alignment transformation in Malviya Nagar South Delhi",
  },
];

const KIDS_ORTHO_FAQS = [
  [
    "1. What is the right age for my child's first orthodontic checkup?",
    "Orthodontists recommend an initial evaluation by age 7, when the first permanent molars and front incisors appear. Checking early lets Dr. Prince Bedi spot jaw width or bite imbalances while bones are still growing—and in many cases, no immediate appliance is needed beyond 6-month monitoring.",
  ],
  [
    "2. How do bone growth modification appliances help avoid tooth extractions later?",
    "Between ages 7 and 11, a child's upper and lower jawbones are still pliable. Functional jaw appliances and palatal expanders gently guide jaw width and forward growth, creating natural space for crowded adult teeth so healthy permanent teeth do not need to be extracted in the teen years.",
  ],
  [
    "3. Is Invisalign® First safe and effective for 7-to-11-year-old children?",
    "Yes—Invisalign® First is engineered specifically for growing arches with a mix of baby and adult teeth. Its smooth, removable trays include eruption tabs for incoming teeth and blue compliance dots so parents and doctors can track daily wear easily.",
  ],
  [
    "4. How much does kids orthodontics cost in South Delhi?",
    "Because pediatric orthodontic care ranges from simple space maintainers to multi-month growth modification appliances or Invisalign® First, pricing depends on your child's specific case type and appliance plan—there is no fixed flat price. We provide an exact written estimate and stage-wise part-payment options after examining your child.",
  ],
  [
    "5. Are space maintainers and habit-breaking appliances painful?",
    "No—these custom-fitted appliances are gentle and non-invasive. Most children adapt within 2 to 3 days, and preventing early gap closure or thumb-sucking saves them from far more complex braces later.",
  ],
  [
    "6. Will my child still need braces as a teenager after Phase-1 treatment?",
    "Phase-1 growth guidance corrects jaw relationships and makes room for adult teeth. If minor fine-tuning is needed once all permanent teeth erupt around age 12–13, Phase-2 alignment is typically much shorter, simpler, and gentler.",
  ],
];

export function KidsOrthodonticsContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: KIDS_ORTHO_FAQS.map(([q, a]) => ({
      "@type": "Question",
      name: q.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: "Kids Orthodontics & Early Jaw Guidance in Malviya Nagar, South Delhi",
    description:
      "Age-7 interceptive orthodontic evaluations, space maintainers, habit-breaking appliances, bone growth modification appliances, and Invisalign First clear aligners at Goel Dental Malviya Nagar.",
    procedureType: "Pediatric Orthodontics",
    performer: [
      {
        "@type": "Physician",
        name: "Dr. Prince Bedi",
        medicalSpecialty: "Orthodontics & Dentofacial Orthopedics",
      },
      {
        "@type": "Physician",
        name: "Dr. Pravesh Bhardwaj",
        medicalSpecialty: "Pedodontics & Preventive Dentistry",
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
        {/* Block 1: Hero Section (Above the Fold) */}
        <section className="whitening-hero">
          <div className="container whitening-hero-grid">
            <div className="whitening-hero-copy">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Treatments", href: "/treatments" },
                  { label: "Kids Orthodontics" },
                ]}
              />
              <span className="eyebrow">
                <span className="eyebrow-dot" /> AGE-7 INTERCEPTIVE ORTHODONTICS · MALVIYA NAGAR
              </span>
              <h1>Kids Orthodontics &amp; Early Jaw Guidance in Malviya Nagar, South Delhi</h1>
              <p>
                Guide your child&apos;s developing jawbones and incoming adult teeth before severe crowding or bite
                issues set in. Led by Senior Orthodontist <strong>Dr. Prince Bedi (MDS Orthodontics)</strong> and{" "}
                <strong>Dr. Shikha Goel (MDS)</strong>, Goel Dental offers proactive <strong>Age-7 orthodontic evaluations</strong>,{" "}
                <strong>bone growth modification appliances</strong>, and wire-free{" "}
                <strong>Invisalign® First clear aligners</strong> at our Malviya Nagar center.
              </p>

              <div className="whitening-actions">
                <TreatmentCtaGroup
                  location="hero"
                  variant="hero"
                  bookLabel="Book Child's Ortho Checkup"
                  bookEvent="book_childs_ortho_checkup"
                  category="kids_orthodontics"
                  concern="Kids"
                  note="Kids Orthodontics Age-7 Checkup"
                  whatsappText="Hi Goel Dental, I would like to book an early Kids Orthodontics / Invisalign First checkup in Malviya Nagar."
                />
              </div>
            </div>

            <div className="whitening-hero-visual">
              <Image
                src="/images/clinic/kids-checkup.webp"
                alt="Child smiling during early orthodontic checkup and Invisalign First consultation at Goel Dental"
                width={640}
                height={480}
                priority
                fetchPriority="high"
              />
              <div className="whitening-image-label">
                <Sparkles size={17} /> Age-7 Jaw Guidance &amp; Invisalign® First · Malviya Nagar
              </div>
            </div>
          </div>
        </section>

        {/* Block 2: 45-Word Quick Answer Box */}
        <section className="whitening-quick">
          <div className="container whitening-quick-box">
            <span className="eyebrow">QUICK ANSWER · EARLY INTERCEPTIVE CARE</span>
            <h2>What is the best age for kids orthodontics, and what treatments are available?</h2>
            <p>
              Orthodontists recommend a child&apos;s first orthodontic checkup by <strong>age 7</strong> while jawbones
              are still growing. At Goel Dental in Malviya Nagar, South Delhi, options include{" "}
              <strong>space maintainers, habit-breaking appliances, jaw growth modification appliances, Invisalign® First</strong>,
              and <strong>teen braces</strong>, with fees customized by case type.
            </p>
          </div>
        </section>

        {/* Block 3: Why Early Orthodontics Matters & Warning Signs Parents Should Watch For */}
        <section className="section-pad whitening-diagnostic">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">AGE-7 DEVELOPMENTAL WINDOW</span>
                <h2>Why Early Orthodontic Evaluation at Age 7 Protects Your Child&apos;s Smile &amp; Health</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Many parents assume braces are only for teenagers—yet by age 13, jawbones have largely finished hardening.
              Evaluating your child around <strong>age 7</strong> (when the first permanent molars and front incisors
              erupt) allows our specialists to harness natural bone growth so adult teeth have room to emerge straight.
            </p>

            <h3 style={{ font: "700 20px/1.3 var(--heading)", marginBottom: 16 }}>
              Four Key Benefits of Early Interceptive Orthodontics
            </h3>
            <div className="braces-issues-grid">
              {EARLY_ORTHO_BENEFITS.map((item) => (
                <article key={item.num} className="braces-issue-card">
                  <span className="whitening-number">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>

            <div className="braces-inclusions-box">
              <h3>Early Warning Signs to Book an Orthodontic Checkup</h3>
              <ul>
                {WARNING_SIGNS.map((sign) => (
                  <li key={sign}>
                    <CheckCircle2 size={17} /> <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>

            <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
              <Image
                src="/images/clinic/invisalign-case.webp"
                alt="Diagram showing palatal expansion and bone growth manipulation for crowding in children"
                width={320}
                height={190}
              />
              <figcaption>
                <strong>Palatal Expansion &amp; Growth Guidance:</strong> Widening a narrow upper arch early while jaw
                sutures remain pliable creates natural room for erupting permanent teeth.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Block 4: Age-by-Age Treatment Options & Bone Growth Manipulation */}
        <section className="section-pad whitening-protocol">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">TAILORED BY GROWTH STAGE</span>
                <h2>Kids Orthodontic Treatment Options by Age Group (Ages 4 to 16+)</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Early orthodontic care does not mean putting full braces on a 7-year-old. Depending on your child&apos;s
              dental age and jaw growth stage, <strong>Dr. Prince Bedi</strong> tailors care across three distinct
              windows:
            </p>

            <div className="braces-age-grid">
              {AGE_GROUPS.map((group) => (
                <article key={group.title} className="braces-age-card">
                  <span className="eyebrow">{group.eyebrow}</span>
                  <h4>{group.title}</h4>
                  {group.bullets.map((b) => (
                    <p key={b}>{b}</p>
                  ))}
                </article>
              ))}
            </div>

            <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
              <Image
                src="/images/clinic/tour-opg.webp"
                alt="Pediatric orthodontic appliances including space maintainer growth expander and Invisalign First"
                width={320}
                height={190}
              />
              <figcaption>
                <strong>In-House Digital OPG &amp; 3D Appliance Design:</strong> Evaluate erupting permanent buds,
                space maintainers, palatal expanders, and Invisalign® First comfortably under one roof.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Block 5: Complete Treatment Comparison & Personalized Pricing Policy */}
        <section className="section-pad whitening-pricing">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CUSTOMIZED BY CASE COMPLEXITY</span>
                <h2>Compare Pediatric Orthodontic Appliances &amp; How Treatment Costs Are Determined</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Because every child&apos;s jaw growth pattern, mix of baby and permanent teeth, and appliance duration is
              unique, <strong>pricing depends on the specific case type and appliance complexity</strong>—there is no
              fixed flat price. During your child&apos;s checkup, we provide a clear, itemized written plan before
              starting:
            </p>

            <div className="whitening-table-wrap">
              <table className="whitening-table">
                <thead>
                  <tr>
                    <th>Treatment / Appliance Option</th>
                    <th>Ideal Age Window</th>
                    <th>Primary Clinical Goal</th>
                    <th>Fee &amp; Payment Policy</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Space Maintainers <em>(Unilateral / Bilateral)</em>
                    </td>
                    <td>Ages 4 – 10</td>
                    <td>Holds open empty space after early baby-tooth loss so permanent teeth erupt straight</td>
                    <td>
                      Depends on case type <em>(no fixed price)</em>
                    </td>
                  </tr>
                  <tr>
                    <td>Habit-Breaking Appliances</td>
                    <td>Ages 5 – 9</td>
                    <td>Stops thumb-sucking, lip-biting, or tongue-thrusting to prevent open bite</td>
                    <td>
                      Depends on case type <em>(no fixed price)</em>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Bone Growth Modification Appliances <em>(Palatal Expanders / Functional Appliances)</em>
                    </td>
                    <td>Ages 7 – 11</td>
                    <td>Shapes growing upper/lower jawbones to relieve crowding &amp; correct overbite/crossbite</td>
                    <td>
                      Depends on case type <em>(stage-wise part-payments available)</em>
                    </td>
                  </tr>
                  <tr>
                    <td>Invisalign® First Clear Aligners</td>
                    <td>Ages 7 – 11</td>
                    <td>Wire-free, removable transparent aligners engineered for growing mixed-dentition arches</td>
                    <td>
                      Depends on case type <em>(EMI &amp; part-payment options available)</em>
                    </td>
                  </tr>
                  <tr>
                    <td>Phase-2 Teen Braces or Aligners</td>
                    <td>Ages 12 – 16+</td>
                    <td>Complete alignment of all permanent teeth and final bite settling</td>
                    <td>
                      Depends on case type <em>(part-payments / EMI available)</em>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="whitening-combo braces-payment-banner">
              <div>
                <span className="eyebrow eyebrow-light">AGE-7 GROWTH EVALUATION</span>
                <h3>Wondering Whether Your Child Needs Treatment Now—Or Just 6-Month Monitoring?</h3>
                <p>
                  In many cases, an Age-7 evaluation simply gives you peace of mind that your child&apos;s teeth are
                  erupting normally. Book a gentle checkup with <strong>Dr. Prince Bedi (MDS Orthodontics)</strong> at
                  our Malviya Nagar clinic for an honest growth assessment.
                </p>
                <div style={{ marginTop: 18 }}>
                  <TreatmentCtaGroup
                    location="pricing_block"
                    variant="dark"
                    bookLabel="Book Child's Ortho Checkup"
                    bookEvent="book_childs_ortho_checkup"
                    category="kids_orthodontics"
                    concern="Kids"
                    note="Kids Orthodontics Growth Checkup"
                    whatsappText="Hi Goel Dental, I would like to book an Age-7 Kids Orthodontic growth assessment with Dr. Prince Bedi."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Block 6: Lead Orthodontic & Pediatric Care Team Card ( Trust Signal) */}
        <section className="section-pad whitening-specialist">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow"> CLINICAL SPECIALISTS</span>
                <h2>Meet Your Orthodontic &amp; Pediatric Dental Team in Malviya Nagar</h2>
              </div>
            </div>

            <div className="braces-team-pair">
              <article className="whitening-specialist-grid braces-team-card">
                <div
                  className="team-photo-placeholder braces-team-placeholder"
                  aria-label="Dr. Prince Bedi MDS Orthodontist and Goel Dental pediatric care team in Malviya Nagar South Delhi"
                >
                  <span className="team-initials">PB</span>
                  <span className="team-placeholder-label">Dr. Prince Bedi</span>
                </div>
                <div>
                  <span className="eyebrow">CONSULTANT ORTHODONTIST &amp; DENTOFACIAL ORTHOPEDIST</span>
                  <h3>Dr. Prince Bedi — Consultant Orthodontist &amp; Dentofacial Orthopedist</h3>
                  <p>
                    <strong>Qualifications:</strong> BDS, MDS (Orthodontics) · Reg. No. <strong>A-17146</strong>
                  </p>
                  <p>
                    Leads early interceptive orthodontics, <strong>bone growth modification appliances</strong>,{" "}
                    <strong>Invisalign® First</strong>, and teen braces—focusing on healthy airway development, gentle
                    mechanics, and avoiding unnecessary tooth extractions.
                  </p>
                  <Link href="/about/team#dr-prince-bedi" className="text-link">
                    Know more about Dr. Prince Bedi <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>

              <article className="whitening-specialist-grid braces-team-card">
                <div
                  className="team-photo-placeholder braces-team-placeholder"
                  aria-label="Dr. Pravesh Bhardwaj MDS Pedodontics in Malviya Nagar"
                >
                  <span className="team-initials">PB</span>
                  <span className="team-placeholder-label">Dr. Pravesh Bhardwaj</span>
                </div>
                <div>
                  <span className="eyebrow">CONSULTANT PEDIATRIC &amp; PREVENTIVE DENTIST</span>
                  <h3>Dr. Pravesh Bhardwaj — Consultant Pediatric &amp; Preventive Dentist</h3>
                  <p>
                    <strong>Qualifications:</strong> BDS, MDS (Pedodontics &amp; Preventive Dentistry) · Reg. No.{" "}
                    <strong>A-13171</strong>
                  </p>
                  <p>
                    Provides child-friendly cavity prevention, space maintainers, and{" "}
                    <strong>Nitrous Oxide comfort care</strong> so young patients feel relaxed during every visit.
                  </p>
                  <Link href="/about/team#dr-parvesh-bhardwaj" className="text-link">
                    Know more about Dr. Pravesh Bhardwaj <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>

              <article className="whitening-specialist-grid braces-team-card">
                <Image
                  src="/images/clinic/dr-shikha-portrait.webp"
                  alt="Dr. Prince Bedi MDS Orthodontist and Goel Dental pediatric care team in Malviya Nagar South Delhi"
                  width={320}
                  height={400}
                />
                <div>
                  <span className="eyebrow">DIRECTOR &amp; RESTORATIVE SMILE DESIGNER</span>
                  <h3>Dr. Shikha Goel — Director &amp; Restorative Smile Designer</h3>
                  <p>
                    <strong>Qualifications:</strong> BDS, MDS Conservative Dentistry &amp; Endodontics · Reg. No.{" "}
                    <strong>A-15208</strong>
                  </p>
                  <p>
                    Oversees 3D digital intraoral scanning, in-house OPG diagnostics, and 24-hour{" "}
                    <strong>Erkoform 3D Motion</strong> retainers.
                  </p>
                  <Link href="/about/team#dr-shikha-goel" className="text-link">
                    Know more about Dr. Shikha Goel <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Block 7: Clinical Case Showcase & Parent Review */}
        <section className="section-pad whitening-gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">TRUSTED BY SOUTH DELHI PARENTS</span>
                <h2>Trusted by South Delhi Parents for Gentle Children&apos;s Orthodontics</h2>
              </div>
            </div>
            <div className="ba-grid">
              {KIDS_ORTHO_CASES.map((item) => (
                <BeforeAfterSlider key={item.id} {...item} />
              ))}
            </div>
            <blockquote className="whitening-review">
              <div aria-label="5 out of 5 stars">★★★★★</div>
              <p>
                &ldquo;My son is currently undergoing treatment for teeth alignment with Dr. Shikha Goel, and I
                couldn&apos;t be more satisfied with the care he&apos;s receiving. Dr. Shikha Goel is both humble and
                extremely knowledgeable. Thank you so much for your excellent service.&rdquo;
              </p>
              <cite>— Richa Hora, South Delhi (★★★★★) · Verified Google Patient Review (From 719+ Clinic Reviews)</cite>
            </blockquote>
          </div>
        </section>

        {/* Block 8: 6 Parent-Reviewed FAQs (With FAQPage Schema) */}
        <section className="section-pad whitening-faq">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">PARENT-REVIEWED ANSWERS</span>
                <h2>Kids Orthodontics, Growth Appliances &amp; Invisalign® First FAQs</h2>
              </div>
            </div>
            <div className="whitening-faq-list">
              {KIDS_ORTHO_FAQS.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <ChevronDown size={18} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Related Children's & Orthodontic Treatments Callout */}
        <section className="section-pad whitening-related">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CHILDREN&apos;S &amp; ORTHODONTIC OPTIONS</span>
                <h2>Explore Related Children&apos;s &amp; Orthodontic Options at Goel Dental</h2>
              </div>
            </div>
            <div className="whitening-related-grid">
              <Link href="/treatments/kids-fillings">
                <strong>Gentle Cavity Fillings &amp; Preventive Sealants</strong>
                <span>
                  Kids Tooth Fillings (₹1,500–₹2,000) &amp; Sealants <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/kids-root-canal-treatment">
                <strong>Saving Deeply Decayed Baby Teeth</strong>
                <span>
                  Kids Root Canal Treatment (₹4,000) <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/invisalign-clear-aligners">
                <strong>Teen &amp; Adult Clear Aligners</strong>
                <span>
                  Invisalign® &amp; Novoalign Clear Aligners <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/dental-braces">
                <strong>Comprehensive Fixed Braces</strong>
                <span>
                  Metal, Ceramic &amp; Lingual Braces (₹35,000+) <ArrowUpRight size={16} />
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
            <h2>Give your child a healthy jaw foundation and confident smile early.</h2>
            <p>Visit Goel Dental at 14/185, Ground Floor, Main Shivalik Road, Malviya Nagar, South Delhi</p>
            <p>Clinic Hours: Saturday – Thursday, 9:30 AM – 8:00 PM (Closed on Fridays)</p>
            <TreatmentCtaGroup
              location="final_cta"
              variant="dark"
              bookLabel="Book Child's Ortho Checkup"
              bookEvent="book_childs_ortho_checkup"
              category="kids_orthodontics"
              concern="Kids"
              note="Kids Orthodontics Age-7 Checkup"
              whatsappText="Hi Goel Dental, I would like to book an Age-7 Kids Orthodontics checkup in Malviya Nagar."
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

