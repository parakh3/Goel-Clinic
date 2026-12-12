import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { INVISALIGN_SPEC } from "@/data/treatment-pages/ortho-hygiene-fillings";

export const metadata: Metadata = {
  title: {
    absolute: "Invisalign & Clear Aligners Cost South Delhi | Goel Dental",
  },
  description:
    "Straighten teeth discreetly with Invisalign® & Novoalign clear aligners in Malviya Nagar, South Delhi. Free 3D smile preview & EMI. Starts ₹80,000 onwards.",
  alternates: { canonical: "/treatments/invisalign-clear-aligners" },
  openGraph: {
    title: "Invisalign & Clear Aligners Cost South Delhi | Goel Dental",
    description:
      "Straighten teeth discreetly with Invisalign® & Novoalign clear aligners in Malviya Nagar, South Delhi. Free 3D smile preview & EMI. Starts ₹80,000 onwards.",
    url: "https://www.goeldentalcare.com/treatments/invisalign-clear-aligners",
  },
};

export default function InvisalignClearAlignersPage() {
  return <DedicatedTreatmentTemplate spec={INVISALIGN_SPEC} />;
}

