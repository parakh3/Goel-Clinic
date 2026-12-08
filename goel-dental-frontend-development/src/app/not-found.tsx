import Link from "next/link";
import { ArrowUpRight, Home, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CLINIC_INFO } from "@/data/clinic";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="section-pad">
          <div className="container" style={{ maxWidth: 680, textAlign: "center", display: "grid", gap: 18 }}>
            <span className="eyebrow" style={{ marginInline: "auto" }}>
              PAGE NOT FOUND · 404
            </span>
            <h1 style={{ font: "800 clamp(32px, 4vw, 48px)/1.12 var(--heading)", color: "var(--ink)" }}>
              We could not find that page.
            </h1>
            <p style={{ color: "var(--muted)", fontSize: 15 }}>
              The page you followed may have moved to our updated 2026 treatment directory. Explore our treatments,
              check 2026 fees, or book directly with our Malviya Nagar clinic.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 8 }}>
              <Link href="/" className="button button-primary">
                <Home size={16} /> Return Home
              </Link>
              <Link href="/treatments" className="button button-outline">
                View All 21 Treatments <ArrowUpRight size={16} />
              </Link>
              <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="button button-outline">
                <Phone size={15} /> {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

