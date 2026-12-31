"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Download, FileText, MessageCircle, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { trackEvent } from "@/lib/analytics";
import { useBookingModal } from "@/components/forms/booking-provider";
import { GatedOfferModal } from "@/components/ui/gated-offer-modal";

export interface TreatmentCtaGroupProps {
  location: string;
  variant?: "hero" | "inline" | "dark";
  bookLabel: string;
  bookEvent: string;
  category: string;
  concern?: string;
  note: string;
  whatsappText: string;
  whatsappButtonText?: string;
  checkOfferLabel?: string;
  checkOfferSublabel?: string;
  checkOfferMode?: "whitening" | "quote" | "veneers" | "rct" | "scaling";
  ctaLink?: { label: string; href: string; download?: boolean };
}

export function TreatmentCtaGroup({
  location,
  variant = "hero",
  bookLabel,
  bookEvent,
  category,
  concern,
  note,
  whatsappText,
  whatsappButtonText,
  checkOfferLabel,
  checkOfferSublabel,
  checkOfferMode = "veneers",
  ctaLink,
}: TreatmentCtaGroupProps) {
  const { openBookingModal } = useBookingModal();
  const [offerOpen, setOfferOpen] = useState(false);

  const whatsappUrl = `${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(whatsappText)}`;

  const bookBtnClass =
    variant === "hero" ? "button button-dark" : "button button-primary";
  const waBtnClass =
    variant === "dark" ? "button button-light" : "button button-outline";
  const callClass =
    variant === "dark" ? "whitening-call-link" : "button button-outline";

  const cleanSublabel = checkOfferSublabel?.trim();

  const handleBook = () => {
    trackEvent(bookEvent, {
      event_category: category,
      location,
    });
    openBookingModal({
      concern,
      note,
      source: `${category}_${location}`,
    });
  };

  const handleOpenOffer = () => {
    trackEvent("check_offer", {
      event_category: category,
      location,
    });
    setOfferOpen(true);
  };

  return (
    <>
      <div className="braces-cta-group">
        <button type="button" className={bookBtnClass} onClick={handleBook}>
          {bookLabel} <ArrowUpRight size={16} />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={waBtnClass}
          onClick={() =>
            trackEvent("whatsapp_us", {
              event_category: category,
              location,
            })
          }
        >
          <MessageCircle size={16} />{" "}
          {whatsappButtonText ??
            (variant === "hero"
              ? "WhatsApp"
              : `WhatsApp +91 ${CLINIC_INFO.phoneShort}`)}
        </a>

        {ctaLink ? (
          <a
            href={ctaLink.href}
            download={ctaLink.download ? true : undefined}
            target={ctaLink.download ? undefined : "_blank"}
            rel={ctaLink.download ? undefined : "noopener noreferrer"}
            className={variant === "dark" ? "button button-light" : "button button-outline"}
            onClick={() =>
              trackEvent("download_care_guide", {
                event_category: category,
                location,
              })
            }
          >
            {ctaLink.download ? (
              <Download size={16} aria-hidden="true" />
            ) : (
              <FileText size={16} aria-hidden="true" />
            )}{" "}
            {ctaLink.label}
          </a>
        ) : (
          checkOfferLabel &&
          !cleanSublabel && (
            <button
              type="button"
              className="button button-accent"
              onClick={handleOpenOffer}
            >
              {checkOfferLabel} <ArrowUpRight size={16} />
            </button>
          )
        )}

        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className={callClass}
          onClick={() =>
            trackEvent("call_9310207552", {
              event_category: category,
              location,
            })
          }
        >
          <Phone size={16} /> Call {CLINIC_INFO.phoneShort}
        </a>
      </div>

      {checkOfferLabel && cleanSublabel && (
        <button
          type="button"
          className="whitening-offer-trigger"
          onClick={handleOpenOffer}
        >
          {checkOfferLabel} <span>{cleanSublabel}</span>
          <ArrowRight size={16} />
        </button>
      )}

      {offerOpen && (
        <GatedOfferModal
          mode={checkOfferMode}
          defaultTreatment={note}
          onClose={() => setOfferOpen(false)}
        />
      )}
    </>
  );
}

export function InlineOfferLink({
  label,
  mode,
  defaultTreatment,
}: {
  label: string;
  mode: "whitening" | "quote" | "veneers" | "rct" | "scaling";
  defaultTreatment?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="text-link gd-inline-offer-btn"
        onClick={() => {
          trackEvent("check_offer", {
            event_category: mode,
            location: "inline_rich_text",
          });
          setOpen(true);
        }}
      >
        {label} <ArrowUpRight size={14} />
      </button>
      {open && (
        <GatedOfferModal
          mode={mode}
          defaultTreatment={defaultTreatment}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

