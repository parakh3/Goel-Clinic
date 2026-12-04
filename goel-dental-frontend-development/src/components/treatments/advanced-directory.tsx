import { ADVANCED_TREATMENTS } from "@/data/treatments";
import { DirectoryGrid, type DirectoryEntry } from "@/components/treatments/directory-grid";

const GROUPS = ["All", "Microscopic & Laser", "CAD/CAM & 3D", "Implants & Surgery"] as const;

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
