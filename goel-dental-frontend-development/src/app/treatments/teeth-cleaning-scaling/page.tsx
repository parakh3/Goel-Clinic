import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { TEETH_CLEANING_SPEC } from "@/data/treatment-pages/ortho-hygiene-fillings";

export const metadata: Metadata = {
  title: {
    absolute: "Teeth Cleaning & Scaling Cost in South Delhi | Goel Dental",
  },
  description:
    "Remove plaque, tartar & stains with ultrasonic scaling and polishing in Malviya Nagar, South Delhi. Starts at ₹1,800. Check current offers & book online.",
  alternates: { canonical: "/treatments/teeth-cleaning-scaling" },
  openGraph: {
    title: "Teeth Cleaning & Scaling Cost in South Delhi | Goel Dental",
    description:
      "Remove plaque, tartar & stains with ultrasonic scaling and polishing in Malviya Nagar, South Delhi. Starts at ₹1,800. Check current offers & book online.",
    url: "https://www.goeldentalcare.com/treatments/teeth-cleaning-scaling",
  },
};

export default function TeethCleaningScalingPage() {
  return <DedicatedTreatmentTemplate spec={TEETH_CLEANING_SPEC} />;
}

