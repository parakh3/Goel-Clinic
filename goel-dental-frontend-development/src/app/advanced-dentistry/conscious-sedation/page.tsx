import type { Metadata } from "next";
import {
  DedicatedTreatmentTemplate,
  type DedicatedTreatmentSpec,
} from "@/components/treatments/dedicated-treatment-template";

export const metadata: Metadata = {
  title: "Conscious Sedation (Nitrous Oxide) for Kids & Anxious Patients | Goel Dental Delhi",
  description:
    "Calm, safe Nitrous Oxide (laughing gas) conscious sedation for anxious children and dental-phobic adults at Goel Dental Malviya Nagar, South Delhi.",
  alternates: { canonical: "/advanced-dentistry/conscious-sedation" },
};

const CONSCIOUS_SEDATION_SPEC: DedicatedTreatmentSpec = {
  slug: "conscious-sedation",
  schema: {
    name: "Conscious Sedation & Nitrous Oxide Care in Malviya Nagar, South Delhi",
    description:
      "Safe, fast-clearing Nitrous Oxide inhalation conscious sedation paired with pediatric Tell-Show-Do dentistry at Goel Dental South Delhi.",
    procedureType: "Pediatric & Sedation Dentistry",
    performers: [
      { name: "Dr. Pravesh Bhardwaj", specialty: "Pedodontics & Preventive Dentistry" },
      { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" },
    ],
  },
  hero: {
    parentCrumb: { label: "Advanced Dentistry", href: "/advanced-dentistry" },
    breadcrumbLabel: "Conscious Sedation",
    eyebrow: "SAFE NITROUS OXIDE COMFORT · TEAR-FREE CARE",
    h1: "Conscious Sedation (Nitrous Oxide) in Malviya Nagar, South Delhi",
    lead: [
      "Help anxious children and dental-phobic adults relax completely—while staying awake, responsive, and breathing naturally on their own. Administered by ",
      { strong: "Dr. Pravesh Bhardwaj (MDS Pedodontics)" },
      " and our clinical team, ",
      { strong: "Nitrous Oxide ('laughing gas') inhalation sedation" },
      " wears off within 5 minutes of breathing pure oxygen.",
    ],
    heroImage: "/images/clinic/kids-checkup.webp",
    heroAlt: "Gentle Nitrous Oxide conscious sedation for kids and anxious dental patients at Goel Dental",
    heroBadge: "Nitrous Oxide Conscious Sedation · Fast Recovery",
    cta: {
      bookLabel: "Book Calm Consultation",
      bookEvent: "book_childs_visit",
      category: "conscious_sedation",
      concern: "Kids",
      note: "Nitrous Oxide Conscious Sedation Assessment",
      whatsappText: "Hi Goel Dental, I would like to learn about Conscious Sedation (Nitrous Oxide) for dental treatment.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · HOW NITROUS OXIDE HELPS",
    question: "What is dental conscious sedation, and is it safe for children?",
    answer: [
      "Conscious sedation uses a gentle, sweet-scented blend of ",
      { strong: "medical Nitrous Oxide and Oxygen" },
      " delivered via a tiny soft nose mask. Children remain ",
      { strong: "fully awake and relaxed without grogginess" },
      ", allowing painless fillings or kids root canals without fear or trauma.",
    ],
  },
  signs: {
    eyebrow: "FEAR-FREE DENTISTRY FOR KIDS & ADULTS",
    heading: "When Is Nitrous Oxide Conscious Sedation Helpful?",
    intro: "Scheduled alongside gentle Tell-Show-Do guidance, inhalation sedation is ideal when:",
    bullets: [
      {
        title: "Nervous or Young First-Time Children",
        text: "Removes chair fear and turns pediatric fillings, sealants, or pulpotomies into calm, positive visits.",
      },
      {
        title: "Strong Gag Reflex",
        text: "Calms sensitive gag triggers during X-rays, scans, or fillings.",
      },
      {
        title: "Past Painful Dental Experiences",
        text: "Reduces needle anxiety and helps adult patients complete multiple teeth smoothly in one visit.",
      },
      {
        title: "Faster Recovery Than General Anesthesia",
        text: "No hospital fasting or hours-long drowsiness; clears in minutes after pure oxygen flush.",
      },
    ],
  },
  steps: {
    eyebrow: "STEP-BY-STEP MONITORED RELAXATION",
    heading: "How Conscious Sedation Works During a Visit",
    intro: "Safety, continuous oxygen monitoring, and child-friendly pacing guide every sedation appointment:",
    items: [
      {
        num: "01",
        title: "Medical Review & Tell-Show-Do Intro",
        detail: "Dr. Pravesh checks nasal breathing and introduces the scented 'astronaut nose mask' in friendly play language.",
      },
      {
        num: "02",
        title: "Gentle Nitrous-Oxygen Titration",
        detail: "Calibrated flow of oxygen followed by light nitrous oxide eases anxiety within 3 to 5 minutes.",
      },
      {
        num: "03",
        title: "Calm Treatment Completion",
        detail: "With warm, numb comfort, fillings, kids RCTs, or extractions are finished peacefully while vital signs are monitored.",
      },
      {
        num: "04",
        title: "5-Minute Pure Oxygen Flush",
        detail: "We switch back to 100% oxygen before finishing, so children walk out alert, smiling, and back to normal activities.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/kids-checkup.webp",
        alt: "Child-paced Tell-Show-Do introduction before dental visit",
        caption: "01 · Tell-Show-Do Intro",
      },
      {
        step: "Step 02",
        src: "/images/clinic/tour-consultation.webp",
        alt: "Gentle calibrated oxygen and nitrous oxide titration mask",
        caption: "02 · Gentle Relaxation",
      },
      {
        step: "Step 03",
        src: "/images/clinic/tour-operatories.webp",
        alt: "Calm tear-free pediatric dental filling under continuous monitoring",
        caption: "03 · Tear-Free Care",
      },
      {
        step: "Step 04",
        src: "/images/clinic/dr-shikha-reception.webp",
        alt: "Happy child after fast 5-minute pure oxygen recovery",
        caption: "04 · Fast 5-Min Recovery",
      },
    ],
  },
  pricing: {
    eyebrow: "TRANSPARENT APPOINTMENT PLANNING",
    heading: "Preparing for a Conscious Sedation Appointment",
    intro: "Nitrous Oxide sedation is scheduled in advance by appointment so our pediatric specialist team can dedicate unhurried chair time:",
    tables: [
      {
        headers: ["Care Pathway", "Best Suited For", "Recovery Profile"],
        rows: [
          ["Tell-Show-Do + Topical Comfort", "Curious, mildly hesitant first-time kids", "Immediate return to school/play"],
          ["Nitrous Oxide Conscious Sedation", "Anxious children, strong gag reflex, or multi-tooth visits", "Clears in 5 minutes via 100% oxygen"],
          ["OT Care Under General Anesthesia (Complex Cases)", "Extensive multi-quadrant decay in very young toddlers", "Coordinated medical protocol when indicated"],
        ],
      },
    ],
  },
  specialists: {
    eyebrow: "PEDIATRIC & SEDATION TEAM",
    heading: "Meet Your Pediatric Comfort Specialists",
    cards: [
      {
        initials: "PB",
        name: "Dr. Pravesh Bhardwaj",
        image: "/images/clinic/dr-pravesh-bhardwaj.webp",
        imageAlt: "Dr. Pravesh Bhardwaj MDS Pedodontist at Goel Dental Malviya Nagar",
        badge: "CONSULTANT PEDIATRIC DENTIST",
        title: "Dr. Pravesh Bhardwaj — MDS Pedodontics & Preventive Dentistry",
        qualifications: "BDS, MDS (Pedodontics)",
        registration: "A-13171",
        expertiseTitle: "Tear-Free Sedation Dentistry",
        expertise:
          "Leads pediatric fillings, kids root canals, Tell-Show-Do behavioral guidance, and Nitrous Oxide conscious sedation at Goel Dental.",
        profileHref: "/about/team#dr-parvesh-bhardwaj",
        profileLabel: "Know more about Dr. Pravesh Bhardwaj",
      },
    ],
  },
  results: {
    eyebrow: "PARENT TRUST",
    heading: "Tear-Free Visits Trusted by South Delhi Families",
    reviews: [
      {
        quote:
          "My son is currently undergoing treatment for teeth alignment with Dr. Shikha Goel, and I couldn't be more satisfied with the care he's receiving.",
        cite: "— Richa Hora, South Delhi (★★★★★) · Verified Google Review",
      },
    ],
  },
  faqs: {
    eyebrow: "PARENT & PATIENT QUESTIONS",
    heading: "Conscious Sedation FAQs",
    items: [
      {
        question: "1. Does Nitrous Oxide put my child to sleep?",
        answer:
          "No—conscious sedation keeps your child awake, breathing independently, and able to answer questions while deeply calm and relaxed.",
      },
      {
        question: "2. How quickly do the relaxing effects wear off?",
        answer:
          "Effects fade within 5 minutes of breathing pure oxygen at the end of treatment, leaving no hangover drowsiness.",
      },
    ],
  },
  related: {
    eyebrow: "CHILDREN'S DENTISTRY AT GOEL DENTAL",
    heading: "Explore Related Tear-Free Pediatric Care",
    links: [
      { badge: "Gentle Cavity Protection", label: "Kids Tooth Fillings & Sealants", href: "/treatments/kids-fillings" },
      { badge: "Saving Deep Baby Teeth", label: "Kids Root Canal Treatment", href: "/treatments/kids-root-canal-treatment" },
      { badge: "Age-7 Jaw Guidance", label: "Kids Orthodontics & Invisalign First", href: "/treatments/kids-orthodontics" },
      { badge: "Zero-Pain Biofilm Hygiene", label: "EMS GBT Airflow Cleaning", href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning" },
    ],
  },
  finalCta: {
    heading: "Help your child experience calm, positive dental visits from day one.",
    bookLabel: "Book Child's Visit",
    note: "Kids Conscious Sedation Consultation",
  },
};

export default function ConsciousSedationPage() {
  return <DedicatedTreatmentTemplate spec={CONSCIOUS_SEDATION_SPEC} />;
}

