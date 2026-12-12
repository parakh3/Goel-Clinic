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
    slug: "invisalign-clear-aligners",
    href: "/treatments/invisalign-clear-aligners",
    group: "Orthodontics",
    shortTitle: "Invisalign® & Clear Aligners",
    priceLabel: "₹80,000 onward",
    summary: "USA Invisalign® (₹90k–₹2.5L) & Indian Novoalign (₹80k–₹1.3L) aligners with Free 3D Smile Scan & EMI.",
  },
  {
    slug: "teeth-retainers",
    href: "/treatments/teeth-retainers",
    group: "Orthodontics",
    shortTitle: "Custom Teeth Retainers",
    priceLabel: "₹3,500 / arch",
    summary: "Same-day / 24-hr clear Erkoform 3D Motion retainers (₹3,500/arch, ₹6,500 both jaws), Hawley & fixed retainers.",
  },
  {
    slug: "teeth-cleaning-scaling",
    href: "/treatments/teeth-cleaning-scaling",
    group: "Preventive Care",
    shortTitle: "Teeth Cleaning & Scaling",
    priceLabel: "₹1,800 – ₹2,500",
    summary: "Piezo ultrasonic scaling & polishing (Code: GD-TSP — 10% Off 1 / 15% Off 2) and deep gum scaling.",
  },
  {
    slug: "night-guard",
    href: "/treatments/night-guard",
    group: "Preventive Care",
    shortTitle: "Custom Night Guard",
    priceLabel: "₹2,500 onward",
    summary: "24-hr German Erkoform 3D Motion Soft, Dual-Laminate & Hard occlusal splints for bruxism and TMJ care.",
  },
  {
    slug: "tooth-colored-fillings",
    href: "/treatments/tooth-colored-fillings",
    group: "Restorative Care",
    shortTitle: "Tooth-Colored Fillings",
    priceLabel: "₹1,200 onward",
    summary: "Minimally invasive 3M™ & Dentsply nano-hybrid composite & fluoride GIC cavity fillings in 30–45 mins.",
  },
  {
    slug: "inlays-and-onlays",
    href: "/treatments/inlays-and-onlays",
    group: "Restorative Care",
    shortTitle: "Dental Inlays & Onlays",
    priceLabel: "₹14,000 / tooth",
    summary: "Same-day CEREC Emax partial ceramic restorations saving weakened molars with a 7-year warranty.",
  },
  {
    slug: "root-canal-treatment",
    href: "/treatments/root-canal-treatment",
    group: "Restorative Care",
    shortTitle: "Root Canal Treatment",
    priceLabel: "₹3,500 onward",
    summary: "1–2 visit MDS Endodontic RCT (₹3,500–₹6,500), Re-RCT & Microscopic RCT with Same-Day CEREC Crown offer.",
  },
  {
    slug: "dental-crowns",
    href: "/treatments/dental-crowns",
    group: "Restorative Care",
    shortTitle: "Dental Crowns & Tooth Caps",
    priceLabel: "₹2,500 – ₹18,000",
    summary: "Same-day CEREC Emax (₹14k–₹18k), Lab 3M/Emax (₹12k–₹15k), PFM & Metal caps with up to 10-yr warranty.",
  },
  {
    slug: "dental-bridges",
    href: "/treatments/dental-bridges",
    group: "Restorative Care",
    shortTitle: "Dental Bridges",
    priceLabel: "₹2,500 / unit+",
    summary: "Non-surgical Metal (₹7.5k), PFM (₹17.55k), Zirconia (₹24k) & Same-Day CEREC (₹35.7k–₹45.9k / 3 units).",
  },
  {
    slug: "dental-implants",
    href: "/treatments/dental-implants",
    group: "Implants & Surgery",
    shortTitle: "Dental Implants",
    priceLabel: "₹17,000 onward",
    summary: "3D CBCT-guided Adin, Alpha Bio, Dentium, Osstem, Nobel & Straumann implants with CEREC crowns under one roof.",
  },
  {
    slug: "non-surgical-tooth-extraction",
    href: "/treatments/non-surgical-tooth-extraction",
    group: "Implants & Surgery",
    shortTitle: "Simple Tooth Extraction",
    priceLabel: "₹1,500 onward",
    summary: "Gentle atraumatic non-surgical tooth removal without incisions or stitches in 15–20 minutes.",
  },
  {
    slug: "wisdom-tooth-extraction",
    href: "/treatments/wisdom-tooth-extraction",
    group: "Implants & Surgery",
    shortTitle: "Wisdom Tooth Extraction",
    priceLabel: "₹2,500 onward",
    summary: "Same-day Digital OPG X-ray diagnosis & minimally invasive third-molar surgery with optional PRF healing.",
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
      searchPlaceholder="Search treatments, braces, RCT..."
      ariaLabel="Filter treatments by specialty"
    />
  );
}
