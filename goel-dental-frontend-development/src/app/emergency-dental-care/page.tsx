import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Emergency Dental Care in Malviya Nagar, South Delhi | Goel Dental",
  description:
    "Same-day dental emergency relief for severe toothache, swelling, knocked-out or chipped teeth, and post-extraction bleeding. Call +91 93102 07552 or +91 88269 48621.",
  alternates: { canonical: "/emergency-dental-care" },
};

const FIRST_AID = [
  {
    title: "Knocked-Out Adult Tooth",
    detail:
      "Hold it strictly by the crown (white chewing part), never the root. Rinse gently in milk or saline for 5 seconds—do not scrub. Place back in the socket if possible, or store submerged in cold milk and reach us within 60 minutes.",
  },
  {
    title: "Broken or Chipped Tooth",
    detail:
      "Rinse your mouth gently with warm water, keep any large broken tooth fragment in milk, apply a cold compress on the outside cheek, and avoid biting on that tooth.",
  },
  {
    title: "Severe Throbbing Toothache",
    detail:
      "Rinse with warm salt water and gently floss around the tooth to dislodge trapped food. Take standard pain relief as directed on the label—never place aspirin directly on gums (it causes chemical burns).",
  },
  {
    title: "Bleeding After an Extraction",
    detail:
      "Bite down firmly on a folded clean damp gauze pad for 30 continuous minutes without peeking. Sit upright, skip spitting/rinsing/straws, and avoid hot drinks.",
  },
  {
    title: "Loose Crown or Fallen Filling",
    detail:
      "Keep the crown safe in a small box and bring it with you—never use household superglue inside your mouth. We can often recement or replace it with a same-day CEREC crown.",
  },
  {
    title: "Wisdom Tooth Gum Swelling",
    detail:
      "Warm saline rinses help soothe trapped food around a partially erupted third molar while we arrange an OPG X-ray and specialist relief.",
  },
];

export default function EmergencyDentalCarePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="td-hero">
          <div className="container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Emergency Dental Care" },
              ]}
            />
            <span className="eyebrow" style={{ color: "#a8361f" }}>
              <AlertTriangle size={14} /> SAME-DAY URGENT TRIAGE · CALL FIRST
            </span>
            <h1 style={{ font: "800 clamp(32px, 4vw, 52px)/1.12 var(--heading)", margin: "12px 0 14px", maxWidth: "24ch" }}>
              In dental pain right now? Call before you travel.
            </h1>
            <p className="td-hero-lead">
              We reserve daily emergency slots at our Malviya Nagar clinic for severe toothaches, facial/gum swelling, broken front teeth, and fallen crowns. Calling ahead lets our MDS team prepare an X-ray and rapid pain relief immediately.
            </p>
            <div className="td-hero-actions">
              <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="button button-accent">
                <Phone size={16} /> Call {CLINIC_INFO.phoneDisplay}
              </a>
              <a href={`tel:${CLINIC_INFO.emergencyPhoneRaw}`} className="button button-primary">
                <Phone size={16} /> Emergency Line: {CLINIC_INFO.emergencyPhoneDisplay}
              </a>
              <a
                href={`${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
                  "Hi Goel Dental, I have a dental emergency and need urgent help."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-outline"
              >
                <MessageCircle size={16} /> WhatsApp a Photo
              </a>
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="container" style={{ display: "grid", gap: 36 }}>
            <div className="gd-urgent-box">
              <h2>When to visit a Hospital Emergency Room immediately</h2>
              <ul>
                <li>Rapidly spreading facial swelling closing your eye or extending down your neck</li>
                <li>Difficulty breathing, swallowing saliva, or opening your mouth (trismus) with high fever</li>
                <li>Uncontrolled bleeding after trauma or suspected jawbone fracture</li>
              </ul>
            </div>

            <div>
              <div className="section-heading">
                <div>
                  <span className="eyebrow">FIRST AID WHILE YOU TRAVEL</span>
                  <h2>
                    Immediate steps for <em>common emergencies.</em>
                  </h2>
                </div>
              </div>
              <div className="gd-grid-3">
                {FIRST_AID.map((item) => (
                  <article className="gd-card" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="whitening-final-cta">
          <div className="container">
            <span className="eyebrow eyebrow-light">MALVIYA NAGAR CLINIC · NEAR SUNIL HOSPITAL</span>
            <h2>Walk-in emergency triage during clinic hours ({CLINIC_INFO.hoursPrimary}).</h2>
            <p>{CLINIC_INFO.malviyaNagar.address}</p>
            <div>
              <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="button button-primary">
                Call {CLINIC_INFO.phoneDisplay} <ArrowUpRight size={16} />
              </a>
              <Link href="/contact" className="button button-light">
                Clinic Directions &amp; Form
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

