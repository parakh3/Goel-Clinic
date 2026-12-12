import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookAppointmentButton } from "@/components/forms/booking-provider";

export const metadata: Metadata = {
  title: "General Dentistry in Malviya Nagar, South Delhi | Goel Dental",
  description:
    "Explore everyday dental care at Goel Dental, from professional teeth cleaning and tooth-coloured fillings to root canals and gentle extractions.",
  alternates: { canonical: "/treatments/general-dentistry" },
};

const steps = [
  ["01", "We listen", "Tell us what is bothering you and what you would like to improve."],
  ["02", "We assess", "Your dentist examines your teeth and gums and explains the findings."],
  ["03", "We plan", "We walk you through suitable options, timings and written fees."],
  ["04", "We care", "Your treatment and aftercare are tailored to your needs."],
];

export default function GeneralDentistryPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="treatment-hero">
          <div className="treatment-hero-image" />
          <div className="treatment-hero-overlay" />
          <div className="container treatment-hero-content">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Treatments", href: "/treatments" },
                { label: "General Dentistry" },
              ]}
            />
            <div className="treatment-hero-copy">
              <span className="eyebrow">
                <span className="eyebrow-dot" /> EVERYDAY CARE, THOUGHTFULLY DONE
              </span>
              <h1>
                General dentistry
                <br />
                <em>for a healthier smile.</em>
              </h1>
              <p>
                From routine examinations and professional cleaning to fillings and extractions, explore the general dental care available at Goel Dental.
              </p>
              <div className="treatment-hero-actions">
                <BookAppointmentButton className="button button-dark" note="General Dentistry" source="general_hero">
                  Book an appointment <ArrowUpRight size={17} />
                </BookAppointmentButton>
                <a href="#our-services" className="treatment-scroll-link">
                  Explore general care <ArrowRight size={16} />
                </a>
              </div>
              <div className="treatment-trust-row">
                <span>
                  <BadgeCheck size={17} /> Personalised treatment plans
                </span>
                <span>
                  <HeartHandshake size={17} /> Patient-first approach
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="general-intro section-pad">
          <div className="container general-intro-grid">
            <div className="general-intro-visual">
              <Image
                className="general-intro-photo-img"
                src="/images/clinic/dr-shikha-reception.webp"
                alt="Dr. Shikha Goel welcoming patients for general dentistry at Goel Dental Malviya Nagar"
                width={600}
                height={570}
              />
              <div className="general-photo-caption">
                <span>CARE THAT STARTS WITH YOU</span>
                <strong>Your everyday dental health matters.</strong>
              </div>
            </div>
            <div className="general-intro-copy">
              <span className="eyebrow">THE FOUNDATION OF A HEALTHY SMILE</span>
              <h2>
                Small steps today.
                <br />
                <em>Healthier smiles ahead.</em>
              </h2>
              <p className="general-lead">
                General Dentistry ensures that you do not have issues such as cavities or gum disease. Routine dental examination picks up cavities and gum disease at an early stage and covers more than 70% of everyday dental concerns.
              </p>
              <p>
                Goel Dental is a multispecialty dental clinic with MDS specialists from all fields working under one roof. Even your smallest dental concern is diagnosed and treated by a qualified specialist with digital X-rays and clear written planning.
              </p>
              <div className="general-points">
                <span>
                  <CheckCircle2 size={17} /> Clear, practical guidance
                </span>
                <span>
                  <CheckCircle2 size={17} /> Care planned around your needs
                </span>
                <span>
                  <CheckCircle2 size={17} /> Prevention-focused approach
                </span>
              </div>
              <Link href="/contact" className="text-link">
                Talk to our team <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section className="general-services-section section-pad" id="our-services">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">GENERAL DENTAL SERVICES</span>
                <h2>
                  List of general
                  <br />
                  <em>dental procedures.</em>
                </h2>
              </div>
            </div>
            <div className="general-service-grid">
              {[
                { title: "Consultation & Digital RVG X-Ray", href: "/contact" },
                { title: "Full-Mouth OPG & 3D CBCT", href: "/about/technology#opg-cbct" },
                { title: "Scaling and Polishing", href: "/treatments/teeth-cleaning-scaling" },
                { title: "Tooth-Colored Fillings", href: "/treatments/tooth-colored-fillings" },
                { title: "Non-Surgical Extractions", href: "/treatments/non-surgical-tooth-extraction" },
                { title: "Ceramic Inlays & Onlays", href: "/treatments/inlays-and-onlays" },
                { title: "Tooth Crowns & Bridges", href: "/treatments/dental-crowns" },
                { title: "Root Canal Treatment", href: "/treatments/root-canal-treatment" },
              ].map((item, i) => (
                <article className="general-service-card" key={item.title}>
                  <div className="general-service-top">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span className="general-service-icon">
                      <CheckCircle2 size={21} />
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <Link href={item.href}>
                    Learn more <ArrowUpRight size={14} />
                  </Link>
                </article>
              ))}
            </div>
            <div className="general-booking-strip">
              <div>
                <span className="eyebrow">BOOK AN APPOINTMENT</span>
                <h3>Let&rsquo;s plan your dental visit.</h3>
              </div>
              <BookAppointmentButton className="button button-dark" note="General Dentistry" source="general_strip">
                Book an appointment <ArrowUpRight size={16} />
              </BookAppointmentButton>
            </div>
          </div>
        </section>

        <section className="general-common-section section-pad">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">COMMON TREATMENTS</span>
                <h2>
                  Some of the common treatments
                  <br />
                  <em>we undertake.</em>
                </h2>
              </div>
            </div>
            <div className="general-service-grid">
              {[
                {
                  title: "Scaling and polishing",
                  text: "Gentle ultrasonic cleaning to remove plaque, tartar deposits, and surface stains.",
                  href: "/treatments/teeth-cleaning-scaling",
                  image: "/images/clinic/scaling-polishing.webp",
                },
                {
                  title: "Dental Bridge & Tooth Crown",
                  text: "Protect weakened teeth or bridge missing gaps with metal-free zirconia ceramics.",
                  href: "/treatments/dental-crowns",
                  image: "/images/clinic/tour-digital-zone.webp",
                },
                {
                  title: "Root Canal Treatment",
                  text: "Painless single-sitting and microscope-assisted therapy to save infected natural teeth.",
                  href: "/treatments/root-canal-treatment",
                  image: "/images/clinic/rct-model.webp",
                },
                {
                  title: "Tooth Colored Fillings",
                  text: "Invisible composite restorations that halt early decay and preserve healthy enamel.",
                  href: "/treatments/tooth-colored-fillings",
                  image: "/images/clinic/tour-operatories.webp",
                },
              ].map((item, i) => (
                <article className="general-service-card general-common-card" key={item.title}>
                  <Image src={item.image} alt={item.title} width={400} height={190} />
                  <div className="general-common-card-content">
                    <div className="general-service-top">
                      <span>0{i + 1}</span>
                      <span className="general-service-icon">
                        <Stethoscope size={21} />
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <Link href={item.href}>
                      Read More <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="general-our-services section-pad">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">EXPLORE SPECIALTIES</span>
                <h2>
                  Complete care for
                  <br />
                  <em>every kind of smile.</em>
                </h2>
              </div>
            </div>
            <div className="general-services-feature">
              <Image
                src="/images/clinic/tour-consultation.webp"
                alt="Dentist talking with a patient in a bright modern dental clinic at Goel Dental"
                width={1400}
                height={500}
              />
              <div className="general-services-feature-caption">
                <span>PERSONALISED DENTAL CARE</span>
                <strong>
                  Thoughtful treatment.
                  <br />
                  Confident smiles.
                </strong>
              </div>
            </div>
            <div className="general-service-links">
              {[
                { title: "EMS GBT Airflow Cleaning", href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning", detail: "Warm-water stain & biofilm removal." },
                { title: "Kids Dentistry", href: "/treatments/kids-fillings", detail: "Tear-free kids fillings, kids root canals & early jaw guidance." },
                { title: "Cosmetic & Teeth Whitening", href: "/treatments/teeth-whitening", detail: "Pola Office, Philips Dash & Zoom! LED." },
                { title: "Orthodontics & Invisalign", href: "/treatments/invisalign-clear-aligners", detail: "Clear aligners & ceramic braces." },
                { title: "Microscopic Dentistry", href: "/advanced-dentistry/microscopic-root-canal", detail: "Up to 25× magnification precision care." },
                { title: "Wisdom Tooth Extraction", href: "/treatments/wisdom-tooth-extraction", detail: "OPG-guided surgical removal." },
              ].map((item, i) => (
                <Link href={item.href} className="general-service-link-card" key={item.title}>
                  <span className="general-service-link-number">0{i + 1}</span>
                  <strong>{item.title}</strong>
                  <small>{item.detail}</small>
                  <ArrowUpRight size={17} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="general-care-section section-pad">
          <div className="container general-care-grid">
            <div className="general-care-copy">
              <span className="eyebrow eyebrow-light">A MORE CONSIDERED EXPERIENCE</span>
              <h2>
                Good care is
                <br />
                <em>personal care.</em>
              </h2>
              <p>
                We believe a positive dental visit begins with a conversation. We explain what we see, discuss suitable options and share written costs before you decide.
              </p>
              <Link href="/about" className="button button-light">
                Get to know Goel Dental <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="general-care-features">
              <div>
                <HeartHandshake size={22} />
                <h3>Listen first</h3>
                <p>Your concerns and comfort guide the conversation.</p>
              </div>
              <div>
                <ShieldCheck size={22} />
                <h3>Explain clearly</h3>
                <p>Understand your treatment options before you decide.</p>
              </div>
              <div>
                <Sparkles size={22} />
                <h3>Care consistently</h3>
                <p>Build healthy habits with regular dental guidance.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="general-journey section-pad">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">YOUR VISIT, STEP BY STEP</span>
                <h2>
                  What to expect
                  <br />
                  <em>at your appointment.</em>
                </h2>
              </div>
            </div>
            <div className="general-steps">
              {steps.map(([number, title, text]) => (
                <div className="general-step" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="general-cta">
          <div className="container general-cta-inner">
            <div>
              <span className="eyebrow">LET&rsquo;S LOOK AFTER YOUR SMILE</span>
              <h2>
                Ready for your
                <br />
                <em>next check-up?</em>
              </h2>
              <p>
                To know more about our comprehensive dental services or book an appointment with Dr. Shikha Goel, call us today or book online.
              </p>
            </div>
            <BookAppointmentButton className="button button-primary" note="General Check-Up" source="general_footer_cta">
              Book an appointment <ArrowUpRight size={17} />
            </BookAppointmentButton>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
