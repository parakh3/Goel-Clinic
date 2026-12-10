import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ChevronDown, ShieldCheck, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { TreatmentCtaGroup } from "@/components/treatments/treatment-cta-group";
import { CLINIC_INFO } from "@/data/clinic";

const MILK_TOOTH_REASONS = [
  {
    num: "01",
    title: "Protect the Developing Permanent Tooth Bud",
    detail: "Untreated baby tooth decay can reach and damage the developing permanent tooth bud sitting directly underneath the root.",
  },
  {
    num: "02",
    title: "Stop Rapid Decay Spread to Adjacent Teeth",
    detail: "Baby teeth have thinner enamel, allowing cavities to spread rapidly to neighboring milk and newly erupted permanent molars.",
  },
  {
    num: "03",
    title: "Avoid Premature Loss & Crooked Adult Teeth",
    detail: "Prevent severe toothache, swelling, or premature extraction that would otherwise require a space maintainer to keep adult teeth aligned.",
  },
];

const KIDS_CHECKUP_SIGNS = [
  "Chalky white spots, brown grooves, or visible dark pits on back chewing molars",
  "Sensitivity or wincing when eating sweets, ice cream, or cold drinks",
  "Food frequently getting stuck between back teeth after meals",
  "Deep, grooved back molars (ages 6–12) that are hard for little hands to brush cleanly (ideal for preventive pit & fissure sealants)",
];

const TELL_SHOW_DO_STEPS = [
  [
    "01",
    "Playful \"Tell-Show-Do\" Introduction (5 Mins)",
    "Before starting, Dr. Parvesh shows your child the \"tooth mirror,\" \"water whistle,\" and \"sleepy tooth jelly\" in kid-friendly words so there are zero surprises.",
  ],
  [
    "02",
    "Gentle Comfort & Optional Nitrous Oxide Relaxation",
    "For anxious, sensitive, or wiggly children, mild Nitrous Oxide (laughing gas) helps them feel relaxed and giggly within minutes while staying completely awake and responsive.",
  ],
  [
    "03",
    "Minimally Invasive Decay Removal (10 Mins)",
    "Softened decay is cleaned gently while preserving healthy baby tooth enamel.",
  ],
  [
    "04",
    "Fluoride-Releasing or Colorful Glitter Filling Placement (10 Mins)",
    "Your child can choose a natural tooth-colored shade—or pick a fun colorful / glitter filling to show off—hardened in seconds with a blue curing light so they can eat and smile right away.",
  ],
];

const KIDS_FILLINGS_FAQS = [
  [
    "1. How much does a kids tooth filling cost in South Delhi?",
    "At Goel Dental in Malviya Nagar, kids tooth fillings cost ₹1,500 to ₹2,000 per tooth, whether you choose fluoride-releasing GIC, natural tooth-colored composite, or colorful glitter fillings. Preventive pit and fissure sealants cost ₹2,500 per arch.",
  ],
  [
    "2. Why should we fill a milk tooth if it is going to fall out anyway?",
    "Milk teeth guide permanent teeth into their proper positions and stay in the mouth until age 10–12 for back molars. Leaving decay untreated can cause pain, infect the permanent tooth bud underneath, and lead to early tooth loss that causes crowding later.",
  ],
  [
    "3. Will getting a tooth filling hurt my child?",
    "No—small cavities in baby teeth are cleaned gently with minimal discomfort, and topical numbing jelly or gentle local comfort care is used whenever needed. For anxious or very young children, Nitrous Oxide (laughing gas) is available to keep them calm and relaxed throughout the 20-minute visit.",
  ],
  [
    "4. What are colorful glitter fillings for kids, and are they safe?",
    "Colorful glitter fillings are genuine, BPA-free, high-fluoride dental compomers made specifically for children's milk teeth. Letting kids choose their favorite color makes them proud of their \"superhero tooth\" and encourages better daily brushing—while releasing fluoride to protect against new cavities.",
  ],
  [
    "5. What is the difference between a kids filling and pit & fissure sealants?",
    "A filling (₹1,500–₹2,000/tooth) repairs a tooth that already has a cavity. Pit and fissure sealants (₹2,500/arch) are a painless, drill-free preventive coating brushed over the deep chewing grooves of healthy permanent molars (usually around ages 6 and 12) to seal out food and bacteria before cavities ever start.",
  ],
  [
    "6. How can I prevent new cavities in my child's teeth?",
    "Brush twice daily with an age-appropriate pea-sized amount of fluoride toothpaste (assisted by a parent until age 7–8), rinse with water after sticky sweets or juices, avoid night-time milk bottles after brushing, and schedule 6-month preventive check-ups with our Pedodontist.",
  ],
];

