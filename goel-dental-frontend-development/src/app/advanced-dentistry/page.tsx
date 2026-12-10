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
  title: "Advanced Dentistry in South Delhi | Microscopic, CEREC & Robotic Care",
  description:
    "Explore 18 advanced dental procedures at Goel Dental: 25× microscopic root canals, Swiss EMS GBT Airflow, same-day CEREC CAD/CAM crowns, Claronav robotic implants, All-on-4/6 & RayFace 3D smile analysis.",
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
              <Microscope size={14} /> DIGITAL, MICROSCOPIC &amp; ROBOTIC DENTISTRY
            </>
          }
          title="World-class dental technology for safer, faster care."
          lead="From 25× dental operating microscopes and Swiss EMS Guided Biofilm Therapy to same-day CEREC CAD/CAM milling and Claronav EVO robotic implant surgery—all inside our Malviya Nagar clinic."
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
