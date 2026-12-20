import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { GUM_DEPIGMENTATION_SPEC } from "@/data/treatment-pages/new-treatments";

export const metadata: Metadata = {
  title: "Laser Gum Depigmentation in South Delhi | Goel Dental",
  description:
    "Lighten dark or black gums safely in 1 visit with stitch-free Laser Gum Depigmentation by Experienced Periodontist in Malviya Nagar, South Delhi.",
  alternates: { canonical: "/treatments/gum-depigmentation" },
};

export default function GumDepigmentationPage() {
  return <DedicatedTreatmentTemplate spec={GUM_DEPIGMENTATION_SPEC} />;
}
