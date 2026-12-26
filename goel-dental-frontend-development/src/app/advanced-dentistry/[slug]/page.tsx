import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { TreatmentDetailView } from "@/components/treatments/treatment-detail-view";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { ADVANCED_TREATMENTS, getTreatmentBySlug } from "@/data/treatments";
import {
  ADVANCED_TOOTH_SAVING_PAGES,
  type DedicatedAdvancedPageEntry,
} from "@/data/treatment-pages/advanced-tooth-saving";
import { ADVANCED_CEREC_PAGES } from "@/data/treatment-pages/advanced-cerec";

const DEDICATED_ADVANCED_PAGES: Record<string, DedicatedAdvancedPageEntry> = {
  ...ADVANCED_TOOTH_SAVING_PAGES,
  ...ADVANCED_CEREC_PAGES,
};

export function generateStaticParams() {
  return ADVANCED_TREATMENTS.filter(
    (item) => item.slug !== "same-day-cad-cam-porcelain-ceramic-zirconia-veneer"
  ).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase();
  const dedicated = DEDICATED_ADVANCED_PAGES[normalizedSlug];
  if (dedicated) {
    return {
      title: { absolute: dedicated.metaTitle },
      description: dedicated.metaDescription,
      alternates: { canonical: `/advanced-dentistry/${normalizedSlug}` },
    };
  }

  const treatment = getTreatmentBySlug(normalizedSlug, "advanced");
  if (!treatment) return {};

  return {
    title: `${treatment.title} | Goel Dental`,
    description: treatment.summary,
    alternates: { canonical: `/advanced-dentistry/${treatment.slug}` },
  };
}

export default async function AdvancedTreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase();
  if (slug !== normalizedSlug) {
    permanentRedirect(`/advanced-dentistry/${normalizedSlug}`);
  }

  const dedicated = DEDICATED_ADVANCED_PAGES[normalizedSlug];
  if (dedicated) {
    return <DedicatedTreatmentTemplate spec={dedicated.spec} />;
  }

  const treatment = getTreatmentBySlug(normalizedSlug, "advanced");
  if (!treatment) notFound();

  return <TreatmentDetailView treatment={treatment} />;
}

