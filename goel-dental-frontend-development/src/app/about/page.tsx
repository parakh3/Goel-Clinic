import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, BadgeCheck, Building2, Microscope, ShieldCheck, Users } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { SectionHeader } from "@/components/ui/section-header";
import { IconCard } from "@/components/ui/icon-card";
import { ClinicCtaBanner } from "@/components/ui/clinic-cta-banner";
import { BookAppointmentButton } from "@/components/forms/booking-provider";

export const metadata: Metadata = {
  title: "About Goel Dental | Multispecialty Clinic in South Delhi",
  description:
    "16+ years of clinical excellence in Malviya Nagar, South Delhi. Led by Dr. Shikha Goel (MDS, former AIIMS Research Officer) with 8 MDS specialists and 19 advanced dental systems.",
  alternates: { canonical: "/about" },
};

const ABOUT_CARDS = [
  {
    icon: Users,
    title: "Team of Dentists",
    text: "8 MDS specialists: Endodontists, implantologists, orthodontists, periodontists, oral surgeons, prosthodontists & pediatric dentists under one roof.",
    href: "/about/team",
  },
  {
    icon: Microscope,
    title: "Technology",
    text: "19 clinical systems: Dental microscopes, CEREC CAD/CAM same-day milling, Claronav EVO robotic implant guidance, RayFace 3D scan & EMS GBT.",
    href: "/about/technology",
  },
  {
    icon: ShieldCheck,
    title: "Sterilization",
    text: "Dedicated Class-B vacuum autoclave bay, colour-coded instrument pouches, and 7-step ultrasonic disinfection after every patient.",
    href: "/about/sterilization",
  },
  {
    icon: Building2,
    title: "Clinic Images / Tour",
    text: "Explore our ground-floor Main Shivalik Road clinic, digital CEREC zone, OPG/CBCT room, and child-friendly kids' suite.",
    href: "/about/clinic-tour",
  },
  {
    icon: Award,
    title: "Credibility",
    text: "Rated 4.8★ on Google across 719+ verified patient reviews with QCI-certified quality protocols and transparent written fees.",
    href: "/about/credibility",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "About Goel Dental" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> ESTABLISHED IN SOUTH DELHI · 16+ YEARS
            </>
          }
          title="Thoughtful, specialist-led dentistry built around trust."
          lead="Goel Dental is a QCI-certified multispecialty dental practice in Malviya Nagar, New Delhi. Every diagnosis and procedure is performed by MDS specialists using evidence-based protocols and written upfront pricing."
          actions={
            <>
              <Link href="/about/team" className="button button-primary">
                Meet Our Specialists <ArrowUpRight size={16} />
              </Link>
              <BookAppointmentButton className="button button-outline" source="about_hero">
                Book Consultation
              </BookAppointmentButton>
            </>
          }
          image={{
            src: "/images/clinic/dr-shikha-reception.webp",
            alt: "Dr. Shikha Goel at Goel Dental reception in Malviya Nagar",
            badge: (
              <>
                <BadgeCheck size={16} /> 4.8★ Google Rating · QCI Certified Clinic
              </>
            ),
          }}
        />

        <section className="section-pad">
          <div className="container">
            <SectionHeader
              eyebrow="INSIDE THE PRACTICE"
              title={
                <>
                  Explore Goel Dental <em>in depth.</em>
                </>
              }
            />
            <div className="gd-grid-3">
              {ABOUT_CARDS.map(({ icon, title, text, href }, i) => (
                <IconCard
                  key={title}
                  href={href}
                  icon={icon}
                  title={title}
                  subtitle={text}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>

        <ClinicCtaBanner
          heading="Experience unhurried, honest dental care."
          secondaryLabel="View 2026 Fee Guide"
          secondaryHref="/fees"
        />
      </main>
      <SiteFooter />
    </>
  );
}
