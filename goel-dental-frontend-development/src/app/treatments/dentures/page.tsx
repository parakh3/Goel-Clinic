import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { DENTURES_SPEC } from "@/data/treatment-pages/new-treatments";

export const metadata: Metadata = {
  title: "Complete & Flexible Dentures in South Delhi | Goel Dental",
  description:
    "Restore comfortable chewing & a natural smile with Complete, Flexible & Cast Partial Dentures by MDS Prosthodontist Dr. Loveleen Gupta in South Delhi.",
  alternates: { canonical: "/treatments/dentures" },
};

export default function DenturesPage() {
  return <DedicatedTreatmentTemplate spec={DENTURES_SPEC} />;
}
