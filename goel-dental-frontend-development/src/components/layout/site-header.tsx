"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import {
  ABOUT_NAV_ITEMS,
  ADVANCED_NAV_GROUPS,
  RESOURCES_NAV_ITEMS,
  TREATMENT_NAV_GROUPS,
} from "@/data/navigation";
import {
  AboutMegaMenu,
  AdvancedMegaMenu,
  filterMenuItems,
  ResourcesMegaMenu,
  TreatmentsMegaMenu,
} from "@/components/layout/mega-menus";
import { trackEvent } from "@/lib/analytics";
import { BookAppointmentButton } from "@/components/forms/booking-provider";

type TopAccordion = "about" | "treatments" | "advanced" | "resources" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<TopAccordion>(null);
  const [openTreatmentGroup, setOpenTreatmentGroup] = useState<string | null>(null);
  const [openAdvancedGroup, setOpenAdvancedGroup] = useState<string | null>(null);
  const [mobileSearch, setMobileSearch] = useState("");

  const searchResults = useMemo(() => filterMenuItems(mobileSearch), [mobileSearch]);

  const isHome = pathname === "/";
  const isAbout = pathname.startsWith("/about");
  const isTreatments = pathname.startsWith("/treatments");
  const isAdvanced = pathname.startsWith("/advanced-dentistry");
  const isResources = pathname.startsWith("/resources");
  const isIntl = pathname.startsWith("/international-patients");
  const isGallery = pathname.startsWith("/gallery");

  const closeMenu = () => {
    setMobileOpen(false);
    setOpenAccordion(null);
    setOpenTreatmentGroup(null);
    setOpenAdvancedGroup(null);
    setMobileSearch("");
  };

  const toggleAccordion = (section: Exclude<TopAccordion, null>) => {
    setOpenAccordion((prev) => {
      const next = prev === section ? null : section;
      if (next !== "treatments") setOpenTreatmentGroup(null);
      if (next !== "advanced") setOpenAdvancedGroup(null);
      return next;
    });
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
            alt="Goel Dental — A Place Where Smile Begins"
            width={186}
            height={32}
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

          <div className="nav-dropdown">
            <Link href="/resources" className={`nav-dropdown-trigger${isResources ? " active" : ""}`}>
              Resources <ChevronDown size={13} className="nav-chevron" />
            </Link>
            <ResourcesMegaMenu />
          </div>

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

      {/* Slim Clinic Address Ribbon */}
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

      {/* Off-Canvas Mobile & Tablet Menu with ONE Unified Search + Nested Accordions */}
      {mobileOpen && (
        <div className="mobile-menu" role="dialog" aria-label="Mobile navigation">
          {/* Single unified search bar for both Treatments & Advanced Dentistry */}
          <div className="mega-search-wrap mobile-menu-search mobile-menu-search-top" role="search">
            <Search size={15} className="mega-search-icon" aria-hidden="true" />
            <input
              type="search"
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
              placeholder="Search treatments & advanced care..."
              aria-label="Search treatments and advanced dentistry"
              className="mega-search-input"
            />
            {mobileSearch && (
              <button
                type="button"
                className="mega-search-clear"
                aria-label="Clear treatment search"
                onClick={() => setMobileSearch("")}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {mobileSearch.trim().length > 0 ? (
            <div className="mobile-search-results mobile-search-results-top" role="region" aria-label="Search results">
              {searchResults.length === 0 ? (
                <p className="mega-search-empty">
                  No matching treatments found for &ldquo;{mobileSearch}&rdquo;.
                </p>
              ) : (
                searchResults.map((item) => (
                  <Link key={item.href} href={item.href} className="mobile-search-item" onClick={closeMenu}>
                    <strong>{item.label}</strong>
                    <span>
                      {item.kind === "advanced" ? "Advanced Dentistry · " : ""}
                      {item.group}
                    </span>
                  </Link>
                ))
              )}
            </div>
          ) : (
            <>
              <Link href="/" onClick={closeMenu}>
                Home
              </Link>

              <button
                type="button"
                className="mobile-treatment-toggle"
                aria-expanded={openAccordion === "about"}
                onClick={() => toggleAccordion("about")}
              >
                About Goel Dental{" "}
                <ChevronDown size={16} className={openAccordion === "about" ? "rotated" : undefined} />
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
                Treatments{" "}
                <ChevronDown size={16} className={openAccordion === "treatments" ? "rotated" : undefined} />
              </button>
              {openAccordion === "treatments" && (
                <div className="mobile-submenu mobile-treatments-drawer">
                  <Link href="/treatments" className="mobile-view-all-link" onClick={closeMenu}>
                    <span>View All Treatments</span>
                    <ArrowUpRight size={15} />
                  </Link>

                  <div className="mobile-nested-accordions">
                    {TREATMENT_NAV_GROUPS.map((group) => {
                      const expanded = openTreatmentGroup === group.title;
                      return (
                        <div key={group.title} className="mobile-nested-group">
                          <button
                            type="button"
                            className={`mobile-nested-trigger${expanded ? " is-open" : ""}`}
                            aria-expanded={expanded}
                            onClick={() =>
                              setOpenTreatmentGroup((prev) => (prev === group.title ? null : group.title))
                            }
                            style={{ borderLeftColor: group.accent }}
                          >
                            <span>{group.title}</span>
                            <ChevronDown size={15} className={expanded ? "rotated" : undefined} />
                          </button>
                          {expanded && (
                            <div className="mobile-nested-panel">
                              {group.items.map((item) => (
                                <Link key={item.href} href={item.href} onClick={closeMenu}>
                                  {item.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <button
                type="button"
                className="mobile-treatment-toggle"
                aria-expanded={openAccordion === "advanced"}
                onClick={() => toggleAccordion("advanced")}
              >
                Advanced Dentistry{" "}
                <ChevronDown size={16} className={openAccordion === "advanced" ? "rotated" : undefined} />
              </button>
              {openAccordion === "advanced" && (
                <div className="mobile-submenu mobile-treatments-drawer">
                  <Link href="/advanced-dentistry" className="mobile-view-all-link" onClick={closeMenu}>
                    <span>View All Advanced Dentistry</span>
                    <ArrowUpRight size={15} />
                  </Link>

                  <div className="mobile-nested-accordions">
                    {ADVANCED_NAV_GROUPS.map((cluster) => {
                      const expanded = openAdvancedGroup === cluster.title;
                      return (
                        <div key={cluster.title} className="mobile-nested-group">
                          <button
                            type="button"
                            className={`mobile-nested-trigger${expanded ? " is-open" : ""}`}
                            aria-expanded={expanded}
                            onClick={() =>
                              setOpenAdvancedGroup((prev) => (prev === cluster.title ? null : cluster.title))
                            }
                            style={{ borderLeftColor: cluster.accent }}
                          >
                            <span>{cluster.title}</span>
                            <ChevronDown size={15} className={expanded ? "rotated" : undefined} />
                          </button>
                          {expanded && (
                            <div className="mobile-nested-panel">
                              {cluster.items.map((item) => (
                                <Link key={item.href} href={item.href} onClick={closeMenu}>
                                  {item.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <button
                type="button"
                className="mobile-treatment-toggle"
                aria-expanded={openAccordion === "resources"}
                onClick={() => toggleAccordion("resources")}
              >
                Resources{" "}
                <ChevronDown size={16} className={openAccordion === "resources" ? "rotated" : undefined} />
              </button>
              {openAccordion === "resources" && (
                <div className="mobile-submenu">
                  <Link href="/resources" onClick={closeMenu}>
                    Resources Hub
                  </Link>
                  {RESOURCES_NAV_ITEMS.map((item) => (
                    <Link key={item.href} href={item.href} onClick={closeMenu}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}

              <Link href="/international-patients" onClick={closeMenu}>
                International Patients
              </Link>
              <Link href="/gallery" onClick={closeMenu}>
                Gallery &amp; Results
              </Link>
              <Link href="/contact" onClick={closeMenu}>
                Contact Us
              </Link>
              <BookAppointmentButton
                className="button button-primary"
                source="mobile_menu"
                onClickBefore={closeMenu}
              >
                Book Appointment <ArrowRight size={16} />
              </BookAppointmentButton>
            </>
          )}
        </div>
      )}
    </header>
  );
}
