"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlignCenter,
  AlertCircle,
  ArrowUpRight,
  Baby,
  Calendar,
  CalendarCheck,
  Droplets,
  Moon,
  Phone,
  ShieldPlus,
  SmilePlus,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { trackEvent } from "@/lib/analytics";
import { GatedOfferModal } from "./gated-offer-modal";
import { useBookingModal } from "@/components/forms/booking-provider";

const CONCERN_ICONS: Record<string, LucideIcon> = {
  "tooth-pain": AlertCircle,
  "tooth-fillings": Wrench,
  "root-canal": Activity,
  "yellow-stained": Sparkles,
  "broken-chipped": ShieldPlus,
  "missing-tooth": SmilePlus,
  "crooked-gaps": AlignCenter,
  "teeth-grinding": Moon,
  "bleeding-gums": Droplets,
  "wisdom-tooth": AlertCircle,
  "my-child": Baby,
  "routine-checkup": CalendarCheck,
};

interface ConcernOption {
  id: string;
  label: string;
  badge: string;
  isUrgent?: boolean;
  specialist: string;
  headline: string;
  description: string;
  bookingConcern?: string;
  primaryType?: "book" | "link";
  primaryHref: string;
  primaryText: string;
  secondaryType: "book" | "link" | "offer";
  secondaryHref?: string;
  secondaryText: string;
}

