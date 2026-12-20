import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ClipboardList, FileQuestion, PhoneCall, ShieldAlert } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { getAllWebsiteFaqGroups } from "@/data/all-faqs";

export const metadata: Metadata = {
  title: "Patient Resources | All FAQs, Forms & Fee Guide | Goel Dental",
  description:
    "Access every Goel Dental FAQ in one searchable hub, all appointment & callback forms, the 2026 fee guide, and emergency care guidance in Malviya Nagar, South Delhi.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  const faqGroups = getAllWebsiteFaqGroups();
  const totalFaqs = faqGroups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> PATIENT RESOURCES HUB
            </>
          }
          title="Everything you need before your visit—in one place."
          lead="Browse all dentist-reviewed FAQs from across the website, submit a quick callback or appointment form, review transparent 2026 fees, or reach urgent pain care."
          image={{
            src: "/images/clinic/tour-consultation.webp",
            alt: "Goel Dental patient consultation lounge and resources hub",
            badge: `${totalFaqs}+ FAQs · All Booking Forms`,
          }}
        />

        <section className="section-pad">
          <div className="container">
            <div className="gd-grid-3">
              <Link href="/resources/faqs" className="gd-card gd-resource-card">
                <span className="gd-strip-icon">
                  <FileQuestion size={22} />
                </span>
                <h2>All FAQs Hub ({totalFaqs}+)</h2>
                <p>Search and filter every dentist-reviewed FAQ across all treatments and advanced dentistry suites.</p>
                <span className="text-link">
                  Browse All FAQs <ArrowUpRight size={15} />
                </span>
              </Link>

              <Link href="/resources/forms" className="gd-card gd-resource-card">
                <span className="gd-strip-icon">
                  <ClipboardList size={22} />
                </span>
                <h2>All Forms &amp; Quick Callback</h2>
                <p>Contact Us enquiry form, Quick Callback request, and full appointment slot scheduler in one place.</p>
                <span className="text-link">
                  Open All Forms <ArrowUpRight size={15} />
                </span>
              </Link>

              <Link href="/fees" className="gd-card gd-resource-card">
                <span className="gd-strip-icon">
                  <BookOpen size={22} />
                </span>
                <h2>2026 Fee Guide</h2>
                <p>Transparent published fee ranges for preventive, endodontic, cosmetic, implant, and orthodontic care.</p>
                <span className="text-link">
                  View Fee Guide <ArrowUpRight size={15} />
                </span>
              </Link>

              <Link href="/emergency-dental-care" className="gd-card gd-resource-card">
                <span className="gd-strip-icon">
                  <ShieldAlert size={22} />
                </span>
                <h2>Emergency Dental Care</h2>
                <p>Severe toothache, swelling, knocked-out tooth, or broken crown? Same-day urgent triage instructions.</p>
                <span className="text-link">
                  Emergency Care <ArrowUpRight size={15} />
                </span>
              </Link>

              <Link href="/contact" className="gd-card gd-resource-card">
                <span className="gd-strip-icon">
                  <PhoneCall size={22} />
                </span>
                <h2>Contact &amp; Directions</h2>
                <p>Malviya Nagar clinic map, parking info, metro access, WhatsApp desk, and direct phone numbers.</p>
                <span className="text-link">
                  Visit Contact Page <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
