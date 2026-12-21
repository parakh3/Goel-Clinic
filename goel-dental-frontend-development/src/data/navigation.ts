import { ADVANCED_TREATMENTS } from "@/data/treatments";

export interface NavLinkItem {
  label: string;
  href: string;
  group?: string;
  keywords?: string;
  kind?: "treatment" | "advanced";
}

export interface NavGroup {
  title: string;
  shortTitle?: string;
  accent: string;
  bg: string;
  border: string;
  items: NavLinkItem[];
}

/**
 * Single Source of Truth for ALL navigation menus (Desktop Hover Dropdowns,
 * Mega Menus, Mobile Off-Canvas Drawer, Instant Menu Search, and Footer).
 */
export const ABOUT_NAV_ITEMS: NavLinkItem[] = [
  { label: "About Goel Dental", href: "/about" },
  { label: "Team of Dentists", href: "/about/team" },
  { label: "Technology", href: "/about/technology" },
  { label: "Sterilization", href: "/about/sterilization" },
  { label: "Clinic Images / Tour", href: "/about/clinic-tour" },
  { label: "Credibility", href: "/about/credibility" },
];

export const TREATMENT_NAV_GROUPS: NavGroup[] = [
  {
    title: "General & Preventive",
    shortTitle: "General & Preventive",
    accent: "#127c42",
    bg: "#f0faf4",
    border: "#bce3cb",
    items: [
      {
        label: "Teeth Cleaning & Scaling",
        href: "/treatments/teeth-cleaning-scaling",
        group: "General & Preventive",
        keywords: "scaling polishing tartar cleaning hygiene dant safai",
        kind: "treatment",
      },
      {
        label: "Tooth-Colored Fillings",
        href: "/treatments/tooth-colored-fillings",
        group: "General & Preventive",
        keywords: "cavity filling composite gic white filling",
        kind: "treatment",
      },
      {
        label: "Simple Tooth Extraction",
        href: "/treatments/non-surgical-tooth-extraction",
        group: "General & Preventive",
        keywords: "removal pull tooth extraction simple non surgical",
        kind: "treatment",
      },
      {
        label: "Surgical / Wisdom Tooth Extraction",
        href: "/treatments/wisdom-tooth-extraction",
        group: "General & Preventive",
        keywords: "wisdom akal daad impacted surgical removal third molar",
        kind: "treatment",
      },
      {
        label: "Custom Night Guard",
        href: "/treatments/night-guard",
        group: "General & Preventive",
        keywords: "bruxism grinding clenching tmj splint erkoform",
        kind: "treatment",
      },
      {
        label: "Custom Sports Guard",
        href: "/treatments/sports-mouthguard",
        group: "General & Preventive",
        keywords: "mouthguard athletic cricket boxing mma football braces erkoform",
        kind: "treatment",
      },
    ],
  },
  {
    title: "Restorative & Root Canal",
    shortTitle: "Restorative & RCT",
    accent: "#9b5e00",
    bg: "#fef9eb",
    border: "#edd89d",
    items: [
      {
        label: "Root Canal Treatment",
        href: "/treatments/root-canal-treatment",
        group: "Restorative & Root Canal",
        keywords: "rct endodontics nerve pain infected tooth",
        kind: "treatment",
      },
      {
        label: "Dental Crowns & Tooth Caps",
        href: "/treatments/dental-crowns",
        group: "Restorative & Root Canal",
        keywords: "cap crown zirconia emax pfm cerec ceramic",
        kind: "treatment",
      },
      {
        label: "Dental Inlays & Onlays",
        href: "/treatments/inlays-and-onlays",
        group: "Restorative & Root Canal",
        keywords: "partial crown cerec emax molar cavity ceramic",
        kind: "treatment",
      },
      {
        label: "Post and Core Treatment",
        href: "/treatments/post-and-core",
        group: "Restorative & Root Canal",
        keywords: "teeth pin buildup fiber post broken root canal tooth",
        kind: "treatment",
      },
    ],
  },
  {
    title: "Cosmetic Dentistry",
    shortTitle: "Cosmetic",
    accent: "#a83c17",
    bg: "#fff5ef",
    border: "#f0cbb6",
    items: [
      {
        label: "Teeth Whitening",
        href: "/treatments/teeth-whitening",
        group: "Cosmetic Dentistry",
        keywords: "bleaching zoom dash pola bright yellow stains",
        kind: "treatment",
      },
      {
        label: "Porcelain Veneers",
        href: "/treatments/dental-veneers",
        group: "Cosmetic Dentistry",
        keywords: "emax laminates smile makeover front teeth",
        kind: "treatment",
      },
      {
        label: "Dental Bonding",
        href: "/treatments/dental-bonding",
        group: "Cosmetic Dentistry",
        keywords: "composite gap closure chipped tooth edge",
        kind: "treatment",
      },
      {
        label: "Laser Gum Depigmentation",
        href: "/treatments/gum-depigmentation",
        group: "Cosmetic Dentistry",
        keywords: "dark black gums lightening pink gums laser bleaching",
        kind: "treatment",
      },
    ],
  },
  {
    title: "Implants, Bridges & Dentures",
    shortTitle: "Implants & Bridges",
    accent: "#155091",
    bg: "#eef5fc",
    border: "#c2daf2",
    items: [
      {
        label: "Dental Implants",
        href: "/treatments/dental-implants",
        group: "Implants, Bridges & Dentures",
        keywords: "missing tooth osstem straumann nobel titanium cbct",
        kind: "treatment",
      },
      {
        label: "Dental Bridges",
        href: "/treatments/dental-bridges",
        group: "Implants, Bridges & Dentures",
        keywords: "fixed tooth replacement zirconia pfm 3 unit",
        kind: "treatment",
      },
      {
        label: "Dentures",
        href: "/treatments/dentures",
        group: "Implants, Bridges & Dentures",
        keywords: "complete flexible partial cast bps removable teeth",
        kind: "treatment",
      },
    ],
  },
  {
    title: "Orthodontics & Kids Dentistry",
    shortTitle: "Ortho & Kids",
    accent: "#5d3587",
    bg: "#f6f2fb",
    border: "#d9cbf0",
    items: [
      {
        label: "Invisalign® & Clear Aligners",
        href: "/treatments/invisalign-clear-aligners",
        group: "Orthodontics & Kids Dentistry",
        keywords: "clear trays invisible novoalign made in india aligners",
        kind: "treatment",
      },
      {
        label: "Dental Braces",
        href: "/treatments/dental-braces",
        group: "Orthodontics & Kids Dentistry",
        keywords: "metal ceramic lingual brackets crooked teeth",
        kind: "treatment",
      },
      {
        label: "Custom Teeth Retainers",
        href: "/treatments/teeth-retainers",
        group: "Orthodontics & Kids Dentistry",
        keywords: "erkoform hawley fixed bonded retainer post braces",
        kind: "treatment",
      },
      {
        label: "Kids Fillings & Sealants",
        href: "/treatments/kids-fillings",
        group: "Orthodontics & Kids Dentistry",
        keywords: "pediatric child milk tooth glitter gic pit fissure sealant",
        kind: "treatment",
      },
      {
        label: "Kids Root Canal Treatment",
        href: "/treatments/kids-root-canal-treatment",
        group: "Orthodontics & Kids Dentistry",
        keywords: "pulpectomy pulpotomy baby tooth nerve crown pediatric",
        kind: "treatment",
      },
      {
        label: "Kids Orthodontics",
        href: "/treatments/kids-orthodontics",
        group: "Orthodontics & Kids Dentistry",
        keywords: "age 7 interceptive jaw growth invisalign first space maintainer",
        kind: "treatment",
      },
    ],
  },
];

