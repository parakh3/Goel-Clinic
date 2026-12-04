import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { ClinicCtaBanner } from "@/components/ui/clinic-cta-banner";
import { TECHNOLOGIES } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Advanced Dental Technology (19 Systems) | Goel Dental Delhi",
  description:
    "Explore Goel Dental's 19 in-house clinical technologies: Dental Microscope, CEREC Same-Day CAD/CAM, Claronav EVO Dental Robot, Swiss EMS GBT Airflow, RayFace 3D Scanner, Erkoform 3D Motion, OPG/CBCT & Philips Zoom!.",
  alternates: { canonical: "/about/technology" },
};

export default function TechnologyPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "About Goel Dental", href: "/about" },
            { label: "Technology" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> 19 CLINICAL SYSTEMS UNDER ONE ROOF
            </>
          }
          title="Precision-driven dental technology for safer, faster care."
          lead="Every tool in our Malviya Nagar operatory is chosen for tangible patient benefit: sharper diagnosis, less drilling, zero messy putty impressions, and single-visit convenience."
        />

        <section className="section-pad">
          <div className="container">
            <div className="gd-grid-3">
              {TECHNOLOGIES.map((tech, idx) => (
                <article
                  id={tech.id}
                  key={tech.id}
                  className="tour-card"
                  style={{ scrollMarginTop: 120, display: "flex", flexDirection: "column" }}
                >
                  <div className="tour-card-img">
                    <Image
                      src={tech.image}
                      alt={tech.name}
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  </div>
                  <div className="tour-card-body" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                    <span className="eyebrow" style={{ marginBottom: 6 }}>
                      {String(idx + 1).padStart(2, "0")} · {tech.category}
                    </span>
                    <h3>{tech.name}</h3>
                    <p style={{ marginBottom: 10 }}>{tech.summary}</p>
                    <p
                      style={{
                        marginTop: "auto",
                        paddingTop: 10,
                        borderTop: "1px solid var(--line)",
                        fontSize: 12.5,
                        color: "var(--forest)",
                        fontWeight: 600,
                        display: "flex",
                        gap: 7,
                        alignItems: "flex-start",
                      }}
                    >
                      <BadgeCheck size={15} color="#ed741f" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{tech.clinicalBenefit}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ClinicCtaBanner
          eyebrow="DIGITAL & MICROSCOPIC DENTISTRY"
          heading="Want to see how CEREC, RayFace 3D, or EMS GBT works for your case?"
          primaryCtaLabel="Explore Advanced Dentistry"
          primaryCtaHref="/advanced-dentistry"
          secondaryLabel="Book Consultation"
          secondaryHref="/contact"
        />
      </main>
      <SiteFooter />
    </>
  );
}

