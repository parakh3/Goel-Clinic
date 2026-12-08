"use client";

import Link from "next/link";
import { Phone, RefreshCw } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: "48px 20px" }}>
      <div className="gd-card" style={{ maxWidth: 520, textAlign: "center", display: "grid", gap: 14 }}>
        <span className="eyebrow" style={{ marginInline: "auto" }}>
          SOMETHING WENT WRONG
        </span>
        <h1 style={{ font: "800 28px/1.2 var(--heading)" }}>We hit a temporary hiccup.</h1>
        <p style={{ color: "var(--muted)", fontSize: 14.5 }}>
          Please retry loading this page, or contact Goel Dental Malviya Nagar directly for immediate help.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginTop: 6 }}>
          <button type="button" onClick={reset} className="button button-primary">
            <RefreshCw size={15} /> Try Again
          </button>
          <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="button button-outline">
            <Phone size={15} /> {CLINIC_INFO.phoneDisplay}
          </a>
          <Link href="/" className="button button-outline">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}

