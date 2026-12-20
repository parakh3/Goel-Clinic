"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Baby,
  Check,
  HeartHandshake,
  Layers,
  Microscope,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { IconCard } from "@/components/ui/icon-card";
import { trackEvent } from "@/lib/analytics";

type SpecialtyTab =
  | "Popular"
  | "Restorative & Implants"
  | "Cosmetic"
  | "Orthodontics"
  | "Preventive & Appliances"
  | "Kids & Surgical";

interface TreatmentCardData {
  title: string;
  price: string;
  detail: string;
  href: string;
  icon: LucideIcon;
}

const TAB_LIST: SpecialtyTab[] = [
  "Popular",
  "Restorative & Implants",
  "Cosmetic",
  "Orthodontics",
  "Preventive & Appliances",
  "Kids & Surgical",
];

const TREATMENTS_BY_TAB: Record<SpecialtyTab, TreatmentCardData[]> = {
  Popular: [
    {
      title: "Teeth Cleaning & Scaling",
      price: "₹1,800 – ₹2,500",
      detail:
        "Piezo ultrasonic scaling and enamel polishing to clear plaque, tartar, and coffee/tea stains gently in one sitting.",
      href: "/treatments/teeth-cleaning-scaling",
      icon: HeartHandshake,
    },
    {
      title: "Tooth-Colored Fillings",
      price: "₹1,200 onward",
      detail:
        "Mercury-free 3M™ & Dentsply nano-hybrid composite and fluoride GIC fillings shade-matched invisibly in one visit.",
      href: "/treatments/tooth-colored-fillings",
      icon: Check,
    },
    {
      title: "Simple Tooth Extraction",
      price: "₹1,500 onward",
      detail:
        "Gentle, stitch-free non-surgical removal of loose or badly decayed teeth in 15–20 minutes under local anesthesia.",
      href: "/treatments/non-surgical-tooth-extraction",
      icon: Layers,
    },
    {
      title: "Root Canal Treatment",
      price: "₹4,500 onward",
      detail:
        "Specialist 1–2 visit endodontic RCT by Dr. Shikha Goel (MDS) with rotary NiTi files, apex locators, and 3D warm seal.",
      href: "/treatments/root-canal-treatment",
      icon: Microscope,
    },
    {
      title: "Wisdom Tooth Extraction",
      price: "₹2,500 onward",
      detail:
        "Minimally invasive impacted third-molar surgery with in-house Digital OPG X-ray and optional PRF faster healing.",
      href: "/treatments/wisdom-tooth-extraction",
      icon: Layers,
    },
    {
      title: "Teeth Cleaning & EMS GBT",
      price: "₹8,000 / session",
      detail:
        "Warm-water Swiss EMS Guided Biofilm Therapy Airflow to remove stains and biofilm with zero cold sensitivity.",
      href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
      icon: Sparkles,
    },
    {
      title: "Dental Implants",
      price: "₹17,000 onward",
      detail:
        "In-house 3D CBCT planning, 3D-printed surgical guides, and Osstem, Dentium, Nobel Biocare & Straumann (Lifetime fixture warranty).",
      href: "/treatments/dental-implants",
      icon: ShieldCheck,
    },
    {
      title: "Dental Crowns & Tooth Caps",
      price: "₹2,500 – ₹18,000",
      detail:
        "Metal, PFM, lab Zirconia/3M, and chairside CEREC Emax crowns delivered in 1 visit with up to a 10-year warranty.",
      href: "/treatments/dental-crowns",
      icon: Stethoscope,
    },
  ],
  "Restorative & Implants": [
    {
      title: "Microscopic Root Canal",
      price: "₹8,000",
      detail:
        "25× microscope-assisted 1–2 visit RCT with electronic apex locators and Post & Core reinforcement when needed.",
      href: "/advanced-dentistry/microscopic-root-canal",
      icon: Microscope,
    },
    {
      title: "Dental Implants",
      price: "₹17,000 onward",
      detail:
        "3D CBCT-guided single & multiple implants (Osstem, Dentium, Nobel, Straumann) with Lifetime fixture warranty.",
      href: "/treatments/dental-implants",
      icon: ShieldCheck,
    },
    {
      title: "Dental Crowns & Tooth Caps",
      price: "₹2,500 – ₹18,000",
      detail:
        "Same-day CEREC Emax, 3M™, Zirconia, and PFM caps with up to a 10-year CAD/CAM warranty.",
      href: "/treatments/dental-crowns",
      icon: Stethoscope,
    },
    {
      title: "Dental Bridges",
      price: "₹2,500/unit onward",
      detail:
        "Non-surgical fixed tooth replacement (₹24,000 onwards for a 3-unit Zirconia bridge) with 5–10 year warranty options.",
      href: "/treatments/dental-bridges",
      icon: Layers,
    },
    {
      title: "Dental Inlays & Onlays",
      price: "₹14,000 per tooth",
      detail:
        "Same-day CEREC Emax partial ceramic restorations that save weakened molars without full crown grinding (7-yr warranty).",
      href: "/treatments/inlays-and-onlays",
      icon: Stethoscope,
    },
  ],
  Cosmetic: [
    {
      title: "Teeth Whitening",
      price: "₹6,000 – ₹18,000",
      detail:
        "Pola Office (₹6k), Philips Dash (₹8k), and Philips Zoom! LED (₹18k) with ₹2,500 off GBT + Whitening combos.",
      href: "/treatments/teeth-whitening",
      icon: Sparkles,
    },
    {
      title: "Porcelain & CAD/CAM Veneers",
      price: "₹8,000 – ₹14,000",
      detail:
        "Same-day CEREC Emax (₹14k), Lab Emax Press (₹12k), and CAD/CAM Composite (₹8k) veneers with 10%+ off on 4+ veneers & 3D Smile Preview.",
      href: "/treatments/dental-veneers",
      icon: Sparkles,
    },
    {
      title: "Dental Bonding",
      price: "₹2,500 per tooth",
      detail:
        "Single-visit, drill-free gap closure and chipped front-tooth repair backed by a 3-year warranty.",
      href: "/treatments/dental-bonding",
      icon: Check,
    },
    {
      title: "Invisalign® & Clear Aligners",
      price: "₹80,000 onward",
      detail:
        "USA-engineered Invisalign® (₹90k–₹2.5L) and Indian-made Novoalign (₹80k–₹1.3L) with Free 3D digital smile simulation.",
      href: "/treatments/invisalign-clear-aligners",
      icon: Smile,
    },
  ],
  Orthodontics: [
    {
      title: "Invisalign® & Clear Aligners",
      price: "₹80,000 onward",
      detail:
        "Discreet removable aligners (Invisalign® & Novoalign) supervised by MDS Orthodontists with EMI options.",
      href: "/treatments/invisalign-clear-aligners",
      icon: Smile,
    },
    {
      title: "Dental Braces (Metal, Ceramic & Lingual)",
      price: "₹35,000 onward",
      detail:
        "All-inclusive Metal (₹35k+), Ceramic (₹45k+), and Lingual (₹75k+) packages with part-payment plans.",
      href: "/treatments/dental-braces",
      icon: Smile,
    },
    {
      title: "Custom Teeth Retainers",
      price: "₹3,500 per arch",
      detail:
        "Crystal-clear removable retainers fabricated in-house within 24 hours on our German Erkoform 3D Motion system.",
      href: "/treatments/teeth-retainers",
      icon: ShieldCheck,
    },
  ],
  "Preventive & Appliances": [
    {
      title: "Teeth Cleaning & EMS GBT",
      price: "₹1,800 – ₹8,000",
      detail:
        "Ultrasonic scaling and warm-water Swiss EMS GBT Airflow biofilm and stain removal.",
      href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
      icon: HeartHandshake,
    },
    {
      title: "Tooth-Colored Fillings",
      price: "₹1,200 onward",
      detail:
        "Mercury-free 3M™ & Dentsply nano-hybrid composite & fluoride GIC restorations shade-matched in one sitting.",
      href: "/treatments/tooth-colored-fillings",
      icon: Check,
    },
    {
      title: "Custom Night Guards (Bruxism)",
      price: "₹2,500 onward",
      detail:
        "In-house Erkoform 3D Motion soft, dual-laminate, and hard splints to stop teeth grinding and protect crowns.",
      href: "/treatments/night-guard",
      icon: ShieldCheck,
    },
    {
      title: "Custom Teeth Retainers",
      price: "₹3,500 per arch",
      detail:
        "Crystal-clear removable retainers fabricated in-house on our German Erkoform 3D Motion system to prevent post-braces shifting.",
      href: "/treatments/teeth-retainers",
      icon: Smile,
    },
  ],
  "Kids & Surgical": [
    {
      title: "Kids Fillings & Fluoride Sealants",
      price: "₹1,500 – ₹2,500",
      detail:
        "Tear-free fluoride GIC, tooth-colored composite & colorful glitter fillings (₹1,500–₹2,000) and pit & fissure sealants (₹2,500/arch).",
      href: "/treatments/kids-fillings",
      icon: Baby,
    },
    {
      title: "Kids Root Canal (Pulpectomy)",
      price: "₹4,000 onward",
      detail:
        "Gentle Pulpotomy/Pulpectomy (₹4,000), Apexogenesis (₹4,500) & 3M™/Zirconia kids crowns led by Dr. Shikha Goel & Dr. Pravesh Bhardwaj.",
      href: "/treatments/kids-root-canal-treatment",
      icon: Baby,
    },
    {
      title: "Kids Orthodontics",
      price: "Age-7 Checkup",
      detail:
        "Early jaw growth modification appliances, space maintainers & Invisalign® First led by Dr. Prince Bedi (MDS Orthodontics).",
      href: "/treatments/kids-orthodontics",
      icon: Smile,
    },
    {
      title: "Wisdom Tooth & Simple Extractions",
      price: "In-House OPG",
      detail:
        "Atraumatic tooth and impacted wisdom molar removal by Dr. Saloni Gupta (MDS Oral Surgeon) with PRF healing support.",
      href: "/treatments/wisdom-tooth-extraction",
      icon: Layers,
    },
  ],
};

export function TreatmentsShowcase() {
  const [activeTab, setActiveTab] = useState<SpecialtyTab>("Popular");
  const visibleTreatments = TREATMENTS_BY_TAB[activeTab];

  return (
    <>
      <div className="filter-pills" role="tablist" aria-label="Filter treatments by specialty">
        {TAB_LIST.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={`filter-pill${activeTab === tab ? " active" : ""}`}
            onClick={() => {
              setActiveTab(tab);
              trackEvent("homepage_treatment_tab", { tab });
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="general-service-grid gd-home-treatment-grid" aria-label={`${activeTab} treatments`}>
        {visibleTreatments.map((item, i) => (
          <IconCard
            key={`${activeTab}-${item.title}`}
            href={item.href}
            icon={item.icon}
            title={item.title}
            price={item.price}
            subtitle={item.detail}
            index={i}
          />
        ))}
      </div>
      <p className="gd-mobile-swipe-hint">Swipe horizontally to explore treatments →</p>
    </>
  );
}

