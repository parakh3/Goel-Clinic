import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { DENTAL_IMPLANTS_SPEC } from "@/data/treatment-pages/implants-restorative";

export const metadata: Metadata = {
  title: {
    absolute: "Dental Implants Cost in Malviya Nagar, Delhi | Goel Dental",
  },
  description:
    "Restore missing teeth with 3D CBCT-guided Osstem, Nobel & Straumann implants by Dr. Shikha Goel in Malviya Nagar, South Delhi. Starts ₹17,000. Check fees.",
  alternates: { canonical: "/treatments/dental-implants" },
  openGraph: {
    title: "Dental Implants Cost in Malviya Nagar, Delhi | Goel Dental",
    description:
      "Restore missing teeth with 3D CBCT-guided Osstem, Nobel & Straumann implants by Dr. Shikha Goel in Malviya Nagar, South Delhi. Starts ₹17,000. Check fees.",
    url: "https://www.goeldentalcare.com/treatments/dental-implants",
  },
};

export default function DentalImplantsPage() {
  return <DedicatedTreatmentTemplate spec={DENTAL_IMPLANTS_SPEC} />;
}

