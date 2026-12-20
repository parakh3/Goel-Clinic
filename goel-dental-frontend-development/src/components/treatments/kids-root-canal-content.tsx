import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { BlendedTreatmentHero } from "@/components/treatments/blended-treatment-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { TreatmentCtaGroup } from "@/components/treatments/treatment-cta-group";
import { CLINIC_INFO } from "@/data/clinic";

const PULP_SYMPTOMS = [
  "Spontaneous toothache, especially pain that wakes your child up at night",
  "Lingering sensitivity or pain with hot, cold, or sweet foods and drinks",
  "Pain when biting or chewing on one side of the mouth",
  "A small gum pimple, redness, or facial swelling near a decayed tooth",
  "A deep cavity or chipped front tooth from a playground fall where the nerve is exposed",
];

const PULP_PROCEDURES = [
  [
    "01",
    "Pulpotomy (Partial Baby-Tooth Nerve Care — ₹4,000)",
    "When decay touches only the upper chamber of a milk tooth while the root nerve remains healthy, we remove the infected top portion, place a soothing medicated dressing, and seal the tooth cleanly.",
  ],
  [
    "02",
    "Pulpectomy (Complete Baby-Tooth Root Canal — ₹4,000)",
    "When infection extends down the milk tooth canals, the canals are gently cleaned and filled with a biocompatible, resorbable paste. As your child's permanent tooth pushes upward years later, this special paste dissolves naturally right along with the baby tooth root.",
  ],
  [
    "03",
    "Apexogenesis / Root-End Therapy for Young Permanent Teeth (₹4,500)",
    "Newly erupted 6-year and 12-year permanent molars have open, immature root tips. Dr. Shikha Goel (MDS Endodontics) uses bioactive pulp-regeneration materials to eliminate infection while allowing the permanent root to continue growing and thickening to full adult strength.",
  ],
];

const KIDS_RCT_FAQS = [
  [
    "1. How much does a kids root canal and crown cost in South Delhi?",
    "At Goel Dental in Malviya Nagar, a kids root canal (pulpotomy or pulpectomy) costs ₹4,000, and apexogenesis for young permanent teeth costs ₹4,500. A protective 3M™ stainless steel kids crown costs ₹3,500, and tooth-colored metal-free kids crowns are also available for families wanting a white ceramic finish.",
  ],
  [
    "2. Will a root canal on a baby tooth block the permanent tooth from coming out?",
    "No—baby root canals use a special resorbable medicated paste rather than adult gutta-percha cones. When the permanent adult tooth begins pushing upward, this paste dissolves naturally along with the milk tooth roots so the adult tooth erupts right on schedule.",
  ],
  [
    "3. Why does my child need a crown after a kids root canal?",
    "Once infected pulp and decayed enamel are removed, the remaining baby tooth walls become thin and prone to cracking under chewing pressure. Placing a prefabricated 3M™ or tooth-colored zirconia crown seals out bacteria and protects the tooth until it sheds naturally.",
  ],
  [
    "4. Why not just pull out the painful milk tooth instead of doing a root canal?",
    "Extracting a baby molar too early creates an empty gap that causes adjacent teeth to tilt inward—blocking the permanent tooth underneath and leading to crooked teeth that require braces later. Saving the natural baby tooth is the healthiest, most effective space maintainer.",
  ],
  [
    "5. Is a kids root canal painful for my child?",
    "No—we apply flavored topical numbing gel before gentle local anesthesia so your child feels zero sharp pain. For anxious or very young children, Nitrous Oxide (laughing gas) is also available by scheduled appointment to keep them calm and relaxed.",
  ],
  [
    "6. What is apexogenesis in a child's permanent tooth?",
    "When a newly erupted 6-year or 12-year permanent molar develops deep decay or suffers a trauma chip before its root tip has finished closing, apexogenesis (₹4,500) preserves healthy root pulp so the tooth continues maturing into a strong, full-length adult tooth.",
  ],
];

