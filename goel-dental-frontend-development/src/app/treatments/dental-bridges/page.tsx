import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { DENTAL_BRIDGES_SPEC } from "@/data/treatment-pages/implants-restorative";

export const metadata: Metadata = {
  title: {
    absolute: "Dental Bridge Cost in Malviya Nagar, Delhi | Goel Dental",
  },
  description:
    "Replace missing teeth without surgery using metal-free Zirconia, 3M & Emax dental bridges in Malviya Nagar, South Delhi. Starts ₹2,500/unit. Check 3-unit fees.",
  alternates: { canonical: "/treatments/dental-bridges" },
  openGraph: {
    title: "Dental Bridge Cost in Malviya Nagar, Delhi | Goel Dental",
    description:
      "Replace missing teeth without surgery using metal-free Zirconia, 3M & Emax dental bridges in Malviya Nagar, South Delhi. Starts ₹2,500/unit. Check 3-unit fees.",
    url: "https://www.goeldentalcare.com/treatments/dental-bridges",
  },
};

export default function DentalBridgesPage() {
  return <DedicatedTreatmentTemplate spec={DENTAL_BRIDGES_SPEC} />;
}

