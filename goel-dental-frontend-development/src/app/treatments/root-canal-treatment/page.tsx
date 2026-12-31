import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { ROOT_CANAL_SPEC } from "@/data/treatment-pages/endo-extractions";

export const metadata: Metadata = {
  title: {
    absolute: "Root Canal Treatment Cost in South Delhi | Goel Dental",
  },
  description:
    "Save infected teeth in 1–2 visits with MDS Endodontist Dr. Shikha Goel in Malviya Nagar, South Delhi. Sirona RVG, System-B & same-day CEREC crowns. Starts ₹4,500.",
  alternates: { canonical: "/treatments/root-canal-treatment" },
  openGraph: {
    title: "Root Canal Treatment Cost in South Delhi | Goel Dental",
    description:
      "Save infected teeth in 1–2 visits with MDS Endodontist Dr. Shikha Goel in Malviya Nagar, South Delhi. Sirona RVG, System-B & same-day CEREC crowns. Starts ₹4,500.",
    url: "https://www.goeldentalcare.com/treatments/root-canal-treatment",
  },
};

const ROOT_CANAL_GRAPH_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Dentist", "MedicalClinic"],
      "@id": "https://www.goeldentalcare.com/#clinic",
      name: "Goel Dental",
      url: "https://www.goeldentalcare.com/",
      telephone: "+91-93102-07552",
      address: {
        "@type": "PostalAddress",
        streetAddress: "14/185-186, Lower Ground Floor, Main Shivalik Road, Malviya Nagar",
        addressLocality: "New Delhi",
        postalCode: "110017",
        addressCountry: "IN",
      },
    },
    {
      "@type": "MedicalProcedure",
      "@id": "https://www.goeldentalcare.com/treatments/root-canal-treatment#procedure",
      name: "Root Canal Treatment",
      alternateName: [
        "Painless RCT",
        "Single-Sitting Root Canal Therapy",
        "Microscopic Root Canal Treatment",
      ],
      url: "https://www.goeldentalcare.com/treatments/root-canal-treatment",
      procedureType: "https://schema.org/SurgicalProcedure",
      bodyLocation: "Tooth Pulp Chamber and Root Canals",
      preparation:
        "Sirona Digital RVG X-ray, 25x dental operating microscope evaluation, and flavored topical numbing gel before local anesthesia",
      howPerformed:
        "Rubber dam isolation, vibration-free electronic handpiece access, Dentsply X-Smart Pro+ rotary shaping, J. Morita electronic apex location, and SybronEndo System-B 3D warm obturation",
      followup:
        "Protective core buildup and same-day CEREC ceramic or zirconia crown placement",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: "4500",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: 4500,
          maxPrice: 12000,
          priceCurrency: "INR",
        },
      },
      performer: {
        "@type": "Physician",
        name: "Dr. Shikha Goel",
        medicalSpecialty: "Conservative Dentistry and Endodontics",
        identifier: "A-15208",
      },
      provider: {
        "@id": "https://www.goeldentalcare.com/#clinic",
      },
      mainEntityOfPage: {
        "@id": "https://www.goeldentalcare.com/treatments/root-canal-treatment#webpage",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.goeldentalcare.com/#website",
      url: "https://www.goeldentalcare.com/",
      name: "Goel Dental",
      publisher: {
        "@id": "https://www.goeldentalcare.com/#clinic",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://www.goeldentalcare.com/treatments/root-canal-treatment#webpage",
      url: "https://www.goeldentalcare.com/treatments/root-canal-treatment",
      name: "Root Canal Treatment in South Delhi | Goel Dental",
      isPartOf: {
        "@id": "https://www.goeldentalcare.com/#website",
      },
      about: {
        "@id": "https://www.goeldentalcare.com/treatments/root-canal-treatment#procedure",
      },
      mainEntity: {
        "@id": "https://www.goeldentalcare.com/treatments/root-canal-treatment#faq",
      },
      publisher: {
        "@id": "https://www.goeldentalcare.com/#clinic",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.goeldentalcare.com/treatments/root-canal-treatment#faq",
      url: "https://www.goeldentalcare.com/treatments/root-canal-treatment",
      name: "Root Canal Treatment FAQs",
      isPartOf: {
        "@id": "https://www.goeldentalcare.com/treatments/root-canal-treatment#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How much does root canal treatment cost in South Delhi?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "At Goel Dental in Malviya Nagar, standard root canal treatment performed by MDS Endodontist Dr. Shikha Goel costs ₹4,500 to ₹6,500 per tooth, depending on whether it is a single-rooted front tooth or a multi-rooted back molar. Repeat RCT costs ₹5,500 to ₹7,500, and Microscopic RCT is ₹8,000 - ₹12,000.",
          },
        },
        {
          "@type": "Question",
          name: "After how many days of RCT is capping done, and how much does a cap cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Once your tooth is completely pain-free on the final day of your root canal, capping can be done immediately—with zero waiting days—using our in-house CEREC CAD/CAM machine (₹14,000–₹18,000) in that very same visit. If you choose an outsourced lab Metal-Free Zirconia crown (₹12,000–₹15,000) or PFM crown (₹6,500), capping takes 1–2 additional visits over 5–7 days.",
          },
        },
        {
          "@type": "Question",
          name: "How many sittings are required for a root canal and crown at Goel Dental?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "While traditional clinics require 3 to 5 visits, Goel Dental completes your entire RCT and crown in 1 to 2 visits. Uncomplicated cases qualify for our Single-Sitting Root Canal & Crown protocol, while teeth with active pus or swelling take 2 visits so infection settles fully before sealing.",
          },
        },
        {
          "@type": "Question",
          name: "Is a tooth cap mandatory after root canal treatment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, for almost all back molars and premolars. After removing the infected pulp, a tooth becomes drier and more brittle under heavy chewing forces; placing a protective crown prevents vertical tooth fractures and seals out bacteria for years.",
          },
        },
        {
          "@type": "Question",
          name: "Is root canal treatment painful, and will it hurt afterward?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Modern rotary endodontics under targeted local anesthesia is no more uncomfortable than getting a routine filling. Mild tenderness when biting is normal for 2–3 days after cleaning deep root inflammation and settles easily with standard prescribed medication.",
          },
        },
        {
          "@type": "Question",
          name: "What if my tooth is badly broken or my child needs a root canal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If very little natural crown remains above the gumline, we strengthen the foundation first using a fiber Post and Core before placing your cap. For young patients with deep milk-tooth cavities, explore our dedicated Kids Root Canal Treatment service.",
          },
        },
        {
          "@type": "Question",
          name: "What happens if I delay or avoid a root canal treatment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Delaying a needed root canal allows bacteria inside the infected pulp to spread deeper into the root tip and surrounding jawbone, forming a painful dental abscess, facial swelling, or bone loss. Painkillers and antibiotics only calm symptoms temporarily without removing the trapped infection—and waiting too long often leaves the tooth too damaged to save, requiring extraction and a costlier dental implant or bridge later.",
          },
        },
        {
          "@type": "Question",
          name: "Single-sitting RCT vs. 2-visit RCT: Which is better for my tooth?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Both approaches have the exact same long-term success rate when matched to the right clinical condition. Uncomplicated, vital teeth without active pus are ideal for our Single-Sitting Root Canal & Same-Day CEREC Crown protocol—saving you extra travel across South Delhi—whereas teeth with acute infection, swelling, or complex curved canals benefit from a 2-visit protocol with a soothing antibacterial dressing in between so the root heals completely before sealing.",
          },
        },
        {
          "@type": "Question",
          name: "What can I eat after a root canal, and when can I chew normally?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Once the local anesthesia wears off (usually 2 to 3 hours after your appointment), you can eat soft foods like dal-rice, khichdi, curd, smoothies, or soft idlis while chewing on the opposite side of your mouth. Avoid biting hard nuts, ice, or sticky foods on the treated tooth until your permanent CEREC or lab crown is cemented—once your protective cap is in place, you can chew comfortably and normally again.",
          },
        },
      ],
    },
  ],
};

export default function RootCanalTreatmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ROOT_CANAL_GRAPH_SCHEMA),
        }}
      />
      <DedicatedTreatmentTemplate spec={ROOT_CANAL_SPEC} />
    </>
  );
}

