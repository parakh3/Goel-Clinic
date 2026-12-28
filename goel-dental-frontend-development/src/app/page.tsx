import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: { absolute: "Dentist in Malviya Nagar, South Delhi | Goel Dental" },
  description:
    "Trusted dentist in Malviya Nagar, South Delhi near Saket, Hauz Khas & Green Park. Same-day appointments, painless root canals, dental implants, CEREC crowns, EMS GBT & Invisalign. 4.8★ (719+ Google Reviews).",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
