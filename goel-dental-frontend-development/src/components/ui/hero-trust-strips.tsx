import Link from "next/link";
import { Clock, Globe, Microscope, Users } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

interface HeroTrustStripsProps {
  className?: string;
}

export function HeroTrustStrips({ className }: HeroTrustStripsProps) {
  return (
    <div className={className ? `gd-hero-trust-wrap ${className}` : "gd-hero-trust-wrap"}>
      {/* Continuous Trust Credentials Ticker Strip */}
      <div
        className="gd-trust-marquee"
        aria-label="Clinic credentials and verified patient review milestones"
      >
        <div className="gd-trust-marquee-track">
          {[0, 1].map((dup) => (
            <div className="gd-trust-marquee-group" key={dup} aria-hidden={dup === 1}>
              {CLINIC_INFO.trustTickerItems.map((item) => (
                <span key={`${dup}-${item}`} className="gd-trust-marquee-item">
                  <span className="gd-trust-marquee-star" aria-hidden="true">
                    ★
                  </span>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 4-Column Quick-Link Clinical Strength Bar */}
      <div className="gd-hero-strip">
        <div className="container gd-hero-strip-grid">
          <Link href="/about/technology" className="gd-hero-strip-item">
            <span className="gd-strip-icon">
              <Microscope size={20} />
            </span>
            <div>
              <strong>Advanced Technology</strong>
              <span>CEREC, Dental Microscope &amp; Dental Laser</span>
            </div>
          </Link>
          <Link href="/international-patients" className="gd-hero-strip-item">
            <span className="gd-strip-icon">
              <Globe size={20} />
            </span>
            <div>
              <strong>International Patients</strong>
              <span>Dedicated travel &amp; 1-trip plans</span>
            </div>
          </Link>
          <Link href="/advanced-dentistry/same-day-cad-cam-crown" className="gd-hero-strip-item">
            <span className="gd-strip-icon">
              <Clock size={20} />
            </span>
            <div>
              <strong>Same Day Treatments</strong>
              <span>Single-sitting RCT &amp; CAD/CAM</span>
            </div>
          </Link>
          <Link href="/about/team" className="gd-hero-strip-item">
            <span className="gd-strip-icon">
              <Users size={20} />
            </span>
            <div>
              <strong>Experienced Dentists</strong>
              <span>8 MDS specialists under one roof</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

