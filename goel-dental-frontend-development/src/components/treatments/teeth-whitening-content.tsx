"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { GatedOfferModal } from "@/components/ui/gated-offer-modal";
import { JsonLd } from "@/components/seo/json-ld";
import { BEFORE_AFTER_CASES, CLINIC_INFO } from "@/data/clinic";
import { trackEvent } from "@/lib/analytics";
import { BookAppointmentButton } from "@/components/forms/booking-provider";

const faqs = [
  [
    "How much does teeth whitening cost in South Delhi?",
    "Standalone treatments range from ₹6,000 to ₹18,000, with combo discounts up to ₹2,500 off available via the Check Offer feature.",
  ],
  [
    "Can whitening remove tobacco or gutka stains?",
    "External tar and tobacco require initial Swiss EMS GBT Airflow Cleaning before internal whitening.",
  ],
  [
    "Is professional teeth whitening safe?",
    "Yes, dentist-supervised procedures utilize protective gum barriers and pH-balanced gels to safeguard enamel.",
  ],
  [
    "Will I experience tooth sensitivity?",
    "Temporary cold sensitivity or “zingers” may last 24 to 48 hours and can be managed with desensitizing gels.",
  ],
  [
    "How long do results last?",
    "Results generally endure for 1 to 2+ years, supported by minimizing dark beverages or rinsing after consumption.",
  ],
  [
    "Will whitening crown or veneer restorations?",
    "No, bleaching affects natural enamel only; existing restorations can be matched or replaced with bonding or veneers.",
  ],
];

