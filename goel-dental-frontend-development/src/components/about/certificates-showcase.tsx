"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

interface CertificateItem {
  src: string;
  title: string;
  issuer: string;
  alt: string;
}

const CERTIFICATES: CertificateItem[] = [
  {
    src: "/images/certificates/vita-academy-germany-ceramics-2023.webp",
    title: "VITA Academy, Germany",
    issuer: "Ceramics & Shade Determination · 2023",
    alt: "VITA Academy Bad Sackingen Germany certificate awarded to Dr. Shikha Goel for ceramic and shade determination",
  },
  {
    src: "/images/certificates/osstem-oic-master-course-fmr-2025.webp",
    title: "Osstem OIC Master Course",
    issuer: "Full Mouth Rehabilitation · 2025",
    alt: "Osstem OIC Prosthetic Master Full Mouth Rehabilitation certificate awarded to Dr. Shikha Goel in 2025",
  },
  {
    src: "/images/certificates/navident-claronav-digital-navigation-2025.webp",
    title: "Navident / ClaroNav",
    issuer: "Digital AI, AR & Navigation · 2025",
    alt: "ClaroNav Navident certificate awarded to Dr. Shikha Goel for digital dentistry with AI AR and dynamic navigation",
  },
  {
    src: "/images/certificates/aomsi-digital-implantology-workflow-2023.webp",
    title: "AOMSI 47th Conference",
    issuer: "Digital Implantology Workflow · 2023",
    alt: "AOMSI 47th Annual Conference certificate awarded to Dr. Shikha Goel for Digital Implantology Workflow",
  },
  {
    src: "/images/certificates/ivoclar-digital-dentistry-conclave-2023.webp",
    title: "Ivoclar Conclave",
    issuer: "Advancements in Digital Dentistry · 2023",
    alt: "Ivoclar certificate of participation awarded to Dr. Shikha Goel for advancements in digital dentistry",
  },
  {
    src: "/images/certificates/delhi-dental-council-registration-a15208.webp",
    title: "Delhi Dental Council",
    issuer: "Reg. No. A-15208 · Verified",
    alt: "Delhi Dental Council Certificate of Registration No. A-15208 for Dr. Shikha Goel",
  },
];

export function CertificatesShowcase() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % CERTIFICATES.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activeCert = activeIndex !== null ? CERTIFICATES[activeIndex] : null;

  return (
    <div className="about-certs-wrap">
      <div className="about-certs-head">
        <span>Verified Credentials &amp; Certifications</span>
        <small>Click any certificate to view</small>
      </div>

      <div className="about-certs-grid">
        {CERTIFICATES.map((cert, idx) => (
          <button
            key={cert.src}
            type="button"
            className="about-cert-card"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View certificate: ${cert.title}`}
          >
            <div className="about-cert-media">
              <Image
                src={cert.src}
                alt={cert.alt}
                fill
                sizes="(max-width: 640px) 46vw, 220px"
                className="about-cert-img"
              />
              <span className="about-cert-zoom" aria-hidden="true">
                <ZoomIn size={14} />
              </span>
            </div>
            <div className="about-cert-caption">
              <strong>{cert.title}</strong>
              <span>{cert.issuer}</span>
            </div>
          </button>
        ))}
      </div>

      {activeCert && activeIndex !== null && (
        <div
          className="about-cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setActiveIndex(null)}
        >
          <div className="about-cert-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="about-cert-modal-close"
              aria-label="Close certificate preview"
              onClick={() => setActiveIndex(null)}
            >
              <X size={20} />
            </button>

            <div className="about-cert-modal-stage">
              <Image
                src={activeCert.src}
                alt={activeCert.alt}
                fill
                sizes="(max-width: 900px) 92vw, 760px"
                className="about-cert-modal-img"
              />
            </div>

            <div className="about-cert-modal-bar">
              <button
                type="button"
                className="split-step-arrow"
                aria-label="Previous certificate"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + CERTIFICATES.length) % CERTIFICATES.length)
                }
              >
                <ChevronLeft size={18} />
              </button>
              <div className="about-cert-modal-meta">
                <strong>{activeCert.title}</strong>
                <span>
                  {activeCert.issuer} · {activeIndex + 1} / {CERTIFICATES.length}
                </span>
              </div>
              <button
                type="button"
                className="split-step-arrow"
                aria-label="Next certificate"
                onClick={() => setActiveIndex((activeIndex + 1) % CERTIFICATES.length)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
