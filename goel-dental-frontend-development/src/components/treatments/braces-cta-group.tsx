"use client";

import { TreatmentCtaGroup } from "@/components/treatments/treatment-cta-group";

interface BracesCtaGroupProps {
  location: string;
  variant?: "hero" | "inline" | "dark";
}

export function BracesCtaGroup({ location, variant = "hero" }: BracesCtaGroupProps) {
  return (
    <TreatmentCtaGroup
      location={location}
      variant={variant}
      bookLabel="Book Braces Consultation"
      bookEvent="book_braces_consultation"
      category="dental_braces"
      concern="Aligners/Braces"
      note="Dental Braces Consultation"
      whatsappText="Hi Goel Dental, I would like to enquire about Dental Braces (Metal / Ceramic / Lingual) in Malviya Nagar."
    />
  );
}

