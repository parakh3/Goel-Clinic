import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Goel Dental | Advanced Dentistry in Malviya Nagar, South Delhi",
    short_name: "Goel Dental",
    description:
      "QCI-certified multispecialty dental clinic in Malviya Nagar, South Delhi offering microscopic root canals, CEREC same-day crowns, and 3D CBCT-guided implants.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffaf6",
    theme_color: "#0b2b4a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

