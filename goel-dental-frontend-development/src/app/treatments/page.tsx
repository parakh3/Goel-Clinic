import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { TreatmentsDirectory } from "@/components/treatments/treatments-directory";
import { ClinicCtaBanner } from "@/components/ui/clinic-cta-banner";

export const metadata: Metadata = {
  title: "All Dental Treatments | Goel Dental Malviya Nagar, South Delhi",
  description:
    "Explore all 22+ dental treatments at Goel Dental: teeth cleaning, fillings, root canals, crowns, dental implants, Invisalign, Made in India aligners, braces, veneers, kids dentistry & teeth whitening.",
  alternates: { canonical: "/treatments" },
};

export default function TreatmentsListingPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Treatments" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> COMPLETE DENTAL CARE DIRECTORY
            </>
          }
          title="Every treatment explained clearly, with published 2026 fees."
          lead="Filter by clinical specialty or search below to review procedures, specialist leads, and upfront pricing—or explore our Advanced Dentistry studio."
          actions={
            <>
              <Link href="/advanced-dentistry" className="button button-primary">
                Explore Advanced Dentistry
              </Link>
              <Link href="/fees" className="button button-outline">
                View 2026 Fee Guide
              </Link>
            </>
          }
        />

        <section className="section-pad">
          <div className="container">
            <TreatmentsDirectory />
          </div>
        </section>

        <ClinicCtaBanner
          eyebrow="NOT SURE WHICH TREATMENT FITS?"
          heading="Start with a specialist exam and written treatment roadmap."
          secondaryLabel="View Full 2026 Fee Guide"
          secondaryHref="/fees"
        />
      </main>
      <SiteFooter />
    </>
  );
}
