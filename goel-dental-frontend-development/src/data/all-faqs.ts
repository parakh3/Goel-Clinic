import {
  richContentToText,
  type DedicatedTreatmentSpec,
} from "@/components/treatments/dedicated-treatment-template";
import {
  INVISALIGN_SPEC,
  NIGHT_GUARD_SPEC,
  TEETH_CLEANING_SPEC,
  TEETH_RETAINERS_SPEC,
  TOOTH_COLORED_FILLINGS_SPEC,
} from "@/data/treatment-pages/ortho-hygiene-fillings";
import {
  NON_SURGICAL_EXTRACTION_SPEC,
  ROOT_CANAL_SPEC,
  WISDOM_EXTRACTION_SPEC,
} from "@/data/treatment-pages/endo-extractions";
import {
  DENTAL_BRIDGES_SPEC,
  DENTAL_CROWNS_SPEC,
  DENTAL_IMPLANTS_SPEC,
  INLAYS_ONLAYS_SPEC,
} from "@/data/treatment-pages/implants-restorative";
import {
  DENTURES_SPEC,
  GUM_DEPIGMENTATION_SPEC,
  POST_AND_CORE_SPEC,
  SPORTS_MOUTHGUARD_SPEC,
} from "@/data/treatment-pages/new-treatments";
import { ADVANCED_TOOTH_SAVING_PAGES } from "@/data/treatment-pages/advanced-tooth-saving";
import { ADVANCED_CEREC_PAGES } from "@/data/treatment-pages/advanced-cerec";
import { ADVANCED_TREATMENTS } from "@/data/treatments";

export interface FaqHubGroup {
  id: string;
  category:
    | "General & Preventive"
    | "Restorative & Root Canal"
    | "Cosmetic Dentistry"
    | "Implants, Bridges & Dentures"
    | "Orthodontics & Kids"
    | "Advanced Dentistry"
    | "Clinic & Appointments";
  title: string;
  href: string;
  items: { question: string; answer: string }[];
}

function specToGroup(
  spec: DedicatedTreatmentSpec,
  category: FaqHubGroup["category"],
  basePath: "/treatments/" | "/advanced-dentistry/" = "/treatments/"
): FaqHubGroup {
  return {
    id: spec.slug,
    category,
    title: spec.hero.breadcrumbLabel,
    href: `${basePath}${spec.slug}`,
    items: spec.faqs.items.map((item) => ({
      question: item.question.replace(/^\d+\.\s*/, ""),
      answer: typeof item.answer === "string" ? item.answer : richContentToText(item.answer),
    })),
  };
}

const BESPOKE_AND_CLINIC_FAQ_GROUPS: FaqHubGroup[] = [
  {
    id: "clinic-appointments",
    category: "Clinic & Appointments",
    title: "Appointments, Hours & Clinic Visits",
    href: "/contact",
    items: [
      {
        question: "What are Goel Dental's clinic timings and location?",
        answer:
          "We are open Saturday through Thursday, 9:30 AM to 8:00 PM (closed on Fridays; open on Sundays) at 14/185-186, Lower Ground Floor, Main Shivalik Road, Malviya Nagar, New Delhi – 110017.",
      },
      {
        question: "Do I need to pay any advance fee to book an appointment?",
        answer:
          "No advance payment is required. Submit our appointment or quick callback form and our desk confirms your preferred slot within 30 minutes during clinic hours.",
      },
      {
        question: "How does Goel Dental ensure sterilization and safety?",
        answer:
          "Every instrument goes through a QCI-certified 7-step sterilization workflow with Class-B vacuum autoclaves, individual sealed pouches, and chairside opening in front of every patient.",
      },
      {
        question: "Are EMI or staged payment plans available?",
        answer:
          "Yes—staged milestone payment plans and credit-card EMI options are available for braces, clear aligners, implants, and multi-unit smile makeovers.",
      },
    ],
  },
  {
    id: "teeth-whitening",
    category: "Cosmetic Dentistry",
    title: "Teeth Whitening",
    href: "/treatments/teeth-whitening",
    items: [
      {
        question: "How much does in-office teeth whitening cost in South Delhi?",
        answer:
          "Goel Dental offers three calibrated clinical systems: Pola Office (₹6,000), Philips Dash (₹8,000), and Philips Zoom! WhiteSpeed LED (₹18,000).",
      },
      {
        question: "Is professional teeth whitening safe for sensitive teeth?",
        answer:
          "Yes—teeth are examined first, gums are shielded with a light-cured resin barrier, and pH-balanced clinical gels lift stains without damaging healthy enamel.",
      },
    ],
  },
  {
    id: "dental-veneers",
    category: "Cosmetic Dentistry",
    title: "Porcelain Veneers",
    href: "/treatments/dental-veneers",
    items: [
      {
        question: "How much do porcelain and CAD/CAM veneers cost?",
        answer:
          "CAD/CAM Composite veneers are ₹8,000/tooth (5-year warranty), In-House CEREC Emax Porcelain veneers are ₹14,000/tooth (10-year warranty), and Lab-Fabricated Emax Press veneers are ₹18,000/tooth.",
      },
      {
        question: "Do veneers require grinding down natural teeth?",
        answer:
          "Minimal-prep protocols remove only an ultra-thin 0.3 mm to 0.5 mm front enamel layer while keeping the core of the natural tooth intact.",
      },
    ],
  },
  {
    id: "dental-bonding",
    category: "Cosmetic Dentistry",
    title: "Dental Bonding",
    href: "/treatments/dental-bonding",
    items: [
      {
        question: "What does cosmetic dental bonding fix and how much does it cost?",
        answer:
          "Chairside composite bonding (₹2,500 per tooth, 3-year warranty) closes small gaps, repairs chipped edges, and masks white enamel spots in a single 30–60 minute visit.",
      },
    ],
  },
  {
    id: "dental-braces",
    category: "Orthodontics & Kids",
    title: "Dental Braces",
    href: "/treatments/dental-braces",
    items: [
      {
        question: "What are the starting costs for Metal, Ceramic, and Lingual braces?",
        answer:
          "All-inclusive packages start at ₹35,000 for Metal braces, ₹45,000 for tooth-colored Ceramic braces, and ₹75,000 for hidden Lingual braces, with part-payment options.",
      },
      {
        question: "Are retainers included after braces treatment?",
        answer:
          "Yes—your braces package includes 1 set of custom clear retainers fabricated in-house on our German Erkoform 3D Motion machine.",
      },
    ],
  },
  {
    id: "kids-dentistry",
    category: "Orthodontics & Kids",
    title: "Kids Dentistry (Fillings, RCT & Orthodontics)",
    href: "/treatments/kids-fillings",
    items: [
      {
        question: "How much do kids tooth fillings and sealants cost?",
        answer:
          "Kids tooth fillings (fluoride GIC, composite, or colorful glitter compomer) cost ₹1,500–₹2,000 per tooth. Preventive pit & fissure sealants cost ₹2,500 per arch.",
      },
      {
        question: "Why should a cavity in a milk tooth be treated?",
        answer:
          "Milk teeth hold space for developing adult teeth until age 10–12. Treating baby-tooth decay prevents pain, infection to the underlying tooth bud, and future crowding.",
      },
      {
        question: "What is the best age for a child's first orthodontic checkup?",
        answer:
          "Orthodontists recommend an initial evaluation by age 7 while jawbones are still growing—allowing early interceptive guidance and Invisalign® First when needed.",
      },
    ],
  },
];

