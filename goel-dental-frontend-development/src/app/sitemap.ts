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
    priority: route === "" ? 1 : route.includes("teeth-whitening") ? 0.9 : 0.8,
  }));
}
