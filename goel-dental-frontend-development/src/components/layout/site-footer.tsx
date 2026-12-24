import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { FOOTER_EXPLORE_LINKS, FOOTER_POPULAR_LINKS } from "@/data/navigation";
import { BookAppointmentButton } from "@/components/forms/booking-provider";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light">
            <Image
              src="/goel-dental-logo-white.png"
              alt="Goel Dental — A Place Where Smile Begins"
              width={208}
              height={36}
            />
          </Link>
          <p>
            Thoughtful, advanced dental care designed around you in South Delhi. Microscope endodontics, same-day CEREC
            crowns, 3D CBCT-guided implants, and transparent written fees.
          </p>
          <div className="social-links" aria-label="Goel Dental social and review profiles">
            <a
              href={CLINIC_INFO.social.googleReviews}
              aria-label="Google Reviews"
              title="Google Reviews"
              target="_blank"
              rel="noopener noreferrer"
            >
              G★
            </a>
            <a
              href={CLINIC_INFO.social.youtube}
              aria-label="YouTube"
              title="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              YT
            </a>
            <a
              href={CLINIC_INFO.social.instagram}
              aria-label="Instagram"
              title="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              IG
            </a>
            <a
              href={CLINIC_INFO.whatsappBase}
              aria-label="WhatsApp"
              title="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              WA
            </a>
            <a
              href={CLINIC_INFO.social.facebook}
              aria-label="Facebook"
              title="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              f
            </a>
          </div>
        </div>

        <div className="footer-column">
          <span className="footer-heading">Explore</span>
          {FOOTER_EXPLORE_LINKS.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-column">
          <span className="footer-heading">Popular Care</span>
          {FOOTER_POPULAR_LINKS.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-column footer-contact">
          <span className="footer-heading">Visit &amp; Hours</span>
          <span className="footer-address">
            <MapPin size={16} />
            <strong>Malviya Nagar</strong>
            <span>{CLINIC_INFO.malviyaNagar.address}</span>
          </span>
          <span>
            Hours: Saturday – Thursday: 9:30 AM – 8:00 PM
            <br />
            Friday: Closed (Prior appointment / emergency only)
          </span>
          <a href={`tel:${CLINIC_INFO.phoneRaw}`}>
            <Phone size={15} /> Direct: +91 9310207552
          </a>
          <a href={`tel:${CLINIC_INFO.emergencyPhoneRaw}`}>
            <Phone size={15} /> Emergency: +91 8826948621
          </a>
          <a href={`tel:${CLINIC_INFO.landlineRaw}`}>
            <Phone size={15} /> Landline: {CLINIC_INFO.landlineDisplay}
          </a>
          <a href={`mailto:${CLINIC_INFO.email}`}>
            <Mail size={15} /> {CLINIC_INFO.email}
          </a>
          <BookAppointmentButton className="footer-book" source="footer">
            Book your visit <ArrowUpRight size={15} />
          </BookAppointmentButton>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 Goel Dental. All rights reserved.</span>
        <div className="footer-bottom-links">
          <Link href="/about/credibility">QCI Certified</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
