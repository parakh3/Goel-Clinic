import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroBanner } from "@/components/ui/hero-banner";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { ContactForm } from "@/components/forms/contact-form";
import { QuickCallbackForm } from "@/components/forms/quick-callback-form";

export const metadata: Metadata = {
  title: "All Patient Forms | Appointment, Quick Callback & Contact | Goel Dental",
  description:
    "Submit a quick callback request, send a Contact Us enquiry, or book a confirmed clinic slot at Goel Dental Malviya Nagar, South Delhi. Validated and spam-protected.",
  alternates: { canonical: "/resources/forms" },
};

export default function ResourcesFormsPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroBanner
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "All Forms" },
          ]}
          eyebrow={
            <>
              <span className="eyebrow-dot" /> PATIENT FORMS &amp; DESK
            </>
          }
          title="All Clinic Forms in One Place"
          lead="Whether you need a 30-minute callback, want to send a detailed enquiry, or prefer booking an exact time slot—every submission goes directly to our clinic front desk."
          image={{
            src: "/images/clinic/tour-reception.webp",
            alt: "Goel Dental reception booking and enquiry desk",
            badge: "Secured & Verified Forms",
          }}
        />

        <section className="section-pad">
          <div className="container" style={{ display: "grid", gap: 36 }}>
            <div className="gd-forms-top-grid">
              <div id="quick-call">
                <QuickCallbackForm variant="card" />
              </div>
              <div id="contact-form">
                <ContactForm />
              </div>
            </div>

            <div id="appointment">
              <AppointmentForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
