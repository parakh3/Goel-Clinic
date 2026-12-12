import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { TOOTH_COLORED_FILLINGS_SPEC } from "@/data/treatment-pages/ortho-hygiene-fillings";

export const metadata: Metadata = {
  title: {
    absolute: "Tooth-Colored Filling Cost in South Delhi | Goel Dental",
  },
  description:
    "Restore cavities & chipped teeth with 3M & Dentsply composite fillings by MDS specialist Dr. Shikha Goel in Malviya Nagar, South Delhi. Starts at ₹1,200.",
  alternates: { canonical: "/treatments/tooth-colored-fillings" },
  openGraph: {
    title: "Tooth-Colored Filling Cost in South Delhi | Goel Dental",
    description:
      "Restore cavities & chipped teeth with 3M & Dentsply composite fillings by MDS specialist Dr. Shikha Goel in Malviya Nagar, South Delhi. Starts at ₹1,200.",
    url: "https://www.goeldentalcare.com/treatments/tooth-colored-fillings",
  },
};

export default function ToothColoredFillingsPage() {
  return <DedicatedTreatmentTemplate spec={TOOTH_COLORED_FILLINGS_SPEC} />;
}

