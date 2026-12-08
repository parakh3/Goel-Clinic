import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { LeadsDashboard } from "@/components/admin/leads-dashboard";
import { isAdminAuthConfigured, isAdminAuthenticated } from "@/lib/admin-auth";
import { listLeads } from "@/lib/lead-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Clinic Leads Dashboard | Goel Dental",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLeadsPage() {
  const configured = isAdminAuthConfigured();
  const authenticated = await isAdminAuthenticated();
  const initialLeads = authenticated ? await listLeads() : [];

  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="td-hero">
          <div className="container">
            <span className="eyebrow">
              <span className="eyebrow-dot" /> PRIVATE CLINIC PORTAL
            </span>
            <h1 className="gd-subpage-h1">Patient Enquiries &amp; Appointments</h1>
            <p className="td-hero-lead">
              View real-time appointment bookings, video pre-consultation requests, and 2026 fee guide unlocks from
              patients.
            </p>
          </div>
        </section>

        <section className="section-pad">
          <div className="container">
            <LeadsDashboard
              initialAuthenticated={authenticated}
              isConfigured={configured}
              initialLeads={initialLeads}
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

