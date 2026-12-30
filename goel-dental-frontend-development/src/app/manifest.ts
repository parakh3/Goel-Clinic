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
        src: "/icon-48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/icon-96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
