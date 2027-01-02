import type { Metadata } from "next";
import { GOOGLE_REVIEW_COUNT } from "@/data/clinic";
import Link from "next/link";
import { ArrowUpRight, Award, BadgeCheck, ShieldCheck, Star } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { SectionHeader } from "@/components/ui/section-header";
import { ReviewsGrid } from "@/components/ui/reviews-grid";
import { VideoTestimonialsGrid } from "@/components/ui/video-testimonials-grid";
import { ClinicCtaBanner } from "@/components/ui/clinic-cta-banner";

export const metadata: Metadata = {
  title: `Credibility, QCI Certification & ${GOOGLE_REVIEW_COUNT}+ Patient Reviews | Goel Dental`,
  description:
    `4.8★ Google rating across ${GOOGLE_REVIEW_COUNT}+ verified reviews, QCI-certified clinic standards, 16+ years in South Delhi, and real video testimonials at Goel Dental.`,
  alternates: { canonical: "/about/credibility" },
};

const CREDENTIALS = [
  {
    icon: Star,
    stat: `4.8★ (${GOOGLE_REVIEW_COUNT}+)`,
    title: "Verified Google Reviews",
    detail: "Consistently rated 4.8 stars across South Delhi patients for clear explanations, gentle root canals, and punctual appointments.",
  },
  {
    icon: ShieldCheck,
    stat: "QCI Certified",
    title: "Quality Council of India Standards",
    detail: "Stringent sterilization audits, radiation safety compliance, and documented informed-consent treatment plans.",
  },
  {
    icon: Award,
    stat: "16+ Years",
    title: "Clinical Legacy Since 2010",
    detail: "Led by Dr. Shikha Goel (MDS, former Research Officer at AIIMS) alongside 7 specialist MDS colleagues.",
  },
  {
    icon: BadgeCheck,
    stat: "100% Written",
    title: "Published Transparent Fees",
    detail: "2027 fee schedule published openly, with a written cost estimate approved by you before starting any procedure.",
  },
];

export default function CredibilityPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "About Goel Dental", href: "/about" },
            { label: "Credibility" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> TRUST SIGNALS &amp; PATIENT FEEDBACK
            </>
          }
          title={`Built on clinical credentials, audited hygiene, and ${GOOGLE_REVIEW_COUNT}+ real reviews.`}
          lead="Choosing a dentist means trusting someone with your health and comfort. Here are the verified quality benchmarks behind Goel Dental."
        />

        <section className="section-pad">
          <div className="container">
            <div className="general-service-grid">
              {CREDENTIALS.map(({ icon: Icon, stat, title, detail }) => (
                <article className="general-service-card" key={title}>
                  <div className="general-service-top">
                    <span className="general-service-icon">
                      <Icon size={20} />
                    </span>
                    <span>{stat}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad" style={{ background: "#fff3e9" }}>
          <div className="container" style={{ display: "grid", gap: 28 }}>
            <SectionHeader
              eyebrow="PATIENT TESTIMONIALS"
              title={
                <>
                  What South Delhi patients <em>say.</em>
                </>
              }
              action={
                <Link href="/gallery" className="button button-outline">
                  See Before &amp; After Cases <ArrowUpRight size={16} />
                </Link>
              }
            />
            <ReviewsGrid />
            <VideoTestimonialsGrid />
          </div>
        </section>

        <ClinicCtaBanner heading="Experience QCI-certified dental care in Malviya Nagar." />
      </main>
      <SiteFooter />
    </>
  );
}