export const TREATMENTS_NAV_ITEMS: NavLinkItem[] = TREATMENT_NAV_GROUPS.flatMap(
  (group) => group.items
);

export const ADVANCED_NAV_ITEMS: NavLinkItem[] = ADVANCED_TREATMENTS.map((t) => ({
  label: t.shortTitle,
  href: `/advanced-dentistry/${t.slug}`,
  group: t.group,
  keywords: `${t.title} ${t.summary}`.toLowerCase(),
  kind: "advanced",
}));

export const MENU_SEARCHABLE_ITEMS: NavLinkItem[] = [
  ...TREATMENTS_NAV_ITEMS,
  ...ADVANCED_NAV_ITEMS,
];

export const ADVANCED_GROUP_ORDER = [
  {
    title: "Advanced Tooth Saving Procedures",
    accent: "#127c42",
    bg: "#f0faf4",
    border: "#bce3cb",
  },
  {
    title: "Chairside CEREC Same-Day Suite",
    accent: "#9b5e00",
    bg: "#fef9eb",
    border: "#edd89d",
  },
  {
    title: "3D Digital Smile and Lab Suite",
    accent: "#2d6a3e",
    bg: "#f3f9f0",
    border: "#cae1c1",
  },
  {
    title: "Complex Full Arch & Surgical Implantology",
    accent: "#155091",
    bg: "#eef5fc",
    border: "#c2daf2",
  },
] as const;

