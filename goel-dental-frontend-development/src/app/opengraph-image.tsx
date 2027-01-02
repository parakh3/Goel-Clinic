import { ImageResponse } from "next/og";
import { GOOGLE_REVIEW_COUNT } from "@/data/clinic";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #fffaf6 0%, #ffe6d1 100%)",
          color: "#10243d",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 28,
              fontWeight: 800,
              color: "#0b2b4a",
            }}
          >
            Goel Dental | Advanced Dentistry India
          </div>
          <div
            style={{
              background: "#0b2b4a",
              color: "#ffb879",
              padding: "10px 22px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            {`4.8 / 5 (${GOOGLE_REVIEW_COUNT}+ Reviews) | QCI Certified`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#10243d",
              maxWidth: "900px",
            }}
          >
            Expert Dental Care with Advanced Technology
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#46596e",
              maxWidth: "860px",
            }}
          >
            Malviya Nagar, South Delhi | Dental Microscope Endodontics, Same-Day CEREC Crowns, Dental Laser &amp; Philips Zoom! Whitening
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            fontSize: 22,
            fontWeight: 700,
            color: "#cf5d12",
          }}
        >
          <span>16+ Years in South Delhi</span>
          <span>|</span>
          <span>8 MDS Specialists</span>
          <span>|</span>
          <span>+91 93102 07552</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
