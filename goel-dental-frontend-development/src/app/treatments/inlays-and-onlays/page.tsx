import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { INLAYS_ONLAYS_SPEC } from "@/data/treatment-pages/implants-restorative";

export const metadata: Metadata = {
  title: {
    absolute: "Dental Inlays & Onlays Cost in South Delhi | Goel Dental",
  },
  description:
    "Preserve weakened molars without unnecessary root canals or crowns using same-day CEREC Emax inlays & onlays in Malviya Nagar, South Delhi. ₹14,000. 7-yr warranty.",
  alternates: { canonical: "/treatments/inlays-and-onlays" },
  openGraph: {
    title: "Dental Inlays & Onlays Cost in South Delhi | Goel Dental",
    description:
      "Preserve weakened molars without unnecessary root canals or crowns using same-day CEREC Emax inlays & onlays in Malviya Nagar, South Delhi. ₹14,000. 7-yr warranty.",
    url: "https://www.goeldentalcare.com/treatments/inlays-and-onlays",
  },
};

export default function InlaysAndOnlaysPage() {
  return <DedicatedTreatmentTemplate spec={INLAYS_ONLAYS_SPEC} />;
}