export const ADVANCED_NAV_GROUPS = ADVANCED_GROUP_ORDER.map((grp) => ({
  ...grp,
  items: ADVANCED_NAV_ITEMS.filter((item) => item.group === grp.title),
}));

export const RESOURCES_NAV_ITEMS: NavLinkItem[] = [
  {
    label: "All FAQs Hub",
    href: "/resources/faqs",
    keywords: "questions answers faq cost recovery pricing safety",
  },
  {
    label: "Quick Callback Form",
    href: "/resources/forms#quick-call",
    keywords: "quick call callback 30 mins phone form",
  },
  {
    label: "Contact Us Form",
    href: "/resources/forms#contact-form",
    keywords: "contact enquiry message email form",
  },
  {
    label: "Book Appointment Form",
    href: "/resources/forms#appointment",
    keywords: "schedule visit slot booking appointment form",
  },
  {
    label: "2026 Fee Estimator",
    href: "/#fee-estimator",
    keywords: "calculator cost estimate quote price",
  },
  {
    label: "2026 Fee Guide",
    href: "/fees",
    keywords: "cost pricing fee list rates",
  },
  {
    label: "Emergency Dental Care",
    href: "/emergency-dental-care",
    keywords: "urgent pain swelling broken tooth",
  },
];

export const TOP_LEVEL_NAV = [
  { label: "Home", href: "/" },
  { label: "About Goel Dental", href: "/about", key: "about" as const },
  { label: "Treatments", href: "/treatments", key: "treatments" as const },
  { label: "Advanced Dentistry", href: "/advanced-dentistry", key: "advanced" as const },
  { label: "Resources", href: "/resources", key: "resources" as const },
  { label: "International Patients", href: "/international-patients" },
  { label: "Gallery", href: "/gallery" },
];

export const FOOTER_EXPLORE_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About Goel Dental", href: "/about" },
  { label: "Team of Dentists", href: "/about/team" },
  { label: "Clinic Technology", href: "/about/technology" },
  { label: "7-Step Sterilization", href: "/about/sterilization" },
  { label: "Before & After Gallery", href: "/gallery" },
  { label: "Credibility & Reviews", href: "/about/credibility" },
  { label: "All FAQs Hub", href: "/resources/faqs" },
  { label: "All Forms & Call Back", href: "/resources/forms" },
  { label: "International Patients", href: "/international-patients" },
  { label: "2026 Fee Guide", href: "/fees" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_POPULAR_LINKS: NavLinkItem[] = [
  { label: "Teeth Cleaning & EMS GBT", href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning" },
  { label: "Teeth Whitening", href: "/treatments/teeth-whitening" },
  { label: "Microscopic Root Canal", href: "/advanced-dentistry/microscopic-root-canal" },
  { label: "Same-Day CEREC Crowns", href: "/advanced-dentistry/same-day-cad-cam-crown" },
  { label: "Dental Implants", href: "/treatments/dental-implants" },
  { label: "Porcelain Veneers", href: "/treatments/dental-veneers" },
  { label: "Invisalign & Clear Aligners", href: "/treatments/invisalign-clear-aligners" },
  { label: "Dental Braces", href: "/treatments/dental-braces" },
  { label: "Custom Sports Guard", href: "/treatments/sports-mouthguard" },
  { label: "Laser Gum Depigmentation", href: "/treatments/gum-depigmentation" },
];
