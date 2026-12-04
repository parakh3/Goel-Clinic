import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Train } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Contact Us & Book Appointment | Goel Dental Malviya Nagar & Kalkaji",
  description:
    "Book an appointment at Goel Dental in Malviya Nagar (Main Shivalik Road) or Kalkaji (Irene Hospital), South Delhi. Call +91 93102 07552 or request a 30-minute callback.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="td-hero">
          <div className="container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Contact Us" },
              ]}
            />
            <span className="eyebrow">
              <span className="eyebrow-dot" /> BOOK YOUR VISIT · SOUTH DELHI
            </span>
            <h1 style={{ font: "800 clamp(32px, 4vw, 52px)/1.12 var(--heading)", margin: "12px 0 14px", maxWidth: "24ch" }}>
              Plan your appointment in under a minute.
            </h1>
            <p className="td-hero-lead">
              No advance payment required to book. During clinic hours, our front desk confirms your appointment time and right MDS specialist within 30 minutes.
            </p>
          </div>
        </section>

        <section className="section-pad">
          <div className="container td-main-layout" style={{ alignItems: "start" }}>
            <div style={{ display: "grid", gap: 18 }}>
              <article className="gd-card">
                <span className="eyebrow">PRIMARY CLINIC</span>
                <h2 style={{ font: "700 21px var(--heading)", margin: "8px 0 8px", display: "flex", alignItems: "center", gap: 8 }}>
                  <MapPin size={18} color="#ed741f" /> {CLINIC_INFO.malviyaNagar.name}
                </h2>
                <p>{CLINIC_INFO.malviyaNagar.address}</p>
                <p style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 7, fontSize: 13 }}>
                  <Train size={15} color="#ed741f" /> {CLINIC_INFO.malviyaNagar.landmark}
                </p>
                <a
                  href={CLINIC_INFO.malviyaNagar.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                  style={{ marginTop: 12 }}
                >
                  Open in Google Maps <ArrowUpRight size={14} />
                </a>
              </article>

              <article className="gd-card">
                <span className="eyebrow">SECOND LOCATION</span>
                <h2 style={{ font: "700 21px var(--heading)", margin: "8px 0 8px", display: "flex", alignItems: "center", gap: 8 }}>
                  <MapPin size={18} color="#ed741f" /> {CLINIC_INFO.kalkaji.name}
                </h2>
                <p>{CLINIC_INFO.kalkaji.address}</p>
                <a
                  href={CLINIC_INFO.kalkaji.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                  style={{ marginTop: 12 }}
                >
                  Open in Google Maps <ArrowUpRight size={14} />
                </a>
              </article>

              <article className="gd-card">
                <span className="eyebrow">HOURS &amp; DIRECT LINES</span>
                <div style={{ display: "grid", gap: 10, marginTop: 10, fontSize: 14 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Clock size={16} color="#ed741f" /> {CLINIC_INFO.hoursPrimary}
                  </span>
                  <a href={`tel:${CLINIC_INFO.phoneRaw}`} style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
                    <Phone size={16} color="#ed741f" /> Appointments: {CLINIC_INFO.phoneDisplay}
                  </a>
                  <a href={`tel:${CLINIC_INFO.emergencyPhoneRaw}`} style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
                    <Phone size={16} color="#ed741f" /> Emergency: {CLINIC_INFO.emergencyPhoneDisplay}
                  </a>
                  <a href={`tel:${CLINIC_INFO.landlineRaw}`} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Phone size={16} color="#ed741f" /> Landline: {CLINIC_INFO.landlineDisplay}
                  </a>
                  <a href={`mailto:${CLINIC_INFO.email}`} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Mail size={16} color="#ed741f" /> {CLINIC_INFO.email}
                  </a>
                </div>
              </article>
            </div>

            <AppointmentForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

