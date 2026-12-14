"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, MapPin, Menu, Phone, ShieldCheck, Star, X } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import {
  ABOUT_NAV_ITEMS,
  ADVANCED_NAV_GROUPS,
  ADVANCED_NAV_ITEMS,
  TREATMENTS_NAV_ITEMS,
} from "@/data/navigation";
import {
  AboutMegaMenu,
  AdvancedMegaMenu,
  TreatmentsMegaMenu,
} from "@/components/layout/mega-menus";
import { trackEvent } from "@/lib/analytics";
import { BookAppointmentButton } from "@/components/forms/booking-provider";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<"about" | "treatments" | "advanced" | null>(null);

  const isHome = pathname === "/";
  const isAbout = pathname.startsWith("/about");
  const isTreatments = pathname.startsWith("/treatments");
  const isAdvanced = pathname.startsWith("/advanced-dentistry");
  const isEmergency = pathname.startsWith("/emergency-dental-care");
  const isIntl = pathname.startsWith("/international-patients");
  const isGallery = pathname.startsWith("/gallery");

  const closeMenu = () => {
    setMobileOpen(false);
    setOpenAccordion(null);
  };

  const toggleAccordion = (section: "about" | "treatments" | "advanced") => {
    setOpenAccordion((prev) => (prev === section ? null : section));
  };

  return (
    <header className="site-header">
      {/* Global Trust Strip above the fold */}
      <div className="trust-strip">
        <div className="container trust-strip-inner">
          <span className="trust-strip-badge">
            <Star size={12} fill="currentColor" />
            <span>{CLINIC_INFO.trustStrip}</span>
          </span>
          <div className="trust-strip-right">
            <Link href="/fees" className="trust-strip-link">
              Get 2026 Fee Guide
            </Link>
            <Link href="/emergency-dental-care" className="trust-strip-link">
              <ShieldCheck size={12} /> Emergency Care
            </Link>
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="trust-strip-phone"
              onClick={() => trackEvent("call_9310207552", { location: "header_trust_strip" })}
            >
              <Phone size={12} /> {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="Goel Dental home" onClick={closeMenu}>
          <Image
            src="/goel-dental-logo.png"
            alt="Goel Dental — Advanced Dentistry India"
            width={150}
            height={48}
            priority
          />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/" className={`nav-link${isHome ? " active" : ""}`}>
            Home
          </Link>

          <div className="nav-dropdown">
            <Link href="/about" className={`nav-dropdown-trigger${isAbout ? " active" : ""}`}>
              About Goel Dental <ChevronDown size={13} className="nav-chevron" />
            </Link>
            <AboutMegaMenu />
          </div>

          <div className="nav-dropdown">
            <Link href="/treatments" className={`nav-dropdown-trigger${isTreatments ? " active" : ""}`}>
              Treatments <ChevronDown size={13} className="nav-chevron" />
            </Link>
            <TreatmentsMegaMenu />
          </div>

          <div className="nav-dropdown">
            <Link href="/advanced-dentistry" className={`nav-dropdown-trigger${isAdvanced ? " active" : ""}`}>
              Advanced Dentistry <ChevronDown size={13} className="nav-chevron" />
            </Link>
            <AdvancedMegaMenu />
          </div>

          <Link href="/emergency-dental-care" className={`nav-link${isEmergency ? " active" : ""}`}>
            Emergency Care
          </Link>
          <Link href="/international-patients" className={`nav-link${isIntl ? " active" : ""}`}>
            International Patients
          </Link>
          <Link href="/gallery" className={`nav-link${isGallery ? " active" : ""}`}>
            Gallery
          </Link>
        </nav>

        <div className="nav-actions">
          <Link
            href="/contact"
            className="button button-primary nav-cta"
            onClick={() => trackEvent("book_appointment_click", { location: "header_cta" })}
          >
            Contact Us
          </Link>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Slim Clinic Address Ribbon matching Page 1 Header Spec */}
      <div className="gd-address-ribbon">
        <div className="container gd-address-ribbon-inner">
          <a
            href={CLINIC_INFO.malviyaNagar.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gd-address-ribbon-link"
          >
            <MapPin size={12} />
            <span>{CLINIC_INFO.malviyaNagar.shortAddress}</span>
          </a>
        </div>
      </div>

      {/* Off-Canvas Mobile Menu powered by the exact same navigation data */}
      {mobileOpen && (
        <div className="mobile-menu" role="dialog" aria-label="Mobile navigation">
          <Link href="/" onClick={closeMenu}>
            Home
          </Link>

          <button
            type="button"
            className="mobile-treatment-toggle"
            aria-expanded={openAccordion === "about"}
            onClick={() => toggleAccordion("about")}
          >
            About Goel Dental <ChevronDown size={16} />
          </button>
          {openAccordion === "about" && (
            <div className="mobile-submenu">
              {ABOUT_NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeMenu}>
                  {item.label}
                </Link>
              ))}
            </div>
          )}

          <button
            type="button"
            className="mobile-treatment-toggle"
            aria-expanded={openAccordion === "treatments"}
            onClick={() => toggleAccordion("treatments")}
          >
            Treatments ({TREATMENTS_NAV_ITEMS.length}) <ChevronDown size={16} />
          </button>
          {openAccordion === "treatments" && (
            <div className="mobile-submenu">
              <Link href="/treatments" onClick={closeMenu}>
                All Treatments Directory
              </Link>
              {TREATMENTS_NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeMenu}>
                  {item.label}
                </Link>
              ))}
            </div>
          )}

          <button
            type="button"
            className="mobile-treatment-toggle"
            aria-expanded={openAccordion === "advanced"}
            onClick={() => toggleAccordion("advanced")}
          >
            Advanced Dentistry ({ADVANCED_NAV_ITEMS.length}) <ChevronDown size={16} />
          </button>
          {openAccordion === "advanced" && (
            <div className="mobile-submenu">
              <Link href="/advanced-dentistry" onClick={closeMenu}>
                All Advanced Dentistry
              </Link>
              {ADVANCED_NAV_GROUPS.map((cluster) => (
                <div key={cluster.title} className="mobile-submenu-cluster">
                  <span
                    className="mobile-submenu-group"
                    style={{ color: cluster.accent, borderLeftColor: cluster.accent }}
                  >
                    {cluster.title}
                  </span>
                  {cluster.items.map((item) => (
                    <Link key={item.href} href={item.href} onClick={closeMenu}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          )}

          <Link href="/emergency-dental-care" onClick={closeMenu}>
            Emergency Dental Care
          </Link>
          <Link href="/international-patients" onClick={closeMenu}>
            International Patients
          </Link>
          <Link href="/gallery" onClick={closeMenu}>
            Gallery &amp; Results
          </Link>
          <Link href="/fees" onClick={closeMenu}>
            2026 Fee Guide
          </Link>
          <BookAppointmentButton
            className="button button-primary"
            source="mobile_menu"
            onClickBefore={closeMenu}
          >
            Book Appointment <ArrowRight size={16} />
          </BookAppointmentButton>
        </div>
      )}
    </header>
  );
}
