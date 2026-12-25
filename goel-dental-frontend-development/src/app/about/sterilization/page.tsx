import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";

export const metadata: Metadata = {
  title: "7-Step Sterilization & Infection Control | Goel Dental",
  description:
    "QCI-certified Class-B vacuum autoclave sterilization, ultrasonic enzymatic cleaning, sealed colour-coded pouches, and single-use disposables at Goel Dental South Delhi.",
  alternates: { canonical: "/about/sterilization" },
};

type SterilizationStep = {
  step: string;
  title: string;
  detail: string;
  image: string;
  alt: string;
  objectPosition?: string;
};

const STEPS: SterilizationStep[] = [
  {
    step: "01",
    title: "Enzymatic Pre-Soak & Scrubbing",
    detail: "Used instruments immediately enter hospital-grade enzymatic detergent baths to break down protein debris.",
    image: "/images/sterilization/step-01-enzymatic-pre-soak-scrubbing.webp",
    alt: "Step 1 enzymatic pre-soak and scrubbing of dental instruments at Goel Dental Malviya Nagar South Delhi.jpg",
  },
  {
    step: "02",
    title: "Ultrasonic Cavitation Bath",
    detail: "High-frequency ultrasonic waves dislodge microscopic particles from hinges, burs, and serrated tips.",
    image: "/images/sterilization/step-02-ultrasonic-cavitation-bath.webp",
    alt: " Step 2 ultrasonic cavitation bath cleaning microscopic debris from dental instruments in Delhi.jpg",
  },
  {
    step: "03",
    title: "Individual Barrier Pouching",
    detail: "Clean, dried instruments are heat-sealed in colour-coded sterile pouches with chemical indicator strips.",
    image: "/images/sterilization/step-03-individual-barrier-pouching.webp",
    alt: "Step 3 heat-sealed color-coded sterilization pouches with chemical indicator strips at Goel Dental.jpg",
  },
  {
    step: "04",
    title: "Class-B Vacuum Autoclave",
    detail: "Pre-vacuum steam sterilization at 134°C penetrates hollow handpieces and pouches, eliminating 100% of spores & viruses.",
    image: "/images/sterilization/step-04-class-b-vacuum-autoclave.webp",
    alt: "Step 4 Runyes Class-B vacuum dental autoclave with touch panel sterilizing at 134C at Goel Dental South Delhi.jpg",
  },
  {
    step: "05",
    title: "UV Sterile Storage Cabinets",
    detail: "Sealed pouches remain inside UV-sanitized drawers and are opened strictly in front of each patient.",
    image: "/images/sterilization/step-05-uv-sterile-storage-cabinets.webp",
    alt: "Step 5 UV sterile storage cabinet keeping sealed dental instrument pouches sterile in Delhi.jpg",
  },
  {
    step: "06",
    title: "Strict Single-Use Disposables",
    detail: "Gloves, masks, suction tips, needles, and barrier sleeves are single-patient disposable and safely incinerated.",
    image: "/images/sterilization/step-06-strict-single-use-disposables.webp",
    alt: "Step 6 single-use disposable gloves masks suction tips and needles at Goel Dental Malviya Nagar.jpg",
  },
  {
    step: "07",
    title: "Operatory & Air Disinfection",
    detail: "Dental chairs, light handles, X-ray cones, and surfaces are wiped with EPA-approved hospital disinfectants between every visit.",
    image: "/images/sterilization/step-07-operatory-air-disinfection.webp",
    alt: "Step 7 dental chair and operatory surface disinfection between patients at Goel Dental South Delhi.jpg",
    objectPosition: "center 20%",
  },
];

export default function SterilizationPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "About Goel Dental", href: "/about" },
            { label: "Sterilization" },
          ]}
          eyebrow={
            <>
              <ShieldCheck size={14} /> QCI-CERTIFIED INFECTION CONTROL
            </>
          }
          title="Zero-compromise 7-step sterilization for every patient."
          lead="Patient safety starts long before you sit in the dental chair. Goel Dental operates a dedicated closed sterilization bay following strict QCI & international Class-B autoclave standards."
          actions={
            <Link href="/about/clinic-tour" className="button button-primary">
              Tour Our Sterilization Bay <ArrowUpRight size={16} />
            </Link>
          }
          image={{
            src: "/images/clinic/tour-sterilisation.webp",
            alt: "Goel Dental Class-B autoclave sterilization room",
            badge: "Pouches unsealed strictly chairside in front of you",
          }}
        />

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
            <div className="sterilization-steps-list">
              {STEPS.map((item) => (
                <article key={item.step} className="sterilization-step-row">
                  <div className="sterilization-step-content">
                    <div className="sterilization-step-meta">
                      <span className="sterilization-step-badge">STEP {item.step}</span>
                      <span className="sterilization-step-count">{item.step} / 07</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  <div className="sterilization-step-media">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 480px"
                      className="sterilization-step-img"
                      style={{ objectPosition: item.objectPosition ?? "center" }}
                    />
                  </div>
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

