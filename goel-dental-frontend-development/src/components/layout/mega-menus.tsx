"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Calculator,
  Calendar,
  ClipboardList,
  Cpu,
  FileQuestion,
  HeartHandshake,
  Layers,
  Mail,
  Microscope,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  X,
  Users,
} from "lucide-react";
import {
  ABOUT_NAV_ITEMS,
  ADVANCED_NAV_GROUPS,
  MENU_SEARCHABLE_ITEMS,
  RESOURCES_NAV_ITEMS,
  TREATMENT_NAV_GROUPS,
  type NavLinkItem,
} from "@/data/navigation";

function getAboutIcon(href: string): LucideIcon {
  if (href.includes("/team")) return Users;
  if (href.includes("/technology")) return Cpu;
  if (href.includes("/sterilization")) return ShieldCheck;
  if (href.includes("/clinic-tour")) return Building2;
  if (href.includes("/credibility")) return Award;
  return Sparkles;
}

function getResourcesIcon(href: string): LucideIcon {
  if (href.includes("/faqs")) return FileQuestion;
  if (href.includes("#quick-call")) return PhoneCall;
  if (href.includes("#contact-form")) return Mail;
  if (href.includes("#appointment")) return Calendar;
  if (href.includes("#fee-estimator")) return Calculator;
  if (href.includes("/forms")) return ClipboardList;
  if (href.includes("/emergency")) return ShieldAlert;
  if (href.includes("/fees")) return BookOpen;
  return HeartHandshake;
}

function getTreatmentClusterIcon(title: string): LucideIcon {
  if (title.includes("General")) return ShieldCheck;
  if (title.includes("Restorative")) return Stethoscope;
  if (title.includes("Cosmetic")) return Sparkles;
  if (title.includes("Implants")) return Layers;
  return Smile;
}

function getAdvancedIcon(group?: string): LucideIcon {
  if (group === "Chairside CEREC Same-Day Suite") return Cpu;
  if (group === "3D Digital Smile and Lab Suite" || group === "3D Digital Smile & Lab Suite") return Sparkles;
  if (group === "Complex Full Arch & Surgical Implantology" || group === "Complex Full-Arch & Surgical Implantology") return Layers;
  return Microscope;
}

export function filterMenuItems(query: string): NavLinkItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return MENU_SEARCHABLE_ITEMS.filter((item) => {
    const haystack = `${item.label} ${item.group ?? ""} ${item.keywords ?? ""}`.toLowerCase();
    return haystack.includes(q);
  }).slice(0, 12);
}

interface MegaMenuPanelProps {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  description: string;
  viewAllHref: string;
  viewAllLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  items: NavLinkItem[];
  columns?: 2 | 3;
  getIcon: (item: NavLinkItem) => LucideIcon;
}

