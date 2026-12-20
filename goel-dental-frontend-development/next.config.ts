import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const CSP_DIRECTIVES = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://i.ytimg.com https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://maps.google.com https://www.google.com https://challenges.cloudflare.com",
  `connect-src 'self'${isDev ? " ws: wss:" : ""} https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://www.googletagmanager.com https://challenges.cloudflare.com`,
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
    return [
      { source: "/teeth-whitening.html", destination: "/treatments/teeth-whitening", permanent: true },
      { source: "/technology", destination: "/about/technology", permanent: true },
      {
        source: "/treatments/ems-gbt-teeth-cleaning",
        destination: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
        permanent: true,
      },
      {
        source: "/treatments/kids-root-canal",
        destination: "/treatments/kids-root-canal-treatment",
        permanent: true,
      },
      {
        source: "/credibility-and-reviews",
        destination: "/about/credibility",
        permanent: true,
      },
      {
        source: "/treatments/braces",
        destination: "/treatments/dental-braces",
        permanent: true,
      },
      {
        source: "/treatments/invisalign",
        destination: "/treatments/invisalign-clear-aligners",
        permanent: true,
      },
      {
        source: "/treatments/root-canal",
        destination: "/treatments/root-canal-treatment",
        permanent: true,
      },
      {
        source: "/treatments/dental-bridge",
        destination: "/treatments/dental-bridges",
        permanent: true,
      },
      {
        source: "/treatments/scaling-and-polishing",
        destination: "/treatments/teeth-cleaning-scaling",
        permanent: true,
      },
      {
        source: "/treatments/tooth-coloured-fillings",
        destination: "/treatments/tooth-colored-fillings",
        permanent: true,
      },
      {
        source: "/treatments/teeth-retainer",
        destination: "/treatments/teeth-retainers",
        permanent: true,
      },
      {
        source: "/treatments/wisdom-teeth-extraction",
        destination: "/treatments/wisdom-tooth-extraction",
        permanent: true,
      },
      {
        source: "/microscopic-root-canal-treatment.html",
        destination: "/advanced-dentistry/microscopic-root-canal",
        permanent: true,
      },
      {
        source: "/single-sitting-root-canal-treatment.html",
        destination: "/advanced-dentistry/single-sitting-root-canal",
        permanent: true,
      },
      {
        source: "/ems-gbt-teeth-cleaning.html",
        destination: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
        permanent: true,
      },
      {
        source: "/microscopic-root-canal-treatment",
        destination: "/advanced-dentistry/microscopic-root-canal",
        permanent: true,
      },
      {
        source: "/advanced-dentistry/single-sitting-root-canal-and-crown",
        destination: "/advanced-dentistry/single-sitting-root-canal",
        permanent: true,
      },
      {
        source: "/advanced-dentistry/zygomatic-dental-implants",
        destination: "/advanced-dentistry/zygomatic-pterygoid-dental-implants",
        permanent: true,
      },
      {
        source: "/advanced-dentistry/pterygoid-dental-implants",
        destination: "/advanced-dentistry/zygomatic-pterygoid-dental-implants",
        permanent: true,
      },
      { source: "/advanced-dentistry/Same-Day-Cad-Cam-Ceramic-Zirconia-Crown", destination: "/advanced-dentistry/same-day-cad-cam-crown", permanent: true },
      { source: "/advanced-dentistry/Same-Day-Cad-Cam-Teeth-Bridge", destination: "/advanced-dentistry/same-day-cad-cam-bridge", permanent: true },
      { source: "/treatments/sports-guard", destination: "/treatments/sports-mouthguard", permanent: true },
      { source: "/treatments/denture", destination: "/treatments/dentures", permanent: true },
      { source: "/post-and-core.html", destination: "/treatments/post-and-core", permanent: true },
    ];
  },
};

export default nextConfig;
