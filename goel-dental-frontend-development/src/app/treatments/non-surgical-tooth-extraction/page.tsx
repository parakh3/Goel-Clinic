import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { NON_SURGICAL_EXTRACTION_SPEC } from "@/data/treatment-pages/endo-extractions";

export const metadata: Metadata = {
  title: {
    absolute: "Simple Tooth Extraction Cost in South Delhi | Goel Dental",
  },
  description:
    "Gentle, non-surgical tooth extraction in Malviya Nagar, South Delhi by Dr. Shikha Goel. Completed in 15–20 mins with strict medical safety. Starts ₹1,500.",
  alternates: { canonical: "/treatments/non-surgical-tooth-extraction" },
  openGraph: {
    title: "Simple Tooth Extraction Cost in South Delhi | Goel Dental",
    description:
      "Gentle, non-surgical tooth extraction in Malviya Nagar, South Delhi by Dr. Shikha Goel. Completed in 15–20 mins with strict medical safety. Starts ₹1,500.",
    url: "https://www.goeldentalcare.com/treatments/non-surgical-tooth-extraction",
  },
};

export default function NonSurgicalToothExtractionPage() {
  return <DedicatedTreatmentTemplate spec={NON_SURGICAL_EXTRACTION_SPEC} />;
}

