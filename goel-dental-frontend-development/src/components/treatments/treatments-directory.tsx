import { STANDARD_TREATMENTS } from "@/data/treatments";
import { DirectoryGrid, type DirectoryEntry } from "@/components/treatments/directory-grid";

const EXTRA_CARDS: DirectoryEntry[] = [
  {
    slug: "general-dentistry",
    href: "/treatments/general-dentistry",
    group: "Preventive Care",
    shortTitle: "General Dentistry",
    priceLabel: "₹500 onward",
    summary: "Routine exams, digital RVG & OPG X-rays, cleanings, fillings, and preventive roadmaps.",
  },
  {
    slug: "teeth-whitening",
    href: "/treatments/teeth-whitening",
    group: "Cosmetic Dentistry",
    shortTitle: "Teeth Whitening",
    priceLabel: "₹6,000 – ₹18,000",
    summary: "Dentist-supervised Pola Office, Philips Dash & Zoom! WhiteSpeed LED whitening in 45–60 mins.",
  },
  {
    slug: "dental-bonding",
    href: "/treatments/dental-bonding",
    group: "Cosmetic Dentistry",
    shortTitle: "Dental Bonding",
    priceLabel: "₹2,500 / tooth",
    summary: "Single-visit biomimetic composite bonding for front gaps & chipped edges with a 3-year warranty.",
  },
  {
    slug: "dental-veneers",
    href: "/treatments/dental-veneers",
    group: "Cosmetic Dentistry",
    shortTitle: "Porcelain & CAD/CAM Veneers",
    priceLabel: "₹8,000 – ₹14,000 / tooth",
    summary: "Same-day CEREC Emax (₹14k), Lab Emax Press (₹12k) & CAD/CAM Composite (₹8k) veneers with 3D preview.",
  },
  {
    slug: "dental-braces",
    href: "/treatments/dental-braces",
    group: "Orthodontics",
    shortTitle: "Dental Braces",
    priceLabel: "₹35,000 onward",
    summary: "All-inclusive Metal (₹35k+), Tooth-Colored Ceramic (₹45k+) & Hidden Lingual (₹75k+) braces with part-payment plans.",
  },
  {
    slug: "kids-fillings",
    href: "/treatments/kids-fillings",
    group: "Kids Dentistry",
    shortTitle: "Kids Fillings & Sealants",
    priceLabel: "₹1,500 – ₹2,500",
    summary: "Gentle fluoride GIC, composite & colorful glitter kids fillings (₹1,500–₹2,000) and sealants (₹2,500/arch).",
  },
  {
    slug: "kids-root-canal-treatment",
    href: "/treatments/kids-root-canal-treatment",
    group: "Kids Dentistry",
    shortTitle: "Kids Root Canal Treatment",
    priceLabel: "₹4,000 onward",
    summary: "Gentle Pulpotomy/Pulpectomy (₹4,000), Apexogenesis (₹4,500), and protective 3M™ / Zirconia kids crowns.",
  },
  {
    slug: "kids-orthodontics",
    href: "/treatments/kids-orthodontics",
    group: "Kids Dentistry",
    shortTitle: "Kids Orthodontics",
    priceLabel: "Custom by case type",
    summary: "Age-7 jaw evaluations, growth modification appliances, space maintainers & Invisalign® First aligners.",
  },
];

const GROUPS = [
  "All",
  "Preventive Care",
  "Restorative Care",
  "Cosmetic Dentistry",
  "Orthodontics",
  "Implants & Surgery",
  "Kids Dentistry",
] as const;

export function TreatmentsDirectory() {
  const items: DirectoryEntry[] = [
    ...EXTRA_CARDS,
    ...STANDARD_TREATMENTS.map((t) => ({
      slug: t.slug,
      href: `/treatments/${t.slug}`,
      group: t.group,
      shortTitle: t.shortTitle,
      priceLabel: t.priceLabel,
      summary: t.summary,
    })),
  ];

  return (
    <DirectoryGrid
      items={items}
      groups={GROUPS}
      searchPlaceholder="Search whitening, root canal, implants..."
      ariaLabel="Filter treatments by specialty"
    />
  );
}
