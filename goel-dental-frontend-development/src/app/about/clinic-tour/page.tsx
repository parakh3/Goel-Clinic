import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { BookAppointmentButton } from "@/components/forms/booking-provider";
import { CLINIC_INFO, CLINIC_TOUR_PHOTOS } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Clinic Tour & Images | Goel Dental Malviya Nagar, South Delhi",
  description:
    "Walk inside Goel Dental on Main Shivalik Road, Malviya Nagar: reception lounge, treatment operatories, CEREC digital studio, OPG/CBCT room, and sterilization bay.",
  alternates: { canonical: "/about/clinic-tour" },
};

const VISIT_TIMELINE = [
  ["0:00", "Ground-Floor Arrival", "Step right into our street-level glass entrance on Main Shivalik Road, Malviya Nagar."],
  ["0:08", "Calm Reception", "Front desk welcomes you, reviews preferences, and keeps wait times minimal."],
  ["0:15", "Consultation & Imaging", "Specialist examines your teeth, takes digital X-rays/3D scans if needed, and reviews them on screen with you."],
  ["0:30", "Written Plan & Care", "Receive a transparent written fee breakdown before deciding—then proceed comfortably at your pace."],
];

export default function ClinicTourPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="td-hero">
          <div className="container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "About Goel Dental", href: "/about" },
                { label: "Clinic Tour" },
              ]}
            />
            <span className="eyebrow">
              <span className="eyebrow-dot" /> INSIDE GOEL DENTAL, MALVIYA NAGAR
            </span>
            <h1 style={{ font: "800 clamp(32px, 4vw, 52px)/1.12 var(--heading)", margin: "12px 0 14px", maxWidth: "24ch" }}>
              Bright, calm operatories built around hygiene &amp; comfort.
            </h1>
            <p className="td-hero-lead">
              Located at {CLINIC_INFO.malviyaNagar.address} ({CLINIC_INFO.malviyaNagar.landmark}).
            </p>
          </div>
        </section>

        <section className="section-pad">
          <div className="container">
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

        <section className="section-pad" style={{ background: "#fff3e9" }}>
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">WHAT A VISIT FEELS LIKE</span>
                <h2>
                  Your visit, <em>step by step.</em>
                </h2>
              </div>
              <BookAppointmentButton className="button button-primary" source="clinic_tour">
                Schedule Your Visit <ArrowUpRight size={16} />
              </BookAppointmentButton>
            </div>
            <div className="general-steps">
              {VISIT_TIMELINE.map(([time, title, text]) => (
                <div className="general-step" key={title}>
                  <span>{time}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

