import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Privacy Policy | Goel Dental – Malviya Nagar, South Delhi",
  description:
    "Read Goel Dental's Privacy Policy detailing how we protect your personal information, appointment details, and dental records in Malviya Nagar, New Delhi.",
  alternates: { canonical: "/privacy-policy" },
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy" },
          ]}
          eyebrow={
            <>
              <ShieldCheck size={14} /> DPDP ACT, 2023 COMPLIANT
            </>
          }
          title="Privacy Policy"
          lead="Effective Date: December 2026 · Last Updated: December 2026"
        />

        <section className="section-pad">
          <div className="container gd-policy-stack">
            <article className="gd-card gd-policy-intro">
              <p>
                Goel Dental (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy and is
                committed to protecting the personal and clinical information you share with us. This Privacy Policy
                explains how we collect, use, store, and safeguard your information when you visit{" "}
                <strong>goeldentalcare.com</strong>, schedule an appointment, use our interactive fee estimator, or
                communicate with our clinic in Malviya Nagar, New Delhi, India, in accordance with applicable Indian
                laws including the <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong>.
              </p>
            </article>

            <article className="gd-card">
              <h2>1. Information We Collect</h2>
              <p>
                We collect only the information necessary to schedule your dental visit, provide accurate clinical
                guidance, and improve our patient services:
              </p>
              <ul className="gd-policy-list">
                <li>
                  <strong>Contact &amp; Appointment Details:</strong> Your full name, mobile/WhatsApp number, country
                  code, email address (when provided), preferred appointment date and time, and selected treatment
                  interest.
                </li>
                <li>
                  <strong>Voluntary Clinical Information:</strong> Any symptoms, medical/dental notes, or digital
                  dental X-rays (RVG/OPG/CBCT) and smile photographs that you voluntarily upload or share via our
                  website forms, email, or WhatsApp for pre-consultation evaluation.
                </li>
                <li>
                  <strong>Privilege Vouchers &amp; Custom Quote Requests:</strong> Details entered into our Interactive
                  2026 Fee Estimator or Custom Quote form to generate treatment estimates and downloadable privilege
                  vouchers.
                </li>
                <li>
                  <strong>Technical &amp; Usage Data:</strong> Non-identifying browser type, device information, IP
                  address, pages visited, and interaction events collected through cookies and analytics tools (such as
                  Google Analytics 4 and Meta Pixel) to improve website speed and user experience.
                </li>
              </ul>
            </article>

            <article className="gd-card">
              <h2>2. How We Use Your Information</h2>
              <p>
                We use your personal information strictly for legitimate healthcare communication and clinic operations:
              </p>
              <ul className="gd-policy-list">
                <li>
                  <strong>Appointment Scheduling &amp; Confirmations:</strong> To confirm your clinic slot, send
                  appointment reminders via WhatsApp, SMS, or phone call, and coordinate pre-travel video consultations
                  for international or outstation patients.
                </li>
                <li>
                  <strong>Preliminary Clinical Assessment:</strong> To allow Dr. Shikha Goel (BDS, MDS) and our
                  specialist dental team to review your concerns or uploaded X-rays before your visit.
                </li>
                <li>
                  <strong>Service Improvements &amp; Security:</strong> To monitor website performance, prevent
                  automated spam submissions (via invisible bot-protection tools such as Cloudflare Turnstile), and
                  maintain accurate clinic records.
                </li>
                <li>
                  <strong>Zero Spam Guarantee:</strong> We never sell, rent, or trade your phone number, email address,
                  or medical records to third-party marketers.
                </li>
              </ul>
            </article>

            <article className="gd-card">
              <h2>3. WhatsApp, Phone &amp; Third-Party Service Providers</h2>
              <ul className="gd-policy-list">
                <li>
                  <strong>Direct Communication:</strong> When you click to call or message us on WhatsApp (
                  <a href="tel:+919310207552" className="text-link">
                    +91 93102 07552
                  </a>{" "}
                  or{" "}
                  <a href="tel:+918826948621" className="text-link">
                    +91 88269 48621
                  </a>
                  ), your communication is governed by your telecom provider or WhatsApp&apos;s end-to-end encryption
                  and privacy terms.
                </li>
                <li>
                  <strong>Trusted Infrastructure Partners:</strong> Our website is hosted on secure cloud infrastructure
                  and uses trusted tools for analytics, spam protection, and appointment notifications. These providers
                  process data solely on our instructions under strict confidentiality standards.
                </li>
              </ul>
            </article>

            <article className="gd-card">
              <h2>4. Data Security &amp; Retention</h2>
              <ul className="gd-policy-list">
                <li>
                  <strong>Security Safeguards:</strong> Our website uses HTTPS (SSL/TLS) encryption to protect data
                  transmitted through online forms. Digital clinical records, X-rays, and patient files are stored
                  securely with restricted access limited to authorized doctors and clinical staff.
                </li>
                <li>
                  <strong>Retention Period:</strong> Contact inquiries and voucher records are retained only as long as
                  necessary to fulfill your consultation or follow-up care, while clinical treatment records are
                  maintained in compliance with statutory dental and medical record-keeping guidelines in India.
                </li>
              </ul>
            </article>

            <article className="gd-card">
              <h2>5. Cookies &amp; Analytics</h2>
              <p>
                We use essential and analytical cookies to understand which dental treatments visitors research most and
                to keep our booking forms functioning smoothly. You can disable or clear cookies anytime through your
                browser settings; however, certain interactive features (such as saving your fee estimate) may require
                basic session storage to work properly.
              </p>
            </article>

            <article className="gd-card">
              <h2>6. Your Rights Under Indian Data Protection Law</h2>
              <p>As a patient or website visitor, you have the right to:</p>
              <ul className="gd-policy-list">
                <li>
                  <strong>Access &amp; Correction:</strong> Request a copy of the personal contact details we hold about
                  you or ask us to correct inaccurate information.
                </li>
                <li>
                  <strong>Withdraw Consent &amp; Erasure:</strong> Request deletion of your marketing or inquiry contact
                  details from our communication lists (subject to mandatory clinical record retention laws where dental
                  treatment has been provided).
                </li>
              </ul>
              <p style={{ marginTop: 10 }}>
                To exercise any of these rights, contact our clinic directly using the details below.
              </p>
            </article>

            <article className="gd-card">
              <h2>7. Medical Disclaimer</h2>
              <p>
                Information published on <strong>goeldentalcare.com</strong>—including treatment guides, indicative 2026
                fee ranges, and interactive fee estimator totals—is provided for general patient education and planning
                purposes only. Every final diagnosis, treatment plan, and exact written fee is confirmed only after an
                in-person clinical examination and diagnostic imaging by a qualified dentist at Goel Dental.
              </p>
            </article>

            <article className="gd-card">
              <h2>8. Contact &amp; Grievance Officer Details</h2>
              <p>If you have any questions about this Privacy Policy or how your data is handled, please contact us:</p>
              <ul className="gd-policy-list">
                <li>
                  <strong>Clinic Name:</strong> Goel Dental
                </li>
                <li>
                  <strong>Address:</strong> 14/185-186, Lower Ground Floor, Main Shivalik Road, Malviya Nagar, New Delhi
                  – 110017, India
                </li>
                <li>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:info@goeldentalcare.com" className="text-link">
                    info@goeldentalcare.com
                  </a>
                </li>
                <li>
                  <strong>Phone / Desk:</strong>{" "}
                  <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="text-link">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <strong>Clinic Hours:</strong> Saturday – Thursday, 9:30 AM – 8:00 PM (Closed on Fridays)
                </li>
              </ul>
              <div style={{ marginTop: 18 }}>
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
