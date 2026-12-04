import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = {
  title: "7-Step Sterilization & Infection Control | Goel Dental",
  description:
    "QCI-certified Class-B vacuum autoclave sterilization, ultrasonic enzymatic cleaning, sealed colour-coded pouches, and single-use disposables at Goel Dental South Delhi.",
  alternates: { canonical: "/about/sterilization" },
};

const STEPS = [
  {
    step: "01",
    title: "Enzymatic Pre-Soak & Scrubbing",
    detail: "Used instruments immediately enter hospital-grade enzymatic detergent baths to break down protein debris.",
  },
  {
    step: "02",
    title: "Ultrasonic Cavitation Bath",
    detail: "High-frequency ultrasonic waves dislodge microscopic particles from hinges, burs, and serrated tips.",
  },
  {
    step: "03",
    title: "Individual Barrier Pouching",
    detail: "Clean, dried instruments are heat-sealed in colour-coded sterile pouches with chemical indicator strips.",
  },
  {
    step: "04",
    title: "Class-B Vacuum Autoclave",
    detail: "Pre-vacuum steam sterilization at 134°C penetrates hollow handpieces and pouches, eliminating 100% of spores & viruses.",
  },
  {
    step: "05",
    title: "UV Sterile Storage Cabinets",
    detail: "Sealed pouches remain inside UV-sanitized drawers and are opened strictly in front of each patient.",
  },
  {
    step: "06",
    title: "Strict Single-Use Disposables",
    detail: "Gloves, masks, suction tips, needles, and barrier sleeves are single-patient disposable and safely incinerated.",
  },
  {
    step: "07",
    title: "Operatory & Air Disinfection",
    detail: "Dental chairs, light handles, X-ray cones, and surfaces are wiped with EPA-approved hospital disinfectants between every visit.",
  },
];

export default function SterilizationPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="td-hero">
          <div className="container td-hero-grid">
            <div className="td-hero-copy">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "About Goel Dental", href: "/about" },
                  { label: "Sterilization" },
                ]}
              />
              <span className="eyebrow">
                <ShieldCheck size={14} /> QCI-CERTIFIED INFECTION CONTROL
              </span>
              <h1>Zero-compromise 7-step sterilization for every patient.</h1>
              <p className="td-hero-lead">
                Patient safety starts long before you sit in the dental chair. Goel Dental operates a dedicated closed sterilization bay following strict QCI &amp; international Class-B autoclave standards.
              </p>
              <div className="td-hero-actions">
                <Link href="/about/clinic-tour" className="button button-primary">
                  Tour Our Sterilization Bay <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
            <div className="td-hero-visual">
              <div className="td-hero-image-box">
                <Image
                  src="/images/clinic/tour-sterilisation.webp"
                  alt="Goel Dental Class-B autoclave sterilization room"
                  fill
                  priority
                  sizes="(max-width: 960px) 100vw, 45vw"
                  className="td-hero-img"
                />
              </div>
              <div className="td-hero-badge">
                <CheckCircle2 size={16} /> Pouches unsealed strictly chairside in front of you
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">HOW WE PROTECT YOU</span>
                <h2>
                  Our 7-step <em>sterilization protocol.</em>
                </h2>
              </div>
            </div>
            <div className="td-steps-grid">
              {STEPS.map((item) => (
                <article key={item.step} className="td-step-card">
                  <span>STEP {item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

