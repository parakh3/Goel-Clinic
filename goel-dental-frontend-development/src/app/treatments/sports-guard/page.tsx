import type { Metadata } from "next";
import { GOOGLE_REVIEW_COUNT } from "@/data/clinic";
import {
  DedicatedTreatmentTemplate,
  type DedicatedTreatmentSpec,
} from "@/components/treatments/dedicated-treatment-template";

export const metadata: Metadata = {
  title: "Custom Sports Mouthguards for Combat Sports & Athletics | Goel Dental Delhi",
  description:
    "Shock-absorbing multi-layer custom sports guards for boxing, MMA, kickboxing, cricket & rugby fabricated in-house on our German Erkoform 3D Motion machine at Goel Dental South Delhi.",
  alternates: { canonical: "/treatments/sports-guard" },
};

const SPORTS_GUARD_SPEC: DedicatedTreatmentSpec = {
  slug: "sports-guard",
  schema: {
    name: "Custom Sports Mouthguards in Malviya Nagar, South Delhi",
    description:
      "Multi-layer thermoformed custom sports guards fabricated in-house on German ERKODENT Erkoform-3dmotion at Goel Dental Malviya Nagar.",
    procedureType: "Preventive Sports Dentistry",
    performers: [
      { name: "Dr. Loveleen Gupta", specialty: "Prosthodontics & Protective Appliances" },
      { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" },
    ],
  },
  hero: {
    breadcrumbLabel: "Sports Mouthguard",
    eyebrow: "GERMAN ERKOFORM 3D MOTION · MULTI-LAYER IMPACT PROTECTION",
    h1: "Custom Sports Guards for Combat & Contact Sports in South Delhi",
    lead: [
      "Protect your teeth, jaws, braces, and porcelain restorations during high-impact sports like ",
      { strong: "boxing, MMA, kickboxing, karate, cricket, basketball, and rugby" },
      ". Unlike loose store-bought boil-and-bite guards that restrict breathing and drop out mid-spar, Goel Dental fabricates custom multi-layer sports guards ",
      { strong: "in-house on our German ERKODENT® Erkoform-3dmotion system" },
      "—providing a locked-in athletic fit.",
    ],
    heroImage: "/images/clinic/tour-digital-zone.webp",
    heroAlt: "Custom multi-layer sports mouthguard fabricated in-house at Goel Dental South Delhi",
    heroBadge: "Custom Combat Sports Guards · In-House Erkoform Lab",
    cta: {
      bookLabel: "Book Sports Guard Fitting",
      bookEvent: "book_appointment",
      category: "sports_guard",
      concern: "General Checkup",
      note: "Custom Sports Guard Fitting (Erkoform 3D Motion)",
      whatsappText: "Hi Goel Dental, I am looking for a custom Sports Mouthguard for combat/contact sports.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · IN-HOUSE ATHLETIC FIT",
    question: "Why choose a custom dentist-fitted sports guard over an online boil-and-bite guard?",
    answer: [
      "At Goel Dental in Malviya Nagar, custom thermoformed sports guards wrap snugly around your upper teeth and gums for ",
      { strong: "effortless breathing and speech" },
      " while absorbing heavy punch, stick, or ball impacts via ",
      { strong: "precision laminated impact layers" },
      ".",
    ],
  },
  signs: {
    eyebrow: "CUSTOM ENGINEERED BY SPORT INTENSITY",
    heading: "Who Needs a Custom Protective Sports Guard?",
    intro:
      "Athletes and youth competitors face up to 60× higher risk of fractured incisors and lip lacerations without proper oral impact protection:",
    bullets: [
      {
        title: "Combat & Martial Arts Athletes",
        text: "Boxing, MMA, Muay Thai, wrestling, karate, and taekwondo fighters absorbing direct jaw impact.",
      },
      {
        title: "Ball, Stick & Contact Team Sports",
        text: "Cricket wicketkeepers/batsmen, hockey, football, rugby, and basketball players.",
      },
      {
        title: "Athletes Wearing Braces or Aligners",
        text: "Specially relieved athletic channels protect brackets and lips without blocking tooth movement.",
      },
      {
        title: "Patients with Ceramic Crowns or Veneers",
        text: "Prevents costly porcelain chips on front teeth during active training.",
      },
    ],
  },
  steps: {
    eyebrow: "PRECISION THERMOFORMING IN MALVIYA NAGAR",
    heading: "How Your Custom Sports Guard Is Fabricated at Goel Dental",
    intro: "Each guard is calibrated to your sport's impact level and jaw anatomy without bulky palate coverage:",
    items: [
      {
        num: "01",
        title: "Sport Impact & Bite Assessment",
        detail: "We assess your sport intensity (light contact vs. heavy combat) and braces/crown status to specify ideal layer thickness.",
      },
      {
        num: "02",
        title: "Precision 3D Scan / Impression",
        detail: "Accurate upper and lower arch capture records exact tooth contours and biting alignment.",
      },
      {
        num: "03",
        title: "In-House Erkoform Lamination",
        detail: "Dual/triple Erkodent medical layers with a semi-rigid shock barrier are heat-formed uniformly with calibrated jaw imprinting.",
      },
      {
        num: "04",
        title: "Airway Trim & Retention Fit Check",
        detail: "Smoothly trimmed behind front teeth so breathing and calling plays stay unobstructed even during peak exertion.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/tour-consultation.webp",
        alt: "Athletic impact level and bite assessment at Goel Dental",
        caption: "01 · Impact Assessment",
      },
      {
        step: "Step 02",
        src: "/images/clinic/tour-digital-zone.webp",
        alt: "3D scan capture for precision athletic mouthguard",
        caption: "02 · Digital Arch Scan",
      },
      {
        step: "Step 03",
        src: "/images/clinic/invisalign-case.webp",
        alt: "German Erkoform 3D Motion multi-layer sports thermoforming",
        caption: "03 · Erkoform Lamination",
      },
      {
        step: "Step 04",
        src: "/images/clinic/dr-shikha-reception.webp",
        alt: "Airway trim and locked-in athletic fit check",
        caption: "04 · Breathing & Fit Check",
      },
    ],
  },
  pricing: {
    eyebrow: "CUSTOM THICKNESSES FOR EVERY SPORT",
    heading: "Sports Guard Protection Tiers at Goel Dental",
    intro: "Final thickness and exact transparent estimate are confirmed chairside after checking your teeth and braces:",
    tables: [
      {
        headers: ["Protection Level", "Recommended Sports", "Design", "Estimated Range"],
        rows: [
          ["Light / Youth Guard", "Basketball, cycling, skating, school athletics", "Single/dual cushioned medical foil", "Starting ₹3,000+"],
          ["Medium Impact Guard", "Cricket, football, hockey, squash, rugby", "Reinforced multi-layer Erkodent laminate", "Starting ₹4,500+"],
          ["Heavy Pro Combat Guard", "Boxing, MMA, Muay Thai, kickboxing", "Triple-layer guard with rigid shock shield", "Custom quoted in-clinic"],
        ],
      },
    ],
  },
  specialists: {
    eyebrow: "PROTECTIVE APPLIANCE SPECIALIST",
    heading: "Meet Your Occlusal & Appliance Specialist",
    cards: [
      {
        initials: "LG",
        name: "Dr. Loveleen Gupta",
        image: "/images/clinic/dr-loveleen-gupta.webp",
        imageAlt: "Dr. Loveleen Gupta Prosthodontist at Goel Dental Malviya Nagar",
        badge: "IN-HOUSE FULL-TIME · PROSTHODONTIST",
        title: "Dr. Loveleen Gupta — Prosthodontist & Occlusal Specialist",
        qualifications: "BDS, MDS (Prosthodontics & Crown/Bridge)",
        expertiseTitle: "Athletic Guard & Bite Calibration",
        expertise:
          "Combines bite calibration expertise with Goel Dental's in-house German Erkoform 3D Motion unit to design secure, shock-absorbing athletic mouthguards.",
        profileHref: "/about/team#dr-loveleen-gupta",
        profileLabel: "Know more about Dr. Loveleen Gupta",
      },
    ],
  },
  results: {
    eyebrow: "PATIENT FEEDBACK",
    heading: "Secure Fit Trusted by South Delhi Athletes & Parents",
    reviews: [
      {
        quote:
          "Clean clinic, helpful staff, and thorough dental guidance under one roof with quick in-house turnaround.",
        cite: `— Verified Goel Dental Patient · Malviya Nagar (4.8★ across ${GOOGLE_REVIEW_COUNT}+ Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "SPORTS DENTISTRY QUESTIONS",
    heading: "Custom Sports Mouthguard FAQs",
    items: [
      {
        question: "1. Can I breathe and drink water comfortably with a custom sports guard?",
        answer:
          "Yes—because it is trimmed strictly to tooth contours without touching the soft palate, breathing and speech stay noticeably clearer than bulky boil-and-bite guards.",
      },
      {
        question: "2. Can a sports guard be made for kids or athletes with braces?",
        answer:
          "Yes—we customize relief space around brackets and shifting teeth so orthodontic treatment continues unhindered while protecting teeth and lips.",
      },
    ],
  },
  related: {
    eyebrow: "RELATED PROTECTIVE & RETENTION APPLIANCES",
    heading: "Explore Other Custom Erkoform Appliances at Goel Dental",
    links: [
      { badge: "Grind Teeth at Night?", label: "Custom Night Guard (₹2,500+)", href: "/treatments/night-guard" },
      { badge: "Hold Straightened Teeth", label: "Same-Day Clear Teeth Retainer", href: "/treatments/teeth-retainers" },
      { badge: "Emergency Chip or Fall?", label: "Emergency Dental Care", href: "/emergency-dental-care" },
      { badge: "Quick Edge Repair", label: "Single-Visit Dental Bonding", href: "/treatments/dental-bonding" },
    ],
  },
  finalCta: {
    heading: "Stay protected in every match and spar with a precision-fitted sports guard.",
    bookLabel: "Book Fitting",
    note: "Custom Sports Mouthguard Fitting",
  },
};

export default function SportsGuardPage() {
  return <DedicatedTreatmentTemplate spec={SPORTS_GUARD_SPEC} />;
}

