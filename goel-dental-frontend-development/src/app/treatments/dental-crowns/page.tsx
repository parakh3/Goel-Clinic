import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { DENTAL_CROWNS_SPEC } from "@/data/treatment-pages/implants-restorative";

export const metadata: Metadata = {
  title: {
    absolute: "Dental Crown & Tooth Cap Price in South Delhi | Goel Dental",
  },
  description:
    "Get same-day CEREC Emax, 3M & Zirconia tooth caps in Malviya Nagar, South Delhi. Milled in 30 mins with a 10-year CAD/CAM warranty. Check 2026 cap prices.",
  alternates: { canonical: "/treatments/dental-crowns" },
  openGraph: {
    title: "Dental Crown & Tooth Cap Price in South Delhi | Goel Dental",
    description:
      "Get same-day CEREC Emax, 3M & Zirconia tooth caps in Malviya Nagar, South Delhi. Milled in 30 mins with a 10-year CAD/CAM warranty. Check 2026 cap prices.",
    url: "https://www.goeldentalcare.com/treatments/dental-crowns",
  },
};

export default function DentalCrownsPage() {
  return <DedicatedTreatmentTemplate spec={DENTAL_CROWNS_SPEC} />;
}