export function getAllWebsiteFaqGroups(): FaqHubGroup[] {
  const advancedDedicatedKeys = new Set([
    ...Object.keys(ADVANCED_TOOTH_SAVING_PAGES),
    ...Object.keys(ADVANCED_CEREC_PAGES),
  ]);

  const dedicatedTreatmentGroups: FaqHubGroup[] = [
    specToGroup(TEETH_CLEANING_SPEC, "General & Preventive"),
    specToGroup(TOOTH_COLORED_FILLINGS_SPEC, "General & Preventive"),
    specToGroup(NON_SURGICAL_EXTRACTION_SPEC, "General & Preventive"),
    specToGroup(WISDOM_EXTRACTION_SPEC, "General & Preventive"),
    specToGroup(NIGHT_GUARD_SPEC, "General & Preventive"),
    specToGroup(SPORTS_MOUTHGUARD_SPEC, "General & Preventive"),
    specToGroup(ROOT_CANAL_SPEC, "Restorative & Root Canal"),
    specToGroup(DENTAL_CROWNS_SPEC, "Restorative & Root Canal"),
    specToGroup(INLAYS_ONLAYS_SPEC, "Restorative & Root Canal"),
    specToGroup(POST_AND_CORE_SPEC, "Restorative & Root Canal"),
    specToGroup(GUM_DEPIGMENTATION_SPEC, "Cosmetic Dentistry"),
    specToGroup(DENTAL_IMPLANTS_SPEC, "Implants, Bridges & Dentures"),
    specToGroup(DENTAL_BRIDGES_SPEC, "Implants, Bridges & Dentures"),
    specToGroup(DENTURES_SPEC, "Implants, Bridges & Dentures"),
    specToGroup(INVISALIGN_SPEC, "Orthodontics & Kids"),
    specToGroup(TEETH_RETAINERS_SPEC, "Orthodontics & Kids"),
  ];

  const dedicatedAdvancedGroups: FaqHubGroup[] = [
    ...Object.values(ADVANCED_TOOTH_SAVING_PAGES).map((entry) =>
      specToGroup(entry.spec, "Advanced Dentistry", "/advanced-dentistry/")
    ),
    ...Object.values(ADVANCED_CEREC_PAGES).map((entry) =>
      specToGroup(entry.spec, "Advanced Dentistry", "/advanced-dentistry/")
    ),
  ];

  const remainingAdvancedGroups: FaqHubGroup[] = ADVANCED_TREATMENTS.filter(
    (item) => !advancedDedicatedKeys.has(item.slug) && item.faqs.length > 0
  ).map((item) => ({
    id: item.slug,
    category: "Advanced Dentistry",
    title: item.shortTitle,
    href: `/advanced-dentistry/${item.slug}`,
    items: item.faqs.map((faq) => ({
      question: faq.question.replace(/^\d+\.\s*/, ""),
      answer: faq.answer,
    })),
  }));

  return [
    ...BESPOKE_AND_CLINIC_FAQ_GROUPS.slice(0, 1),
    ...dedicatedTreatmentGroups,
    ...BESPOKE_AND_CLINIC_FAQ_GROUPS.slice(1),
    ...dedicatedAdvancedGroups,
    ...remainingAdvancedGroups,
  ];
}
