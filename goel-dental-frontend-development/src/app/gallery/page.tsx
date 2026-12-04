import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { SectionHeader } from "@/components/ui/section-header";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { VideoTestimonialsGrid } from "@/components/ui/video-testimonials-grid";
import { ClinicCtaBanner } from "@/components/ui/clinic-cta-banner";
import { BEFORE_AFTER_CASES, CLINIC_TOUR_PHOTOS } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Before & After Smile Gallery & Clinic Photos | Goel Dental Delhi",
  description:
    "View real smile transformations (EMS GBT Airflow cleaning, Invisalign gap closure, E.max porcelain veneers), patient video stories, and clinic tour photos from Goel Dental South Delhi.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Gallery" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> REAL CASES &amp; CLINIC SPACES
            </>
          }
          title="Smile transformations & inside Goel Dental."
          lead="Explore real clinical cases treated at our Malviya Nagar center, drag interactive before-and-after sliders, watch patient stories, and step inside our operatories."
        />

        <section className="section-pad">
          <div className="container">
            <SectionHeader
              eyebrow="INTERACTIVE BEFORE & AFTER"
              title={
                <>
                  Real cases from <em>Goel Dental.</em>
                </>
              }
              action={
                <Link href="/treatments/teeth-whitening" className="button button-outline">
                  Whitening &amp; Veneer Options <ArrowUpRight size={16} />
                </Link>
              }
            />
            <div className="ba-grid">
              {BEFORE_AFTER_CASES.map((item) => (
                <BeforeAfterSlider key={item.id} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad" style={{ background: "#fff3e9" }}>
          <div className="container">
            <SectionHeader
              eyebrow="CLINIC PHOTOGRAPHY"
              title={
                <>
                  Inside our <em>Malviya Nagar clinic.</em>
                </>
              }
              action={
                <Link href="/about/clinic-tour" className="button button-outline">
                  Full Clinic Walkthrough <ArrowUpRight size={16} />
                </Link>
              }
            />
            <div className="gd-grid-3">
              {CLINIC_TOUR_PHOTOS.map((photo) => (
                <article key={photo.title} className="tour-card">
                  <div className="tour-card-img">
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  </div>
                  <div className="tour-card-body">
                    <h3>{photo.title}</h3>
                    <p>{photo.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="container">
            <SectionHeader
              eyebrow="PATIENT STORIES"
              title={
                <>
                  Video <em>testimonials.</em>
                </>
              }
            />
            <VideoTestimonialsGrid />
          </div>
        </section>

        <ClinicCtaBanner heading="Ready to start your own smile transformation?" />
      </main>
      <SiteFooter />
    </>
  );
}
