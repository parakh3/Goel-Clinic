import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { ClinicVideoShowcase } from "@/components/ui/clinic-video-showcase";
import { WarrantyCardVisual } from "@/components/ui/warranty-card-visual";
import { BlendedTreatmentHero } from "@/components/treatments/blended-treatment-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { TreatmentCtaGroup } from "@/components/treatments/treatment-cta-group";
import { CLINIC_INFO } from "@/data/clinic";

const BONDING_CONDITIONS = [
  {
    num: "01",
    title: "Front Teeth Gaps (Midline Diastema & Spacing)",
    detail: "Fills small-to-moderate spaces between front teeth seamlessly in one sitting without braces.",
  },
  {
    num: "02",
    title: "Chipped, Cracked, or Fractured Tooth Edges",
    detail: "Rebuilds broken corners from accidental falls or nail-biting so the tooth looks completely whole again.",
  },
  {
    num: "03",
    title: "Stubborn Localized Stains & Fluorosis Spots",
    detail: "Masks white or brown enamel spots that do not respond to teeth whitening.",
  },
  {
    num: "04",
    title: "Small, Short, or Peg-Shaped Lateral Teeth",
    detail: "Adds natural width and length to undersized teeth for a balanced, symmetrical smile line.",
  },
  {
    num: "05",
    title: "Worn Biting Edges & Exposed Sensitive Tooth Necks",
    detail: "Protects thinned enamel and reduces cold sensitivity along receding gumlines.",
  },
];

const BONDING_STEPS = [
  [
    "01",
    "Multi-Shade Color Mapping & Smile Evaluation (10 Mins)",
    "Under natural daylight-balanced lighting, Dr. Shikha Goel matches opaque dentin shades and translucent enamel shades to your neighboring teeth so the repair blends invisibly.",
  ],
  [
    "02",
    "Gentle Surface Conditioning — No Anesthesia Needed (5 Mins)",
    "Unlike crowns or porcelain veneers, composite bonding rarely requires injections or drilling. The enamel surface is simply cleaned and micro-conditioned so the resin bonds tightly.",
  ],
  [
    "03",
    "Artistic Layer-by-Layer Sculpting & LED Curing (20–30 Mins)",
    "High-strength nano-hybrid composite resin is applied in thin anatomical layers, hand-sculpted to match natural tooth contours, and hardened in seconds with a specialized LED curing light.",
  ],
  [
    "04",
    "High-Gloss Micro-Polishing & Bite Check (10 Mins)",
    "Your restored tooth is contoured, verified for smooth biting contact, and polished with diamond-impregnated discs to mimic natural enamel shine—you walk out ready to smile immediately.",
  ],
];

const BONDING_CASES = [
  {
    id: "gd-bd01",
    title: "Midline Front Teeth Gap (Diastema)",
    system: "Composite Dental Bonding",
    shadeOrResult: "45 Mins · 1 Visit",
    summary:
      "Midline front teeth gap (diastema) closed seamlessly in a single 45-minute bonding session (shared with written patient consent).",
    beforeImage: "/images/clinic/ba-veneers-before.webp",
    afterImage: "/images/clinic/ba-veneers-after.webp",
    beforeLabel: "Before Bonding",
    afterLabel: "After Bonding",
    altBefore: "Before and after front teeth gap closure with composite dental bonding at Goel Dental Delhi",
    altAfter: "Before and after front teeth gap closure with composite dental bonding at Goel Dental Delhi",
  },
  {
    id: "gd-bd02",
    title: "Chipped Front Tooth Edge Repair",
    system: "Biomimetic Composite Sculpting",
    shadeOrResult: "Zero Injections · 1 Visit",
    summary:
      "Fractured upper front incisor edge rebuilt to match natural tooth symmetry without anesthesia (shared with written patient consent).",
    beforeImage: "/images/clinic/ba-invisalign-before.webp",
    afterImage: "/images/clinic/ba-invisalign-after.webp",
    beforeLabel: "Before Repair",
    afterLabel: "After Edge Bonding",
    altBefore: "Before and after chipped front tooth repair using tooth-colored bonding in Malviya Nagar",
    altAfter: "Before and after chipped front tooth repair using tooth-colored bonding in Malviya Nagar",
  },
  {
    id: "gd-bd03",
    title: "Uneven Smile Contouring with Bonding",
    system: "Multi-Shade Nano-Hybrid Resin",
    shadeOrResult: "1 Visit · Custom Shade",
    summary:
      "Uneven front tooth edges contoured and brightened with shade-matched composite bonding (shared with written patient consent).",
    beforeImage: "/images/clinic/ba-cleaning-before.webp",
    afterImage: "/images/clinic/ba-cleaning-after.webp",
    beforeLabel: "Before Contouring",
    afterLabel: "After Bonding",
    altBefore: "Before and after cosmetic composite bonding smile reshaping in South Delhi",
    altAfter: "Before and after cosmetic composite bonding smile reshaping in South Delhi",
  },
];

