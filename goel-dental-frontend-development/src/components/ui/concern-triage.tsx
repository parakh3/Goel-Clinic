"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone, Sparkles } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { trackEvent } from "@/lib/analytics";

interface ConcernOption {
  id: string;
  label: string;
  urgency: string;
  isUrgent?: boolean;
  specialist: string;
  recommendation: string;
  primaryHref: string;
  primaryText: string;
  secondaryHref?: string;
  secondaryText?: string;
}

const CONCERN_OPTIONS: ConcernOption[] = [
  {
    id: "tooth-pain",
    label: "Tooth pain",
    urgency: "SAME-DAY ASSESSMENT ADVISED",
    isUrgent: true,
    specialist: "Dr. Shikha Goel (MDS Endodontist)",
    recommendation:
      "Throbbing pain, hot/cold lingering sensitivity, or pain when biting often points to deep decay or nerve inflammation. Call first—we fit urgent pain relief in the same day whenever possible.",
    primaryHref: "/advanced-dentistry/single-sitting-root-canal",
    primaryText: "Explore Single-Sitting RCT",
    secondaryHref: "/emergency-dental-care",
    secondaryText: "Emergency Pain Protocol",
  },
  {
    id: "yellow-stained",
    label: "Stained or yellow teeth",
    urgency: "PLANNED AESTHETIC VISIT",
    specialist: "Dr. Shikha Goel (Cosmetic Dentist)",
    recommendation:
      "Yellow aging or coffee discoloration responds best to Pola Office (₹6k), Philips Dash (₹8k), or Zoom! LED (₹18k). External tobacco/tar stains need Swiss EMS GBT Airflow cleaning first; chalky fluorosis spots may suit E.max veneers.",
    primaryHref: "/treatments/teeth-whitening",
    primaryText: "Compare Whitening & Offers",
    secondaryHref: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
    secondaryText: "EMS GBT Stain Removal",
  },
  {
    id: "broken-chipped",
    label: "Broken or chipped tooth",
    urgency: "WITHIN 24–48 HOURS",
    specialist: "Dr. Shikha Goel (Conservative Dentist)",
    recommendation:
      "Minor front chips can be rebuilt painlessly in 30 minutes with Dental Bonding (₹2,000–₹3,500). Larger molar fractures can be restored in one visit with a Same-Day CEREC Ceramic Crown.",
    primaryHref: "/treatments/dental-bonding",
    primaryText: "Explore Dental Bonding",
    secondaryHref: "/advanced-dentistry/same-day-cad-cam-crown",
    secondaryText: "Same-Day CEREC Crown",
  },
  {
    id: "missing-tooth",
    label: "Missing tooth",
    urgency: "FREE IMPLANT CONSULTATION",
    specialist: "Dr. Jatin Kalra (Implantologist)",
    recommendation:
      "Book a free implant consultation with 3D CBCT planning. Choose between standalone implants (from ₹17,000), Claronav robotic placement, All-on-4 full-arch teeth, or fixed zirconia bridges.",
    primaryHref: "/treatments/dental-implants",
    primaryText: "Explore Dental Implants",
    secondaryHref: "/advanced-dentistry/robotic-dentistry",
    secondaryText: "Robotic Implant Surgery",
  },
  {
    id: "crooked-gaps",
    label: "Crooked or gapped teeth",
    urgency: "3D SMILE PREVIEW AVAILABLE",
    specialist: "Dr. Prince Bedi (MDS Orthodontist)",
    recommendation:
      "Close front gaps or straighten crowding with Invisalign clear aligners (with instant 3D scan preview), ceramic braces, or fast aesthetic E.max veneers depending on your timeline.",
    primaryHref: "/treatments/invisalign",
    primaryText: "Explore Invisalign & Aligners",
    secondaryHref: "/treatments/dental-veneers",
    secondaryText: "Compare E.max Veneers",
  },
  {
    id: "bleeding-gums",
    label: "Bleeding gums",
    urgency: "HYGIENE & PERIODONTAL CARE",
    specialist: "Dr. Ambika Sharma (Periodontist)",
    recommendation:
      "Bleeding while brushing or persistent bad breath indicates plaque biofilm and tartar below the gumline. Swiss EMS GBT Airflow cleaning removes stubborn biofilm gently without cold sensitivity.",
    primaryHref: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
    primaryText: "Explore EMS GBT Cleaning",
    secondaryHref: "/treatments/scaling-and-polishing",
    secondaryText: "Ultrasonic Scaling",
  },
  {
    id: "wisdom-tooth",
    label: "Wisdom tooth pain",
    urgency: "PROMPT SURGICAL REVIEW",
    specialist: "Dr. Saloni Gupta (Oral Surgeon)",
    recommendation:
      "Swollen gum flaps around a back molar or jaw stiffness need an on-site OPG X-ray to check impaction angle and nerve distance before painless surgical extraction.",
    primaryHref: "/treatments/wisdom-teeth-extraction",
    primaryText: "Wisdom Tooth Extraction",
    secondaryHref: "/emergency-dental-care",
    secondaryText: "Swelling & First Aid",
  },
  {
    id: "my-child",
    label: "My child",
    urgency: "DEDICATED KIDS SUITE",
    specialist: "Dr. Loveleen Gupta (Pediatric Dentist)",
    recommendation:
      "Our Malviya Nagar clinic includes a calm, child-friendly operatory with topical numbing, fluoride fillings, kids' root canals, and gentle Nitrous Oxide laughing-gas comfort.",
    primaryHref: "/treatments/kids-fillings",
    primaryText: "Kids Dental Care",
    secondaryHref: "/treatments/kids-orthodontics",
    secondaryText: "Kids Orthodontics",
  },
];

export function ConcernTriage() {
  const [selectedId, setSelectedId] = useState<string>(CONCERN_OPTIONS[0].id);
  const current = CONCERN_OPTIONS.find((item) => item.id === selectedId) ?? CONCERN_OPTIONS[0];

  return (
    <div className="gd-triage">
      <div className="gd-triage-chips" role="group" aria-label="Select your dental concern">
        {CONCERN_OPTIONS.map((item) => {
          const active = item.id === selectedId;
          return (
            <button
              type="button"
              key={item.id}
              aria-pressed={active}
              className={`gd-triage-chip${active ? " active" : ""}`}
              onClick={() => {
                setSelectedId(item.id);
                trackEvent("triage_select", { concern: item.id });
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="gd-triage-panel">
        <div className="gd-triage-top">
          <span className={`gd-triage-badge${current.isUrgent ? " urgent" : ""}`}>{current.urgency}</span>
          <span className="gd-triage-doc">
            <Sparkles size={14} /> Recommended Specialist: <strong>{current.specialist}</strong>
          </span>
        </div>
        <p>{current.recommendation}</p>
        <div className="gd-triage-actions">
          <Link href={current.primaryHref} className="button button-primary">
            {current.primaryText} <ArrowUpRight size={16} />
          </Link>
          {current.secondaryHref && current.secondaryText && (
            <Link href={current.secondaryHref} className="button button-outline">
              {current.secondaryText}
            </Link>
          )}
          <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="gd-triage-call">
            <Phone size={15} /> {CLINIC_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}