export function KidsRootCanalContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: KIDS_RCT_FAQS.map(([q, a]) => ({
      "@type": "Question",
      name: q.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: "Kids Root Canal Treatment (Pulpotomy & Pulpectomy) in Malviya Nagar, South Delhi",
    description:
      "Kids root canals (₹4,000), young permanent tooth apexogenesis (₹4,500), and protective 3M (₹3,500) & tooth-colored zirconia kids crowns led by Dr. Shikha Goel (MDS Endodontics) and Dr. Pravesh Bhardwaj (MDS Pedodontics).",
    procedureType: "Pediatric Endodontics",
    performer: [
      {
        "@type": "Physician",
        name: "Dr. Shikha Goel",
        medicalSpecialty: "Conservative Dentistry & Endodontics",
      },
      {
        "@type": "Physician",
        name: "Dr. Pravesh Bhardwaj",
        medicalSpecialty: "Pedodontics & Preventive Dentistry",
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
            { label: "Kids Root Canal Treatment" },
          ]}
          eyebrow="PEDIATRIC ENDODONTICS · FULL-TIME PULP SPECIALIST"
          heroBadge="Kids Root Canal (₹4,000) & Protective Kids Crowns"
          h1="Kids Root Canal Treatment (Pulpotomy & Pulpectomy) in Malviya Nagar, South Delhi"
          heroImage="/images/clinic/kids-checkup.webp"
          heroAlt="Dr. Shikha Goel MDS Endodontist examining child patient for kids root canal treatment in South Delhi"
          lead={
            <>
              When deep tooth decay or injury reaches a child&apos;s tooth nerve, saving the natural tooth prevents
              painful infections and protects the permanent adult tooth developing underneath. Led on-site by full-time
              pulp specialist <strong>Dr. Shikha Goel (MDS Endodontics)</strong> alongside Pediatric Dentist{" "}
              <strong>Dr. Pravesh Bhardwaj (MDS Pedodontics)</strong>, Goel Dental provides gentle{" "}
              <strong>Kids Root Canals (₹4,000)</strong>,{" "}
              <strong>Young Permanent Tooth Apexogenesis (₹4,500)</strong>, and protective{" "}
              <strong>3M™ or Tooth-Colored Metal-Free Kids Crowns</strong>—with Nitrous Oxide comfort care available
              when needed.
            </>
          }
          actions={
            <TreatmentCtaGroup
              location="hero"
              variant="hero"
              bookLabel="Book Child's Visit"
              bookEvent="book_childs_visit"
              category="kids_root_canal_treatment"
              concern="Kids"
              note="Kids Root Canal Treatment Consultation"
              whatsappText="Hi Goel Dental, I would like to book a Kids Root Canal consultation in Malviya Nagar."
            />
          }
        />

        {/* Block 2: 45-Word Quick Answer Box */}
        <section className="whitening-quick">
          <div className="container whitening-quick-box">
            <span className="eyebrow">QUICK ANSWER · 2026 PEDIATRIC PULP FEES</span>
            <h2>How much does kids root canal and crown cost in South Delhi?</h2>
            <p>
              At Goel Dental in Malviya Nagar, South Delhi, <strong>kids root canal treatment (pulpotomy or pulpectomy) costs ₹4,000</strong>,
              and young permanent tooth <strong>apexogenesis costs ₹4,500</strong>. Protective{" "}
              <strong>3M™ stainless steel kids crowns cost ₹3,500</strong>, with{" "}
              <strong>tooth-colored metal-free kids crowns</strong> also available for complete aesthetics.
            </p>
          </div>
        </section>

        {/* Block 3: Signs Your Child Needs a Root Canal—And Why Saving Milk Teeth Matters */}
        <section className="section-pad whitening-diagnostic">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">RESORBABLE BABY-TOOTH THERAPY</span>
                <h2>Signs Your Child Needs Pulp Therapy Instead of a Routine Filling</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Hearing &ldquo;root canal and crown&rdquo; for a child understandably makes parents anxious—yet modern
              paediatric endodontics is gentle, fast, and designed around children&apos;s unique tooth anatomy. Leaving an
              infected baby tooth untreated—or extracting it too early—can cause neighbouring teeth to drift and block
              the permanent tooth from erupting straight.
            </p>

            <div className="braces-inclusions-box">
              <h3>Book an Immediate Evaluation If Your Child Has:</h3>
              <ul>
                {PULP_SYMPTOMS.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} /> <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="braces-aligner-note">
                <em>
                  (If decay is still shallow and has not reached the nerve, a conservative{" "}
                  <Link href="/treatments/kids-fillings" className="text-link">
                    Kids Tooth Filling (₹1,500–₹2,000) <ArrowUpRight size={14} />
                  </Link>{" "}
                  is all your child needs.)
                </em>
              </p>
            </div>

            <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
              <Image
                src="/images/clinic/rct-model.webp"
                alt="Diagram showing how kids pulpectomy root canal protects permanent tooth eruption in children"
                width={320}
                height={190}
              />
              <figcaption>
                <strong>Resorbable Baby-Tooth Paste:</strong> Disinfects the baby-tooth canals and naturally dissolves
                along with the milk tooth root when the permanent tooth erupts upward.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Block 4: Three Types of Pediatric Pulp Care & Our Gentle Step-by-Step Visit */}
        <section className="section-pad whitening-protocol">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">TAILORED TO TOOTH STAGE</span>
                <h2>How Kids Root Canals Work: Pulpotomy, Pulpectomy &amp; Apexogenesis</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Because a child&apos;s mouth contains both baby teeth (with resorbable roots) and newly erupted permanent
              teeth (with still-developing root tips), our specialists tailor the exact procedure to your child&apos;s
              tooth stage:
            </p>

            <div className="whitening-protocol-grid">
              {PULP_PROCEDURES.map(([num, title, detail]) => (
                <article key={num}>
                  <span>{num}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="braces-inclusions-box">
              <h3>What Happens During Your Child&apos;s Appointment</h3>
              <ul>
                <li>
                  <CheckCircle2 size={17} />
                  <span>
                    <strong>Digital RVG X-Ray &amp; Gentle Comfort:</strong> A low-radiation digital X-ray confirms root
                    depth in seconds. Topical numbing gel and targeted local anesthesia ensure zero pain—with{" "}
                    <strong>Nitrous Oxide (laughing gas)</strong> available by appointment for anxious children.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={17} />
                  <span>
                    <strong>Single-Visit Prefabricated Crown Protection:</strong> After pulp treatment, a baby molar
                    becomes hollow and brittle. Rather than making your child wait days for a lab cap, we fit a{" "}
                    <strong>prefabricated pediatric crown in the same sitting</strong> so your child can chew normally
                    right away.
                  </span>
                </li>
              </ul>
            </div>

            <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
              <Image
                src="/images/clinic/microscope.webp"
                alt="Microscope-assisted kids root canal and digital RVG X-ray diagnosis at Goel Dental Malviya Nagar"
                width={320}
                height={190}
              />
              <figcaption>
                <strong>High-Precision Visualization &amp; Low-Radiation Digital RVG:</strong> Pinpoints root depth in
                seconds so pulp care is swift and comfortable.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Block 5: Kids Root Canal & Pediatric Crown Cost Comparison (2026 Fees) */}
        <section className="section-pad whitening-pricing">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">TRANSPARENT 2026 PEDIATRIC FEES</span>
                <h2>Kids Root Canal &amp; Pediatric Crown Price Guide in South Delhi</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Every procedure is explained transparently to parents with an exact written estimate before treatment
              begins:
            </p>

            <h3 style={{ font: "700 20px/1.3 var(--heading)", marginBottom: 14 }}>
              Part 1: Pediatric Pulp Therapy Fees
            </h3>
            <div className="whitening-table-wrap">
              <table className="whitening-table">
                <thead>
                  <tr>
                    <th>Pediatric Endodontic Procedure</th>
                    <th>Clinical Indication</th>
                    <th>Visits</th>
                    <th>2026 Fee (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Kids Pulpotomy <em>(Partial Nerve Therapy)</em>
                    </td>
                    <td>Early nerve exposure in a baby molar with healthy root canals</td>
                    <td>1 Visit (30–40 mins)</td>
                    <td>₹4,000 (per tooth)</td>
                  </tr>
                  <tr>
                    <td>
                      Kids Pulpectomy <em>(Baby Tooth Root Canal)</em>
                    </td>
                    <td>Infected baby tooth root canals sealed with resorbable biocompatible paste</td>
                    <td>1 – 2 Visits</td>
                    <td>₹4,000 (per tooth)</td>
                  </tr>
                  <tr>
                    <td>Young Permanent Tooth Apexogenesis</td>
                    <td>Deep decay or trauma in a newly erupted permanent tooth with immature root tips</td>
                    <td>1 – 2 Visits</td>
                    <td>₹4,500 (per tooth)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 style={{ font: "700 20px/1.3 var(--heading)", margin: "28px 0 14px" }}>
              Part 2: Protective Pediatric Crowns (Placed Over Treated Baby Molars)
            </h3>
            <div className="whitening-table-wrap">
              <table className="whitening-table">
                <thead>
                  <tr>
                    <th>Paediatric Crown Option</th>
                    <th>Appearance &amp; Clinical Advantage</th>
                    <th>Best For</th>
                    <th>2026 Fee (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      3M™ Stainless Steel Kids Crown <em>(Standard Gold Standard)</em>
                    </td>
                    <td>
                      Pre-contoured, ultra-durable medical-grade crown that protects back molars until they shed
                      naturally
                    </td>
                    <td>Back primary molars requiring maximum chewing strength</td>
                    <td>₹3,500 (per crown)</td>
                  </tr>
                  <tr>
                    <td>
                      Tooth-Colored Metal-Free Kids Crown <em>(Zirconia Paediatric Cap)</em>
                    </td>
                    <td>Natural white, metal-free ceramic aesthetic that blends invisibly with surrounding teeth</td>
                    <td>Front baby teeth or families preferring a completely tooth-coloured, metal-free finish</td>
                    <td>Custom quote on check-up</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
              <Image
                src="/images/clinic/kids-checkup.webp"
                alt="Comparison of 3M stainless steel kids crown and tooth-colored metal-free pediatric zirconia crown"
                width={320}
                height={240}
              />
              <figcaption>
                Compare durable <strong>3M™ Stainless Steel Kids Crowns (₹3,500)</strong> and{" "}
                <strong>tooth-colored Zirconia Paediatric Caps</strong>—explained visually to parents before starting.
              </figcaption>
            </figure>

            <div className="whitening-combo braces-payment-banner">
              <div>
                <span className="eyebrow eyebrow-light">FULL-TIME ON-SITE ENDODONTIST</span>
                <h3>Child Woke Up With Toothache or Swelling?</h3>
                <p>
                  Because <strong>Dr. Shikha Goel (MDS Endodontics)</strong> is available full-time on-site at our
                  Malviya Nagar clinic, your child does not have to wait days for a visiting doctor to get immediate
                  pain relief.
                </p>
                <div style={{ marginTop: 18 }}>
                  <TreatmentCtaGroup
                    location="pricing_block"
                    variant="dark"
                    bookLabel="Book Same-Day Child Visit"
                    bookEvent="book_childs_visit"
                    category="kids_root_canal_treatment"
                    concern="Kids"
                    note="Same-Day Child Toothache / Kids Root Canal"
                    whatsappText="Hi Goel Dental, my child has a toothache/cavity—I need a Same-Day Kids Root Canal evaluation."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Block 6: Lead Endodontic & Pediatric Care Team Card ( Trust Signal) */}
        <section className="section-pad whitening-specialist">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow"> CLINICAL SPECIALISTS</span>
                <h2>Meet Your Endodontic &amp; Pediatric Dental Specialists in Malviya Nagar</h2>
              </div>
            </div>

            <div className="braces-team-pair">
              <article className="whitening-specialist-grid braces-team-card">
                <Image
                  src="/images/clinic/dr-shikha-portrait.webp"
                  alt="Dr. Shikha Goel Endodontist and Dr. Pravesh Bhardwaj Pedodontist at Goel Dental South Delhi"
                  width={320}
                  height={400}
                />
                <div>
                  <span className="eyebrow">DIRECTOR &amp; ENDODONTIC PULP SPECIALIST · FULL-TIME ON-SITE</span>
                  <h3>Dr. Shikha Goel — Director &amp; Endodontic Pulp Specialist (Full-Time On-Site)</h3>
                  <p>
                    <strong>Qualifications:</strong> BDS, MDS (Conservative Dentistry &amp; Endodontics)
                  </p>
                  <p>
                    <strong>Registration:</strong> Delhi State Dental Council Reg. No. <strong>A-15208</strong>
                  </p>
                  <p>
                    <strong>Pediatric &amp; Microscopic Pulp Expertise:</strong> With 16+ years of clinical experience
                    in South Delhi, Dr. Shikha Goel specializes exclusively in{" "}
                    <strong>tooth pulp biology, microscopic root canals, and young permanent tooth apexogenesis</strong>.
                    Being full-time at our Malviya Nagar clinic means children experiencing sudden toothache receive
                    immediate, gentle specialist care without waiting for visiting schedules.
                  </p>
                  <Link href="/about/team#dr-shikha-goel" className="text-link">
                    Know more about Dr. Shikha Goel <ArrowUpRight size={16} />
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
                  <span className="eyebrow">CONSULTANT PEDIATRIC &amp; PREVENTIVE DENTIST · BY APPOINTMENT</span>
                  <h3>Dr. Pravesh Bhardwaj — Consultant Pediatric &amp; Preventive Dentist (By Appointment)</h3>
                  <p>
                    <strong>Qualifications:</strong> BDS, MDS (Pedodontics &amp; Preventive Dentistry)
                  </p>
                  <p>
                    <strong>Registration:</strong> Delhi State Dental Council Reg. No. <strong>A-13171</strong>
                  </p>
                  <p>
                    <strong>Child Behaviour &amp; Sedation Expertise:</strong> Available by scheduled appointment, Dr.
                    Pravesh Bhardwaj works alongside Dr. Shikha Goel for anxious young patients—providing playful
                    Tell-Show-Do guidance, pulp therapy, and{" "}
                    <strong>Nitrous Oxide conscious sedation / General Anaesthesia in OT setup</strong>.
                  </p>
                  <Link href="/about/team#dr-parvesh-bhardwaj" className="text-link">
                    Know more about Dr. Pravesh Bhardwaj <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Block 7: Pediatric Care Showcase & Parent Review */}
        <section className="section-pad whitening-gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">GENTLE, TOOTH-SAVING CARE</span>
                <h2>Gentle, Tooth-Saving Care Trusted by South Delhi Parents</h2>
              </div>
            </div>

            <figure className="whitening-diagnostic-visual">
              <Image
                src="/images/clinic/scaling-polishing.webp"
                alt="Happy child after getting gentle Swiss EMS GBT Airflow teeth cleaning at Goel Dental Malviya Nagar"
                width={320}
                height={240}
              />
              <figcaption>
                <strong>Happy Child after getting EMS GBT Teeth Cleaning Done:</strong> This is a contactless method of
                cleaning teeth gently without any discomfort or sensitivity. Best method for oral hygiene for kids and
                adults.
                <div style={{ marginTop: 12 }}>
                  <Link href="/advanced-dentistry/ems-gbt-airflow-teeth-cleaning" className="button button-primary">
                    Swiss Airflow Cleaning <ArrowUpRight size={16} />
                  </Link>
                </div>
              </figcaption>
            </figure>

            <div className="gd-results-reviews-block">
              <span className="gd-results-reviews-eyebrow">Verified Google Review · 4.8★ (719+ Reviews)</span>
              <h3 className="gd-results-reviews-heading">Hear from Happy Parents</h3>
              <blockquote className="whitening-review" style={{ marginTop: 0 }}>
                <div aria-label="5 out of 5 stars">★★★★★</div>
                <p>
                  &ldquo;My son is currently undergoing treatment for teeth alignment with Dr. Shikha Goel, and I
                  couldn&apos;t be more satisfied with the care he&apos;s receiving. Dr. Shikha Goel is both humble and
                  extremely knowledgeable. Thank you so much for your excellent service.&rdquo;
                </p>
                <cite>— Richa Hora, South Delhi (★★★★★) · Verified Google Patient Review (From 719+ Clinic Reviews)</cite>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Block 8: 6 Parent-Reviewed FAQs (With FAQPage Schema) */}
        <section className="section-pad whitening-faq">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">PARENT-REVIEWED ANSWERS</span>
                <h2>Kids Root Canal &amp; Pediatric Crown FAQs for Parents in Delhi</h2>
              </div>
            </div>
            <FaqAccordion
              items={KIDS_RCT_FAQS.map(([question, answer]) => ({ question, answer }))}
            />
          </div>
        </section>

        {/* Bottom Related Children's Dentistry Treatments Callout */}
        <section className="section-pad whitening-related">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CHILDREN&apos;S &amp; ENDODONTIC OPTIONS</span>
                <h2>Explore All Children&apos;s Dentistry &amp; Preventive Options at Goel Dental</h2>
              </div>
            </div>
            <div className="whitening-related-grid">
              <Link href="/treatments/kids-fillings">
                <strong>Early-Stage Cavities &amp; Preventive Sealants</strong>
                <span>
                  Kids Tooth Fillings (₹1,500–₹2,000) &amp; Sealants (₹2,500/arch) <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/kids-orthodontics">
                <strong>Early Jaw Guidance &amp; Space Maintainers</strong>
                <span>
                  Kids Orthodontics in Malviya Nagar <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/advanced-dentistry/microscopic-root-canal">
                <strong>For Adult Microscopic Root Canals</strong>
                <span>
                  Microscopic Root Canal (4×–25× Magnification) <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/non-surgical-tooth-extraction">
                <strong>Extraction of Grossly Decayed Tooth</strong>
                <span>
                  Painless Gentle Tooth Extraction <ArrowUpRight size={16} />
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
            <h2>Relieve your child&apos;s toothache safely and protect their developing adult smile.</h2>
            <p>Visit Goel Dental at 14/185-186, Lower Ground Floor, Main Shivalik Road, Malviya Nagar, South Delhi</p>
            <p>Clinic Hours: Saturday – Thursday, 9:30 AM – 8:00 PM (Closed on Fridays)</p>
            <TreatmentCtaGroup
              location="final_cta"
              variant="dark"
              bookLabel="Book Child's Visit"
              bookEvent="book_childs_visit"
              category="kids_root_canal_treatment"
              concern="Kids"
              note="Kids Root Canal Treatment Consultation"
              whatsappText="Hi Goel Dental, I would like to book a Kids Root Canal evaluation in Malviya Nagar."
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