const BONDING_FAQS = [
  [
    "1. How much does dental bonding cost in South Delhi?",
    "At Goel Dental in Malviya Nagar, chairside composite dental bonding costs ₹2,500 per tooth—meaning closing a gap between 2 front teeth costs ₹5,000 total. Every restoration includes our 3-year warranty.",
  ],
  [
    "2. Which is better for filling a teeth gap: Dental Bonding, Veneers, or Clear Aligners?",
    "For small-to-moderate gaps between otherwise healthy teeth, Dental Bonding (₹2,500/tooth) is the fastest, most affordable single-visit option. If you want superior stain resistance and 15+ year longevity, choose Emax Porcelain Veneers (₹12,000–₹14,000/tooth); if you have wider spacing across multiple teeth and want zero composite added, choose Invisalign® & Clear Aligners.",
  ],
  [
    "3. Is dental bonding painful, and does it damage natural teeth?",
    "No—dental bonding is completely painless and preserves your natural tooth structure. Because little to no enamel is trimmed, most patients do not even need local anesthesia, and the procedure is reversible if you ever choose porcelain veneers in the future.",
  ],
  [
    "4. How long does composite bonding last, and what does the 3-year warranty cover?",
    "With good oral hygiene, dental bonding typically lasts 3 to 5+ years before needing a quick polish or refresh. Goel Dental backs all composite bonding with a 3-year warranty against chipping or debonding when you attend your complimentary annual checkup (excluding hard-object biting, trauma, or heavy tobacco/food staining).",
  ],
  [
    "5. Does bonded composite stain from tea, coffee, or turmeric?",
    "Unlike glazed Emax porcelain veneers—which are virtually stain-proof—composite resin can gradually pick up surface stains over the years if you drink frequent tea, coffee, or red wine or smoke. Routine 6-month professional polishing easily restores its original brightness.",
  ],
  [
    "6. Can I eat normally right after getting dental bonding?",
    "Yes—because the composite resin is hardened immediately under a high-intensity LED curing light before you leave the chair, you can drink and eat right away. To protect front-tooth bonding long-term, avoid biting directly into ice cubes, hard nuts, pens, or fingernails.",
  ],
];

