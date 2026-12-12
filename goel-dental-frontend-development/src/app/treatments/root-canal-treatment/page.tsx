import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { ROOT_CANAL_SPEC } from "@/data/treatment-pages/endo-extractions";

export const metadata: Metadata = {
  title: {
    absolute: "Root Canal Treatment Cost in South Delhi | Goel Dental",
  },
  description:
    "Save infected teeth in 1–2 visits with MDS Endodontist Dr. Shikha Goel in Malviya Nagar, South Delhi. Sirona RVG, System-B & same-day CEREC crowns. Starts ₹3,500.",
  alternates: { canonical: "/treatments/root-canal-treatment" },
  openGraph: {
    title: "Root Canal Treatment Cost in South Delhi | Goel Dental",
    description:
      "Save infected teeth in 1–2 visits with MDS Endodontist Dr. Shikha Goel in Malviya Nagar, South Delhi. Sirona RVG, System-B & same-day CEREC crowns. Starts ₹3,500.",
    url: "https://www.goeldentalcare.com/treatments/root-canal-treatment",
  },
};

export default function RootCanalTreatmentPage() {
  return <DedicatedTreatmentTemplate spec={ROOT_CANAL_SPEC} />;
}

