import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TreatmentDetailView } from "@/components/treatments/treatment-detail-view";
import { getTreatmentBySlug, STANDARD_TREATMENTS } from "@/data/treatments";

export function generateStaticParams() {
  return STANDARD_TREATMENTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug, "treatment");
  if (!treatment) return {};

  return {
    title: `${treatment.title} | Goel Dental`,
    description: treatment.summary,
    alternates: { canonical: `/treatments/${treatment.slug}` },
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug, "treatment");
  if (!treatment) notFound();

  return <TreatmentDetailView treatment={treatment} />;
}