const CONCERN_OPTIONS: ConcernOption[] = [
  {
    id: "tooth-pain",
    label: "Tooth pain",
    badge: "SAME-DAY ASSESSMENT • In-House Diagnostics",
    isUrgent: true,
    specialist: "Dr. Shikha Goel (MDS Endodontist)",
    headline: "Thorough Diagnosis & Fast Pain Relief Under One Roof",
    description:
      "Every toothache begins with a comprehensive clinical evaluation by Dr. Shikha Goel backed by in-house Sirona Digital RVG X-rays, Digital OPG, and 3D CBCT—pinpointing the exact cause immediately for quick, targeted relief.",
    bookingConcern: "Tooth Pain",
    primaryType: "book",
    primaryHref: "#appointment",
    primaryText: "Book an Appointment",
    secondaryType: "link",
    secondaryHref: "/emergency-dental-care",
    secondaryText: "Emergency Pain Care",
  },
  {
    id: "tooth-fillings",
    label: "Tooth fillings",
    badge: "SINGLE-VISIT REPAIR • From ₹1,500",
    specialist: "Dr. Shikha Goel (MDS Conservative Dentist)",
    headline: "Invisible, Biomimetic Tooth-Colored Fillings",
    description:
      "Stop small-to-moderate cavities before they reach the nerve. Restored in one gentle visit using German/US 3M™ & Dentsply nano-hybrid composites (or conservative CEREC Emax Inlays for deeper molar decay).",
    bookingConcern: "Tooth Pain",
    primaryHref: "/treatments/tooth-colored-fillings",
    primaryText: "Explore Tooth-Colored Fillings",
    secondaryType: "book",
    secondaryHref: "#appointment",
    secondaryText: "Book an Appointment",
  },
  {
    id: "root-canal",
    label: "Root canal treatment",
    badge: "1–2 VISIT MICROSCOPIC RCT • From ₹4,500",
    specialist: "Dr. Shikha Goel (MDS Endodontist)",
    headline: "Microscope-Assisted Root Canal & Same-Day Crown",
    description:
      "Save an infected or deeply painful tooth comfortably using 25× Dental Microscopy, electronic apex locators, and flexible rotary NiTi instruments—with chairside CEREC Emax caps available right after.",
    bookingConcern: "Tooth Pain",
    primaryHref: "/advanced-dentistry/microscopic-root-canal",
    primaryText: "Explore Root Canal Treatment",
    secondaryType: "book",
    secondaryHref: "#appointment",
    secondaryText: "Book an Appointment",
  },
  {
    id: "yellow-stained",
    label: "Stained or yellow teeth",
    badge: "SINGLE-VISIT BRIGHTENING • From ₹6,000",
    specialist: "Dr. Shikha Goel (MDS Cosmetic Dentist)",
    headline: "Lift Stubborn Coffee, Tobacco & Age Stains Safely",
    description:
      "Tea and tobacco stains clear best with warm-water Swiss EMS GBT Airflow, while deep yellowing brightens 4–10+ shades with Philips Dash & Zoom! LED Whitening.",
    bookingConcern: "Cleaning/GBT",
    primaryHref: "/treatments/teeth-whitening",
    primaryText: "Explore Teeth Whitening",
    secondaryType: "offer",
    secondaryText: "Check ₹2,500 Combo Offer",
  },
  {
    id: "broken-chipped",
    label: "Broken or chipped tooth",
    badge: "1-DAY RESTORATION • From ₹2,500",
    specialist: "Dr. Shikha Goel (MDS Conservative Dentist)",
    headline: "Restore Natural Strength & Shape in One Sitting",
    description:
      "Minor edge chips are sculpted seamlessly with Composite Bonding (₹2,500), while larger fractures are rebuilt in 60 minutes with CEREC Emax Inlays, Veneers, or Crowns.",
    bookingConcern: "Veneers/Crowns",
    primaryHref: "/treatments/dental-crowns",
    primaryText: "Explore Crowns & Veneers",
    secondaryType: "book",
    secondaryHref: "#appointment",
    secondaryText: "Book an Appointment",
  },
  {
    id: "missing-tooth",
    label: "Missing tooth",
    badge: "3D CBCT-GUIDED • Implants ₹17,000+",
    specialist: "Dr. Shikha Goel (MDS Implantologist)",
    headline: "Fixed, Natural-Feeling Tooth Replacement Under One Roof",
    description:
      "Replace missing teeth permanently with 3D CBCT-guided Osstem & Straumann Implants (Lifetime fixture warranty) or non-surgical Zirconia Bridges (₹24,000 / 3 units).",
    bookingConcern: "Implants",
    primaryHref: "/treatments/dental-implants",
    primaryText: "Explore Dental Implants",
    secondaryType: "link",
    secondaryHref: "/treatments/dental-bridges",
    secondaryText: "Compare Bridges",
  },
  {
    id: "crooked-gaps",
    label: "Crooked or gapped teeth",
    badge: "FREE 3D SMILE PREVIEW • From ₹35,000",
    specialist: "Dr. Prince Bedi (MDS Orthodontist)",
    headline: "Discreet Aligners or Braces Planned in 3D",
    description:
      "Preview your future smile before starting with Invisalign® & Novoalign Clear Aligners (₹80,000+), or choose all-inclusive Metal (₹35k+) and Ceramic Braces (₹45k+).",
    bookingConcern: "Aligners/Braces",
    primaryHref: "/treatments/invisalign-clear-aligners",
    primaryText: "Explore Invisalign & Aligners",
    secondaryType: "link",
    secondaryHref: "/treatments/dental-braces",
    secondaryText: "Compare Braces",
  },
  {
    id: "teeth-grinding",
    label: "Teeth grinding / Jaw pain",
    badge: "IN-HOUSE 24-HR DELIVERY • Custom Thickness",
    specialist: "Dr. Shikha Goel (MDS Restorative Dentist)",
    headline: "Protect Enamel & Crowns with In-House Night Guards",
    description:
      "Stop morning headaches, jaw tension, and enamel wear with custom-calibrated Soft, Dual-Laminate, or Hard splints fabricated in-house on our German Erkoform 3D Motion machine.",
    bookingConcern: "Veneers/Crowns",
    primaryHref: "/treatments/night-guard",
    primaryText: "Explore Custom Night Guard",
    secondaryType: "book",
    secondaryHref: "#appointment",
    secondaryText: "Book an Appointment",
  },
  {
    id: "bleeding-gums",
    label: "Bleeding gums",
    badge: "GENTLE BIOFILM CARE • 1 Visit (45 Mins)",
    specialist: "Dr. Ambika Sharma (MDS Periodontist)",
    headline: "Painless Ultrasonic & Swiss EMS GBT Gum Therapy",
    description:
      "Bleeding while brushing or persistent bad breath is an early sign of gum inflammation. Warm-water EMS Airflow clears plaque gently without harsh scraping.",
    bookingConcern: "Cleaning/GBT",
    primaryHref: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
    primaryText: "Explore EMS GBT Cleaning",
    secondaryType: "book",
    secondaryHref: "#appointment",
    secondaryText: "Book an Appointment",
  },
  {
    id: "wisdom-tooth",
    label: "Wisdom tooth pain",
    badge: "IN-HOUSE OPG X-RAY • Same-Day Care",
    specialist: "Dr. Saloni Gupta (MDS Oral Surgeon)",
    headline: "Comfortable, Atraumatic Wisdom Tooth Removal",
    description:
      "Jaw swelling or pain at the back of your mouth often points to an impacted wisdom tooth. Diagnosed immediately with our in-house Digital OPG and removed gently with PRF healing support.",
    bookingConcern: "Tooth Pain",
    primaryHref: "/treatments/wisdom-tooth-extraction",
    primaryText: "Explore Wisdom Extraction",
    secondaryType: "book",
    secondaryHref: "#appointment",
    secondaryText: "Book an Appointment",
  },
  {
    id: "my-child",
    label: "My child",
    badge: "DEDICATED KIDS DENTISTRY • Gentle Care",
    specialist: "Dr. Pravesh Bhardwaj (MDS Pedodontist)",
    headline: "Calm, Tear-Free Dentistry Tailored for Little Smiles",
    description:
      "With playful Tell-Show-Do guidance and mild Nitrous Oxide comfort care when needed, children undergo painless fluoride fillings, gentle kids root canals, and early jaw-growth checkups.",
    bookingConcern: "Kids",
    primaryHref: "/treatments/kids-fillings",
    primaryText: "Explore Kids Dentistry",
    secondaryType: "book",
    secondaryHref: "#appointment",
    secondaryText: "Book Child's Visit",
  },
  {
    id: "routine-checkup",
    label: "Routine checkup & cleaning",
    badge: "PREVENTIVE CARE • 6-Month Wellness Visit",
    specialist: "Dr. Shikha Goel & Dr. Ambika Sharma",
    headline: "Complete Checkup, Digital X-Ray & Gentle EMS GBT Cleaning",
    description:
      "Stay cavity-free with an unhurried specialist exam, early decay screening, and warm-water Swiss EMS GBT biofilm cleaning—leaving teeth visibly brighter and gums healthier in 45 minutes.",
    bookingConcern: "Cleaning/GBT",
    primaryHref: "/treatments/teeth-cleaning-scaling",
    primaryText: "Explore Teeth Cleaning",
    secondaryType: "book",
    secondaryHref: "#appointment",
    secondaryText: "Book Checkup",
  },
];

