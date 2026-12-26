import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const GOOGLE_TAG_DOMAINS = [
  "https://www.googletagmanager.com",
  "https://*.googletagmanager.com",
  "https://tagassistant.google.com",
  "https://www.google-analytics.com",
  "https://*.google-analytics.com",
  "https://analytics.google.com",
  "https://*.analytics.google.com",
  "https://www.googleadservices.com",
  "https://*.googleadservices.com",
  "https://*.googlesyndication.com",
  "https://googleads.g.doubleclick.net",
  "https://*.g.doubleclick.net",
  "https://ad.doubleclick.net",
  "https://*.doubleclick.net",
  "https://www.google.com",
  "https://*.google.com",
  "https://www.google.co.in",
  "https://*.google.co.in",
].join(" ");

const CSP_DIRECTIVES = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${GOOGLE_TAG_DOMAINS} https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.googletagmanager.com https://tagassistant.google.com",
  `img-src 'self' data: blob: https://i.ytimg.com ${GOOGLE_TAG_DOMAINS}`,
  "font-src 'self' https://fonts.gstatic.com data:",
  `frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://maps.google.com ${GOOGLE_TAG_DOMAINS} https://challenges.cloudflare.com`,
  `connect-src 'self'${isDev ? " ws: wss:" : ""} ${GOOGLE_TAG_DOMAINS} https://challenges.cloudflare.com`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(!isDev ? ["upgrade-insecure-requests"] : []),
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP_DIRECTIVES },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(!isDev
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: SECURITY_HEADERS,
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    // All 59 legacy goeldentalcare.com .html URLs -> verified live Next.js routes (strict HTTP 301)
    const legacyHtmlRedirects = [
      // 1-2: Root Canal / Endodontics
      { source: "/root-canal-treatment.html", destination: "/treatments/root-canal-treatment" },
      { source: "/what-is-endodontics.html", destination: "/treatments/root-canal-treatment" },
      // 3-8: Crowns & Bridges
      { source: "/dental-bridge-tooth-crown.html", destination: "/treatments/dental-crowns" },
      { source: "/3m-pfm-crown.html", destination: "/treatments/dental-crowns" },
      { source: "/3m-lava-monolith-crowns.html", destination: "/treatments/dental-crowns" },
      { source: "/3m-lava-premium-crowns.html", destination: "/treatments/dental-crowns" },
      { source: "/3m-lava-essential-crowns.html", destination: "/treatments/dental-crowns" },
      { source: "/3m-lava-classic-crowns.html", destination: "/treatments/dental-crowns" },
      // 9-12: Veneers
      { source: "/dental-veneers.html", destination: "/treatments/dental-veneers" },
      { source: "/porcelain-veneers-delhi.html", destination: "/treatments/dental-veneers" },
      { source: "/porcelain-dental-veneers.html", destination: "/treatments/dental-veneers" },
      { source: "/componeers.html", destination: "/treatments/dental-veneers" },
      // 13-14 & 59: Dental Bonding & Contouring
      { source: "/dental-bonding-delhi.html", destination: "/treatments/dental-bonding" },
      { source: "/chipped-or-broken-tooth-repair.html", destination: "/treatments/dental-bonding" },
      { source: "/teeth-reshaping-contouring.html", destination: "/treatments/dental-bonding" },
      // 15: Whitening
      { source: "/teeth-whitening.html", destination: "/treatments/teeth-whitening" },
      // 16-20: Orthodontics & Aligners
      { source: "/orthodontics.html", destination: "/treatments/dental-braces" },
      { source: "/metallic-braces.html", destination: "/treatments/dental-braces" },
      { source: "/ceramic-braces.html", destination: "/treatments/dental-braces" },
      { source: "/lingual-braces.html", destination: "/treatments/dental-braces" },
      { source: "/clear-aligners-in-malviya-nagar.html", destination: "/treatments/invisalign-clear-aligners" },
      // 21-22: Cleaning & Fillings
      { source: "/teeth-cleaning-scaling-and-polishing.html", destination: "/treatments/teeth-cleaning-scaling" },
      { source: "/tooth-coloured-fillings.html", destination: "/treatments/tooth-colored-fillings" },
      // 23-24: Extractions (corrected live slug: non-surgical-tooth-extraction)
      { source: "/tooth-extraction.html", destination: "/treatments/non-surgical-tooth-extraction" },
      { source: "/wisdom-tooth-extraction.html", destination: "/treatments/wisdom-tooth-extraction" },
      // 25-31: Implants, Dentures & Post-and-Core
      { source: "/dental-implants.html", destination: "/treatments/dental-implants" },
      { source: "/what-are-absolute-advantages-of-dental-implants.html", destination: "/treatments/dental-implants" },
      { source: "/can-i-be-an-implant-candidate.html", destination: "/treatments/dental-implants" },
      { source: "/single-tooth-replacement.html", destination: "/treatments/dental-implants" },
      { source: "/multiple-teeth-replacement-with-implants.html", destination: "/treatments/dental-implants" },
      { source: "/implant-supported-denture.html", destination: "/treatments/dentures" },
      { source: "/post-and-core.html", destination: "/treatments/post-and-core" },
      // 32-35: Kids Dentistry
      { source: "/kids-tooth-fillings.html", destination: "/treatments/kids-fillings" },
      { source: "/fluoride-application-and-sealants-for-children.html", destination: "/treatments/kids-fillings" },
      { source: "/kids-root-canal-treatment.html", destination: "/treatments/kids-root-canal-treatment" },
      { source: "/kids-orthodontics.html", destination: "/treatments/kids-orthodontics" },
      // 36-37: Gum Care
      { source: "/gummy-smile-correction.html", destination: "/treatments/gum-depigmentation" },
      { source: "/crown-lengthening.html", destination: "/treatments/gum-depigmentation" },
      // 38-41 & 58: Advanced Dentistry
      { source: "/ems-gbt-teeth-cleaning.html", destination: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning" },
      { source: "/microscopic-root-canal-treatment.html", destination: "/advanced-dentistry/microscopic-root-canal" },
      { source: "/single-sitting-root-canal-treatment.html", destination: "/advanced-dentistry/single-sitting-root-canal" },
      { source: "/bone-grafting-and-sinus-lift-for-implants.html", destination: "/advanced-dentistry/sinus-lift-surgery" },
      { source: "/conscious-sedation.html", destination: "/advanced-dentistry/conscious-sedation" },
      // 42-57: Clinic Pages (corrected to actual live App Router paths, zero chains)
      { source: "/about-us.html", destination: "/about" },
      { source: "/dr-shikha-goel.html", destination: "/about/team" },
      { source: "/dr-parag-gupta.html", destination: "/about/team" },
      { source: "/dr-akansha-uniyal.html", destination: "/about/team" },
      { source: "/dr-ambika-sharma.html", destination: "/about/team" },
      { source: "/dr-sanchaita-kohli.html", destination: "/about/team" },
      { source: "/dr-nisheet-sharma.html", destination: "/about/team" },
      { source: "/dental-technology.html", destination: "/about/technology" },
      { source: "/dental-treatment-fees.html", destination: "/fees" },
      { source: "/treatment-cases.html", destination: "/gallery" },
      { source: "/infection-control.html", destination: "/about/sterilization" },
      { source: "/patients-charter.html", destination: "/about/credibility" },
      { source: "/dental-treatments.html", destination: "/treatments" },
      { source: "/contact-us.html", destination: "/contact" },
      { source: "/get-location.html", destination: "/contact" },
      { source: "/online-dental-consultation.html", destination: "/contact" },
    ].map((rule) => ({ ...rule, statusCode: 301 as const }));

    const slugAliases = [
      { source: "/technology", destination: "/about/technology" },
      { source: "/treatments/ems-gbt-teeth-cleaning", destination: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning" },
      { source: "/treatments/kids-root-canal", destination: "/treatments/kids-root-canal-treatment" },
      { source: "/credibility-and-reviews", destination: "/about/credibility" },
      { source: "/treatments/braces", destination: "/treatments/dental-braces" },
      { source: "/treatments/invisalign", destination: "/treatments/invisalign-clear-aligners" },
      { source: "/treatments/root-canal", destination: "/treatments/root-canal-treatment" },
      { source: "/treatments/dental-bridge", destination: "/treatments/dental-bridges" },
      { source: "/treatments/scaling-and-polishing", destination: "/treatments/teeth-cleaning-scaling" },
      { source: "/treatments/tooth-coloured-fillings", destination: "/treatments/tooth-colored-fillings" },
      { source: "/treatments/teeth-retainer", destination: "/treatments/teeth-retainers" },
      { source: "/treatments/wisdom-teeth-extraction", destination: "/treatments/wisdom-tooth-extraction" },
      { source: "/microscopic-root-canal-treatment", destination: "/advanced-dentistry/microscopic-root-canal" },
      { source: "/advanced-dentistry/single-sitting-root-canal-and-crown", destination: "/advanced-dentistry/single-sitting-root-canal" },
      { source: "/advanced-dentistry/zygomatic-dental-implants", destination: "/advanced-dentistry/zygomatic-pterygoid-dental-implants" },
      { source: "/advanced-dentistry/pterygoid-dental-implants", destination: "/advanced-dentistry/zygomatic-pterygoid-dental-implants" },
      { source: "/advanced-dentistry/Same-Day-Cad-Cam-Ceramic-Zirconia-Crown", destination: "/advanced-dentistry/same-day-cad-cam-crown" },
      { source: "/advanced-dentistry/Same-Day-Cad-Cam-Teeth-Bridge", destination: "/advanced-dentistry/same-day-cad-cam-bridge" },
      { source: "/treatments/sports-guard", destination: "/treatments/sports-mouthguard" },
      { source: "/treatments/denture", destination: "/treatments/dentures" },
      { source: "/advanced-dentistry/3d-smile-analysis", destination: "/advanced-dentistry/digital-smile-design" },
      { source: "/3d-smile-analysis", destination: "/advanced-dentistry/digital-smile-design" },
      { source: "/advanced-dentistry/same-day-cad-cam-veneer", destination: "/advanced-dentistry/same-day-cad-cam-porcelain-ceramic-zirconia-veneer" },
    ].map((rule) => ({ ...rule, statusCode: 301 as const }));

    return [...legacyHtmlRedirects, ...slugAliases];
  },
};

export default nextConfig;
