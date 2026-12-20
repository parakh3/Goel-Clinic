import type { Metadata } from "next";
import Link from "next/link";
import { Microscope } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { AdvancedDirectory } from "@/components/treatments/advanced-directory";
import { ClinicCtaBanner } from "@/components/ui/clinic-cta-banner";
import { BookAppointmentButton } from "@/components/forms/booking-provider";

export const metadata: Metadata = {
  title: "Advanced Dentistry in South Delhi | Dental Microscope, CEREC & Laser Care",
  description:
    "Explore 16 advanced dental treatments across four specialties at Goel Dental: microscopic & tooth-saving care, same-day CEREC, 3D digital smile planning, and complex implant surgery.",
  alternates: { canonical: "/advanced-dentistry" },
};

export default function AdvancedDentistryPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Advanced Dentistry" },
          ]}
          eyebrow={
            <>
              <Microscope size={14} /> DIGITAL, MICROSCOPIC &amp; LASER DENTISTRY
            </>
          }
          title="World-class dental technology for safer, faster care."
          lead="From 25× dental operating microscopes and Swiss EMS Guided Biofilm Therapy to same-day CEREC CAD/CAM milling, Erkoform 3D Motion appliances, and soft-tissue dental lasers—all inside our Malviya Nagar clinic."
          actions={
            <>
              <Link href="/about/technology" className="button button-primary">
                Explore 19 Clinical Systems
              </Link>
              <BookAppointmentButton className="button button-outline" source="advanced_hero">
                Book Consultation
              </BookAppointmentButton>
            </>
          }
          image={{
            src: "/images/clinic/tour-digital-zone.webp",
            alt: "Advanced digital dentistry CAD/CAM zone at Goel Dental",
          }}
        />

        <section className="section-pad">
          <div className="container">
            <AdvancedDirectory />
          </div>
        </section>

        <ClinicCtaBanner heading="Want to know which advanced system fits your tooth best?" />
      </main>
      <SiteFooter />
    </>
  );
}
