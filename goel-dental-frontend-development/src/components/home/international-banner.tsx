"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Video } from "lucide-react";
import { VideoConsultModal } from "@/components/forms/video-consult-modal";
import { trackEvent } from "@/lib/analytics";

export function InternationalBanner() {
  const [videoOpen, setVideoOpen] = useState(false);

  const openVideoConsult = (location: string) => {
    setVideoOpen(true);
    trackEvent("book_video_preconsult_open", { location });
  };

  return (
    <>
      <div className="intl-banner">
        <div>
          <span className="eyebrow eyebrow-light">
            <Globe size={14} /> FOR INTERNATIONAL VISITORS, EXPATS &amp; NRIs
          </span>
          <h2>
            World-class dentistry in South Delhi—<em>whether visiting or planning from abroad.</em>
          </h2>
          <p>
            Already in Delhi or flying in for care? Save 65–75% vs. US, UK &amp; Australian fees with 1-day CEREC
            E.max veneers &amp; crowns, microscopic root canals, and 3D CBCT-guided implants with immediate
            temporaries—backed by QCI-certified sterilization, written warranties, and pre-travel video consults with Dr.
            Shikha Goel (MDS).
          </p>
          <div className="intl-actions">
            <Link href="/international-patients" className="button button-light">
              International Patients Guide <ArrowUpRight size={16} />
            </Link>
            <button
              type="button"
              className="button button-accent"
              onClick={() => openVideoConsult("intl_banner_cta")}
            >
              <Video size={16} /> Book Video Pre-Consult <ArrowUpRight size={16} />
            </button>
            <a href="#fee-estimator" className="button intl-outline-light">
              Compare 2026 USD/INR Fees <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="intl-stats">
          <Link href="/international-patients#cost-comparison" className="intl-stat-card intl-stat-link">
            <strong>65–75%</strong>
            <span>Savings vs. US, UK &amp; AU dental fees</span>
            <small>Cost Comparison ↗</small>
          </Link>
          <Link href="/about/technology" className="intl-stat-card intl-stat-link">
            <strong>1–5 Days</strong>
            <span>Same-day CEREC crowns, veneers &amp; fast-track care</span>
            <small>About Goel Dental &gt; Technology ↗</small>
          </Link>
          <Link href="/about/sterilization" className="intl-stat-card intl-stat-link">
            <strong>QCI</strong>
            <span>Certified sterilization &amp; written warranties</span>
            <small>About Goel Dental &gt; Sterilization ↗</small>
          </Link>
          <button
            type="button"
            className="intl-stat-card intl-stat-link intl-stat-btn"
            onClick={() => openVideoConsult("intl_stat_card")}
          >
            <strong>Free Video Consult</strong>
            <span>Pre-travel consult &amp; X-ray review with Dr. Shikha</span>
            <small>Book Video Pre-Consult ↗</small>
          </button>
        </div>
      </div>

      {videoOpen && <VideoConsultModal onClose={() => setVideoOpen(false)} />}
    </>
  );
}

