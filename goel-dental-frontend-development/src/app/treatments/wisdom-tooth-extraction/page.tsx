import type { Metadata } from "next";
import { DedicatedTreatmentTemplate } from "@/components/treatments/dedicated-treatment-template";
import { WISDOM_EXTRACTION_SPEC } from "@/data/treatment-pages/endo-extractions";

export const metadata: Metadata = {
  title: {
    absolute: "Wisdom Tooth Extraction Cost in South Delhi | Goel Dental",
  },
  description:
    "Safe, minimally invasive wisdom & surgical tooth extraction in Malviya Nagar, South Delhi. In-house OPG X-ray & PRF healing support. Starts ₹2,500 onwards.",
  alternates: { canonical: "/treatments/wisdom-tooth-extraction" },
  openGraph: {
    title: "Wisdom Tooth Extraction Cost in South Delhi | Goel Dental",
    description:
      "Safe, minimally invasive wisdom & surgical tooth extraction in Malviya Nagar, South Delhi. In-house OPG X-ray & PRF healing support. Starts ₹2,500 onwards.",
    url: "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction",
  },
};

const WISDOM_EXTRACTION_GRAPH_SCHEMA = {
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
      "@id": "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction#procedure",
      name: "Wisdom Tooth Extraction",
      alternateName: ["Surgical Third Molar Removal", "Akal Daad Extraction"],
      url: "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction",
      procedureType: "https://schema.org/SurgicalProcedure",
      bodyLocation: "Mandible and Maxilla (Third Molar)",
      preparation:
        "In-house Digital OPG X-ray scan and topical numbing gel prior to local anesthesia",
      howPerformed:
        "Atraumatic surgical sectioning using Class-B autoclaved micro-surgical instruments with optional in-house PRF (Platelet-Rich Fibrin) socket placement",
      followup:
        "Written post-operative care instructions, prescribed medication, and 7-day painless stitch removal",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: "2500",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: 2500,
          priceCurrency: "INR",
        },
      },
      performer: {
        "@type": "Physician",
        name: "Dr. Saloni Gupta",
        medicalSpecialty: "Oral and Maxillofacial Surgery",
        identifier: "A-12918",
      },
      provider: {
        "@id": "https://www.goeldentalcare.com/#clinic",
      },
      mainEntityOfPage: {
        "@id": "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction#webpage",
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
      "@id": "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction#webpage",
      url: "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction",
      name: "Wisdom Tooth Extraction in South Delhi | Goel Dental",
      isPartOf: {
        "@id": "https://www.goeldentalcare.com/#website",
      },
      about: {
        "@id": "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction#procedure",
      },
      mainEntity: {
        "@id": "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction#faq",
      },
      publisher: {
        "@id": "https://www.goeldentalcare.com/#clinic",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction#faq",
      url: "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction",
      name: "Wisdom Tooth Extraction FAQs",
      isPartOf: {
        "@id": "https://www.goeldentalcare.com/treatments/wisdom-tooth-extraction#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How much does wisdom tooth extraction cost in South Delhi?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "At Goel Dental in Malviya Nagar, surgical wisdom tooth extraction starts at ₹2,500 onwards per tooth. The exact fee depends on whether the wisdom tooth is partially erupted (soft-tissue impaction) or deeply locked in jawbone (bony or horizontal impaction), and whether PRF faster-healing therapy is advised—all confirmed transparently after your in-house OPG X-ray.",
          },
        },
        {
          "@type": "Question",
          name: "Can my wisdom tooth be extracted on the very same visit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes—because Goel Dental has an in-house Digital OPG X-ray machine, you do not need to travel to an outside scan center. Unless severe acute pus/infection requires 2–3 days of antibiotics first, we diagnose and remove your wisdom tooth in the same appointment.",
          },
        },
        {
          "@type": "Question",
          name: "Is surgical wisdom tooth removal painful, and how do you prevent needle pain?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The procedure is performed under effective local anesthesia, so you feel only mild pressure—never sharp pain. To eliminate needle discomfort, we first apply a topical numbing gel on the gum before administering anesthesia slowly and gently.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need stitches after wisdom tooth surgery, and does stitch removal hurt?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Small, fine stitches are often placed after surgical removal to keep food particles out and help the gum heal faster. We use either self-dissolving sutures or quick-release sutures removed after 7 days—a 2-minute, completely painless step that requires no anesthesia.",
          },
        },
        {
          "@type": "Question",
          name: "How long does recovery take, and how does PRF help after deep extraction?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most patients return to desk work or college within 24 to 48 hours, with mild swelling subsiding in 3 to 4 days. For deep extractions, we recommend our in-house PRF (Platelet-Rich Fibrin) placement—a 100% natural concentrate derived from your own blood that speeds up tissue regeneration, reduces post-op discomfort, and prevents dry socket.",
          },
        },
        {
          "@type": "Question",
          name: "Does removing an upper wisdom tooth affect eyesight or loosen nearby teeth?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No—that is a common myth. Upper wisdom tooth roots sit in the upper jawbone and have zero connection to your optic nerves or eyesight, nor does removing an impacted third molar loosen adjacent teeth; in fact, it protects your healthy second molar from decay and pressure damage.",
          },
        },
      ],
    },
  ],
};

export default function WisdomToothExtractionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(WISDOM_EXTRACTION_GRAPH_SCHEMA),
        }}
      />
      <DedicatedTreatmentTemplate spec={WISDOM_EXTRACTION_SPEC} />
    </>
  );
}
