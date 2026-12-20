import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: "Goel Dental | Expert Dental Care & Advanced Dentistry in Malviya Nagar, South Delhi",
  description:
    "Goel Dental Care in Malviya Nagar, South Delhi. Dental microscope root canals, CEREC same-day crowns, dental lasers, Erkoform lab appliances, Invisalign & Philips Zoom! whitening. 4.8★ (719+ Reviews).",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
