import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { AllFaqsBrowser } from "@/components/resources/all-faqs-browser";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllWebsiteFaqGroups } from "@/data/all-faqs";

export const metadata: Metadata = {
  title: "All Dental FAQs | Costs, Recovery, Safety & Treatments | Goel Dental",
  description:
    "Search every dentist-reviewed FAQ from across Goel Dental—covering cleanings, fillings, root canals, implants, veneers, Invisalign, braces, dentures, kids care & 2026 costs.",
  alternates: { canonical: "/resources/faqs" },
};

export default function AllFaqsPage() {
  const groups = getAllWebsiteFaqGroups();
  const totalCount = groups.reduce((acc, g) => acc + g.items.length, 0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups
      .flatMap((g) => g.items)
      .slice(0, 60)
      .map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
  };

  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "All FAQs" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> DENTIST-REVIEWED KNOWLEDGE BASE
            </>
          }
          title={`All Dental FAQs in One Place (${totalCount}+)`}
          lead="Instant answers across preventive care, root canals, implants, veneers, clear aligners, dentures, kids dentistry, and 2026 fees in Malviya Nagar, South Delhi."
          image={{
            src: "/images/clinic/tour-consultation.webp",
            alt: "Dentist-reviewed FAQ hub at Goel Dental Malviya Nagar",
            badge: "Searchable · Filter by Category",
          }}
        />

        <section className="section-pad">
          <div className="container">
            <AllFaqsBrowser groups={groups} />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={faqSchema} />
    </>
  );
}
