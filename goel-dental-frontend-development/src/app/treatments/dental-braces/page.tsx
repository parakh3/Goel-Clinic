import type { Metadata } from "next";
import { DentalBracesContent } from "@/components/treatments/dental-braces-content";

export const metadata: Metadata = {
  title: {
    absolute: "Dental Braces Cost in Malviya Nagar, Delhi | Goel Dental",
  },
  description:
    "Straighten crooked or gapped teeth with Metal (₹35k+), Ceramic (₹45k+) & Lingual braces in Malviya Nagar, South Delhi. All-inclusive & part-payment plans.",
  alternates: { canonical: "/treatments/dental-braces" },
  openGraph: {
    title: "Dental Braces Cost in Malviya Nagar, Delhi | Goel Dental",
    description:
      "Straighten crooked or gapped teeth with Metal (₹35k+), Ceramic (₹45k+) & Lingual braces in Malviya Nagar, South Delhi. All-inclusive & part-payment plans.",
    url: "https://www.goeldentalcare.com/treatments/dental-braces",
  },
};

export default function DentalBracesPage() {
  return <DentalBracesContent />;
}

