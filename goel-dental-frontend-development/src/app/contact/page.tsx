import type { Metadata } from "next";
import { ArrowUpRight, Check, Clock, Mail, MapPin, Phone, Star, Train } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { ContactForm } from "@/components/forms/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Contact Us & Book Appointment | Goel Dental Malviya Nagar, South Delhi",
  description:
    "Book an appointment at Goel Dental in Malviya Nagar (14/185-186, Lower Ground Floor, Main Shivalik Road), South Delhi. Call +91 93102 07552 or schedule online in 30 seconds.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Goel Dental — Malviya Nagar, South Delhi",
    url: "https://www.goeldentalcare.com/contact",
    mainEntity: {
      "@id": "https://www.goeldentalcare.com/#dentist",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.goeldentalcare.com/" },
      { "@type": "ListItem", position: 2, name: "Contact Us", item: "https://www.goeldentalcare.com/contact" },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Contact Us" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> BOOK YOUR VISIT · SOUTH DELHI
            </>
          }
          title="Plan your appointment in under 30 seconds."
          lead="No advance payment required to book. During clinic hours, our front desk confirms your appointment time and MDS specialist within 30 minutes."
          image={{
            src: "/images/clinic/tour-reception.webp",
            alt: "Goel Dental reception lounge in Malviya Nagar, South Delhi",
            badge: "Same-Day Confirmation · No Advance Fee",
          }}
        />

        <section className="section-pad" id="appointment">
          <div className="container td-main-layout gd-contact-layout" style={{ alignItems: "start" }}>
            <div style={{ display: "grid", gap: 18 }}>
              <div className="gd-map-card">
                <iframe
                  title="Goel Dental Malviya Nagar Google Business Profile Map"
                  src={CLINIC_INFO.malviyaNagar.mapEmbedUrl}
                  loading="eager"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="gd-map-iframe"
                />
              </div>

              <article className="gd-card">
                <span className="eyebrow">MALVIYA NAGAR CLINIC</span>
                <h2 style={{ font: "700 21px var(--heading)", margin: "8px 0 8px", display: "flex", alignItems: "center", gap: 8 }}>
                  <MapPin size={18} color="#ed741f" /> {CLINIC_INFO.malviyaNagar.name}
                </h2>
                <p>{CLINIC_INFO.malviyaNagar.address}</p>
                <p style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 7, fontSize: 13 }}>
                  <Train size={15} color="#ed741f" /> {CLINIC_INFO.malviyaNagar.landmark}
                </p>
                <div className="gd-location-rating" style={{ marginTop: 10 }}>
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  <strong>Goel Dental · 4.8★ ({CLINIC_INFO.googleReviewCount}+ Reviews)</strong>
                </div>
                <ul className="gd-location-bullets">
                  {CLINIC_INFO.malviyaNagar.facilities.map((item) => (
                    <li key={item}>
                      <Check size={14} color="#ed741f" /> {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={CLINIC_INFO.malviyaNagar.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                  style={{ marginTop: 12 }}
                >
                  Get Directions <ArrowUpRight size={14} />
                </a>
              </article>

              <article className="gd-card">
                <span className="eyebrow">HOURS &amp; DIRECT LINES</span>
                <div style={{ display: "grid", gap: 10, marginTop: 10, fontSize: 14 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Clock size={16} color="#ed741f" /> {CLINIC_INFO.hoursPrimary} · Friday: Closed · Sunday: Open
                  </span>
                  <a href={`tel:${CLINIC_INFO.phoneRaw}`} style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
                    <Phone size={16} color="#ed741f" /> Direct: {CLINIC_INFO.phoneDisplay}
                  </a>
                  <a href={`tel:${CLINIC_INFO.emergencyPhoneRaw}`} style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
                    <Phone size={16} color="#ed741f" /> Emergency: {CLINIC_INFO.emergencyPhoneDisplay}
                  </a>
                  <a href={`tel:${CLINIC_INFO.landlineRaw}`} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Phone size={16} color="#ed741f" /> Landline: {CLINIC_INFO.landlineDisplay} (Business hours only)
                  </a>
                  <a href={`mailto:${CLINIC_INFO.email}`} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Mail size={16} color="#ed741f" /> {CLINIC_INFO.email}
                  </a>
                </div>
              </article>
            </div>

            <div className="gd-contact-form-col" style={{ display: "grid", gap: 22 }}>
              <AppointmentForm />
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={contactSchema} />
      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
