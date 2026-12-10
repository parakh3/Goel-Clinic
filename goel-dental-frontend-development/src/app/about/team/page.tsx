import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { ClinicCtaBanner } from "@/components/ui/clinic-cta-banner";
import { BookAppointmentButton } from "@/components/forms/booking-provider";
import { CLINIC_INFO, DOCTORS } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Team of Dentists | MDS Specialists in Malviya Nagar, Delhi",
  description:
    "Meet Goel Dental's MDS specialist team led by Dr. Shikha Goel (Director, Endodontist & Implantologist), Dr. Loveleen Gupta, Dr. Prince Bedi, Dr. Parvesh Bhardwaj, Dr. Saloni Gupta, Dr. Ambika Sharma, Dr. Jatin Kalra, and Dr. Akansha Uniyal.",
  alternates: { canonical: "/about/team" },
};

export default function TeamPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "About Goel Dental", href: "/about" },
            { label: "Team of Dentists" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> MULTISPECIALTY MDS CLINICAL TEAM
            </>
          }
          title="Every dental issue diagnosed & treated by a specialist."
          lead="At Goel Dental, all treatments are planned and executed by MDS specialists who completed 3 additional years of focused postgraduate residency beyond BDS graduation."
        />

        <section className="section-pad">
          <div className="container" style={{ display: "grid", gap: 28 }}>
            {DOCTORS.map((doc) => (
              <article
                id={doc.slug}
                key={doc.slug}
                className="whitening-specialist-grid"
                style={{ scrollMarginTop: 120 }}
              >
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "4/5",
                    borderRadius: 12,
                    overflow: "hidden",
                    background: "#f5e9df",
                  }}
                >
                  {doc.image ? (
                    <Image
                      src={doc.image}
                      alt={`${doc.name} — ${doc.role}`}
                      fill
                      sizes="(max-width: 900px) 100vw, 320px"
                      style={{ objectFit: "cover", objectPosition: "center top" }}
                    />
                  ) : (
                    <div className="team-photo-placeholder" aria-label={`${doc.name} portrait placeholder`}>
                      <span className="team-initials">{doc.initials}</span>
                      <span className="team-placeholder-label">{doc.name}</span>
                    </div>
                  )}
                  <span
                    className={`team-employment-badge${
                      doc.employmentBadge === "IN-HOUSE FULL-TIME" ? " full-time" : ""
                    }`}
                  >
                    {doc.employmentBadge}
                  </span>
                </div>
                <div>
                  <span className="eyebrow">{doc.experience}</span>
                  <h2>{doc.name}</h2>
                  <h3>{doc.role}</h3>
                  <p>
                    <strong>Qualifications:</strong> {doc.qualifications}
                  </p>
                  {doc.registration && (
                    <p>
                      <strong>Registration:</strong> {doc.registration}
                    </p>
                  )}
                  <p>{doc.bio}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "14px 0 20px" }}>
                    {doc.specialties.map((spec) => (
                      <span
                        key={spec}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          fontSize: 12,
                          fontWeight: 600,
                          padding: "6px 12px",
                          borderRadius: 999,
                          background: "var(--soft)",
                          color: "var(--forest)",
                        }}
                      >
                        <BadgeCheck size={13} color="#ed741f" /> {spec}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                    <BookAppointmentButton
                      className="button button-primary"
                      note={`Consultation with ${doc.name}`}
                      source={`team_${doc.slug}`}
                    >
                      Book with {doc.name.split(" ").slice(0, 2).join(" ")} <ArrowUpRight size={16} />
                    </BookAppointmentButton>
                    <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="button button-outline">
                      <Phone size={15} /> {doc.phone}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <ClinicCtaBanner heading="Book a consultation with our MDS specialist team." />
      </main>
      <SiteFooter />
    </>
  );
}