export function DentalBondingContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BONDING_FAQS.map(([q, a]) => ({
      "@type": "Question",
      name: q.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: "Dental & Composite Bonding in Malviya Nagar, South Delhi",
    description:
      "Single-visit biomimetic composite dental bonding by Dr. Shikha Goel at ₹2,500/tooth (₹5,000 for 2 front teeth) with a 3-year warranty.",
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
            { label: "Dental Bonding" },
          ]}
          eyebrow="SINGLE-VISIT COSMETIC SCULPTING · 3-YEAR WARRANTY"
          heroBadge="Single-Visit Composite Bonding · ₹2,500/tooth"
          h1="Dental & Composite Bonding in Malviya Nagar, South Delhi"
          heroImage="/images/clinic/ba-veneers-after.webp"
          heroAlt="Composite dental bonding closing front teeth gap in single visit at Goel Dental Malviya Nagar South Delhi"
          lead={
            <>
              Close front teeth gaps, repair chipped edges, and mask stubborn tooth stains in one{" "}
              <strong>30-to-60-minute visit</strong>—with{" "}
              <strong>little to no enamel drilling and zero injections</strong> in most cases. Performed chairside
              using multi-shade biomimetic composite resins at Goel Dental, Malviya Nagar by{" "}
              <strong>Dr. Shikha Goel (MDS)</strong> at <strong>₹2,500 per tooth</strong>, backed by a{" "}
              <strong>3-year warranty</strong>.
            </>
          }
          actions={
            <TreatmentCtaGroup
              location="hero"
              variant="hero"
              bookLabel="Book Appointment"
              bookEvent="book_appointment"
              category="dental_bonding"
              concern="Veneers/Crowns"
              note="Dental Bonding Consultation (₹2,500/tooth)"
              whatsappText="Hi Goel Dental, I would like to enquire about Dental & Composite Bonding (₹2,500/tooth) in Malviya Nagar."
            />
          }
        />

        {/* Block 2: 45-Word Quick Answer Box */}
        <section className="whitening-quick">
          <div className="container whitening-quick-box">
            <span className="eyebrow">QUICK ANSWER · 2027 SOUTH DELHI PRICING</span>
            <h2>How much does dental bonding cost in South Delhi, and how long does it take?</h2>
            <p>
              At Goel Dental in Malviya Nagar, South Delhi, chairside composite dental bonding costs{" "}
              <strong>₹2,500 per tooth</strong> (or <strong>₹5,000 total to close a 2-front-teeth gap</strong>) and
              includes a <strong>3-year warranty</strong>. Completed in one <strong>30–60 minute visit</strong>, it
              requires minimal or zero enamel removal.
            </p>
          </div>
        </section>

        {/* Block 3: Smile Imperfections Fixed with Chairside Dental Bonding */}
        <section className="section-pad whitening-diagnostic">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">CONSERVATIVE COSMETIC SCULPTING</span>
                <h2>Dental Conditions Corrected in a Single Visit with Composite Bonding</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Dental bonding (also known as chairside composite veneering) is an artistic, conservative way to reshape
              front teeth without waiting for braces or trimming enamel for porcelain veneers:
            </p>

            <div className="braces-issues-grid">
              {BONDING_CONDITIONS.map((item) => (
                <article key={item.num} className="braces-issue-card">
                  <span className="whitening-number">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Block 4: Step-by-Step Single-Visit Bonding Artistry */}
        <section className="section-pad whitening-protocol">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">PRECISION LAYER-BY-LAYER PROTOCOL</span>
                <h2>Step-by-Step Composite Dental Bonding Procedure at Goel Dental</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Because freehand bonding relies entirely on your dentist&apos;s artistic eye for color layering and
              anatomy, every restoration at Goel Dental follows a meticulous 4-step protocol:
            </p>

            <div className="whitening-protocol-grid">
              {BONDING_STEPS.map(([num, title, detail]) => (
                <article key={num}>
                  <span>{num}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </article>
              ))}
            </div>

            <ClinicVideoShowcase
              posterSrc="/images/clinic/tour-operatories.webp"
              posterAlt="Shade-matched composite resin layering and LED curing for dental bonding in South Delhi"
              youtubeId="mLdJ6nZorm8"
              badgeLabel="WATCH CLINICAL BONDING VIDEO"
              title="Multi-Shade Composite Dental Bonding Artistry at Goel Dental"
              caption={
                <p>
                  <strong>Multi-Shade Nano-Hybrid Sculpting &amp; Blue LED Curing:</strong> Translucent enamel and
                  natural dentin shades are layered freehand under daylight-balanced lighting for an invisible finish.
                </p>
              }
            />
          </div>
        </section>

        {/* Block 5: Bonding Pricing, Upgrade Ladder & 3-Year Warranty */}
        <section className="section-pad whitening-pricing">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">THREE-TIER COSMETIC LADDER</span>
                <h2>Dental Bonding Cost in South Delhi &amp; How It Compares to Veneers</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Whether you want a quick, reversible budget repair today or a longer-lasting CAD/CAM ceramic solution,
              Goel Dental offers a clear three-tier cosmetic ladder:
            </p>

            <div className="whitening-table-wrap">
              <table className="whitening-table">
                <thead>
                  <tr>
                    <th>Treatment Option</th>
                    <th>Best For</th>
                    <th>Enamel Trimming &amp; Visits</th>
                    <th>Lifespan &amp; Warranty</th>
                    <th>Fee Per Tooth</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Chairside Composite Dental Bonding <em>(Most Affordable)</em>
                    </td>
                    <td>Small front gaps, chipped corners, edge bonding &amp; single-tooth touch-ups</td>
                    <td>Minimal / None (Reversible); 1 Visit (30–60 mins)</td>
                    <td>
                      3–5+ Years <em>(Backed by 3-Year Warranty)</em>
                    </td>
                    <td>₹2,500 (₹5,000 for 2 front teeth)</td>
                  </tr>
                  <tr>
                    <td>
                      CAD/CAM Composite Veneers <em>(Smart Mid-Range Upgrade)</em>
                    </td>
                    <td>Full front-surface shade upgrades &amp; wider gaps needing higher wear resistance</td>
                    <td>0.3–0.5 mm; milled in-house on CEREC in 1 Day</td>
                    <td>
                      5–8+ Years <em>(Backed by 5-Year Warranty)</em>
                    </td>
                    <td>₹8,000</td>
                  </tr>
                  <tr>
                    <td>
                      Emax Porcelain Veneers <em>(Permanent Gold Standard)</em>
                    </td>
                    <td>Multi-tooth smile makeovers, severe fluorosis &amp; stain-immune longevity</td>
                    <td>0.3–0.5 mm; 1 Day (CEREC) or 5 Days (Lab Emax Press)</td>
                    <td>
                      15–20 Years <em>(Backed by 10-Year Warranty)</em>
                    </td>
                    <td>₹14,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="braces-inclusions-box gd-warranty-split">
              <div className="gd-warranty-copy">
                <h3>3-Year Dental Bonding Warranty at Goel Dental</h3>
                <ul>
                  <li>
                    <CheckCircle2 size={17} />
                    <span>
                      <strong>Warranty Duration:</strong> 3 Years on chairside composite dental bonding placed at Goel
                      Dental.
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 size={17} />
                    <span>
                      <strong>What Is Covered:</strong> Structural chipping or debonding under normal chewing function,
                      maintained with your <strong>complimentary annual checkup</strong> and routine hygiene visit at our
                      Malviya Nagar clinic.
                    </span>
                  </li>
                  <li>
                    <CheckCircle2 size={17} />
                    <span>
                      <strong>What Is Not Covered:</strong> Breakage due to accidental trauma/injury, biting hard objects
                      (ice, fingernails, pens, bones, or hard nuts), teeth grinding without a night guard, surface staining
                      from heavy tobacco/turmeric/coffee intake <em>(easily refreshed with routine polishing)</em>, or
                      dental work performed at another clinic.
                    </span>
                  </li>
                </ul>
              </div>
              <WarrantyCardVisual
                duration="3-Year"
                title="Composite Bonding Warranty"
                subtitle="Chairside Multi-Shade Nano-Hybrid Resin Repair"
                code="GD-BONDING-3YR"
                highlights={[
                  "3-year warranty against chipping or debonding",
                  "Complimentary annual checkup evaluation included",
                  "Official clinic warranty card handed at completion",
                ]}
              />
            </div>

            <figure className="whitening-diagnostic-visual" style={{ marginTop: 22 }}>
              <Image
                src="/images/clinic/tour-digital-zone.webp"
                alt="Comparison of chairside dental bonding vs CAD CAM composite and Emax porcelain veneers in Delhi"
                width={320}
                height={190}
              />
              <figcaption>
                Compare single-visit Chairside Composite Bonding (₹2,500) with CEREC CAD/CAM Composite (₹8,000) and
                stain-proof Emax Porcelain Veneers (₹14,000) on Main Shivalik Road.{" "}
                <span style={{ display: "block", marginTop: 6 }}>
                  <em>
                    Prefer closing gaps by moving your natural teeth without any composite or ceramic? Compare bonding
                    with{" "}
                    <Link href="/treatments/invisalign-clear-aligners" className="text-link">
                      Invisalign® &amp; Novoalign Clear Aligners <ArrowUpRight size={14} />
                    </Link>
                    .
                  </em>
                </span>
              </figcaption>
            </figure>

            <div className="whitening-combo braces-payment-banner">
              <div>
                <span className="eyebrow eyebrow-light">SAME-DAY SMILE FIX</span>
                <h3>Have a Chipped Front Tooth or Gap You Want Fixed Today?</h3>
                <p>
                  Send a clear close-up photo of your smile on WhatsApp or visit our Malviya Nagar clinic for a quick
                  same-day consultation and exact estimate.
                </p>
                <div style={{ marginTop: 18 }}>
                  <TreatmentCtaGroup
                    location="pricing_block"
                    variant="dark"
                    bookLabel="Book Same-Day Appointment"
                    bookEvent="book_appointment"
                    category="dental_bonding"
                    concern="Veneers/Crowns"
                    note="Same-Day Dental Bonding Appointment"
                    whatsappText="Hi Goel Dental, I am sharing a smile concern for Same-Day Composite Dental Bonding (₹2,500/tooth)."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Block 6: Lead Cosmetic Dentist Card ( Trust Signal) */}
        <section className="section-pad whitening-specialist">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow"> CLINICAL SPECIALIST</span>
                <h2>Meet Your Cosmetic &amp; Biomimetic Bonding Specialist in Malviya Nagar</h2>
              </div>
            </div>

            <article className="whitening-specialist-grid braces-team-card">
              <Image
                src="/images/clinic/dr-shikha-goel.webp"
                alt="Dr. Shikha Goel MDS cosmetic dentist and composite bonding specialist in Malviya Nagar South Delhi"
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
                  <strong>Artistic Bonding Expertise:</strong> With 16+ years of clinical experience in South Delhi and
                  specialized training in <strong>Esthetic Restorative Dentistry</strong> and{" "}
                  <strong>Digital Smile Design (Germany)</strong>, Dr. Shikha Goel treats composite bonding as freehand
                  dental sculpture—layering multiple enamel translucencies so repaired edges and closed gaps look
                  completely indistinguishable from natural teeth.
                </p>
                <Link href="/about/team#dr-shikha-goel" className="text-link">
                  Know more about Dr. Shikha Goel <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Block 7: Before & After Bonding Slider + Patient Review */}
        <section className="section-pad whitening-gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">VERIFIED CLINICAL RESULTS</span>
                <h2>Real Dental Bonding &amp; Gap Closure Results at Goel Dental</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Drag the sliders to compare single-sitting gap closures, fractured edge repairs, and smile contouring
              shared with written patient consent:
            </p>
            <div className="ba-grid">
              {BONDING_CASES.map((item) => (
                <BeforeAfterSlider key={item.id} {...item} />
              ))}
            </div>
            <div className="gd-results-reviews-block">
              <span className="gd-results-reviews-eyebrow">Verified Google Review · 4.8★ ({CLINIC_INFO.googleReviewCount}+ Reviews)</span>
              <h3 className="gd-results-reviews-heading">Hear from our Happy Bonded Patients</h3>
              <blockquote className="whitening-review" style={{ marginTop: 0 }}>
                <div aria-label="5 out of 5 stars">★★★★★</div>
                <p>
                  &ldquo;Dr Shikha is having very good hand, you will really feel the difference and moreover all new
                  technology. Hence better to visit and get your treatment done. The staff is also responsible and knows
                  the work, good coordination and expertise with experience. Amazed.&rdquo;
                </p>
                <cite>— Ginni G, South Delhi (★★★★★) · Verified Google Patient Review (From {CLINIC_INFO.googleReviewCount}+ Clinic Reviews)</cite>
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
                <h2>Composite Dental Bonding Cost, Lifespan &amp; Care FAQs in Delhi</h2>
              </div>
            </div>
            <FaqAccordion
              items={BONDING_FAQS.map(([question, answer]) => ({ question, answer }))}
            />
          </div>
        </section>

        {/* Bottom Related Smile Enhancement Treatments Callout */}
        <section className="section-pad whitening-related">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">RELATED COSMETIC &amp; CONSERVATIVE CARE</span>
                <h2>Explore Related Cosmetic &amp; Conservative Treatments at Goel Dental</h2>
              </div>
            </div>
            <div className="whitening-related-grid">
              <Link href="/treatments/dental-veneers">
                <strong>Want Stain-Proof 15–20 Year Longevity?</strong>
                <span>
                  Emax Porcelain &amp; CAD/CAM Composite Veneers <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/teeth-whitening">
                <strong>Brighten Natural Enamel Shade First</strong>
                <span>
                  In-Office Teeth Whitening (Philips Zoom!) <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/invisalign-clear-aligners">
                <strong>Close Wider Spaces Without Adding Resin</strong>
                <span>
                  Invisalign® &amp; Novoalign Clear Aligners <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/night-guard">
                <strong>Protect Bonded Edges from Nighttime Grinding</strong>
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
            <h2>Fix chipped edges or front teeth gaps in a single 45-minute visit at Goel Dental.</h2>
            <p>Visit Goel Dental at 14/185, Ground Floor, Main Shivalik Road, Malviya Nagar, South Delhi</p>
            <p>Clinic Hours: Saturday – Thursday, 9:30 AM – 8:00 PM (Closed on Fridays)</p>
            <TreatmentCtaGroup
              location="final_cta"
              variant="dark"
              bookLabel="Book Same-Day Appointment"
              bookEvent="book_appointment"
              category="dental_bonding"
              concern="Veneers/Crowns"
              note="Same-Day Dental Bonding Appointment"
              whatsappText="Hi Goel Dental, I would like to book a same-day Dental Bonding appointment in Malviya Nagar."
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

