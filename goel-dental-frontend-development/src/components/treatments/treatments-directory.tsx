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
