import type { Metadata } from "next";
import { KidsOrthodonticsContent } from "@/components/treatments/kids-orthodontics-content";

export const metadata: Metadata = {
  title: {
    absolute: "Kids Orthodontics & Early Aligners in South Delhi | Goel Dental",
  },
  description:
    "Guide your child's jaw growth early (Age 7+) with growth modification appliances & Invisalign® First by Dr. Prince Bedi (MDS Orthodontics) in South Delhi.",
  alternates: { canonical: "/treatments/kids-orthodontics" },
  openGraph: {
    title: "Kids Orthodontics & Early Aligners in South Delhi | Goel Dental",
    description:
      "Guide your child's jaw growth early (Age 7+) with growth modification appliances & Invisalign® First by Dr. Prince Bedi (MDS Orthodontics) in South Delhi.",
    url: "https://www.goeldentalcare.com/treatments/kids-orthodontics",
  },
};

export default function KidsOrthodonticsPage() {
  return <KidsOrthodonticsContent />;
}

