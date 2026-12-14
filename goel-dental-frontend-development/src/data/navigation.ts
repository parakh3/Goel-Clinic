import { ADVANCED_TREATMENTS, STANDARD_TREATMENTS } from "@/data/treatments";

export interface NavLinkItem {
  label: string;
  href: string;
  group?: string;
}

/**
 * Single Source of Truth for ALL navigation menus (Desktop Hover Dropdowns,
 * Mega Menus, Mobile Off-Canvas Drawer, and Footer) aligned with the Goel Dental
 * Web Structure spreadsheet.
 */
export const ABOUT_NAV_ITEMS: NavLinkItem[] = [
  { label: "About Goel Dental", href: "/about" },
  { label: "Team of Dentists", href: "/about/team" },
  { label: "Technology", href: "/about/technology" },
  { label: "Sterilization", href: "/about/sterilization" },
  { label: "Clinic Images / Tour", href: "/about/clinic-tour" },
  { label: "Credibility", href: "/about/credibility" },
];

export const TREATMENTS_NAV_ITEMS: NavLinkItem[] = [
  { label: "General Dentistry", href: "/treatments/general-dentistry", group: "Preventive Care" },
  { label: "Teeth Cleaning & Scaling", href: "/treatments/teeth-cleaning-scaling", group: "Preventive Care" },
  { label: "Custom Night Guard", href: "/treatments/night-guard", group: "Preventive Care" },
  { label: "Tooth-Colored Fillings", href: "/treatments/tooth-colored-fillings", group: "Restorative Care" },
  { label: "Dental Inlays & Onlays", href: "/treatments/inlays-and-onlays", group: "Restorative Care" },
  { label: "Root Canal Treatment", href: "/treatments/root-canal-treatment", group: "Restorative Care" },
  { label: "Dental Crowns & Tooth Caps", href: "/treatments/dental-crowns", group: "Restorative Care" },
  { label: "Dental Bridges", href: "/treatments/dental-bridges", group: "Restorative Care" },
  { label: "Teeth Whitening", href: "/treatments/teeth-whitening", group: "Cosmetic Dentistry" },
  { label: "Dental Bonding", href: "/treatments/dental-bonding", group: "Cosmetic Dentistry" },
  { label: "Porcelain Veneers", href: "/treatments/dental-veneers", group: "Cosmetic Dentistry" },
  { label: "Dental Braces", href: "/treatments/dental-braces", group: "Orthodontics" },
  { label: "Invisalign® & Clear Aligners", href: "/treatments/invisalign-clear-aligners", group: "Orthodontics" },
  { label: "Custom Teeth Retainers", href: "/treatments/teeth-retainers", group: "Orthodontics" },
  { label: "Dental Implants", href: "/treatments/dental-implants", group: "Implants & Surgery" },
  { label: "Simple Tooth Extraction", href: "/treatments/non-surgical-tooth-extraction", group: "Implants & Surgery" },
  { label: "Wisdom Tooth Extraction", href: "/treatments/wisdom-tooth-extraction", group: "Implants & Surgery" },
  { label: "Kids Fillings & Sealants", href: "/treatments/kids-fillings", group: "Kids Dentistry" },
  { label: "Kids Root Canal Treatment", href: "/treatments/kids-root-canal-treatment", group: "Kids Dentistry" },
  { label: "Kids Orthodontics", href: "/treatments/kids-orthodontics", group: "Kids Dentistry" },
  ...STANDARD_TREATMENTS.map((t) => ({
    label: t.shortTitle,
    href: `/treatments/${t.slug}`,
    group: t.group,
  })),
];

export const ADVANCED_NAV_ITEMS: NavLinkItem[] = ADVANCED_TREATMENTS.map((t) => ({
  label: t.shortTitle,
  href: `/advanced-dentistry/${t.slug}`,
  group: t.group,
}));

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

export const TOP_LEVEL_NAV = [
  { label: "Home", href: "/" },
  { label: "About Goel Dental", href: "/about", key: "about" as const },
  { label: "Treatments", href: "/treatments", key: "treatments" as const },
  { label: "Advanced Dentistry", href: "/advanced-dentistry", key: "advanced" as const },
  { label: "Emergency Dental Care", href: "/emergency-dental-care" },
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
  { label: "Kids Dentistry", href: "/treatments/kids-fillings" },
  { label: "Emergency Dental Care", href: "/emergency-dental-care" },
];

