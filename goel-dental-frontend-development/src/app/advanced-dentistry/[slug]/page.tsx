import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TreatmentDetailView } from "@/components/treatments/treatment-detail-view";
import { ADVANCED_TREATMENTS, getTreatmentBySlug } from "@/data/treatments";

export function generateStaticParams() {
  return ADVANCED_TREATMENTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug, "advanced");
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
  const treatment = getTreatmentBySlug(slug, "advanced");
  if (!treatment) notFound();

  return <TreatmentDetailView treatment={treatment} />;
}

