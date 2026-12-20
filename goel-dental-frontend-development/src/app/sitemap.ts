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
    "/treatments/teeth-cleaning-scaling",
    "/treatments/night-guard",
    "/treatments/tooth-colored-fillings",
    "/treatments/inlays-and-onlays",
    "/treatments/root-canal-treatment",
    "/treatments/dental-crowns",
    "/treatments/dental-bridges",
    "/treatments/teeth-whitening",
    "/treatments/dental-bonding",
    "/treatments/dental-veneers",
    "/treatments/dental-braces",
    "/treatments/invisalign-clear-aligners",
    "/treatments/teeth-retainers",
    "/treatments/dental-implants",
    "/treatments/non-surgical-tooth-extraction",
    "/treatments/wisdom-tooth-extraction",
    "/treatments/kids-fillings",
    "/treatments/kids-orthodontics",
    "/treatments/kids-root-canal-treatment",
    "/treatments/sports-mouthguard",
    "/treatments/gum-depigmentation",
    "/treatments/post-and-core",
    "/treatments/dentures",
    "/advanced-dentistry",
    "/advanced-dentistry/conscious-sedation",
    "/resources",
    "/resources/faqs",
    "/resources/forms",
    "/emergency-dental-care",
    "/international-patients",
    "/gallery",
    "/fees",
    "/contact",
    "/privacy-policy",
  ];

  const treatmentRoutes = STANDARD_TREATMENTS
    .filter((item) => item.slug !== "made-in-india-aligners" && item.slug !== "denture" && item.slug !== "post-and-core")
    .map((item) => `/treatments/${item.slug}`);
  const advancedRoutes = ADVANCED_TREATMENTS.map((item) => `/advanced-dentistry/${item.slug}`);

  return [...staticRoutes, ...treatmentRoutes, ...advancedRoutes].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/fees" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1
        : route.startsWith("/treatments/") && route !== "/treatments/made-in-india-aligners" && route !== "/treatments/denture" && route !== "/treatments/post-and-core"
        ? 0.9
        : 0.8,
  }));
}
