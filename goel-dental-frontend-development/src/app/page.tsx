import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: "Goel Dental | Expert Dental Care & Advanced Dentistry in Malviya Nagar, South Delhi",
  description:
    "Goel Dental Care in Malviya Nagar & Kalkaji, South Delhi. Microscope root canals, CEREC same-day crowns, robotic dental implants, Invisalign & Philips Zoom! whitening. 4.8★ (719+ Reviews).",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