export function TeethWhiteningContent() {
  const [offerOpen, setOfferOpen] = useState(false);

  const openOffer = () => {
    setOfferOpen(true);
    trackEvent("check_offer_click", { event_category: "teeth_whitening" });
  };
  const book = () => trackEvent("book_whitening_consultation", { event_category: "teeth_whitening" });
  const whatsapp = () => trackEvent("whatsapp_us", { event_category: "teeth_whitening" });
  const call = () => trackEvent("call_9310207552", { event_category: "teeth_whitening" });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: "Professional Teeth Whitening in Malviya Nagar, South Delhi",
    description:
      "Dentist-supervised teeth whitening at Goel Dental using Pola Office (₹6,000), Philips Dash (₹8,000), and Philips Zoom! WhiteSpeed LED (₹18,000).",
    procedureType: "Cosmetic Dentistry",
    performer: {
      "@type": "Physician",
      name: "Dr. Shikha Goel",
      medicalSpecialty: "Conservative Dentistry & Endodontics",
    },
  };

  return (
    <>
      <SiteHeader />
      <main className="whitening-page" id="top">
        {/* Block 1: Hero Section */}
        <section className="whitening-hero">
          <div className="container whitening-hero-grid">
            <div className="whitening-hero-copy">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Treatments", href: "/treatments" },
                  { label: "Teeth Whitening" },
                ]}
              />
              <span className="eyebrow">
                <span className="eyebrow-dot" /> DENTIST-SUPERVISED SMILE BRIGHTENING
              </span>
              <h1>Professional Teeth Whitening in Malviya Nagar, South Delhi</h1>
              <p>
                Brighten dull, yellowed teeth safely in 45 to 60 minutes with dentist-supervised whitening by{" "}
                <strong>Dr. Shikha Goel (MDS)</strong>. Unlike over-the-counter strips or harsh powders that irritate gums without changing true tooth shade, Goel Dental offers three calibrated clinical systems—<strong>Pola Office (₹6,000)</strong>,{" "}
                <strong>Philips Dash (₹8,000)</strong>, and{" "}
                <strong>Philips Zoom! WhiteSpeed LED (₹18,000)</strong>—alongside honest diagnostic guidance on when EMS GBT Airflow or Emax Veneers will deliver a better result.
              </p>
              <div className="whitening-actions">
                <BookAppointmentButton
                  className="button button-dark"
                  note="Teeth Whitening Consultation"
                  source="whitening_hero"
                  onClickBefore={book}
                >
                  Book Whitening Consultation <ArrowUpRight size={16} />
                </BookAppointmentButton>
                <a
                  href={CLINIC_INFO.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-outline"
                  onClick={whatsapp}
                >
                  <MessageCircle size={16} /> WhatsApp Us (+91 9310207552)
                </a>
              </div>
              <button type="button" className="whitening-offer-trigger" onClick={openOffer}>
                Check Offer <span>Unlock Up to ₹2,500 Off Cleaning + Whitening Combos</span>
                <ArrowRight size={16} />
              </button>
            </div>
            <div className="whitening-hero-visual">
              <Image
                src="/images/clinic/zoom-whitening.webp"
                alt="Philips Zoom LED professional teeth whitening setup at Goel Dental Malviya Nagar South Delhi"
                width={640}
                height={480}
                priority
              />
              <div className="whitening-image-label">
                <Sparkles size={17} /> Philips Zoom! WhiteSpeed LED · Malviya Nagar
              </div>
            </div>
          </div>
        </section>

        {/* Block 2: 45-Word Quick Answer Box */}
        <section className="whitening-quick">
          <div className="container whitening-quick-box">
            <span className="eyebrow">QUICK ANSWER · 2026 SOUTH DELHI PRICING</span>
            <h2>How much does professional teeth whitening cost in South Delhi?</h2>
            <p>
              At Goel Dental in Malviya Nagar, South Delhi, in-office teeth whitening costs ₹6,000 for Pola Office, ₹8,000 for Philips Dash, and ₹18,000 for Philips Zoom! LED Whitening (45–60 minutes). Pre-whitening scaling and desensitizing gels are billed separately, with up to ₹2,500 off EMS GBT + Whitening combos.
            </p>
          </div>
        </section>

        {/* Block 3: Diagnostic Self-Check */}
        <section className="section-pad whitening-diagnostic">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">START WITH THE RIGHT DIAGNOSIS</span>
                <h2>
                  Why Bleaching Works for Yellow Enamel—<em>But Not Tobacco or Fluorosis Stains</em>
                </h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Not all tooth discoloration responds to whitening gel. Understanding the exact type of stain saves you money and ensures you choose the right procedure first:
            </p>
            <div className="whitening-diagnostic-grid">
              <article>
                <span className="whitening-number">01</span>
                <h3>Generalized Yellowing from Aging, Coffee, Tea, or Spices</h3>
                <strong>Ideal for In-Office Whitening</strong>
                <p>
                  When pigments soak deep into microscopic enamel pores over time, medical-grade hydrogen peroxide gels break down those internal chromogens safely—lifting your natural shade by 4 to 10+ shades in a single session.
                </p>
              </article>
              <article>
                <span className="whitening-number">02</span>
                <h3>Dark Brown/Black Tobacco, Cigarette, Gutka, or Heavy Tartar Stains</h3>
                <strong>Choose EMS GBT Airflow Cleaning</strong>
                <p>
                  Chemical bleaching gels cannot penetrate thick external tar, nicotine, or calcified tartar—nor can bleaching erase stubborn tobacco stains on its own. Our warm-water Swiss EMS Guided Biofilm Therapy (GBT) uses erythritol powder jet polishing to lift heavy tobacco and pan stains painlessly without scratching enamel.
                </p>
              </article>
              <article>
                <span className="whitening-number">03</span>
                <h3>White Chalky Spots, Dental Fluorosis, or Grey Tetracycline Bands</h3>
                <strong>Choose Dental Bonding or Emax Veneers</strong>
                <p>
                  Developmental enamel defects and deep antibiotic staining cannot be bleached evenly; conservative composite bonding (₹2,500/tooth) or ultra-thin Emax veneers (₹12,000–₹14,000/tooth) mask them permanently.
                </p>
              </article>
            </div>
            <figure className="whitening-diagnostic-visual">
              <Image
                src="/images/clinic/ba-cleaning-before.webp"
                alt="Difference between extrinsic tobacco stains and intrinsic yellow teeth whitening in Delhi"
                width={320}
                height={190}
              />
              <figcaption>
                Diagnostic Tip: External tobacco, pan, and heavy coffee deposits require Swiss EMS GBT Airflow polishing first; intrinsic yellow enamel responds directly to clinical peroxide whitening.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Block 4: Step-by-Step Sensitivity-Safe Whitening Protocol */}
        <section className="section-pad whitening-protocol">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">A CLINICAL, STEP-BY-STEP APPROACH</span>
                <h2>Step-by-Step In-Office Teeth Whitening Procedure at Goel Dental</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Because teeth must be free of cavities, leaking fillings, and surface plaque before whitening, every session follows a strict clinical safety protocol:
            </p>
            <div className="whitening-protocol-grid">
              {[
                [
                  "01",
                  "Enamel, Cavity & Gum Evaluation (10 Mins)",
                  "Dr. Shikha Goel checks for untreated decay, exposed root necks, or existing front crowns/fillings (which do not lighten with bleach) and records your baseline shade.",
                ],
                [
                  "02",
                  "Clean Surface Verification",
                  "Whitening gel works best on plaque- and tartar-free enamel. If surface deposits are present, a prior Ultrasonic Scaling or EMS GBT Airflow session is performed first so whitening agents contact the enamel evenly.",
                ],
                [
                  "03",
                  "Protective Gum Barrier & Lip Retraction (5 Mins)",
                  "A light-cured liquid resin dam is painted carefully along your gumline so high-strength clinical whitening gel touches only your tooth enamel, preventing soft-tissue irritation.",
                ],
                [
                  "04",
                  "Calibrated Whitening Cycles (30–45 Mins)",
                  "Depending on your chosen system (Pola Office, Philips Dash, or Philips Zoom! WhiteSpeed Blue LED), pH-balanced whitening gel is applied in 2 to 3 controlled 15-minute cycles to lift deep stains safely.",
                ],
                [
                  "05",
                  "Final Shade Check & Aftercare Guidance (5 Mins)",
                  "Your new shade is verified against our shade guide, and we advise a 48-hour “white diet” (avoiding turmeric, black coffee, red wine, and smoking while enamel pores rehydrate). (Optional desensitizing gel available at an additional charge).",
                ],
              ].map(([n, t, d]) => (
                <article key={n}>
                  <span>{n}</span>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </article>
              ))}
            </div>
            <Image
              className="whitening-protocol-image"
              src="/images/clinic/tour-operatories.webp"
              alt="Dentist-supervised gum isolation and light-activated teeth whitening procedure in South Delhi"
              width={1100}
              height={340}
            />
          </div>
        </section>

        {/* Block 5: Compare Whitening Systems, 2026 Fees & Gated Combo Offer */}
        <section className="section-pad whitening-pricing">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">2026 FEES &amp; OPTIONS</span>
                <h2>Teeth Whitening Cost in South Delhi: Pola Office vs. Philips Dash vs. Philips Zoom!</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              (Note: Standalone fees below cover the chairside whitening procedure; pre-whitening cleaning/polishing and take-home desensitizing gels are not included unless booked under a combo offer).
            </p>
            <div className="whitening-table-wrap">
              <table className="whitening-table">
                <thead>
                  <tr>
                    <th>Whitening System</th>
                    <th>Technology &amp; Active Formula</th>
                    <th>Expected Shade Lift</th>
                    <th>Duration</th>
                    <th>Standalone Fee (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Routine Pola Office Whitening</td>
                    <td>35%–37.5% hydrogen peroxide chemical office bleach (with light activation)</td>
                    <td>4–6 Shades</td>
                    <td>45 Mins</td>
                    <td>₹6,000</td>
                  </tr>
                  <tr>
                    <td>Philips Dash Chairside Whitening</td>
                    <td>30% hydrogen peroxide with Relief ACP (amorphous calcium phosphate) to help protect enamel luster</td>
                    <td>6–8 Shades</td>
                    <td>45 Mins</td>
                    <td>₹8,000</td>
                  </tr>
                  <tr>
                    <td>Philips Zoom! WhiteSpeed LED (Global Gold Standard)</td>
                    <td>Patented Blue LED light-activated accelerator with adjustable intensity settings for stubborn yellowing</td>
                    <td>8–10+ Shades</td>
                    <td>45–60 Mins</td>
                    <td>₹18,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="whitening-combo">
              <div>
                <span className="eyebrow eyebrow-light">HYGIENE + WHITENING COMBO PRIVILEGE</span>
                <h3>Planning Both Teeth Cleaning &amp; Whitening Together?</h3>
                <p>
                  Because clean, stain-free enamel delivers dramatically brighter and more even bleaching results, enter your name and mobile number to unlock our Hygiene + Whitening Combo Privilege:
                </p>
                <ul>
                  <li>• ₹2,500 OFF when combining Swiss EMS GBT Airflow Cleaning + Whitening</li>
                  <li>• ₹1,000 OFF when combining Ultrasonic Scaling &amp; Polishing + Whitening</li>
                </ul>
              </div>
              <button type="button" className="button button-accent" onClick={openOffer}>
                Check Offer <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="whitening-myths">
              <h3>Clinical Whitening vs. Purple Serums, Strips &amp; Home Remedies</h3>
              <p>
                <strong>Viral Purple Serums &amp; Toothpastes:</strong> Violet color-correcting serums only deposit a temporary purple tint that washes off after eating or brushing—they do not lighten actual tooth shade.
              </p>
              <p>
                <strong>Baking Soda, Lemon &amp; Charcoal Powders:</strong> Acidic lemon juice erodes protective enamel, while abrasive powders scratch the tooth surface—making teeth trap more stains and turn darker over time.
              </p>
              <p>
                <strong>Over-the-Counter Whitening Strips:</strong> Low-concentration strips lack custom gum barriers, often causing uneven patchy spots and gum burning.
              </p>
            </div>
          </div>
        </section>

        {/* Block 6: Lead Cosmetic Dentist Card */}
        <section className="section-pad whitening-specialist">
          <div className="container whitening-specialist-grid">
            <Image
              src="/images/clinic/dr-shikha-portrait.webp"
              alt="Dr. Shikha Goel MDS cosmetic dentist and teeth whitening specialist in Malviya Nagar South Delhi"
              width={320}
              height={400}
            />
            <div>
              <span className="eyebrow">MEET YOUR SPECIALIST</span>
              <h2>Meet Your Cosmetic &amp; Conservative Dentistry Specialist in Malviya Nagar</h2>
              <h3>Dr. Shikha Goel — Director, Conservative Dentist &amp; Endodontist</h3>
              <p>
                <strong>Qualifications:</strong> BDS, MDS (Conservative Dentistry &amp; Endodontics)
              </p>
              <p>
                <strong>Registration:</strong> Delhi State Dental Council Reg. No. A-15208
              </p>
              <p>
                <strong>Enamel-Safe Aesthetic Expertise:</strong> With 16+ years of clinical practice in South Delhi and advanced training in Esthetic Dentistry and Digital Smile Design, Dr. Shikha Goel prioritizes enamel biology over aggressive bleaching—recommending EMS GBT stain removal, Philips Zoom! / Dash whitening, or minimal-prep Emax veneers based on what will safely achieve your brightest, most natural shade.
              </p>
              <Link href="/about/team#dr-shikha-goel" className="text-link">
                Know more about Dr. Shikha Goel <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Block 7: Before & After Whitening Gallery + Patient Review */}
        <section className="section-pad whitening-gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">PATIENT RESULTS</span>
                <h2>Real Teeth Whitening &amp; Stain Lift Transformations at Goel Dental</h2>
              </div>
            </div>
            <p className="whitening-section-intro">
              Drag the sliders to compare single-visit stain clearance, enamel brightening, and smile transformations at Goel Dental.
            </p>
            <div className="ba-grid">
              {BEFORE_AFTER_CASES.map((item) => (
                <BeforeAfterSlider key={item.id} {...item} />
              ))}
            </div>
            <blockquote className="whitening-review">
              <div aria-label="5 out of 5 stars">★★★★★</div>
              <p>
                &ldquo;Clean clinic, clear written fees before starting, and genuinely gentle care. My EMS Airflow cleaning and whitening removed stubborn coffee stains without sensitivity.&rdquo;
              </p>
              <cite>Verified Google Patient Review · Goel Dental Malviya Nagar (4.8★ across 719+ reviews)</cite>
            </blockquote>
          </div>
        </section>

        {/* Block 8: Dentist-Reviewed FAQs */}
        <section className="section-pad whitening-faq">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">DENTIST-REVIEWED ANSWERS</span>
                <h2>Teeth Whitening Cost, Safety &amp; Stain Removal FAQs in Delhi</h2>
              </div>
            </div>
            <div className="whitening-faq-list">
              {faqs.map(([q, a]) => (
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

        {/* Related Aesthetic & Hygiene Treatments Callout */}
        <section className="section-pad whitening-related">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">EXPLORE RELATED CARE</span>
                <h2>Explore Related Stain Removal &amp; Smile Brightening Options at Goel Dental</h2>
              </div>
            </div>
            <div className="whitening-related-grid">
              <Link href="/advanced-dentistry/ems-gbt-airflow-teeth-cleaning">
                <strong>Best for Tobacco, Tea &amp; Tartar Stains</strong>
                <span>
                  Swiss EMS GBT Airflow Teeth Cleaning <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/teeth-cleaning-scaling">
                <strong>Routine Plaque &amp; Calculus Removal</strong>
                <span>
                  Ultrasonic Scaling &amp; Polishing in Malviya Nagar <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/treatments/dental-veneers">
                <strong>Permanent Brightening for Fluorosis or Deep Stains</strong>
                <span>
                  Emax Porcelain Veneers (10-Year Warranty) <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link href="/advanced-dentistry/3d-smile-analysis">
                <strong>Digital Shade &amp; Smile Preview</strong>
                <span>
                  3D Smile Analysis <ArrowUpRight size={16} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="whitening-final-cta">
          <div className="container">
            <span className="eyebrow eyebrow-light">GOEL DENTAL · MALVIYA NAGAR</span>
            <h2>Get an honest diagnosis and a naturally brighter smile in one visit.</h2>
            <p>Visit Goel Dental at 14/185-186, Lower Ground Floor, Main Shivalik Road, Malviya Nagar, South Delhi</p>
            <p>Clinic Hours: {CLINIC_INFO.hoursPrimary}</p>
            <div>
              <BookAppointmentButton
                className="button button-primary"
                note="Teeth Whitening Consultation"
                source="whitening_footer"
                onClickBefore={book}
              >
                Book Whitening Consultation <ArrowUpRight size={16} />
              </BookAppointmentButton>
              <a
                href={CLINIC_INFO.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-light"
                onClick={whatsapp}
              >
                WhatsApp +91 9310207552
              </a>
              <button type="button" className="button button-accent" onClick={openOffer}>
                Check Offer (Up to ₹2,500 Off)
              </button>
              <a className="whitening-call-link" href="tel:+919310207552" onClick={call}>
                <Phone size={16} /> Call 9310207552
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      {offerOpen && <GatedOfferModal mode="whitening" onClose={() => setOfferOpen(false)} />}
      <JsonLd data={procedureSchema} />
      <JsonLd data={faqSchema} />
    </>
  );
}
