import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { WISDOM_EXTRACTION_SPEC } from "@/data/treatment-pages/endo-extractions";

export const metadata: Metadata = {
  title: {
    absolute: "Wisdom Tooth Extraction Cost in South Delhi | Goel Dental",
  },
  description:
    "Safe, minimally invasive wisdom & surgical tooth extraction in Malviya Nagar, South Delhi. In-house OPG X-ray & PRF healing support. Starts ₹2,500 onwards.",
  alternates: { canonical: "/treatments/wisdom-tooth-extraction" },
  openGraph: {
    title: "Wisdom Tooth Extraction Cost in South Delhi | Goel Dental",
    description:
      "Safe, minimally invasive wisdom & surgical tooth extraction in Malviya Nagar, South Delhi. In-house OPG X-ray & PRF healing support. Starts ₹2,500 onwards.",
    url: "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction",
  },
};

export default function WisdomToothExtractionPage() {
  return <DedicatedTreatmentTemplate spec={WISDOM_EXTRACTION_SPEC} />;
}

