"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bot,
  Calendar,
  IndianRupee,
  Mail,
  MessageCircle,
  Phone,
  ScanFace,
  Sparkles,
  Video,
  X,
  Zap,
} from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";
import { trackEvent } from "@/lib/analytics";
import { GatedOfferModal } from "./gated-offer-modal";
import { VideoConsultModal } from "@/components/forms/video-consult-modal";
import { useBookingModal } from "@/components/forms/booking-provider";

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
    a: "Implant consultations are free (₹0) with published pricing from ₹17,000 (Adin) to ₹55,000 (Straumann), plus 3D CBCT-guided surgery and pre-travel video consults.",
    href: "/international-patients",
    cta: "International Guide",
  },
];

export function FloatingCtaDock() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [videoConsultOpen, setVideoConsultOpen] = useState(false);
  const [selectedPrompt, setSelectedPrompt] = useState(0);
  const { openBookingModal } = useBookingModal();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAssistantOpen(false);
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const quickWaUrl = `${CLINIC_INFO.whatsappBase}?text=${encodeURIComponent(
    "Hi Goel Dental, I have a quick question about dental treatment."
  )}`;

  return (
    <>
      {/* Right-Side Sticky Floating AI Assistant Bubble (stacked cleanly above right dock) */}
      <button
        type="button"
        className={`gd-ai-bubble${assistantOpen ? " active" : ""}`}
        aria-expanded={assistantOpen}
        aria-label="Try Goel Dental AI Assistant"
        onClick={() => {
          setAssistantOpen((v) => !v);
          setMoreOpen(false);
          trackEvent("try_ai_assistant", { location: "right_floating_bubble" });
        }}
      >
        <span className="gd-ai-bubble-icon">
          <Bot size={17} />
        </span>
        <span className="gd-ai-bubble-text">Try AI Assistant</span>
      </button>

      {/* AI Smile Assistant Drawer (opens cleanly on the right above AI bubble) */}
      {assistantOpen && (
        <section className="gd-ai-drawer gd-ai-drawer-right" role="dialog" aria-label="Goel Dental Quick Smile Assistant">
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

      {/* Desktop Reference-Style Frosted Floating CTA Dock with Circular Badges */}
      <aside className="gd-dock" aria-label="Quick clinic actions">
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className="gd-dock-btn gd-dock-call"
          onClick={() => trackEvent("call_9310207552", { location: "desktop_dock" })}
        >
          <span className="gd-dock-icon gd-dock-icon-call" aria-hidden="true">
            <Phone size={15} />
          </span>
          <span>Call</span>
        </a>
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="gd-dock-btn gd-dock-wa"
          onClick={() => trackEvent("whatsapp_us", { location: "desktop_dock" })}
        >
          <span className="gd-dock-icon gd-dock-icon-wa" aria-hidden="true">
            <MessageCircle size={15} />
          </span>
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          className="gd-dock-btn gd-dock-price"
          onClick={() => {
            setQuoteModalOpen(true);
            setMoreOpen(false);
            setAssistantOpen(false);
            trackEvent("get_price_list_click", { location: "desktop_dock" });
          }}
        >
          <span className="gd-dock-icon gd-dock-icon-price" aria-hidden="true">
            <IndianRupee size={15} />
          </span>
          <span>Price List</span>
        </button>
        <button
          type="button"
          className="gd-dock-btn gd-dock-book"
          onClick={() => {
            setMoreOpen(false);
            setAssistantOpen(false);
            openBookingModal({ source: "desktop_dock" });
          }}
        >
          <span className="gd-dock-icon gd-dock-icon-book" aria-hidden="true">
            <Calendar size={15} />
          </span>
          <span>Book Appointment</span>
        </button>
        <button
          type="button"
          className={`gd-dock-btn gd-dock-quick${moreOpen ? " active" : ""}`}
          aria-expanded={moreOpen}
          aria-label="Open Quick Connect tools"
          onClick={() => {
            setMoreOpen((v) => !v);
            setAssistantOpen(false);
          }}
        >
          <span className="gd-dock-icon gd-dock-icon-quick" aria-hidden="true">
            <Zap size={15} />
          </span>
          <span>Quick Connect</span>
        </button>
      </aside>

      {/* Expandable Drawer for Quick Connect & Tools */}
      {moreOpen && (
        <section className="gd-more-drawer" role="dialog" aria-label="Quick Connect tools">
          <header className="gd-ai-header">
            <div>
              <Zap size={15} />
              <strong>Quick Connect &amp; Tools</strong>
            </div>
            <button type="button" onClick={() => setMoreOpen(false)} aria-label="Close Quick Connect">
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
            <button
              type="button"
              className="gd-more-btn-item"
              onClick={() => {
                trackEvent("free_online_consultation");
                setMoreOpen(false);
                setVideoConsultOpen(true);
              }}
            >
              <Video size={16} />
              <div>
                <strong>Free Video Pre-Consult</strong>
                <span>Video &amp; X-ray pre-assessment</span>
              </div>
            </button>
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

      {/* Mobile & Tablet Frosted Cream Sticky Bottom Bar with Uniform Pill Chips & Circular Badges */}
      <nav className="gd-mobile-bar" aria-label="Mobile quick actions">
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className="call"
          onClick={() => trackEvent("call_9310207552", { location: "mobile_bar" })}
        >
          <span className="gd-dock-icon gd-dock-icon-call" aria-hidden="true">
            <Phone size={15} />
          </span>
          <span>Call</span>
        </a>
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="wa"
          onClick={() => trackEvent("whatsapp_us", { location: "mobile_bar" })}
        >
          <span className="gd-dock-icon gd-dock-icon-wa" aria-hidden="true">
            <MessageCircle size={15} />
          </span>
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          className="price"
          onClick={() => {
            setQuoteModalOpen(true);
            setMoreOpen(false);
            setAssistantOpen(false);
            trackEvent("get_price_list_click", { location: "mobile_bar" });
          }}
        >
          <span className="gd-dock-icon gd-dock-icon-price" aria-hidden="true">
            <IndianRupee size={15} />
          </span>
          <span>Price</span>
        </button>
        <button
          type="button"
          className="book"
          onClick={() => {
            setMoreOpen(false);
            setAssistantOpen(false);
            openBookingModal({ source: "mobile_bar" });
          }}
        >
          <span className="gd-dock-icon gd-dock-icon-book" aria-hidden="true">
            <Calendar size={15} />
          </span>
          <span>Book</span>
        </button>
        <button
          type="button"
          className={`quick${moreOpen ? " active" : ""}`}
          aria-expanded={moreOpen}
          aria-label="Open Quick Connect"
          onClick={() => {
            setMoreOpen((v) => !v);
            setAssistantOpen(false);
          }}
        >
          <span className="gd-dock-icon gd-dock-icon-quick" aria-hidden="true">
            <Zap size={15} />
          </span>
          <span>Connect</span>
        </button>
      </nav>

      {quoteModalOpen && <GatedOfferModal mode="quote" onClose={() => setQuoteModalOpen(false)} />}
      {videoConsultOpen && <VideoConsultModal onClose={() => setVideoConsultOpen(false)} />}
    </>
  );
}
