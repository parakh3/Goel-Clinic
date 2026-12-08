import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Globe, MessageCircle, Plane, ShieldCheck, Video } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SmileCostEstimator } from "@/components/ui/smile-cost-estimator";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "International Patients & Dental Tourism in Delhi, India | Goel Dental",
  description:
    "World-class dental implants, All-on-4, CEREC same-day crowns, and E.max smile makeovers in New Delhi for NRIs and international visitors. Save 65–75% with QCI-certified care.",
  alternates: { canonical: "/international-patients" },
};

const FEE_COMPARE = [
  { procedure: "Single Dental Implant (Nobel / Straumann + Crown)", abroad: "USD 3,500 – 5,000", goel: "₹48,500 – ₹72,000 (~USD 580 – 860)" },
  { procedure: "All-on-4 Full Arch Implants (per arch)", abroad: "USD 18,000 – 28,000", goel: "₹90,000 – ₹1,80,000 (~USD 1,100 – 2,200)" },
  { procedure: "Same-Day CEREC Ceramic / Zirconia Crown", abroad: "USD 1,200 – 1,800", goel: "₹12,000 – ₹14,000 (~USD 145 – 170)" },
  { procedure: "E.max Porcelain Veneer (per tooth)", abroad: "USD 1,300 – 2,000", goel: "₹10,000 – ₹14,000 (~USD 120 – 170)" },
  { procedure: "Microscopic Root Canal Treatment", abroad: "USD 1,100 – 1,600", goel: "₹8,500 (~USD 105)" },
];

export default function InternationalPatientsPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="td-hero">
          <div className="container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "International Patients" },
              ]}
            />
            <span className="eyebrow">
              <Globe size={14} /> DENTAL TOURISM · NEW DELHI, INDIA
            </span>
            <h1 style={{ font: "800 clamp(32px, 4vw, 52px)/1.12 var(--heading)", margin: "12px 0 14px", maxWidth: "24ch" }}>
              World-class dental care in South Delhi—planned around your flight dates.
            </h1>
            <p className="td-hero-lead">
              Welcoming NRIs and dental travellers from the US, UK, Canada, Australia, Europe, and the Middle East with QCI-certified sterilization, global implant brands, and same-day CEREC digital dentistry.
            </p>
            <div className="td-hero-actions">
              <a
                href={`${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
                  "Hi Goel Dental, I am an international patient planning a visit to Delhi and would like a free video/X-ray treatment estimate."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
                <MessageCircle size={16} /> Quick Connect on WhatsApp
              </a>
              <Link href="/fees" className="button button-outline">
                See Full 2026 Fee Guide
              </Link>
            </div>
          </div>
        </section>

        {/* Section 1: Why India (Goel Dental) */}
        <section className="section-pad">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">01 · WHY GOEL DENTAL, INDIA</span>
                <h2>
                  Global clinical standards at <em>65–75% lower cost.</em>
                </h2>
              </div>
            </div>
            <div className="gd-grid-3">
              <article className="gd-card">
                <ShieldCheck size={22} color="#ed741f" style={{ marginBottom: 10 }} />
                <h3>Authentic FDA/CE Materials</h3>
                <p>
                  We use identical Swiss Straumann, Swedish Nobel Biocare, German CEREC Sirona blocks, Ivoclar E.max ceramics, and Philips Zoom! systems found in top US/UK practices—with serial warranties.
                </p>
              </article>
              <article className="gd-card">
                <Video size={22} color="#ed741f" style={{ marginBottom: 10 }} />
                <h3>Fast-Track 1–5 Day Scheduling</h3>
                <p>
                  With in-house OPG/CBCT imaging, CEREC same-day milling, and 3D printing, crowns, veneers, and microscopic root canals finish in days—not weeks of lab delays.
                </p>
              </article>
              <article className="gd-card">
                <Plane size={22} color="#ed741f" style={{ marginBottom: 10 }} />
                <h3>Written Itinerary Before You Fly</h3>
                <p>
                  Send your OPG X-ray or smile photos before booking flights. Dr. Shikha Goel and Dr. Jatin Kalra prepare a day-by-day clinical schedule and itemized INR/USD fee estimate upfront.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Section 2: Understand Pricing Comparison */}
        <section className="section-pad" id="cost-comparison" style={{ background: "#fff3e9" }}>
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">02 · UNDERSTAND PRICING</span>
                <h2>
                  Typical savings vs. <em>US, UK &amp; Australian fees.</em>
                </h2>
              </div>
            </div>
            <div className="fee-table-wrap">
              <table className="fee-table">
                <thead>
                  <tr>
                    <th>Procedure</th>
                    <th>Typical US / UK / AU Fee</th>
                    <th>Goel Dental Published 2026 Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {FEE_COMPARE.map((row) => (
                    <tr key={row.procedure}>
                      <td>{row.procedure}</td>
                      <td style={{ color: "#687687" }}>{row.abroad}</td>
                      <td>{row.goel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: 28 }}>
              <SmileCostEstimator />
            </div>
          </div>
        </section>

        {/* Section 3: Dedicated Travel Assistance + Quick Connect */}
        <section className="section-pad">
          <div className="container td-main-layout" style={{ alignItems: "start" }}>
            <div style={{ display: "grid", gap: 18 }}>
              <span className="eyebrow">03 · DEDICATED TRAVEL ASSISTANCE</span>
              <h2 style={{ font: "700 clamp(28px, 3.2vw, 40px)/1.18 var(--heading)" }}>
                Seamless support from airport arrival to your return flight.
              </h2>
              <div className="gd-card">
                <h3>1. Pre-Arrival Video Assessment &amp; Medical Visa Letter</h3>
                <p>
                  Share existing dental X-rays via WhatsApp or email ({CLINIC_INFO.email}) for a complimentary video consultation and official clinic invitation letter for e-Medical Visa support if needed.
                </p>
              </div>
              <div className="gd-card">
                <h3>2. South Delhi Stay &amp; IGI Airport Transfers</h3>
                <p>
                  Our Malviya Nagar main clinic sits in safe, leafy South Delhi—25–35 minutes from Indira Gandhi International Airport (DEL), steps from boutique hotels in Saket, Hauz Khas, and Shivalik, and 10 minutes from Malviya Nagar Metro.
                </p>
              </div>
              <div className="gd-card">
                <h3>3. Post-Return Continuity &amp; Digital Records</h3>
                <p>
                  Leave with copies of your CBCT scans, 3D intraoral STL files, implant passport serial stickers, and remote WhatsApp follow-up with our doctors once back home.
                </p>
              </div>
              <div>
                <Link href="/about/clinic-tour" className="text-link">
                  Preview our Malviya Nagar Clinic Tour <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            <div>
              <span className="eyebrow" style={{ marginBottom: 12 }}>
                04 · QUICK CONNECT
              </span>
              <AppointmentForm defaultConcern="Implants" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

