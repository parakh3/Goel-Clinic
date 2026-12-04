"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bot,
  Calendar,
  IndianRupee,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Phone,
  ScanFace,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { trackEvent } from "@/lib/analytics";
import { GatedOfferModal } from "./gated-offer-modal";

const QUICK_PROMPTS = [
  {
    q: "How much does teeth whitening cost?",
    a: "Pola Office is ₹6,000 (45 mins), Philips Dash is ₹8,000, and Philips Zoom! LED is ₹18,000. Unlock up to ₹2,500 OFF on EMS GBT Cleaning + Whitening combos.",
    href: "/treatments/teeth-whitening",
    cta: "See Whitening Options",
  },
  {
    q: "I have severe tooth pain today",
    a: "Please call +91 93102 07552 first—we reserve emergency slots daily in Malviya Nagar. Most toothaches are relieved in a single visit via Dr. Shikha Goel's microscopic/single-sitting RCT.",
    href: "/emergency-dental-care",
    cta: "Emergency Guide",
  },
  {
    q: "Can I get a crown in one visit?",
    a: "Yes! Our CEREC CAD/CAM digital studio scans, designs, mills, and bonds metal-free ceramic crowns in ~90–120 minutes in one sitting.",
    href: "/advanced-dentistry/same-day-cad-cam-crown",
    cta: "Same-Day Crowns",
  },
  {
    q: "Dental implants & international visits",
    a: "Implant consultations are free (₹0) with published pricing from ₹17,000 (Adin) to ₹55,000 (Straumann), plus Claronav robotic surgery and travel support for overseas patients.",
    href: "/international-patients",
    cta: "International Guide",
  },
];

