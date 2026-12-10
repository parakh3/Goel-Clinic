import type { Metadata } from "next";
import { DentalVeneersContent } from "@/components/treatments/dental-veneers-content";

export const metadata: Metadata = {
  title: {
    absolute: "Dental Veneers Cost in Malviya Nagar, Delhi | Goel Dental",
  },
  description:
    "Transform your smile in 1 day with CEREC Emax & CAD/CAM Composite veneers in Malviya Nagar, South Delhi. Starts ₹8,000/tooth. Check multi-veneer offers.",
  alternates: { canonical: "/treatments/dental-veneers" },
  openGraph: {
    title: "Dental Veneers Cost in Malviya Nagar, Delhi | Goel Dental",
    description:
      "Transform your smile in 1 day with CEREC Emax & CAD/CAM Composite veneers in Malviya Nagar, South Delhi. Starts ₹8,000/tooth. Check multi-veneer offers.",
    url: "https://www.goeldentalcare.com/treatments/dental-veneers",
  },
};

export default function DentalVeneersPage() {
  return <DentalVeneersContent />;
}

