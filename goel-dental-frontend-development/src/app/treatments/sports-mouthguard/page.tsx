import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { SPORTS_MOUTHGUARD_SPEC } from "@/data/treatment-pages/new-treatments";

export const metadata: Metadata = {
  title: "Custom Sports Mouthguard in South Delhi (in 24 Hr) | Goel Dental",
  description:
    "Protect teeth & braces during cricket, football, boxing & MMA with custom German Erkoform 3D Motion sports guards in Malviya Nagar, South Delhi. 24-hr delivery.",
  alternates: { canonical: "/treatments/sports-mouthguard" },
};

export default function SportsMouthguardPage() {
  return <DedicatedTreatmentTemplate spec={SPORTS_MOUTHGUARD_SPEC} />;
}