export function KidsFillingsContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: KIDS_FILLINGS_FAQS.map(([q, a]) => ({
      "@type": "Question",
      name: q.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: "Kids Tooth Fillings & Sealants in Malviya Nagar, South Delhi",
    description:
      "Tear-free kids tooth fillings (₹1,500–₹2,000/tooth) and preventive pit & fissure sealants (₹2,500/arch) led by Dr. Parvesh Bhardwaj (MDS Pedodontics).",
    procedureType: "Pediatric Dentistry",
    performer: {
      "@type": "Physician",
      name: "Dr. Parvesh Bhardwaj",
      medicalSpecialty: "Pedodontics & Preventive Dentistry",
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
        {/* Block 1: Hero Section (Above the Fold) */}
        <section className="whitening-hero">
          <div className="container whitening-hero-grid">
            <div className="whitening-hero-copy">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Treatments", href: "/treatments" },
                  { label: "Kids Tooth Fillings" },
                ]}
              />
              <span className="eyebrow">
                <span className="eyebrow-dot" /> TEAR-FREE PEDIATRIC DENTISTRY · MALVIYA NAGAR
              </span>
              <h1>Kids Tooth Fillings &amp; Sealants in Malviya Nagar, South Delhi</h1>
              <p>
                Protect your child&apos;s milk teeth and developing permanent smile in a calm, tear-free environment.
                Treated by Pediatric Dentist <strong>Dr. Parvesh Bhardwaj (MDS Pedodontics)</strong>, Goel Dental
                offers bioactive <strong>fluoride-releasing fillings</strong>, seamless{" "}
                <strong>tooth-colored composites</strong>, and fun <strong>colorful glitter fillings</strong> (
                <strong>₹1,500 – ₹2,000 per tooth</strong>), alongside preventive{" "}
                <strong>pit &amp; fissure sealants (₹2,500 per arch)</strong>—with{" "}
                <strong>Nitrous Oxide (laughing gas)</strong> comfort care available whenever needed.
              </p>

              <div className="whitening-actions">
                <TreatmentCtaGroup
                  location="hero"
                  variant="hero"
                  bookLabel="Book Child's Visit"
                  bookEvent="book_childs_visit"
                  category="kids_fillings"
                  concern="Kids"
                  note="Kids Tooth Fillings & Sealants Checkup"
                  whatsappText="Hi Goel Dental, I would like to book a Kids Tooth Fillings / Sealants visit in Malviya Nagar."
                />
              </div>
            </div>

            <div className="whitening-hero-visual">
              <Image
                src="/images/clinic/kids-checkup.webp"
                alt="Happy child during a gentle pediatric dental checkup at Goel Dental Malviya Nagar South Delhi"
                width={640}
                height={480}
                priority
                fetchPriority="high"
              />
              <div className="whitening-image-label">
                <Sparkles size={17} /> Tear-Free Kids Fillings (₹1,500–₹2,000) &amp; Sealants
              </div>
            </div>
          </div>
        </section>

        {/* Block 2: 45-Word Quick Answer Box */}
        <section className="whitening-quick">
          <div className="container whitening-quick-box">
            <span className="eyebrow">QUICK ANSWER · 2026 PEDIATRIC FEES</span>
            <h2>How much do kids tooth fillings and dental sealants cost in South Delhi?</h2>
            <p>
              At Goel Dental in Malviya Nagar, South Delhi,{" "}
              <strong>kids tooth fillings cost ₹1,500 to ₹2,000 per tooth</strong> (fluoride GIC, tooth-colored
              composite, or colorful glitter fillings), and preventive{" "}
              <strong>pit and fissure sealants cost ₹2,500 per arch</strong>. Performed in one{" "}
              <strong>20–30 minute visit</strong> by an MDS Pedodontist.
            </p>
          </div>
        </section>

        {/* Block 3: Why Filling Milk Teeth Matters & Early Signs of Cavities in Children */}
        <section className="section-pad whitening-diagnostic">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">PREVENTING PERMANENT TOOTH DAMAGE</span>
                <h2>Why Baby Teeth Need Fillings—And Early Signs of Cavities to Watch For</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Many parents wonder, <em>&ldquo;Why fill a milk tooth if it is going to fall out anyway?&rdquo;</em> Baby
              teeth serve as natural placeholders until adult teeth erupt around age 6 to 12. Leaving a baby-tooth cavity
              untreated can:
            </p>

            <div className="braces-issues-grid">
              {MILK_TOOTH_REASONS.map((reason) => (
                <article key={reason.num} className="braces-issue-card">
                  <span className="whitening-number">{reason.num}</span>
                  <h3>{reason.title}</h3>
                  <p>{reason.detail}</p>
                </article>
              ))}
            </div>

            <div className="braces-inclusions-box">
              <h3>Book a Gentle Pediatric Checkup If Your Child Has:</h3>
              <ul>
                {KIDS_CHECKUP_SIGNS.map((sign) => (
                  <li key={sign}>
                    <CheckCircle2 size={17} /> <span>{sign}</span>
                  </li>
                ))}
              </ul>
              <p className="braces-aligner-note">
                <em>
                  Note: If decay has already reached the nerve causing night pain or gum swelling, see our{" "}
                  <Link href="/treatments/kids-root-canal-treatment" className="text-link">
                    Kids Root Canal Treatment (Pulpectomy) <ArrowUpRight size={14} />
                  </Link>{" "}
                  page.
                </em>
              </p>
            </div>

            <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
              <Image
                src="/images/clinic/rct-model.webp"
                alt="Diagram showing why treating milk tooth cavities protects permanent teeth in children"
                width={320}
                height={190}
              />
              <figcaption>
                <strong>Protecting the Permanent Tooth Bud:</strong> Filling baby teeth early stops decay from reaching
                the underlying permanent tooth bud and prevents early extraction crowding.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Block 4: Our Tear-Free "Tell-Show-Do" Kids Experience */}
        <section className="section-pad whitening-protocol">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CHILD-PACED TELL-SHOW-DO APPROACH</span>
                <h2>How We Keep Kids Calm &amp; Happy During Cavity Fillings at Goel Dental</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              A child&apos;s early dental visits shape how they feel about dental care for life. With a warm,
              patient-paced approach, <strong>Dr. Parvesh Bhardwaj</strong> uses child-friendly guidance so appointments
              feel playful rather than clinical:
            </p>

            <div className="whitening-protocol-grid">
              {TELL_SHOW_DO_STEPS.map(([num, title, detail]) => (
                <article key={num}>
                  <span>{num}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </article>
              ))}
            </div>

            <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
              <Image
                src="/images/clinic/patient-dentist.webp"
                alt="Dr. Pravesh Bhardwaj MDS Pedodontist using gentle tell-show-do technique for kids tooth filling in Delhi"
                width={320}
                height={190}
              />
              <figcaption>
                <strong>Tell-Show-Do &amp; Nitrous Oxide Relaxation:</strong> Every instrument is introduced gently in
                playful language—with optional laughing gas to keep nervous little patients smiling.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Block 5: Kids Filling Materials, Preventive Sealants & Transparent 2026 Fees */}
        <section className="section-pad whitening-pricing">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">100% MERCURY-FREE &amp; BPA-FREE</span>
                <h2>Compare Kids Tooth Filling Options &amp; Sealant Costs in South Delhi</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Every filling material we use for children is 100% mercury-free, BPA-free, and engineered for pediatric
              enamel:
            </p>

            <div className="whitening-table-wrap">
              <table className="whitening-table">
                <thead>
                  <tr>
                    <th>Pediatric Treatment Option</th>
                    <th>Key Clinical Benefit</th>
                    <th>Best For</th>
                    <th>Duration</th>
                    <th>2026 Fee (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Fluoride-Releasing GIC / Bioactive Filling</td>
                    <td>Continuously releases protective fluoride ions into surrounding enamel to block recurrent decay</td>
                    <td>Baby molars &amp; children prone to frequent cavities</td>
                    <td>1 Visit (20–30 mins)</td>
                    <td>₹1,500 – ₹2,000 (per tooth)</td>
                  </tr>
                  <tr>
                    <td>Tooth-Colored Nano-Hybrid Composite Filling</td>
                    <td>Seamless natural shade match with high chewing durability</td>
                    <td>Front baby teeth &amp; permanent molars</td>
                    <td>1 Visit (25–30 mins)</td>
                    <td>₹1,500 – ₹2,000 (per tooth)</td>
                  </tr>
                  <tr>
                    <td>Colorful / Glitter Kids Filling (Compomer)</td>
                    <td>High fluoride release + fun kid-selected colors that motivate children to brush daily</td>
                    <td>Back milk teeth for kids who love picking their favorite color</td>
                    <td>1 Visit (20–30 mins)</td>
                    <td>₹1,500 – ₹2,000 (per tooth)</td>
                  </tr>
                  <tr>
                    <td>Preventive Pit &amp; Fissure Sealants (Full Arch)</td>
                    <td>Clear/tooth-colored protective coating painted into deep molar grooves before bacteria can cause decay</td>
                    <td>Newly erupted 6-year and 12-year permanent molars (no drilling required)</td>
                    <td>1 Visit (20 mins)</td>
                    <td>₹2,500 per arch</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
              <Image
                src="/images/clinic/tour-operatories.webp"
                alt="Tooth-colored composite fluoride GIC and colorful glitter fillings for children at Goel Dental"
                width={320}
                height={190}
              />
              <figcaption>
                Compare Fluoride GIC, natural tooth-colored Composite, and playful Glitter Compomer shades inside our
                Malviya Nagar clinic.
              </figcaption>
            </figure>

            <div className="whitening-combo braces-payment-banner">
              <div>
                <span className="eyebrow eyebrow-light">CALM, UNHURRIED PEDIATRIC CARE</span>
                <h3>First Cavity Checkup or Nervous Child?</h3>
                <p>
                  Schedule a calm, unhurried visit with{" "}
                  <strong>Dr. Parvesh Bhardwaj (MDS Pedodontics)</strong> or{" "}
                  <strong>Dr. Shikha Goel (MDS Endodontics)</strong> at our Malviya Nagar clinic—we always explain
                  treatment options and exact fees to parents before starting.{" "}
                  <Link
                    href="/about/team#dr-parvesh-bhardwaj"
                    style={{ color: "#ffb879", textDecoration: "underline" }}
                  >
                    Know more about Dr. Parvesh Bhardwaj
                  </Link>
                </p>
                <div style={{ marginTop: 18 }}>
                  <TreatmentCtaGroup
                    location="pricing_block"
                    variant="dark"
                    bookLabel="Book Child's Visit"
                    bookEvent="book_childs_visit"
                    category="kids_fillings"
                    concern="Kids"
                    note="Kids Tooth Fillings & Sealants Visit"
                    whatsappText="Hi Goel Dental, I would like to book a gentle kids cavity checkup with Dr. Parvesh Bhardwaj."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Block 6: Lead Pediatric Dentist Card (E-E-A-T Trust Signal) */}
        <section className="section-pad whitening-specialist">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">E-E-A-T CLINICAL SPECIALIST</span>
                <h2>Meet Your Pediatric Dentistry Specialist in Malviya Nagar</h2>
              </div>
            </div>

            <article className="whitening-specialist-grid braces-team-card">
              <div
                className="team-photo-placeholder braces-team-placeholder"
                aria-label="Dr. Pravesh Bhardwaj MDS Pediatric Dentist in Malviya Nagar South Delhi"
              >
                <span className="team-initials">PB</span>
                <span className="team-placeholder-label">Dr. Parvesh Bhardwaj</span>
              </div>
              <div>
                <span className="eyebrow">CONSULTANT PEDIATRIC &amp; PREVENTIVE DENTIST</span>
                <h3>Dr. Parvesh Bhardwaj — Consultant Pediatric &amp; Preventive Dentist</h3>
                <p>
                  <strong>Qualifications:</strong> BDS, MDS (Pedodontics &amp; Preventive Dentistry)
                </p>
                <p>
                  <strong>Registration:</strong> Delhi State Dental Council Reg. No. <strong>A-13171</strong>
                </p>
                <p>
                  <strong>Pediatric Expertise:</strong> Dr. Parvesh Bhardwaj leads children&apos;s dental care at Goel
                  Dental—specializing in tear-free cavity fillings, preventive pit and fissure sealants, pulp therapy
                  (kids&apos; root canals), habit-breaking appliances, and{" "}
                  <strong>Nitrous Oxide conscious sedation</strong> for anxious young patients and complex cases in OT
                  under General Anaesthesia. His gentle, patient-paced approach turns nervous first-timers into
                  confident, cavity-free smiles.
                </p>
                <Link href="/about/team#dr-parvesh-bhardwaj" className="text-link">
                  Know more about Dr. Parvesh Bhardwaj <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Block 7: Comfort-First Pediatric Care Showcase & Parent Review */}
        <section className="section-pad whitening-gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">TRUSTED BY SOUTH DELHI PARENTS</span>
                <h2>Trusted by South Delhi Parents for Gentle Children&apos;s Dental Care</h2>
              </div>
            </div>

            <figure className="whitening-diagnostic-visual">
              <Image
                src="/images/clinic/kids-checkup.webp"
                alt="Gentle pediatric dental care and Nitrous Oxide comfort setup at Goel Dental South Delhi"
                width={320}
                height={190}
              />
              <figcaption>
                <strong>Comfort-First Pediatric Care Showcase:</strong> Gentle pediatric dentistry at Goel Dental in
                Malviya Nagar—combining playful Tell-Show-Do guidance, fun colorful filling options, and Nitrous Oxide
                comfort care to eliminate dental fear.
              </figcaption>
            </figure>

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
                <h2>Kids Tooth Fillings &amp; Sealants FAQs for Parents in Delhi</h2>
              </div>
            </div>
            <div className="whitening-faq-list">
              {KIDS_FILLINGS_FAQS.map(([q, a]) => (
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

        {/* Bottom Related Children's Dentistry Treatments Callout */}
        <section className="section-pad whitening-related">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CHILDREN&apos;S DENTISTRY SERVICES</span>
                <h2>Explore All Children&apos;s Dentistry Services at Goel Dental</h2>
              </div>
            </div>
            <div className="whitening-related-grid">
              <Link href="/treatments/kids-root-canal-treatment">
                <strong>When Deep Decay Reaches a Baby Tooth Nerve</strong>
                <span>
                  Kids Root Canal Treatment (Pulpectomy) <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/kids-orthodontics">
                <strong>Early Jaw Guidance &amp; Habit-Breaking Appliances</strong>
                <span>
                  Kids Orthodontics in Malviya Nagar <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/tooth-coloured-fillings">
                <strong>For Adult &amp; Permanent Tooth Cavities</strong>
                <span>
                  Tooth-Colored Composite Fillings <ArrowUpRight size={16} />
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
            <h2>Give your child a happy, cavity-free dental experience at Goel Dental.</h2>
            <p>Visit Goel Dental at 14/185, Ground Floor, Main Shivalik Road, Malviya Nagar, South Delhi</p>
            <p>Clinic Hours: Saturday – Thursday, 9:30 AM – 8:00 PM (Closed on Fridays)</p>
            <TreatmentCtaGroup
              location="final_cta"
              variant="dark"
              bookLabel="Book Child's Visit"
              bookEvent="book_childs_visit"
              category="kids_fillings"
              concern="Kids"
              note="Kids Tooth Fillings & Sealants Visit"
              whatsappText="Hi Goel Dental, I would like to book a gentle Kids Fillings / Sealants visit in Malviya Nagar."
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

