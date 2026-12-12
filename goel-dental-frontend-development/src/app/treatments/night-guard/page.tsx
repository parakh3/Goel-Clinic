import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { NIGHT_GUARD_SPEC } from "@/data/treatment-pages/ortho-hygiene-fillings";

export const metadata: Metadata = {
  title: {
    absolute: "Custom Night Guard for Teeth Grinding Delhi | Goel Dental",
  },
  description:
    "Stop teeth grinding & jaw pain with an in-house custom night guard made on German Erkoform 3D Motion in Malviya Nagar, South Delhi. Multiple thicknesses. Book.",
  alternates: { canonical: "/treatments/night-guard" },
  openGraph: {
    title: "Custom Night Guard for Teeth Grinding Delhi | Goel Dental",
    description:
      "Stop teeth grinding & jaw pain with an in-house custom night guard made on German Erkoform 3D Motion in Malviya Nagar, South Delhi. Multiple thicknesses. Book.",
    url: "https://www.goeldentalcare.com/treatments/night-guard",
  },
};

export default function NightGuardPage() {
  return <DedicatedTreatmentTemplate spec={NIGHT_GUARD_SPEC} />;
}