const MOBILE_AUTO_SCROLL_MS = 5000;

export function ConcernTriage() {
  const [selectedId, setSelectedId] = useState<string>(CONCERN_OPTIONS[0].id);
  const [offerOpen, setOfferOpen] = useState(false);
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);
  const { openBookingModal } = useBookingModal();
  const chipsRef = useRef<HTMLDivElement | null>(null);
  const chipElsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const userInteractedRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const autoIdxRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const current = CONCERN_OPTIONS.find((item) => item.id === selectedId) ?? CONCERN_OPTIONS[0];

  const stopAutoScroll = useCallback(() => {
    userInteractedRef.current = true;
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const centerChipAtIndex = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const container = chipsRef.current;
    const chip = chipElsRef.current[index];
    if (!container || !chip) return;
    const targetLeft = chip.offsetLeft - (container.clientWidth - chip.offsetWidth) / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior });
  }, []);

  // Track which pill is centered on mobile for the subtle indicator dots
  const handleChipsScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const container = chipsRef.current;
      if (!container) return;
      const centerX = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;
      chipElsRef.current.forEach((chip, idx) => {
        if (!chip) return;
        const chipCenter = chip.offsetLeft + chip.offsetWidth / 2;
        const dist = Math.abs(chipCenter - centerX);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      autoIdxRef.current = closestIdx;
      setActiveMobileIdx(closestIdx);
      if (window.matchMedia("(max-width: 640px)").matches) {
        const centeredItem = CONCERN_OPTIONS[closestIdx];
        if (centeredItem) {
          setSelectedId(centeredItem.id);
        }
      }
    });
  }, []);

  // Mobile-only 5s auto-scroll until the user manually scrolls or clicks
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mobileQuery = window.matchMedia("(max-width: 640px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const startIfEligible = () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (!mobileQuery.matches || reducedMotionQuery.matches || userInteractedRef.current) {
        return;
      }
      timerRef.current = window.setInterval(() => {
        if (userInteractedRef.current || document.visibilityState !== "visible") return;
        const nextIdx = (autoIdxRef.current + 1) % CONCERN_OPTIONS.length;
        autoIdxRef.current = nextIdx;
        setActiveMobileIdx(nextIdx);
        setSelectedId(CONCERN_OPTIONS[nextIdx].id);
        centerChipAtIndex(nextIdx, "smooth");
      }, MOBILE_AUTO_SCROLL_MS);
    };

    startIfEligible();
    mobileQuery.addEventListener("change", startIfEligible);
    reducedMotionQuery.addEventListener("change", startIfEligible);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      mobileQuery.removeEventListener("change", startIfEligible);
      reducedMotionQuery.removeEventListener("change", startIfEligible);
    };
  }, [centerChipAtIndex]);

  const handleDirectBooking = () => {
    openBookingModal({
      concern: current.bookingConcern,
      note: current.label,
      source: "symptom_triage",
    });
  };

  return (
    <>
      <div className="gd-triage">
        <div
          ref={chipsRef}
          className="gd-triage-chips"
          role="group"
          aria-label="Select your dental concern"
          onTouchStart={stopAutoScroll}
          onPointerDown={stopAutoScroll}
          onWheel={stopAutoScroll}
          onScroll={handleChipsScroll}
        >
          {CONCERN_OPTIONS.map((item, idx) => {
            const active = item.id === selectedId;
            const ChipIcon = CONCERN_ICONS[item.id] ?? Sparkles;
            return (
              <button
                type="button"
                key={item.id}
                ref={(el) => {
                  chipElsRef.current[idx] = el;
                }}
                aria-pressed={active}
                className={`gd-triage-chip${active ? " active" : ""}${item.isUrgent ? " is-urgent" : ""}`}
                onClick={() => {
                  stopAutoScroll();
                  setSelectedId(item.id);
                  autoIdxRef.current = idx;
                  setActiveMobileIdx(idx);
                  if (typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches) {
                    centerChipAtIndex(idx, "smooth");
                  }
                  trackEvent("triage_select", { concern: item.id });
                }}
              >
                <span className="gd-triage-chip-icon" aria-hidden="true">
                  <ChipIcon size={15} />
                </span>
                <span className="gd-triage-chip-label">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="gd-triage-mobile-indicator" aria-hidden="true">
          <div className="gd-triage-mobile-dots">
            {CONCERN_OPTIONS.map((item, idx) => (
              <span
                key={item.id}
                className={`gd-triage-mobile-dot${idx === activeMobileIdx ? " active" : ""}`}
              />
            ))}
          </div>
          <span className="gd-triage-mobile-hint">
            {activeMobileIdx + 1} / {CONCERN_OPTIONS.length} · Swipe
          </span>
        </div>

        <div className="gd-triage-panel">
          <div className="gd-triage-top">
            <span className={`gd-triage-badge${current.isUrgent ? " urgent" : ""}`}>{current.badge}</span>
            <span className="gd-triage-doc">
              <Sparkles size={14} /> Recommended Specialist: <strong>{current.specialist}</strong>
            </span>
          </div>
          <h3 className="gd-triage-headline">{current.headline}</h3>
          <p>{current.description}</p>
          <div className="gd-triage-actions">
            {current.primaryType === "book" ? (
              <button type="button" className="button button-primary" onClick={handleDirectBooking}>
                {current.primaryText} <Calendar size={16} />
              </button>
            ) : (
              <Link href={current.primaryHref} className="button button-primary">
                {current.primaryText} <ArrowUpRight size={16} />
              </Link>
            )}

            {current.secondaryType === "offer" ? (
              <button
                type="button"
                className="button button-accent"
                onClick={() => {
                  setOfferOpen(true);
                  trackEvent("check_offer_click", { location: "symptom_triage" });
                }}
              >
                {current.secondaryText} <ArrowUpRight size={16} />
              </button>
            ) : current.secondaryType === "book" ? (
              <button type="button" className="button button-outline" onClick={handleDirectBooking}>
                {current.secondaryText} <Calendar size={15} />
              </button>
            ) : current.secondaryHref ? (
              <Link href={current.secondaryHref} className="button button-outline">
                {current.secondaryText} <ArrowUpRight size={15} />
              </Link>
            ) : null}

            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="gd-triage-call"
              onClick={() => trackEvent("call_9310207552", { location: "symptom_triage" })}
            >
              <Phone size={15} /> {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {offerOpen && <GatedOfferModal mode="whitening" onClose={() => setOfferOpen(false)} />}
    </>
  );
}
