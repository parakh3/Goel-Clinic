import Link from "next/link";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Baby,
  Building2,
  Cpu,
  HeartHandshake,
  Layers,
  Microscope,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import {
  ABOUT_NAV_ITEMS,
  ADVANCED_NAV_GROUPS,
  ADVANCED_NAV_ITEMS,
  TREATMENTS_NAV_ITEMS,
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

function getTreatmentIcon(group?: string): LucideIcon {
  switch (group) {
    case "Kids Dentistry":
      return Baby;
    case "Orthodontics":
      return Smile;
    case "Implants & Surgery":
      return Layers;
    case "Restorative Care":
      return Stethoscope;
    case "Preventive Care":
      return HeartHandshake;
    default:
      return Sparkles;
  }
}

function getAdvancedIcon(group?: string): LucideIcon {
  if (group === "Chairside CEREC Same-Day Suite") return Cpu;
  if (group === "3D Digital Smile and Lab Suite" || group === "3D Digital Smile & Lab Suite") return Sparkles;
  if (group === "Complex Full Arch & Surgical Implantology" || group === "Complex Full-Arch & Surgical Implantology") return Layers;
  return Microscope;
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

export function TreatmentsMegaMenu() {
  return (
    <MegaMenuPanel
      imageSrc="/images/clinic/zoom-whitening.webp"
      imageAlt="Complete range of dental treatments at Goel Dental"
      eyebrow="OUR TREATMENTS"
      title="Complete Dental Care"
      description="Transparent published fees, specialist diagnosis, and hygiene + whitening combo privileges."
      viewAllHref="/treatments"
      viewAllLabel={`View All Treatments (${TREATMENTS_NAV_ITEMS.length})`}
      secondaryHref="/fees"
      secondaryLabel="Unlock 2026 Fee Guide"
      items={TREATMENTS_NAV_ITEMS}
      columns={3}
      getIcon={(item) => getTreatmentIcon(item.group)}
    />
  );
}

export function AdvancedMegaMenu() {
  return (
    <div className="mega-menu mega-menu-unified mega-menu-advanced">
      <div className="mega-intro">
        <div className="mega-feature-thumb">
          <Image
            src="/images/clinic/tour-digital-zone.webp"
            alt="CEREC CAD/CAM and Robotic Dentistry at Goel Dental"
            width={320}
            height={140}
          />
        </div>
        <span className="eyebrow">DIGITAL &amp; MICROSCOPIC STUDIO</span>
        <h3>Advanced Dental Solutions</h3>
        <p>Explore 16 specialized technologies clustered across four clinical suites for safer, same-day care.</p>
        <div className="mega-intro-links">
          <Link href="/advanced-dentistry" className="mega-view-all" style={{ paddingLeft: 0 }}>
            <span>View All Advanced Dentistry ({ADVANCED_NAV_ITEMS.length})</span>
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
