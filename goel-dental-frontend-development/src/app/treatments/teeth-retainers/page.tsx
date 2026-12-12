import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { TEETH_RETAINERS_SPEC } from "@/data/treatment-pages/ortho-hygiene-fillings";

export const metadata: Metadata = {
  title: {
    absolute: "Custom Teeth Retainer Cost in South Delhi | Goel Dental",
  },
  description:
    "Lost or need a new orthodontic retainer? Get precision clear removable retainers fabricated in-house on Erkoform 3D Motion in Malviya Nagar, South Delhi.",
  alternates: { canonical: "/treatments/teeth-retainers" },
  openGraph: {
    title: "Custom Teeth Retainer Cost in South Delhi | Goel Dental",
    description:
      "Lost or need a new orthodontic retainer? Get precision clear removable retainers fabricated in-house on Erkoform 3D Motion in Malviya Nagar, South Delhi.",
    url: "https://www.goeldentalcare.com/treatments/teeth-retainers",
  },
};

export default function TeethRetainersPage() {
  return <DedicatedTreatmentTemplate spec={TEETH_RETAINERS_SPEC} />;
}

