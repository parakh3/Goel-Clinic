import type { MetadataRoute } from "next";
import { ADVANCED_TREATMENTS, STANDARD_TREATMENTS } from "@/data/treatments";

const BASE_URL = "https://www.goeldentalcare.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/about",
    "/about/team",
    "/about/technology",
    "/about/sterilization",
    "/about/clinic-tour",
    "/about/credibility",
    "/treatments",
    "/treatments/general-dentistry",
    "/treatments/teeth-whitening",
    "/treatments/dental-bonding",
    "/treatments/dental-veneers",
    "/treatments/dental-braces",
    "/treatments/kids-fillings",
    "/treatments/kids-orthodontics",
    "/treatments/kids-root-canal-treatment",
    "/advanced-dentistry",
    "/emergency-dental-care",
    "/international-patients",
    "/gallery",
    "/fees",
    "/contact",
    "/privacy-policy",
  ];

  const treatmentRoutes = STANDARD_TREATMENTS.map((item) => `/treatments/${item.slug}`);
  const advancedRoutes = ADVANCED_TREATMENTS.map((item) => `/advanced-dentistry/${item.slug}`);

  return [...staticRoutes, ...treatmentRoutes, ...advancedRoutes].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/fees" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1
        : route.includes("teeth-whitening") ||
          route.includes("dental-braces") ||
          route.includes("dental-bonding") ||
          route.includes("dental-veneers") ||
          route.includes("kids-")
        ? 0.9
        : 0.8,
  }));
}
