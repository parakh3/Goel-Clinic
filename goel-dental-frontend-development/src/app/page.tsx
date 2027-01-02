import type { Metadata } from "next";
import { GOOGLE_REVIEW_COUNT } from "@/data/clinic";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: { absolute: "Dentist & Dental Clinic Near Malviya Nagar, South Delhi | Goel Dental" },
  description:
    `Looking for a trusted dentist or dental clinic near Malviya Nagar, South Delhi? Main Shivalik Rd near Saket & Hauz Khas. Same-day slots, painless root canals, implants & CEREC crowns. 4.8★ (${GOOGLE_REVIEW_COUNT}+ Google Reviews).`,
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
