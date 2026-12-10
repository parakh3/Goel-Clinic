import type { Metadata } from "next";
import { KidsFillingsContent } from "@/components/treatments/kids-fillings-content";

export const metadata: Metadata = {
  title: {
    absolute: "Kids Tooth Fillings Cost in Malviya Nagar, Delhi | Goel Dental",
  },
  description:
    "Gentle, tear-free kids tooth fillings (₹1,500–₹2,000) & pit and fissure sealants (₹2,500/arch) by Dr. Parvesh Bhardwaj (MDS Pedodontics) in South Delhi.",
  alternates: { canonical: "/treatments/kids-fillings" },
  openGraph: {
    title: "Kids Tooth Fillings Cost in Malviya Nagar, Delhi | Goel Dental",
    description:
      "Gentle, tear-free kids tooth fillings (₹1,500–₹2,000) & pit and fissure sealants (₹2,500/arch) by Dr. Parvesh Bhardwaj (MDS Pedodontics) in South Delhi.",
    url: "https://www.goeldentalcare.com/treatments/kids-fillings",
  },
};

export default function KidsFillingsPage() {
  return <KidsFillingsContent />;
}