export function FloatingCtaDock() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState(0);

  const quickWaUrl = `${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
    "Hi Goel Dental, I have a quick question about dental treatment."
  )}`;

  const onlineConsultWa = `${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
    "Hi Goel Dental, I would like to book a Free Online Consultation."
  )}`;

  return (
    <>
      {/* Desktop Floating CTA Dock covering all 9 Sheet CTAs cleanly */}
      <aside className="gd-dock" aria-label="Quick clinic actions">
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className="gd-dock-btn"
          onClick={() => trackEvent("call_9310207552", { location: "desktop_dock" })}
        >
          <Phone size={15} /> <span>Call</span>
        </a>
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="gd-dock-btn gd-dock-wa"
          onClick={() => trackEvent("whatsapp_us", { location: "desktop_dock" })}
        >
          <MessageCircle size={15} /> <span>WhatsApp</span>
        </a>
        <button
          type="button"
          className="gd-dock-btn"
          onClick={() => {
            setQuoteModalOpen(true);
            trackEvent("get_price_list_click", { location: "desktop_dock" });
          }}
        >
          <IndianRupee size={15} /> <span>Get Price List</span>
        </button>
        <button
          type="button"
          className="gd-dock-btn"
          onClick={() => {
            setAssistantOpen((v) => !v);
            setMoreOpen(false);
            trackEvent("try_ai_assistant", { location: "desktop_dock" });
          }}
        >
          <Bot size={15} /> <span>Try AI Assistant</span>
        </button>
        <Link
          href="/contact"
          className="gd-dock-btn gd-dock-book"
          onClick={() => trackEvent("book_appointment_click", { location: "desktop_dock" })}
        >
          <Calendar size={15} /> <span>Book Appointment</span>
        </Link>
        <button
          type="button"
          className="gd-dock-btn"
          aria-expanded={moreOpen}
          aria-label="More clinic quick actions"
          onClick={() => {
            setMoreOpen((v) => !v);
            setAssistantOpen(false);
          }}
        >
          <MoreHorizontal size={16} />
        </button>
      </aside>

      {/* Expandable Drawer for Mail, Free Online Consultation, Smile Analysis & Quick WhatsApp Chat */}
      {moreOpen && (
        <section className="gd-more-drawer" role="dialog" aria-label="Additional quick actions">
          <header className="gd-ai-header">
            <div>
              <Sparkles size={15} />
              <strong>Quick Connect &amp; Tools</strong>
            </div>
            <button type="button" onClick={() => setMoreOpen(false)} aria-label="Close quick actions">
              <X size={17} />
            </button>
          </header>
          <div className="gd-more-list">
            <a
              href={`mailto:${CLINIC_INFO.email}?subject=Dental%20Enquiry%20-%20Goel%20Dental`}
              onClick={() => {
                trackEvent("mail_click");
                setMoreOpen(false);
              }}
            >
              <Mail size={16} />
              <div>
                <strong>Mail Us</strong>
                <span>{CLINIC_INFO.email}</span>
              </div>
            </a>
            <a
              href={onlineConsultWa}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("free_online_consultation");
                setMoreOpen(false);
              }}
            >
              <Video size={16} />
              <div>
                <strong>Free Online Consultation</strong>
                <span>Video &amp; X-ray pre-assessment</span>
              </div>
            </a>
            <Link
              href="/advanced-dentistry/3d-smile-analysis"
              onClick={() => {
                trackEvent("smile_analysis_click");
                setMoreOpen(false);
              }}
            >
              <ScanFace size={16} />
              <div>
                <strong>3D Smile Analysis</strong>
                <span>Preview your smile with RayFace 3D</span>
              </div>
            </Link>
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("quick_whatsapp_chat");
                setMoreOpen(false);
              }}
            >
              <MessageCircle size={16} />
              <div>
                <strong>Quick WhatsApp Chat</strong>
                <span>Instant desk reply · +91 93102 07552</span>
              </div>
            </a>
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom Bar covering Mobile Sheet CTAs */}
      <nav className="gd-mobile-bar" aria-label="Mobile quick actions">
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          onClick={() => trackEvent("call_9310207552", { location: "mobile_bar" })}
        >
          <Phone size={15} /> Call
        </a>
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="wa"
          onClick={() => trackEvent("whatsapp_us", { location: "mobile_bar" })}
        >
          <MessageCircle size={15} /> WhatsApp
        </a>
        <button
          type="button"
          className="price"
          onClick={() => {
            setQuoteModalOpen(true);
            trackEvent("get_price_list_click", { location: "mobile_bar" });
          }}
        >
          <IndianRupee size={15} /> Price List
        </button>
        <Link
          href="/contact"
          className="book"
          onClick={() => trackEvent("book_appointment_click", { location: "mobile_bar" })}
        >
          Book
        </Link>
        <button
          type="button"
          aria-label="More quick tools"
          onClick={() => {
            setMoreOpen((v) => !v);
            setAssistantOpen(false);
          }}
        >
          <MoreHorizontal size={16} /> More
        </button>
      </nav>

      {/* AI Smile Assistant Drawer */}
      {assistantOpen && (
        <section className="gd-ai-drawer" role="dialog" aria-label="Goel Dental Quick Smile Assistant">
          <header className="gd-ai-header">
            <div>
              <Sparkles size={15} />
              <strong>Goel Dental AI Assistant</strong>
            </div>
            <button type="button" onClick={() => setAssistantOpen(false)} aria-label="Close assistant">
              <X size={17} />
            </button>
          </header>
          <div className="gd-ai-body">
            <p className="gd-ai-intro">Pick a common question for instant clinical &amp; pricing guidance:</p>
            <div className="gd-ai-questions">
              {QUICK_PROMPTS.map((item, idx) => (
                <button
                  type="button"
                  key={item.q}
                  className={selectedPrompt === idx ? "active" : undefined}
                  onClick={() => setSelectedPrompt(idx)}
                >
                  {item.q}
                </button>
              ))}
            </div>
            <div className="gd-ai-answer">
              <p>{QUICK_PROMPTS[selectedPrompt].a}</p>
              <div className="gd-ai-links">
                <Link href={QUICK_PROMPTS[selectedPrompt].href} onClick={() => setAssistantOpen(false)}>
                  {QUICK_PROMPTS[selectedPrompt].cta} →
                </Link>
                <Link href="/advanced-dentistry/3d-smile-analysis" onClick={() => setAssistantOpen(false)}>
                  Smile Analysis →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {quoteModalOpen && <GatedOfferModal mode="quote" onClose={() => setQuoteModalOpen(false)} />}
    </>
  );
}
