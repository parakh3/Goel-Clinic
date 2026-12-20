import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { POST_AND_CORE_SPEC } from "@/data/treatment-pages/new-treatments";

export const metadata: Metadata = {
  title: "Dental Post & Core (Teeth Pin) Cost in Delhi | Goel Dental",
  description:
    "Save broken root-canal teeth from extraction with Fiber, Metal & Custom Cast Post and Core buildup in Malviya Nagar, South Delhi. Starts ₹2,500 – ₹5,000.",
  alternates: { canonical: "/treatments/post-and-core" },
};

export default function PostAndCorePage() {
  return <DedicatedTreatmentTemplate spec={POST_AND_CORE_SPEC} />;
}