function MegaMenuPanel({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  description,
  viewAllHref,
  viewAllLabel,
  secondaryHref,
  secondaryLabel,
  items,
  columns = 3,
  getIcon,
}: MegaMenuPanelProps) {
  return (
    <div className="mega-menu mega-menu-unified">
      <div className="mega-intro">
        <div className="mega-feature-thumb">
          <Image src={imageSrc} alt={imageAlt} width={320} height={140} />
        </div>
        <span className="eyebrow">{eyebrow}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="mega-intro-links">
          <Link href={viewAllHref} className="mega-view-all" style={{ paddingLeft: 0 }}>
            <span>{viewAllLabel}</span>
            <ArrowRight size={15} />
          </Link>
          <Link href={secondaryHref} className="text-link" style={{ width: "fit-content" }}>
            <Sparkles size={13} /> {secondaryLabel} <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className={`mega-icon-grid mega-icon-grid-${columns}`}>
        {items.map((item) => {
          const Icon = getIcon(item);
          return (
            <Link key={item.href} href={item.href} className="mega-icon-link">
              <span className="mega-icon-badge">
                <Icon size={14} />
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function AboutMegaMenu() {
  return (
    <MegaMenuPanel
      imageSrc="/images/clinic/dr-shikha-reception.webp"
      imageAlt="Dr. Shikha Goel and Goel Dental clinic in Malviya Nagar, South Delhi"
      eyebrow="PRACTICE & SPECIALISTS"
      title="About Goel Dental"
      description="QCI-certified sterilization, 8 MDS specialists under one roof, and 16+ years serving South Delhi."
      viewAllHref="/about"
      viewAllLabel="Explore Practice Overview"
      secondaryHref="/about/team#dr-shikha-goel"
      secondaryLabel="Meet Dr. Shikha Goel"
      items={ABOUT_NAV_ITEMS}
      columns={2}
      getIcon={(item) => getAboutIcon(item.href)}
    />
  );
}

export function ResourcesMegaMenu() {
  return (
    <MegaMenuPanel
      imageSrc="/images/clinic/tour-consultation.webp"
      imageAlt="Goel Dental patient resources, FAQs, and appointment forms"
      eyebrow="PATIENT RESOURCES"
      title="FAQs, Forms & Fees"
      description="Browse every dentist-reviewed FAQ in one place, reach all booking & callback forms, or check our 2026 fee guide."
      viewAllHref="/resources"
      viewAllLabel="Open Resources Hub"
      secondaryHref="/resources/faqs"
      secondaryLabel="Browse All FAQs"
      items={RESOURCES_NAV_ITEMS}
      columns={2}
      getIcon={(item) => getResourcesIcon(item.href)}
    />
  );
}

export function TreatmentsMegaMenu() {
  const [search, setSearch] = useState("");
  const results = useMemo(() => filterMenuItems(search), [search]);
  const hasQuery = search.trim().length > 0;

  return (
    <div className="mega-menu mega-menu-unified mega-menu-treatments-5col">
      <div className="mega-intro">
        <div className="mega-feature-thumb">
          <Image
            src="/images/clinic/zoom-whitening.webp"
            alt="Complete dental care treatments at Goel Dental"
            width={320}
            height={140}
          />
        </div>
        <span className="eyebrow">OUR TREATMENTS</span>
        <h3>Complete Dental Care</h3>
        <p>Specialist dental treatments grouped cleanly across categories with transparent 2026 fees.</p>
        <div className="mega-intro-links">
          <Link href="/treatments" className="mega-view-all" style={{ paddingLeft: 0 }}>
            <span>View All Treatments</span>
            <ArrowUpRight size={15} />
          </Link>
          <Link href="/fees" className="text-link" style={{ width: "fit-content" }}>
            <Sparkles size={13} /> Unlock 2026 Fee Guide <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className="mega-treatments-body">
        <div className="mega-search-wrap" role="search">
          <Search size={15} className="mega-search-icon" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search treatment... e.g., root canal, braces, veneers"
            aria-label="Search treatments and advanced dentistry"
            className="mega-search-input"
          />
          {hasQuery && (
            <button
              type="button"
              className="mega-search-clear"
              aria-label="Clear treatment search"
              onClick={() => setSearch("")}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {hasQuery ? (
          <div className="mega-search-results" role="region" aria-label="Search results">
            {results.length === 0 ? (
              <p className="mega-search-empty">
                No treatments found for &ldquo;{search}&rdquo;. Try{" "}
                <button type="button" onClick={() => setSearch("root canal")} className="gd-inline-chip">
                  root canal
                </button>
                ,{" "}
                <button type="button" onClick={() => setSearch("braces")} className="gd-inline-chip">
                  braces
                </button>
                , or{" "}
                <button type="button" onClick={() => setSearch("veneers")} className="gd-inline-chip">
                  veneers
                </button>
                .
              </p>
            ) : (
              <div className="mega-search-grid">
                {results.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="mega-search-item"
                    onClick={() => setSearch("")}
                  >
                    <div>
                      <strong>{item.label}</strong>
                      <span>
                        {item.kind === "advanced" ? "Advanced Dentistry · " : ""}
                        {item.group}
                      </span>
                    </div>
                    <ArrowRight size={13} />
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mega-treatments-5grid">
            {TREATMENT_NAV_GROUPS.map((group) => {
              const GroupIcon = getTreatmentClusterIcon(group.title);
              return (
                <div
                  key={group.title}
                  className="mega-cluster-card mega-tcol-card"
                  style={{ borderColor: group.border }}
                >
                  <div
                    className="mega-cluster-head"
                    style={{
                      background: group.bg,
                      color: group.accent,
                      borderBottomColor: group.border,
                    }}
                  >
                    <span className="mega-cluster-head-left">
                      <GroupIcon size={13} />
                      <span>{group.shortTitle ?? group.title}</span>
                    </span>
                  </div>
                  <div className="mega-cluster-list">
                    {group.items.map((item) => (
                      <Link key={item.href} href={item.href} className="mega-cluster-link">
                        <span>{item.label}</span>
                        <ArrowRight size={11} />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function AdvancedMegaMenu() {
  return (
    <div className="mega-menu mega-menu-unified mega-menu-advanced">
      <div className="mega-intro">
        <div className="mega-feature-thumb">
          <Image
            src="/images/clinic/tour-digital-zone.webp"
            alt="CEREC CAD/CAM, Dental Microscope, and Dental Laser suite at Goel Dental"
            width={320}
            height={140}
          />
        </div>
        <span className="eyebrow">DIGITAL &amp; MICROSCOPIC STUDIO</span>
        <h3>Advanced Dental Solutions</h3>
        <p>Explore specialized technologies clustered across clinical suites for safer, same-day care.</p>
        <div className="mega-intro-links">
          <Link href="/advanced-dentistry" className="mega-view-all" style={{ paddingLeft: 0 }}>
            <span>View All Advanced Dentistry</span>
            <ArrowRight size={15} />
          </Link>
          <Link href="/about/technology" className="text-link" style={{ width: "fit-content" }}>
            <Sparkles size={13} /> See 19 Clinical Systems <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className="mega-clusters">
        {ADVANCED_NAV_GROUPS.map((cluster) => {
          const ClusterIcon = getAdvancedIcon(cluster.title);
          return (
            <div
              key={cluster.title}
              className="mega-cluster-card"
              style={{ borderColor: cluster.border }}
            >
              <div
                className="mega-cluster-head"
                style={{ background: cluster.bg, color: cluster.accent, borderBottomColor: cluster.border }}
              >
                <ClusterIcon size={14} />
                <span>{cluster.title}</span>
              </div>
              <div className="mega-cluster-list">
                {cluster.items.map((item) => (
                  <Link key={item.href} href={item.href} className="mega-cluster-link">
                    <span>{item.label}</span>
                    <ArrowRight size={12} />
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
