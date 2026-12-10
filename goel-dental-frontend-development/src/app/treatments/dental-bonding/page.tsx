import type { Metadata } from "next";
import { DentalBondingContent } from "@/components/treatments/dental-bonding-content";

export const metadata: Metadata = {
  title: {
    absolute: "Dental Bonding Cost in Malviya Nagar, Delhi | Goel Dental",
  },
  description:
    "Close front teeth gaps & repair chipped teeth in 1 visit with composite dental bonding by Dr. Shikha Goel in Malviya Nagar, South Delhi. ₹2,500/tooth.",
  alternates: { canonical: "/treatments/dental-bonding" },
  openGraph: {
    title: "Dental Bonding Cost in Malviya Nagar, Delhi | Goel Dental",
    description:
      "Close front teeth gaps & repair chipped teeth in 1 visit with composite dental bonding by Dr. Shikha Goel in Malviya Nagar, South Delhi. ₹2,500/tooth.",
    url: "https://www.goeldentalcare.com/treatments/dental-bonding",
  },
};

export default function DentalBondingPage() {
  return <DentalBondingContent />;
}

