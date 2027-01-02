import type { Metadata } from "next";
import { GOOGLE_REVIEW_COUNT } from "@/data/clinic";
import { Inter, Manrope, Fraunces } from "next/font/google";
import "./globals.css";
import { FloatingCtaDock } from "@/components/ui/floating-cta-dock";
import { AnalyticsScripts, GTM_ID } from "@/components/analytics/analytics-scripts";
import { BookingProvider } from "@/components/forms/booking-provider";
import { ScrollManager } from "@/components/layout/scroll-manager";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.goeldentalcare.com"),
  title: {
    default: "Goel Dental | Expert Dental Care with Advanced Technology in South Delhi",
    template: "%s | Goel Dental",
  },
  description:
    `World-class dental treatments, dental microscope endodontics, CEREC same-day crowns, Erkoform appliances, dental lasers, Invisalign, and Philips Zoom! whitening in Malviya Nagar, South Delhi. 4.8★ (${GOOGLE_REVIEW_COUNT}+ Google Reviews).`,
  keywords: [
    "Goel Dental",
    "Dentist in Malviya Nagar",
    "Best Dentist South Delhi",
    "Teeth Whitening Malviya Nagar",
    "Microscopic Root Canal Delhi",
    "CEREC Same Day Crown",
    "Dental Implants Delhi",
    "Dr Shikha Goel",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.goeldentalcare.com",
    siteName: "Goel Dental",
    title: "Goel Dental | Expert Dental Care with Advanced Technology in South Delhi",
    description:
      `QCI-certified multispecialty dental clinic in Malviya Nagar, South Delhi. 4.8★ (${GOOGLE_REVIEW_COUNT}+ Reviews).`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Goel Dental | Advanced Dentistry in South Delhi",
    description:
      "Dental microscope root canals, CEREC same-day crowns, dental laser care & Zoom! whitening in South Delhi.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${manrope.variable} ${fraunces.variable}`}
    >
      <body>
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(GTM_ID)}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        )}
        <ScrollManager />
        <BookingProvider>
          {children}
          <FloatingCtaDock />
        </BookingProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}
