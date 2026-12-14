import { ADVANCED_TREATMENTS } from "@/data/treatments";
import { DirectoryGrid, type DirectoryEntry } from "@/components/treatments/directory-grid";

const GROUPS = [
  "All",
  "Advanced Tooth Saving Procedures",
  "Chairside CEREC Same-Day Suite",
  "3D Digital Smile and Lab Suite",
  "Complex Full Arch & Surgical Implantology",
] as const;

export function AdvancedDirectory() {
  const items: DirectoryEntry[] = ADVANCED_TREATMENTS.map((t) => ({
    slug: t.slug,
    href: `/advanced-dentistry/${t.slug}`,
    group: t.group,
    shortTitle: t.shortTitle,
    priceLabel: t.priceLabel,
    summary: t.summary,
  }));

  return (
    <DirectoryGrid
      items={items}
      groups={GROUPS}
      searchPlaceholder="Search CEREC, microscopic, robotic..."
      ariaLabel="Filter advanced procedures"
    />
  );
}
