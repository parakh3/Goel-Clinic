import type { Metadata } from "next";
import { KidsRootCanalContent } from "@/components/treatments/kids-root-canal-content";

export const metadata: Metadata = {
  title: {
    absolute: "Kids Root Canal Cost in Malviya Nagar, Delhi | Goel Dental",
  },
  description:
    "Save painful baby & young permanent teeth with Kids Root Canal (₹4,000) & 3M / Zirconia kids crowns by Dr. Shikha Goel (MDS Endodontist) in South Delhi.",
  alternates: { canonical: "/treatments/kids-root-canal-treatment" },
  openGraph: {
    title: "Kids Root Canal Cost in Malviya Nagar, Delhi | Goel Dental",
    description:
      "Save painful baby & young permanent teeth with Kids Root Canal (₹4,000) & 3M / Zirconia kids crowns by Dr. Shikha Goel (MDS Endodontist) in South Delhi.",
    url: "https://www.goeldentalcare.com/treatments/kids-root-canal-treatment",
  },
};

export default function KidsRootCanalTreatmentPage() {
  return <KidsRootCanalContent />;
}

