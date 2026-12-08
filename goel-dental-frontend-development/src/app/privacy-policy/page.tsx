import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Privacy Policy & Patient Data Protection | Goel Dental",
  description:
    "How Goel Dental collects, uses, and safeguards appointment requests, dental enquiries, and patient contact details in accordance with Indian clinical privacy standards.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="td-hero">
          <div className="container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Privacy Policy" },
              ]}
            />
            <span className="eyebrow">
              <ShieldCheck size={14} /> PATIENT PRIVACY &amp; CONSENT
            </span>
            <h1 className="gd-subpage-h1">Privacy Policy</h1>
            <p className="td-hero-lead">
              Effective 2026 · Goel Dental ({CLINIC_INFO.malviyaNagar.address}). We respect your personal health and
              contact information and never sell or share patient details with third-party marketers.
            </p>
          </div>
        </section>

        <section className="section-pad">
          <div className="container" style={{ display: "grid", gap: 20, maxWidth: 860 }}>
            <article className="gd-card">
              <h2>1. Information We Collect</h2>
              <p>
                When you book an appointment, request our 2026 fee guide, or schedule a video pre-consultation, we
                collect only the details you choose to share: your name, phone number, email address (for video
                consults), preferred visit date/time, and optional clinical notes.
              </p>
            </article>

            <article className="gd-card">
              <h2>2. How Your Information Is Used</h2>
              <p>
                Your contact information is used strictly by Goel Dental&apos;s clinical desk to confirm appointments,
                share written treatment estimates, coordinate pre-travel video assessments with our MDS specialists, and
                provide post-procedure follow-up care via phone, SMS, or WhatsApp.
              </p>
            </article>

            <article className="gd-card">
              <h2>3. Anti-Spam &amp; Website Security</h2>
              <p>
                Our booking forms apply automated bot protection, hidden honeypot validation, phone format verification,
                and hourly IP rate limits solely to prevent automated spam and ensure real patients receive prompt
                callbacks.
              </p>
            </article>

            <article className="gd-card">
              <h2>4. Your Rights &amp; Clinic Contact</h2>
              <p>
                You may request updates or deletion of your enquiry records at any time by writing to{" "}
                <a href={`mailto:${CLINIC_INFO.email}`} className="text-link">
                  {CLINIC_INFO.email}
                </a>{" "}
                or calling{" "}
                <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="text-link">
                  {CLINIC_INFO.phoneDisplay}
                </a>
                .
              </p>
              <div style={{ marginTop: 16 }}>
                <Link href="/contact" className="button button-primary">
                  Contact Clinic Desk
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

