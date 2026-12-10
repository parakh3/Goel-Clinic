import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { BookAppointmentButton } from "@/components/forms/booking-provider";

interface ClinicCtaBannerProps {
  eyebrow?: string;
  heading: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function ClinicCtaBanner({
  eyebrow = "GOEL DENTAL · MALVIYA NAGAR, SOUTH DELHI",
  heading,
  primaryCtaLabel = "Book Consultation",
  primaryCtaHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: ClinicCtaBannerProps) {
  return (
    <section className="whitening-final-cta">
      <div className="container">
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h2>{heading}</h2>
        <p>{CLINIC_INFO.malviyaNagar.address}</p>
        <p>Clinic Hours: {CLINIC_INFO.hoursPrimary}</p>
        <div>
          {primaryCtaHref === "/contact" ? (
            <BookAppointmentButton className="button button-primary" source="cta_banner">
              {primaryCtaLabel} <ArrowUpRight size={16} />
            </BookAppointmentButton>
          ) : (
            <Link href={primaryCtaHref} className="button button-primary">
              {primaryCtaLabel} <ArrowUpRight size={16} />
            </Link>
          )}
          {secondaryLabel && secondaryHref ? (
            secondaryHref === "/contact" ? (
              <BookAppointmentButton className="button button-light" source="cta_banner_secondary">
                {secondaryLabel}
              </BookAppointmentButton>
            ) : (
              <Link href={secondaryHref} className="button button-light">
                {secondaryLabel}
              </Link>
            )
          ) : (
            <a
              href={CLINIC_INFO.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-light"
            >
              <MessageCircle size={16} /> WhatsApp {CLINIC_INFO.phoneDisplay}
            </a>
          )}
          <a className="whitening-call-link" href={`tel:${CLINIC_INFO.phoneRaw}`}>
            <Phone size={16} /> Call {CLINIC_INFO.phoneShort}
          </a>
        </div>
      </div>
    </section>
  );
}

