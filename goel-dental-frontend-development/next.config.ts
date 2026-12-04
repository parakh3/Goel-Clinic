import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.goeldentalcare.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
  async redirects() {
    return [
      { source: "/teeth-whitening.html", destination: "/treatments/teeth-whitening", permanent: true },
      { source: "/technology", destination: "/about/technology", permanent: true },
      { source: "/treatments/ems-gbt-teeth-cleaning", destination: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning", permanent: true },
    ];
  },
};

export default nextConfig;
