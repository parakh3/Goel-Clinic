import type { Metadata } from "next";
import { TeethWhiteningContent } from "@/components/treatments/teeth-whitening-content";

export const metadata: Metadata = {
  title: "Teeth Whitening Cost in Malviya Nagar, Delhi | Goel Dental",
  description: "Safe, dentist-supervised teeth whitening in Malviya Nagar, South Delhi. Compare Pola Office (₹6k), Philips Dash (₹8k) & Zoom (₹18k). Check combo offers.",
  alternates: { canonical: "/treatments/teeth-whitening" },
};

export default function TeethWhiteningPage() {
  return <TeethWhiteningContent />;
}
