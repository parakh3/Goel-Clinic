import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { GatedFeeSchedule } from "@/components/fees/gated-fee-schedule";

export const metadata: Metadata = {
  title: "2026 Dental Treatment Fees & Price List in South Delhi | Goel Dental",
  description:
    "Unlock Goel Dental's transparent 2026 published price list for consultations, EMS GBT cleaning, root canals, CEREC crowns, dental implants, Invisalign, veneers & teeth whitening.",
  alternates: { canonical: "/fees" },
};

export default function FeesPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "2026 Fee Guide" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> TRANSPARENT 2026 CLINIC PRICING
            </>
          }
          title="Published treatment fees—confirmed in writing before anything starts."
          lead="Review all diagnostic, restorative, cosmetic, orthodontic, and implant categories at Goel Dental Malviya Nagar, South Delhi."
        />

        <section className="section-pad">
          <div className="container">
            <GatedFeeSchedule />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
