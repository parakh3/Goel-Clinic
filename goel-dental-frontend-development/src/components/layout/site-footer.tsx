import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { FOOTER_EXPLORE_LINKS, FOOTER_POPULAR_LINKS } from "@/data/navigation";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light">
            <Image src="/goel-dental-logo.png" alt="Goel Dental" width={150} height={48} />
          </Link>
          <p>
            Thoughtful, advanced dental care designed around you in South Delhi. Microscope endodontics, same-day CEREC crowns, robotic implants, and transparent written fees.
          </p>
          <div className="social-links">
            <a
              href="https://www.facebook.com/goel.dental"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              f
            </a>
            <a
              href={CLINIC_INFO.whatsappBase}
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              WA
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
          <span className="footer-address">
            <MapPin size={16} />
            <strong>Kalkaji</strong>
            <span>{CLINIC_INFO.kalkaji.address}</span>
          </span>
          <span>
            Hours: {CLINIC_INFO.hoursPrimary}
            <br />
            {CLINIC_INFO.hoursNote}
          </span>
          <a href={`tel:${CLINIC_INFO.phoneRaw}`}>
            <Phone size={15} /> {CLINIC_INFO.phoneDisplay}
          </a>
          <a href={`tel:${CLINIC_INFO.emergencyPhoneRaw}`}>
            <Phone size={15} /> Emergency: {CLINIC_INFO.emergencyPhoneDisplay}
          </a>
          <a href={`tel:${CLINIC_INFO.landlineRaw}`}>
            <Phone size={15} /> {CLINIC_INFO.landlineDisplay}
          </a>
          <a href={`mailto:${CLINIC_INFO.email}`}>
            <Mail size={15} /> {CLINIC_INFO.email}
          </a>
          <Link href="/contact" className="footer-book">
            Book your visit <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Goel Dental Care. All rights reserved.</span>
        <div className="footer-bottom-links">
          <Link href="/about/credibility">QCI Certified · 4.8★ (719+ Reviews)</Link>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
