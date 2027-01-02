import { GOOGLE_REVIEW_COUNT } from "../clinic";
import type { DedicatedTreatmentSpec } from "@/components/treatments/dedicated-treatment-template";

export const DENTAL_IMPLANTS_SPEC: DedicatedTreatmentSpec = {
  slug: "dental-implants",
  schema: {
    name: "Dental Implants in Malviya Nagar, South Delhi",
    description:
      "Permanent 3D CBCT-guided Osstem, Dentium, Nobel Biocare, Straumann & Adin dental implants by Dr. Shikha Goel in Malviya Nagar, South Delhi starting ₹17,000 onwards.",
    procedureType: "Implantology",
    performers: [{ name: "Dr. Shikha Goel", specialty: "Implantology & Endodontics" }],
  },
  hero: {
    breadcrumbLabel: "Dental Implants",
    eyebrow: "ALL-IN-ONE IN-HOUSE 3D CBCT & CEREC IMPLANT SUITE",
    h1: "Dental Implants in Malviya Nagar, South Delhi",
    lead: [
      "Replace single or multiple missing teeth with permanent, natural-feeling implants—planned and placed under one roof with our ",
      { strong: "in-house Full Mouth X-Ray, 3D CBCT scanner, 3D surgical guide printing" },
      ", and ",
      { strong: "chairside CEREC CAD/CAM crown unit" },
      ". Performed by ",
      { strong: "an expert team of Implantologists & Dr. Shikha Goel (MDS, 5,000+ implants placed)" },
      " on Main Shivalik Road—starting at ",
      { strong: "₹17,000 onwards" },
      ".",
    ],
    heroImage: "/images/clinic/implant-model.webp",
    heroAlt: "3D CBCT-guided dental implant and CAD/CAM ceramic crown at Goel Dental Malviya Nagar South Delhi",
    heroBadge: "3D CBCT-Guided Dental Implants · Starting ₹17,000+",
    cta: {
      bookLabel: "Book Appointment",
      bookEvent: "book_appointment",
      category: "dental_implants",
      concern: "Implants",
      note: "Dental Implant Consultation (3D CBCT)",
      whatsappText: "Hi Goel Dental, I would like to enquire about 3D CBCT-guided Dental Implants in Malviya Nagar.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · 2027 SOUTH DELHI IMPLANT PRICING",
    question: "How much do dental implants cost in South Delhi, and how long does treatment take?",
    answer: [
      "At Goel Dental in Malviya Nagar, South Delhi, single dental implant fixtures cost ",
      { strong: "₹17,000 to ₹45,000 depending on brand" },
      " (",
      { strong: "Adin, Alpha Bio, Dentium, Osstem, Nobel Biocare, or Straumann" },
      "), plus ",
      { strong: "₹8,500–₹18,000 for the implant crown" },
      ". Complete treatment takes ",
      { strong: "3 to 4 months" },
      ".",
    ],
  },
  signs: {
    eyebrow: "PREVENT BONE LOSS & TEETH DRIFTING",
    heading: "Why Replace Missing Teeth Promptly with Dental Implants?",
    intro:
      "Leaving an empty gap after tooth loss or extraction causes neighboring teeth to drift and triggers silent jawbone shrinkage. Dental implants act as biocompatible titanium tooth roots that protect your oral health when you experience:",
    bullets: [
      {
        title: "Difficulty Chewing Fibrous Foods",
        text: "One or more missing teeth making it difficult to chew nuts, rotis, or fibrous foods comfortably.",
      },
      {
        title: "Visible Smile-Zone Gap",
        text: "A visible gap in your smile zone affecting speech clarity or facial fullness.",
      },
      {
        title: "Loose or Uncomfortable Dentures",
        text: "Loose, slipping, or uncomfortable removable dentures that require messy adhesives.",
      },
      {
        title: "Avoid Grinding Healthy Teeth",
        text: "Desire to avoid grinding down healthy neighboring teeth, which is required for a traditional Dental Bridge.",
      },
      {
        title: "Extraction + Same-Visit Replacement",
        text: "A severely decayed or fractured tooth needing immediate extraction and same-visit root replacement.",
      },
    ],
  },
  steps: {
    eyebrow: "ZERO EXTERNAL SCAN CENTERS",
    heading: "Step-by-Step 3D CBCT-Guided Implant Procedure Under One Roof",
    intro:
      "Unlike clinics that send you to external radiology labs for scans, rely on on-call visiting doctors, or outsource crown fabrication for weeks, Goel Dental manages every step in-house at our Malviya Nagar center:",
    items: [
      {
        num: "01",
        title: "Day 1 — In-House 3D CBCT Scan & Digital Planning",
        detail:
          "We take a low-radiation 3D CBCT scan and digital X-ray right inside the clinic to measure bone density, height, and nerve pathways—fabricating a custom 3D-printed surgical guide for keyhole accuracy when needed.",
      },
      {
        num: "02",
        title: "Day 2 — 15-to-20 Minute Precision Implant Placement",
        detail:
          "Under gentle local anesthesia, Dr. Shikha Goel places your titanium implant fixture in just 15 to 20 minutes per tooth. If bone height is low, in-house bone grafting or sinus lift support is completed seamlessly.",
      },
      {
        num: "03",
        title: "Day 7 — Follow-Up & Temporary Tooth Option",
        detail:
          "We check initial gum healing, remove fine sutures if placed, and provide a lightweight temporary tooth for visible front gaps so you never smile with a space.",
      },
      {
        num: "04",
        title: "Day 90–120 — Digital Scan & Chairside CEREC CAD/CAM Crown",
        detail:
          "Once the implant fuses solidly with your jawbone (osseointegration), we capture a digital optical scan—no messy putty trays—and mill your final Ti-base Zirconia or Ceramic crown on our Dentsply Sirona CEREC system.",
      },
    ],
    checklist: {
      heading: "Explore Specialized Implant Solutions Under Advanced Dentistry",
      items: [
        [
          { link: { label: "Computer-Guided Implant Placement", href: "/advanced-dentistry/computer-guided-implant-placement" } },
          " — Keyhole, flapless implant placement using 3D CBCT mapping and custom surgical templates.",
        ],
        [
          { link: { label: "All-on-4 & All-on-6 Full-Arch Implants", href: "/advanced-dentistry/all-on-4-6-dental-implants" } },
          " — Fixed full-jaw replacement supported by 4 or 6 strategically angled implants.",
        ],
        [
          { link: { label: "Zygomatic & Pterygoid Implants", href: "/advanced-dentistry/zygomatic-pterygoid-dental-implants" } },
          " — Graftless fixed-teeth solutions for severe upper jawbone loss, handled in-house with our Senior Maxillofacial Panel.",
        ],
        [
          { link: { label: "Bone Grafting & Sinus Lift", href: "/advanced-dentistry/sinus-lift-surgery" } },
          " — Rebuilding deficient jawbone volume for stable, long-term implant support.",
        ],
      ],
    },
    figures: [
      {
        src: "/images/clinic/dr-shikha-implant.webp",
        alt: "Dr. Shikha Goel performing 3D CBCT-guided dental implant planning in Malviya Nagar South Delhi",
        objectPosition: "top",
        caption: [
          { strong: "All-in-One In-House Digital Workflow: " },
          "3D CBCT mapping, 3D-printed surgical stents, and chairside CEREC CAD/CAM Titanium-base crowns completed under one roof.",
        ],
      },
    ],
  },
  pricing: {
    eyebrow: "TRACEABLE GLOBAL IMPLANT BRANDS",
    heading: "Dental Implant Cost by Brand & Crown Type in South Delhi",
    intro:
      "Every implant system we use is 100% genuine, traceable, and backed by manufacturer certification. We break down fixture costs and implant crown options clearly so there are zero hidden surprises:",
    tables: [
      {
        title: "Part 1: Implant Fixture Cost by Brand (Per Tooth)",
        headers: ["Implant Brand & Origin", "Clinical Positioning & Digital Compatibility", "Fixture Fee (INR)"],
        rows: [
          [
            [{ strong: "Osstem" }, " (South Korea — Most Chosen)"],
            [
              { strong: "Preferred Digital System: " },
              "Pairs directly with digital scan bodies for our chairside CEREC CAD/CAM crown system; proven global success",
            ],
            "₹35,000",
          ],
          [
            [{ strong: "Dentium" }, " (South Korea)"],
            "Reliable dual-thread design; fully compatible with our digital restorative workflow",
            "₹30,000",
          ],
          [
            [{ strong: "Nobel Biocare / Straumann / Ankylos" }, " (Switzerland / Germany)"],
            "Ultra-premium European systems with rapid osseointegration surfaces for complex or immediate-load cases",
            "₹40,000 – ₹45,000",
          ],
          [
            [{ strong: "Alpha Bio" }, " (Israel)"],
            "Versatile, time-tested titanium implant system for standard bone density",
            "₹25,000",
          ],
          [
            [{ strong: "Adin" }, " (Israel)"],
            "Biocompatible titanium implant for budget-conscious single replacements",
            "₹17,000",
          ],
        ],
      },
      {
        title: "Part 2: Implant Crown Options (Placed After Healing) & Supporting Procedures",
        headers: ["Restoration / Supporting Procedure", "Details", "Fee (INR)"],
        rows: [
          [
            [{ strong: "Metal-Free CAD/CAM Crown with Ti-Base" }, " (Recommended)"],
            "Precision-milled on our in-house CEREC system for micron-level implant fit and natural aesthetics",
            "₹18,000",
          ],
          ["Outsourced Lab Metal-Free Implant Crown", "Custom Zirconia / All-Ceramic crown", "₹12,000 – ₹14,000"],
          ["PFM Implant Crown", "Porcelain fused to metal alloy crown", "₹8,500"],
          [
            "Atraumatic Extraction for Immediate Implant",
            "Socket-preserving tooth removal prior to same-day implant placement",
            "₹4,500",
          ],
          [
            "Bone Grafting / Sinus Lift / 3D Surgical Guide",
            "Case-dependent augmentation or 3D-printed guided surgery template",
            "Bone Graft: ₹3,000+ · Sinus Lift: ₹20,000/quadrant · Guide: ₹10k–₹25k",
          ],
        ],
      },
    ],
    banner: {
      eyebrow: "TRANSPARENT DIRECT CLINIC PRICING",
      heading: "Planning Multiple Implants or Want to Know Current Clinic Offers?",
      copy: "Call our Malviya Nagar front desk directly to check active seasonal privileges, credit card EMI options, and your personalized treatment estimate after a clinical checkup (Call 9310207552 for Best Price & Offers).",
      bookLabel: "Book Consultation",
      note: "Dental Implant Consultation & Estimate",
      whatsappText: "Hi Goel Dental, I would like to enquire about best-price offers and EMI for Dental Implants.",
    },
  },
  specialists: {
    eyebrow: " IN-HOUSE IMPLANTOLOGIST",
    heading: "Meet Your In-House Implant Specialist in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel MDS Director and Lead Restorative Implantologist in Malviya Nagar South Delhi",
        badge: "DIRECTOR & LEAD RESTORATIVE IMPLANTOLOGIST",
        title: "Dr. Shikha Goel — Director & Lead Restorative Implantologist",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Implantology Expertise",
        expertise:
          "Unlike practices that rely on visiting on-call doctors, Dr. Shikha Goel provides continuous, full-time care from initial 3D CBCT planning through final CEREC crown delivery. Having placed 5,000+ dental implants over 16+ years in South Delhi, she specializes in single and multiple implants, computer-guided keyhole placement, bone grafting, and sinus lift procedures—while collaborating in-house with our Senior Maxillofacial Panel for complex atrophic full-arch (All-on-4/6, Zygomatic & Pterygoid) rehabilitations.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "VERIFIED CLINICAL RESULTS",
    heading: "Real Dental Implant Transformations at Goel Dental",
    intro:
      "Drag the slider to view 3D CBCT-planned Osstem implant and CAD/CAM ceramic crown restorations (shared with written patient consent):",
    sliders: [
      {
        id: "gd-im01",
        title: "3D CBCT-Planned Implants & CAD/CAM Ceramic Crowns",
        system: "Osstem Implants + CEREC Ti-Base Crowns",
        shadeOrResult: "CBCT-Planned · CAD/CAM",
        summary:
          "Missing posterior molar and front tooth restored using 3D CBCT-planned Osstem implants and custom CAD/CAM ceramic crowns (shared with written patient consent).",
        beforeImage: "/images/clinic/ba-veneers-before.webp",
        afterImage: "/images/clinic/ba-veneers-after.webp",
        beforeLabel: "Before Implant",
        afterLabel: "After Implant Crown",
        altBefore: "Before 3D CBCT dental implant placement showing missing tooth space in South Delhi",
        altAfter: "After Osstem dental implant and CAD CAM ceramic crown restoration at Goel Dental Delhi",
      },
    ],
    reviewsHeading: "Hear from our Happily Implanted Patients",
    reviews: [
      {
        quote:
          "State of art center with readily available diagnostics, experts and implants, trained and courteous staff make it a seamless, hassle free and excellent experience supplemented with the expertise and thoroughness of Dr Shikha Bansal Goel. Overall excellent management and client experience.",
        cite: `— Anubhav Srivastava, South Delhi (★★★★★) · Verified Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Dental Implant Cost & Procedure FAQs in Delhi",
    items: [
      {
        question: "1. How much does a single dental implant cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, a single dental implant fixture costs between ₹17,000 (Adin) and ₹45,000 (Nobel Biocare / Straumann / Ankylos), with our most popular digital Osstem implant priced at ₹35,000. Depending on your crown choice (PFM at ₹8,500, Metal-Free at ₹12,000–₹14,000, or CEREC CAD/CAM Ti-Base at ₹18,000), a complete single-tooth implant with crown ranges from ₹25,500 to ₹63,000.",
      },
      {
        question: "2. Which dental implant brand is best: Osstem, Dentium, Nobel Biocare, or Straumann?",
        answer:
          "All brands we stock have over 95% global clinical success rates. Osstem is our most frequently chosen system because it combines reliable bone integration with digital scan-body compatibility for our chairside CEREC CAD/CAM crown machine, while Straumann and Nobel Biocare are ideal when accelerated healing or specialized immediate-load designs are needed.",
      },
      {
        question: "3. Is dental implant surgery painful?",
        answer:
          "No—implant placement is performed under targeted local anesthesia and typically takes just 15 to 20 minutes per implant, making it gentler than a routine tooth extraction. Mild gum soreness for 1–2 days afterward is easily managed with standard prescribed pain relief.",
      },
      {
        question: "4. What if I don't have enough jawbone for a dental implant?",
        answer:
          "Low bone height or width no longer disqualifies you from fixed teeth. Using our in-house 3D CBCT scan, we can rebuild volume through bone grafting or a sinus lift, or utilize graftless All-on-4, Zygomatic, or Pterygoid implants anchored into denser surrounding bone.",
      },
      {
        question: "5. How long do dental implants last, and what warranty do you provide?",
        answer:
          "At Goel Dental, genuine implant fixtures are backed by a Lifetime Warranty covering implant failure and implant crown loosening (excluding crown damage, implant fracture, trauma/hard biting, new gum/bone or systemic diseases like diabetes, hypertension, or cancer/chemotherapy, tobacco chewing, or treatment/general anesthesia at another clinic).",
      },
      {
        question: "6. Are dental implants better than a dental bridge?",
        answer:
          "Yes, for most single-tooth gaps. Unlike a dental bridge, which requires grinding down two healthy neighboring teeth for support, a dental implant stands independently, preserves underlying jawbone, and makes flossing effortless.",
      },
    ],
  },
  related: {
    eyebrow: "ADVANCED IMPLANT & REPLACEMENT OPTIONS",
    heading: "Explore Advanced Implant & Tooth Replacement Options at Goel Dental",
    links: [
      {
        badge: "Keyhole Precision",
        label: "Computer-Guided Implant Placement",
        href: "/advanced-dentistry/computer-guided-implant-placement",
      },
      {
        badge: "Full-Jaw Fixed Teeth",
        label: "All-on-4 & All-on-6 Dental Implants",
        href: "/advanced-dentistry/all-on-4-6-dental-implants",
      },
      {
        badge: "Severe Upper Jaw Bone Loss",
        label: "Zygomatic & Pterygoid Implants",
        href: "/advanced-dentistry/zygomatic-pterygoid-dental-implants",
      },
      {
        badge: "Non-Surgical Gap Alternative",
        label: "Dental Bridges in Malviya Nagar",
        href: "/treatments/dental-bridges",
      },
    ],
  },
  finalCta: {
    heading: "Restore your bite and smile under one roof with 3D CBCT-guided dental implants.",
    bookLabel: "Book Consultation",
    note: "3D CBCT Dental Implant Consultation",
  },
};

export const INLAYS_ONLAYS_SPEC: DedicatedTreatmentSpec = {
  slug: "inlays-and-onlays",
  schema: {
    name: "Dental Inlays & Onlays in Malviya Nagar, South Delhi",
    description:
      "Same-day CEREC Emax ceramic inlays and onlays by Dr. Shikha Goel at flat ₹14,000 per tooth with a 7-year warranty to save cracked or deeply decayed molars without full crowns.",
    procedureType: "Conservative Restorative Dentistry",
    performers: [{ name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" }],
  },
  hero: {
    breadcrumbLabel: "Dental Inlays & Onlays",
    eyebrow: "CONSERVATIVE BIOMIMETIC RESTORATION · 7-YEAR WARRANTY",
    h1: "Dental Inlays & Onlays in Malviya Nagar, South Delhi",
    lead: [
      "Save deeply decayed or cracked molars ",
      { strong: "without undergoing an unnecessary root canal or grinding down your entire tooth for a full crown" },
      ". Combining ",
      { strong: "Dr. Shikha Goel's specialized MDS expertise in Conservative Dentistry" },
      " with chairside ",
      { strong: "Dentsply Sirona CEREC CAD/CAM" },
      " precision, Goel Dental restores and reinforces compromised back teeth in ",
      { strong: "one 60-minute visit" },
      "—priced transparently at ",
      { strong: "₹14,000 per tooth" },
      " with a ",
      { strong: "7-year warranty" },
      ".",
    ],
    heroImage: "/images/clinic/tour-digital-zone.webp",
    heroAlt: "Same-day CEREC Emax ceramic inlay and onlay restoration at Goel Dental Malviya Nagar South Delhi",
    heroBadge: "Same-Day CEREC Ceramic Inlay/Onlay · ₹14,000 (7-Yr Warranty)",
    cta: {
      bookLabel: "Book Consultation",
      bookEvent: "book_consultation",
      category: "inlays_and_onlays",
      concern: "Tooth Pain",
      note: "Dental Inlay / Onlay Consultation (₹14,000)",
      whatsappText: "Hi Goel Dental, I would like to enquire about same-day CEREC Dental Inlays & Onlays (₹14,000) in Malviya Nagar.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · SINGLE-VISIT ENAMEL PRESERVATION",
    question: "How much do ceramic inlays and onlays cost in South Delhi, and how do they save teeth?",
    answer: [
      "At Goel Dental in Malviya Nagar, South Delhi, custom ",
      { strong: "CEREC Emax ceramic inlays and onlays cost ₹14,000 per tooth" },
      " with a ",
      { strong: "7-year warranty" },
      ". Completed in ",
      { strong: "one 60-minute visit" },
      ", they preserve healthy enamel and keep teeth alive—avoiding aggressive root canals and full crowns.",
    ],
  },
  signs: {
    eyebrow: "CONSERVATIVE DENTISTRY + CEREC PRECISION",
    heading: "Why Choose Conservative Inlays & Onlays Over Routine Root Canals & Crowns?",
    intro:
      "When a back molar suffers from a large cavity, a cracked cusp, or a failing old filling, a routine dental clinic's default approach is to perform a root canal treatment and grind down the entire tooth for a 360-degree crown—sacrificing healthy tooth structure and devitalizing a nerve that was never infected.",
    subIntro:
      "At Goel Dental, preserving your living, natural tooth always comes first. Achieving a long-lasting partial restoration requires two critical elements working together:",
    cards: [
      {
        num: "01",
        title: "Specialist Training in Conservative Dentistry",
        detail:
          "With an MDS in Conservative Dentistry & Endodontics, Dr. Shikha Goel evaluates exact cavity depth and remaining cusp strength to remove only decayed tissue—keeping healthy walls and live nerve intact whenever clinically safe.",
      },
      {
        num: "02",
        title: "Chairside CEREC CAD/CAM Digital Precision",
        detail:
          "Our in-house Dentsply Sirona CEREC system scans, designs, and mills custom Ivoclar Emax ceramic pieces directly in the clinic—eliminating putty distortion and multi-week lab waits.",
      },
    ],
    subsections: [
      {
        heading: "Inlay vs. Onlay: How Each Restoration Protects Your Tooth",
        bullets: [
          {
            title: "Dental Inlay (Fits Inside the Chewing Grooves)",
            text: "Custom-milled to sit neatly between the pointed cusps of a molar or premolar—replacing large, leaking silver (amalgam) or worn composite fillings without weakening outer enamel walls.",
          },
          {
            title: "Dental Onlay / \"Partial Crown\" (Reinforces Weakened Cusps)",
            text: "Extends over one or more biting cusps to lock a cracked or deeply decayed molar together—increasing tooth strength by up to 75% while leaving healthy side walls untouched.",
          },
        ],
      },
    ],
    checklist: {
      heading: "Book an Evaluation If You Notice",
      items: [
        "A large cavity or broken filling on a back molar where a routine filling will not hold securely",
        "Sharp pain when biting down on hard food (a classic early sign of a cracked molar cusp)",
        "Food constantly packing between back teeth due to a worn-down or flat old filling",
        "A recommendation elsewhere for a root canal and full crown on a tooth that still has healthy, vital nerve tissue",
      ],
    },
  },
  steps: {
    eyebrow: "SINGLE 60-MINUTE VISIT · ZERO PUTTY MOLDS",
    heading: "How Same-Day CEREC Inlays & Onlays Are Placed in One Visit",
    intro:
      "Unlike traditional clinics that rely on messy impression trays, temporary fillings, and return visits 5 to 7 days later, Goel Dental completes your permanent ceramic restoration in a single 60-minute appointment:",
    items: [
      {
        num: "01",
        title: "Digital X-Ray & Conservative Tooth Preparation (15 Mins)",
        detail:
          "After verifying nerve vitality on a low-radiation Sirona RVG X-ray, Dr. Shikha Goel gently removes only the decayed area or failing old filling under local comfort anesthesia—preserving every millimeter of healthy enamel.",
      },
      {
        num: "02",
        title: "60-Second 3D Optical Intraoral Scan (3 Mins)",
        detail:
          "A miniature digital camera wand captures a micron-accurate 3D model of your prepared cavity and opposing bite in under a minute—zero gag-inducing putty molds.",
      },
      {
        num: "03",
        title: "Chairside CAD/CAM Design & Emax Milling (25 Mins)",
        detail:
          "Dr. Shikha Goel designs the exact anatomical grooves and contact points on chairside 3D software, and our in-house CEREC milling unit carves your restoration from a solid block of high-strength Ivoclar Emax ceramic right inside the clinic.",
      },
      {
        num: "04",
        title: "Hand-Glazing & High-Strength Resin Bonding (15 Mins)",
        detail:
          "Your ceramic inlay or onlay is shade-matched, glazed for natural enamel luster, and chemically bonded into the tooth—restoring full chewing strength before you leave the chair.",
      },
    ],
    interactiveWidget: "restoration-3d",
    figures: [
      {
        src: "/images/clinic/tour-digital-zone.webp",
        alt: "Ceramic dental inlay fitting inside central chewing grooves of a molar at Goel Dental",
        caption: [
          { strong: "Visual Guide — Dental Inlay: " },
          "Sits neatly within the central biting grooves between healthy cusps, strengthening deep cavities without grinding outer walls.",
        ],
      },
      {
        src: "/images/clinic/tour-operatories.webp",
        alt: "Chairside 3D optical scan and CEREC CAD CAM design for same-day ceramic onlay covering weak cusps",
        cta: {
          label: "German CEREC CAD CAM",
          href: "/about/technology#cerec-system",
        },
        caption: [
          { strong: "Visual Guide — Dental Onlay & CEREC Milling: " },
          "Reinforces weakened biting cusps with micron-level ceramic margins bonded chemically to tooth enamel—preventing recurrent bacterial leakage underneath.",
        ],
      },
    ],
  },
  pricing: {
    eyebrow: "FLAT TRANSPARENT ₹14,000 FEE · 7-YEAR WARRANTY",
    heading: "Filling vs. Ceramic Inlay/Onlay vs. Full Crown: Clinical Comparison & Fee",
    intro: "Every CEREC Emax Inlay and Onlay is custom-designed and milled in-house at a single transparent fee of ₹14,000 per tooth:",
    tables: [
      {
        headers: ["Clinical Factor", "Tooth-Colored Composite Filling", "CEREC Emax Ceramic Inlay / Onlay", "Full Dental Crown (Tooth Cap)"],
        rows: [
          [
            "Best Clinical Indication",
            "Small-to-moderate cavities",
            { strong: "Moderate-to-large cavities, cracked cusps & failing old fillings" },
            "Severely broken teeth or teeth after Root Canal Treatment",
          ],
          [
            "Healthy Enamel Preserved",
            "High (minimal prep)",
            { strong: "High — preserves healthy outer tooth walls & live nerve" },
            "Low — requires 360° circumferential tooth shaping",
          ],
          [
            "Strength & Wear Resistance",
            "Moderate (can shrink/wear in very large cavities)",
            { strong: "High — chemically bonds to reinforce weakened cusps" },
            "Maximum 360° coverage",
          ],
          ["Stain Resistance", "Can stain at margins over time", { strong: "Stain-immune glazed Emax ceramic" }, "Stain-immune (ceramic/zirconia)"],
          ["Visits & Turnaround", "1 Visit (30–45 mins)", { strong: "1 Visit (60 mins via in-house CEREC)" }, "1 Visit (CEREC) or 2 Visits (Lab)"],
          ["Fee & Warranty", "₹1,200 – ₹4,500", { strong: "₹14,000 per tooth (7-Year Warranty)" }, "₹2,500 – ₹18,000 (10-Yr CAD/CAM)"],
        ],
      },
    ],
    warranty: {
      heading: "7-Year Warranty on CEREC Emax Inlays & Onlays",
      items: [
        [{ strong: "Warranty Duration: " }, "7 Years on all CAD/CAM ceramic inlays and onlays placed at Goel Dental."],
        [
          { strong: "What Is Covered: " },
          "Chipping, ceramic fracture, and dislodgement under normal chewing function.",
        ],
        [
          { strong: "What Is Not Covered: " },
          "Damage caused by new tooth decay around margins, gum or bone disease, accidental injury/trauma, biting hard objects (such as ice, bones, or hard nuts), tobacco chewing, or dental work/general anesthesia performed at another clinic.",
        ],
      ],
    },
    banner: {
      eyebrow: "GET A TOOTH-PRESERVING SECOND OPINION",
      heading: "Told You Need a Root Canal & Crown for a Large Cavity?",
      copy: "Get a second opinion from Dr. Shikha Goel (MDS Conservative Dentistry)—find out in one visit whether a conservative CEREC Ceramic Onlay can keep your tooth alive and intact.",
      bookLabel: "Book Consultation",
      note: "Conservative Inlay/Onlay Second Opinion",
      whatsappText: "Hi Goel Dental, I would like a second opinion on saving my molar with a CEREC Ceramic Inlay/Onlay (₹14,000).",
    },
  },
  specialists: {
    eyebrow: " CONSERVATIVE & CAD/CAM SPECIALIST",
    heading: "Meet Your Conservative Dentistry & CAD/CAM Specialist in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel MDS Conservative Dentistry and Endodontics specialist in Malviya Nagar Delhi",
        badge: "DIRECTOR · ENDODONTIST & CONSERVATIVE DENTIST",
        title: "Dr. Shikha Goel — Director, Endodontist & Conservative Dentist",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Tooth-Preserving CAD/CAM Expertise",
        expertise:
          "As a specialist in Conservative Dentistry with 16+ years of clinical experience in South Delhi, Dr. Shikha Goel follows a biomimetic philosophy—preserving as much natural enamel, dentin, and pulp vitality as possible. By combining microscopic cavity preparation with chairside Dentsply Sirona CEREC design, she restores damaged molars with precision-bonded Emax inlays and onlays in a single sitting.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "VERIFIED CLINICAL RESULTS",
    heading: "Real Ceramic Inlay & Onlay Restorations at Goel Dental",
    sliders: [
      {
        id: "gd-io01",
        title: "Single-Visit CEREC Emax Ceramic Inlay",
        system: "Dentsply Sirona CEREC Emax",
        shadeOrResult: "Single Visit · 60 Mins",
        summary:
          "Single-visit replacement of a failing molar filling with a custom CEREC Emax ceramic inlay (shared with written patient consent).",
        beforeImage: "/images/clinic/ba-cleaning-before.webp",
        afterImage: "/images/clinic/ba-cleaning-after.webp",
        beforeLabel: "Before Inlay",
        afterLabel: "After Emax Inlay",
        altBefore: "Before and after same-day Emax ceramic inlay replacing failing molar filling at Goel Dental Delhi",
        altAfter: "Before and after same-day Emax ceramic inlay replacing failing molar filling at Goel Dental Delhi",
      },
    ],
    reviewsHeading: "Happy Clients makes us Happy",
    reviews: [
      {
        quote:
          "Dr Shikha is having very good hand, you will really feel the difference and moreover all new technology. Hence better to visit and get your treatment done. The staff is also responsible and knows the work, good coordination and expertise with experience. Amazed.",
        cite: `— Ginni G, South Delhi (★★★★★) · Verified Google Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Dental Inlays & Onlays Cost, Procedure & Care FAQs in Delhi",
    items: [
      {
        question: "1. How much do dental inlays and onlays cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, chairside CEREC Emax ceramic inlays and onlays cost a flat fee of ₹14,000 per tooth, completed in 60 minutes with a 7-year warranty.",
      },
      {
        question: "2. What is the difference between a dental inlay and a dental onlay?",
        answer:
          "An inlay sits inside the chewing grooves between the molar cusps, while an onlay covers one or more cusps to reinforce cracked or heavily decayed teeth without full crown reduction.",
      },
      {
        question: "3. Why choose an inlay or onlay instead of a large filling or full dental crown?",
        answer:
          "Large fillings can shrink or fracture under heavy biting forces, whereas full crowns require aggressive enamel removal. Inlays and onlays bond chemically to strengthen remaining tooth structure.",
      },
      {
        question: "4. Can an inlay or onlay prevent a root canal treatment?",
        answer:
          "Yes. By sealing out bacteria with a precise ceramic fit and reinforcing cracked cusps early, they can stop decay and stress from reaching the inner nerve.",
      },
      {
        question: "5. Is the inlay and onlay procedure painful, and how many visits does it take?",
        answer:
          "The minimally invasive procedure is done under local anesthesia in a single 60-minute visit using in-house CEREC CAD/CAM technology, with no messy trays or temporary fillings.",
      },
      {
        question: "6. How long do ceramic inlays and onlays last, and how do I care for them?",
        answer:
          "With proper oral hygiene and regular checkups, they last 10 to 15+ years and are backed by a 7-year warranty.",
      },
    ],
  },
  related: {
    eyebrow: "RELATED TOOTH-PRESERVING CARE",
    heading: "Explore Related Tooth-Preserving & Restorative Options at Goel Dental",
    links: [
      {
        badge: "For Small-to-Moderate Cavities",
        label: "Tooth-Colored Composite Fillings in Malviya Nagar",
        href: "/treatments/tooth-colored-fillings",
      },
      {
        badge: "When Full 360° Tooth Coverage Is Needed",
        label: "Same-Day CEREC & Zirconia Dental Crowns",
        href: "/advanced-dentistry/same-day-cad-cam-crown",
      },
      {
        badge: "If Deep Decay Has Reached the Nerve",
        label: "Root Canal Treatment in Malviya Nagar (1–2 Visits)",
        href: "/treatments/root-canal-treatment",
      },
      {
        badge: "If Filling Needs 25 Times Magnification",
        label: "Microscopic Dentistry",
        href: "/advanced-dentistry/microscopic-root-canal",
      },
    ],
  },
  finalCta: {
    heading: "Preserve your natural molar in a single 60-minute visit with precision ceramic inlays and onlays.",
    bookLabel: "Book Consultation",
    note: "CEREC Emax Inlay / Onlay Consultation",
  },
};

export const DENTAL_CROWNS_SPEC: DedicatedTreatmentSpec = {
  slug: "dental-crowns",
  schema: {
    name: "Dental Crowns & Tooth Caps in Malviya Nagar, South Delhi",
    description:
      "Same-day CEREC Emax (₹14k–₹18k), 3M/Lab Metal-Free Zirconia (₹12k–₹15k), PFM (₹6,500) & Metal tooth caps (₹2,500) milled chairside at Goel Dental Malviya Nagar with up to 10-year warranty.",
    procedureType: "Prosthodontics & Restorative Dentistry",
    performers: [{ name: "Dr. Shikha Goel", specialty: "Endodontics & Restorative Dentistry" }],
  },
  hero: {
    breadcrumbLabel: "Dental Crowns & Tooth Caps",
    eyebrow: "20–30 MIN CHAIRSIDE CEREC MILLING · 10-YEAR WARRANTY",
    h1: "Dental Crowns & Tooth Caps in Malviya Nagar, South Delhi",
    lead: [
      "Protect a root-canal-treated, cracked, or worn-down tooth with a custom-fitted tooth cap—milled in ",
      { strong: "20 to 30 minutes on our in-house Dentsply Sirona CEREC machine using Emax" },
      ", or crafted by partner labs (",
      { strong: "3M, Emax & standard metal-free options" },
      "). Performed by ",
      { strong: "Dr. Shikha Goel (MDS)" },
      " at our Main Shivalik Road clinic—starting at ",
      { strong: "₹2,500 onwards" },
      " with a ",
      { strong: "10-year warranty on CAD/CAM crowns" },
      ".",
    ],
    heroImage: "/images/clinic/tour-digital-zone.webp",
    heroAlt: "Same-day CEREC Emax 3M and Zirconia dental crowns milled chairside at Goel Dental Malviya Nagar South Delhi",
    heroBadge: "Same-Day CEREC Emax & 3M Crowns · ₹2,500 – ₹18,000",
    cta: {
      bookLabel: "Book Appointment",
      bookEvent: "book_appointment",
      category: "dental_crowns",
      concern: "Veneers/Crowns",
      note: "Dental Crown / Tooth Cap Consultation",
      whatsappText: "Hi Goel Dental, I would like to enquire about Dental Crowns & Tooth Caps (CEREC Emax / 3M / Zirconia) in Malviya Nagar.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · 2027 CROWN & TOOTH CAP FEES",
    question: "How much does a dental crown or tooth cap cost in South Delhi?",
    answer: [
      "At Goel Dental in Malviya Nagar, South Delhi, tooth cap prices start at ",
      { strong: "₹2,500 for metal crowns" },
      ", ",
      { strong: "₹6,500 for PFM crowns" },
      ", ",
      { strong: "₹12,000–₹15,000 for lab-made 3M, Emax, and metal-free crowns" },
      ", and ",
      { strong: "₹14,000–₹18,000 for in-house CEREC same-day Emax crowns" },
      " (backed by up to a ",
      { strong: "10-year CAD/CAM warranty" },
      ").",
    ],
  },
  signs: {
    eyebrow: "CUSTOM-FITTED 360° TOOTH PROTECTION",
    heading: "When Is a Dental Crown or Tooth Cap Recommended?",
    intro:
      "A dental crown acts as a protective, natural-looking shell covering the entire visible portion of a weakened tooth. Book an evaluation if you need:",
    checklist: {
      heading: "Clinical Indications for a Protective Tooth Crown",
      items: [
        [{ strong: "Protection after a Root Canal Treatment" }, " to prevent brittle back molars from fracturing under chewing pressure"],
        [
          { strong: "Reinforcement for a cracked, chipped, or severely decayed tooth" },
          " where too little healthy enamel remains for a routine filling (",
          { em: "for moderate molar damage, see " },
          { link: { label: "Dental Inlays & Onlays", href: "/treatments/inlays-and-onlays" } },
          ")",
        ],
        [{ strong: "Aesthetic correction for front teeth" }, " that are severely discolored, misshapen, or have uneven gaps"],
        [{ strong: "Replacement of an old, ill-fitting, or dark-margined PFM cap" }, " with translucent, metal-free ceramic or zirconia"],
        [{ strong: "Restoration over a Dental Implant" }, " to restore natural biting strength and smile symmetry"],
      ],
    },
  },
  steps: {
    eyebrow: "IN-HOUSE CEREC CAD/CAM ADVANTAGE",
    heading: "Same-Day CEREC CAD/CAM vs. Lab Crowns: How It Works",
    intro:
      "Unlike conventional clinics that rely on messy putty impressions, temporary plastic caps, and 5-to-7-day lab waits, our chairside Dentsply Sirona CEREC system completes your Emax crown in a single visit:",
    items: [
      {
        num: "01",
        title: "Conservative Tooth Shaping (10 Mins)",
        detail:
          "Your specialist gently shapes the outer enamel layer under local comfort anesthesia so the new cap fits flush with your gumline without feeling bulky.",
      },
      {
        num: "02",
        title: "3D Optical Intraoral Scan (3 Mins)",
        detail:
          "Instead of gag-inducing impression trays, a digital wand captures a micron-accurate 3D model of your tooth and bite in seconds.",
      },
      {
        num: "03",
        title: "Digital CAD Design & Chairside Milling (20–30 Mins)",
        detail:
          "Using CAD software, we customize exact tooth contours, contact points, and shade—then mill your solid CEREC Emax block right inside the clinic (or send outsourced 3M, Emax, PFM, or metal crowns to our partner lab for 3–5 day delivery).",
      },
      {
        num: "04",
        title: "Glazing, Bite Check & Permanent Bonding (10 Mins)",
        detail:
          "Your finished crown is glazed for natural tooth luster, verified against your opposite teeth, and permanently bonded—all before you leave the chair.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/tour-operatories.webp",
        alt: "Conservative enamel shaping for custom tooth cap at Goel Dental",
        caption: "01 · Gentle Enamel Shaping",
      },
      {
        step: "Step 02",
        src: "/images/clinic/invisalign-case.webp",
        alt: "Digital 3D optical intraoral scan without putty impressions",
        caption: "02 · 3-Min 3D Optical Scan",
      },
      {
        step: "Step 03",
        src: "/images/clinic/tour-digital-zone.webp",
        alt: "Chairside Dentsply Sirona CEREC CAD/CAM crown milling in Malviya Nagar",
        caption: "03 · Chairside CEREC Milling",
      },
      {
        step: "Step 04",
        src: "/images/clinic/ba-veneers-after.webp",
        alt: "Glazed natural-looking metal-free Emax crown bonded permanently",
        caption: "04 · Glazing & Final Bonding",
      },
    ],
    figures: [
      {
        src: "/images/clinic/tour-operatories.webp",
        alt: "Dentsply Sirona CEREC CAD CAM milling same-day Emax tooth crown at Goel Dental Delhi",
        cta: {
          label: "Check our One appointment Metal Free Crowns",
          href: "/advanced-dentistry/same-day-cad-cam-crown",
        },
        caption: [
          { strong: "Zero Temporary Caps & Zero 7-Day Lab Waits: " },
          "Our chairside CEREC milling unit crafts solid Emax ceramic crowns in 20–30 minutes.",
        ],
      },
    ],
  },
  pricing: {
    eyebrow: "COMPARE CROWN MATERIALS & BRANDS",
    heading: "Dental Crown & Tooth Cap Price Comparison in South Delhi",
    intro: "Compare in-house chairside CEREC crowns, outsourced lab 3M / Emax / zirconia caps, PFM, and full-metal crowns transparently:",
    tables: [
      {
        headers: ["Crown / Cap Type", "Material & Brand Options", "Best For", "Visits & Delivery Time", "Fee Per Tooth"],
        rows: [
          [
            [{ strong: "In-House CEREC Same-Day Crown" }, " (10-Year Warranty)"],
            "Chairside CEREC Emax (Lithium Disilicate Ceramic)",
            "Patients wanting single-visit completion with zero temporary cap and natural translucency",
            "1 Visit (30–45 mins total)",
            "₹14,000 – ₹18,000",
          ],
          [
            [{ strong: "Outsourced Lab Metal-Free Crown" }, " (10-Year Warranty on 3M & Emax)"],
            "3M™, Lab Emax, or Branded Zirconia / All-Ceramic crowns",
            "Front and back teeth needing durable, metal-free aesthetics",
            "2 Visits (3–5 working days)",
            "₹12,000 – ₹15,000",
          ],
          [
            { strong: "Metal-Ceramic (PFM) Crown" },
            "Porcelain fused over a precision metal alloy base",
            "Budget-friendly back molar coverage where translucency is less critical",
            "2 Visits (3–5 working days)",
            "₹6,500",
          ],
          [
            { strong: "Full Metal Crown" },
            "Biocompatible Cobalt-Chromium alloy (3M stainless steel for kids)",
            "Non-visible back molars with heavy bite forces",
            "2 Visits (3–5 working days)",
            "₹2,500",
          ],
        ],
      },
    ],
    warranty: {
      heading: "Up to a 10-Year CAD/CAM Crown Warranty (CEREC, Emax & 3M)",
      items: [
        [{ strong: "Warranty Duration: " }, "10 Years on all genuine CAD/CAM crowns (CEREC, Emax, and 3M)."],
        [{ strong: "What Is Covered: " }, "Discoloration, chipping, and dislodgement under normal oral function."],
        [
          { strong: "What Is Not Covered: " },
          "Breakage due to tooth loss or a new tooth issue, accidental injury, hard biting (such as ice, bones, or hard nuts), damage caused by gum or bone disease or tobacco chewing, or damage resulting from dental work, handling, or procedures (such as general anesthesia) performed at another clinic.",
        ],
      ],
      warrantyCard: {
        duration: "10-Year",
        title: "CAD/CAM Crown Warranty",
        subtitle: "CEREC Emax, Lab Emax & 3M™ Metal-Free Crowns",
        code: "GD-CROWN-10YR",
        highlights: [
          "10-year coverage against chipping & discoloration",
          "Covers dislodgement under normal oral chewing",
          "Official clinic warranty card handed at completion",
        ],
      },
    },
    banner: {
      eyebrow: "COMPARE PHYSICAL SHADES & MATERIALS",
      heading: "Not sure whether CEREC Emax, 3M, or a standard metal-free crown suits your tooth best?",
      copy: "Compare physical crown samples chairside at our Malviya Nagar clinic and get an exact written estimate before starting.",
      bookLabel: "Book Crown Consultation",
      note: "Dental Crown Shade & Material Consultation",
      whatsappText: "Hi Goel Dental, I would like to compare Dental Crown options (CEREC Emax / 3M / Zirconia / PFM) at your clinic.",
    },
  },
  specialists: {
    eyebrow: " RESTORATIVE & CAD/CAM SPECIALIST",
    heading: "Meet Your Restorative & CAD/CAM Crown Specialist in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel MDS Restorative and CAD CAM crown specialist in Malviya Nagar South Delhi",
        badge: "DIRECTOR · ENDODONTIST & RESTORATIVE DENTIST",
        title: "Dr. Shikha Goel — Director, Endodontist & Restorative Dentist",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Restorative & CAD/CAM Expertise",
        expertise:
          "With 16+ years of clinical experience in South Delhi, Dr. Shikha Goel combines microscopic tooth preparation with digital Dentsply Sirona CEREC CAD/CAM prosthetics. By controlling margin precision and occlusal bite design directly on chairside 3D software rather than relying solely on external technicians, she delivers natural-looking Emax and 3M crowns that protect underlying tooth structure for years.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "VERIFIED CLINICAL RESULTS",
    heading: "Real Ceramic & Same-Day Crown Transformations at Goel Dental",
    sliders: [
      {
        id: "gd-cr01",
        title: "Chairside CEREC Emax Single-Visit Crowns",
        system: "Dentsply Sirona CEREC Emax",
        shadeOrResult: "Single Visit · CEREC Emax",
        summary:
          "Discolored front tooth and fractured molar restored using chairside CEREC Emax crowns in a single appointment (shared with written patient consent).",
        beforeImage: "/images/clinic/ba-veneers-before.webp",
        afterImage: "/images/clinic/ba-veneers-after.webp",
        beforeLabel: "Before Crown",
        afterLabel: "After CEREC Crown",
        altBefore: "Before CEREC Emax dental crown showing discolored and worn front tooth at Goel Dental",
        altAfter: "After same-day CEREC Emax dental crown restoration in Malviya Nagar South Delhi",
      },
    ],
    reviewsHeading: "Listen from our Happily Crowned Patients",
    reviews: [
      {
        quote:
          "I visited Dr Shikha Goel due to severe tooth pain. She explained the cause and treatment in detail. I got one wisdom tooth removed and one root canal done... I got a single-day crown also in 1 hour, which saved me a visit.",
        cite: `— Rekha Uniyal, South Delhi (★★★★★) · Verified Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Tooth Cap & Zirconia / Emax Crown Cost FAQs in Delhi",
    items: [
      {
        question: "1. How much does a zirconia or ceramic tooth cap cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, outsourced metal-free crowns (3M, Emax, and branded zirconia/ceramic) cost ₹12,000 to ₹15,000 per tooth, while in-house CEREC same-day Emax crowns cost ₹14,000 to ₹18,000 per tooth. Budget-friendly PFM crowns are ₹6,500, and metal crowns are ₹2,500.",
      },
      {
        question: "2. Which tooth cap is best: CEREC Emax, 3M, or PFM?",
        answer:
          "For front teeth and visible premolars where natural light translucency matters most, CEREC Emax and 3M metal-free crowns blend seamlessly with adjacent teeth. For back molars on a tighter budget, PFM or full metal crowns provide reliable chewing strength, though PFM can occasionally show a thin dark line at the gum margin over time.",
      },
      {
        question: "3. How can Goel Dental deliver a permanent crown in one visit?",
        answer:
          "Our clinic is equipped with a chairside Dentsply Sirona CEREC CAD/CAM milling unit. After taking a 3-minute 3D optical scan of your tooth, we design the cap digitally and mill it from a solid Emax ceramic block right in the clinic—delivering your permanent crown in 30 to 45 minutes without temporary caps or return trips.",
      },
      {
        question: "4. What warranty comes with CAD/CAM crowns at Goel Dental?",
        answer:
          "All CAD/CAM crowns (CEREC, Emax, and 3M) come with up to a 10-year warranty covering discoloration, chipping, and dislodgement (excluding damage from trauma/injury, hard biting, tobacco chewing, new tooth/gum/bone disease, or dental procedures/general anesthesia performed at another clinic).",
      },
      {
        question: "5. Is getting a dental crown painful?",
        answer:
          "No—if your tooth has already had a root canal, it has no live nerve and requires little to no anesthesia. For live teeth, gentle local anesthesia ensures you feel zero discomfort while the tooth is shaped and scanned.",
      },
      {
        question: "6. What is the difference between a dental crown and a dental bridge?",
        answer:
          "A dental crown (cap) covers and protects a single damaged or root-canal-treated natural tooth, whereas a dental bridge joins three or more crowns together to fill the empty space left by a missing tooth. If you are missing a tooth completely, explore our Dental Bridges or Dental Implants pages.",
      },
    ],
  },
  related: {
    eyebrow: "RELATED RESTORATIVE & TOOTH REPLACEMENT OPTIONS",
    heading: "Explore Related Restorative & Tooth Replacement Options at Goel Dental",
    links: [
      {
        badge: "Need a Root Canal Before Your Cap?",
        label: "Root Canal Treatment in Malviya Nagar (1–2 Visits)",
        href: "/treatments/root-canal-treatment",
      },
      {
        badge: "Replacing One or More Missing Teeth?",
        label: "Dental Bridges in Malviya Nagar",
        href: "/treatments/dental-bridges",
      },
      {
        badge: "Preserving Healthy Enamel on Partial Cavities?",
        label: "Dental Inlays & Onlays (Flat ₹14,000)",
        href: "/treatments/inlays-and-onlays",
      },
      {
        badge: "Inside Our Same-Day Digital Workflow",
        label: "CEREC CAD/CAM Technology & Same-Day Crowns",
        href: "/about/technology#cerec-system",
      },
    ],
  },
  finalCta: {
    heading: "Get a natural-looking, precision-fitted tooth cap in a single visit.",
    bookLabel: "Book Appointment",
    note: "Dental Crown / Same-Day CEREC Cap Appointment",
  },
};

export const DENTAL_BRIDGES_SPEC: DedicatedTreatmentSpec = {
  slug: "dental-bridges",
  schema: {
    name: "Dental Bridges in Malviya Nagar, South Delhi",
    description:
      "Non-surgical fixed tooth replacement using Metal (₹2,500/unit), PFM (₹5,850/unit), Lab Zirconia (₹8,000/unit), 3M/Lab Emax & Same-Day CEREC Emax bridges at Goel Dental Malviya Nagar.",
    procedureType: "Prosthodontics & Fixed Tooth Replacement",
    performers: [{ name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Restorative Prosthetics" }],
  },
  hero: {
    breadcrumbLabel: "Dental Bridges",
    eyebrow: "NON-SURGICAL FIXED REPLACEMENT · 15% OFF MULTI-UNIT BRANDED BRIDGES",
    h1: "Dental Bridges in Malviya Nagar, South Delhi",
    lead: [
      "Replace one or more missing teeth with a fixed, natural-looking tooth bridge—without surgery or removable plates. Crafted from ",
      { strong: "Zirconia, 3M™, or Ivoclar Emax" },
      " using 3D digital optical scanning by ",
      { strong: "Dr. Shikha Goel (MDS)" },
      " at our Main Shivalik Road clinic—starting at ",
      { strong: "₹2,500/unit (Metal)" },
      ", ",
      { strong: "₹6,500/unit (PFM)" },
      ", and ",
      { strong: "₹8,000/unit (Zirconia Bridge — ₹24,000 for 3 units)" },
      ", with ",
      { strong: "same-day CEREC Emax" },
      " and up to a ",
      { strong: "10-year warranty" },
      " available.",
    ],
    heroImage: "/images/clinic/tour-digital-zone.webp",
    heroAlt: "3-unit metal-free zirconia dental bridge for missing tooth replacement at Goel Dental Malviya Nagar",
    heroBadge: "Fixed Metal-Free Zirconia & CEREC Bridges · ₹2,500/unit+",
    cta: {
      bookLabel: "Book Appointment",
      bookEvent: "book_appointment",
      category: "dental_bridges",
      concern: "Veneers/Crowns",
      note: "Dental Bridge Consultation",
      whatsappText: "Hi Goel Dental, I would like to enquire about 3-unit Metal-Free / CEREC Dental Bridges in Malviya Nagar.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · PER-UNIT & 3-UNIT BRIDGE FEES",
    question: "How much does a dental bridge cost in South Delhi, and how many units do I need?",
    answer: [
      "At Goel Dental in Malviya Nagar, South Delhi, replacing 1 missing tooth requires a ",
      { strong: "3-unit bridge (2 anchor crowns + 1 false tooth)" },
      ". A 3-unit bridge starts at ",
      { strong: "₹7,500 (Metal)" },
      ", ",
      { strong: "₹17,550 (PFM)" },
      ", ",
      { strong: "₹24,000 (Lab Zirconia — 5-year warranty)" },
      ", and ",
      { strong: "₹30,600–₹45,900 (3M / CEREC / Emax — 10-year warranty)" },
      ", completed in ",
      { strong: "1 to 5 days" },
      ".",
    ],
  },
  signs: {
    eyebrow: "FIXED CHEWING & BITE STABILITY",
    heading: "Why Replace Missing Teeth Promptly with a Fixed Dental Bridge?",
    intro:
      "Leaving an empty space after an extraction or tooth loss causes neighboring teeth to tilt into the gap and throws off your bite. A fixed dental bridge restores chewing comfort and smile symmetry when you have:",
    bullets: [
      { title: "1 to 3 Missing Teeth in a Row", text: "Replacing one to three consecutive missing teeth causing difficulty chewing on one side." },
      { title: "Visible Front Smile Gap", text: "Closing a visible gap in your front teeth affecting speech clarity or smile confidence." },
      {
        title: "Anchor Teeth Already Have Crowns/Fillings",
        text: "Neighboring teeth already have large fillings, cracks, or Root Canal Treatments and would benefit from protective crowns anyway.",
      },
      {
        title: "Non-Surgical Fixed Replacement",
        text: "Preference for a non-surgical fixed option completed in days rather than waiting 3–4 months for implant healing.",
      },
      {
        title: "Upgrade Old Dark-Margined PFM Bridge",
        text: "Replacing an old, loose, or grey-margined PFM bridge with natural, metal-free Zirconia or Emax ceramic.",
      },
    ],
  },
  steps: {
    eyebrow: "DIGITAL 3D OPTICAL SCANNING · ZERO PUTTY MOLDS",
    heading: "How a Fixed Dental Bridge Is Placed at Goel Dental",
    intro: "Using 3D digital optical scanning instead of gag-inducing putty molds, our bridge workflow ensures pinpoint marginal accuracy and balanced bite forces:",
    items: [
      {
        num: "01",
        title: "Digital Check & Anchor Tooth Assessment (10 Mins)",
        detail:
          "Dr. Shikha Goel examines the teeth on either side of the gap (with a digital RVG X-ray or OPG if needed) to confirm their roots and gums are strong enough to support the bridge.",
      },
      {
        num: "02",
        title: "Conservative Abutment Preparation & 3D Scan (20 Mins)",
        detail:
          "Under gentle local comfort anesthesia, the two supporting teeth are shaped slightly to hold the outer crowns, and a 3D optical wand captures a micron-accurate digital model of your teeth and bite.",
      },
      {
        num: "03",
        title: "Precision Fabrication (Same-Day CEREC or 3–5 Day Lab)",
        detail: "",
        subPoints: [
          {
            label: "For eligible 3-unit Emax bridges",
            text: "Our chairside Dentsply Sirona CEREC CAD/CAM system mills your solid Emax bridge in 30–45 minutes in the very same visit.",
          },
          {
            label: "For Zirconia, 3M™, or multi-unit lab bridges",
            text: "You leave with a natural-looking temporary bridge while our partner CAD/CAM lab crafts your permanent bridge in 3 to 5 working days.",
          },
        ],
      },
      {
        num: "04",
        title: "Bite Calibration & Permanent Cementation (15 Mins)",
        detail:
          "We verify gumline emergence, color match, and chewing contacts before bonding your bridge permanently—and provide simple floss-threader or water-flosser care tips.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/tour-consultation.webp",
        alt: "Digital RVG X-ray and anchor tooth check for fixed dental bridge",
        caption: "01 · Anchor Tooth & X-Ray Check",
      },
      {
        step: "Step 02",
        src: "/images/clinic/invisalign-case.webp",
        alt: "3D optical intraoral scan eliminating putty bridge impressions",
        caption: "02 · 3D Optical Bridge Scan",
      },
      {
        step: "Step 03",
        src: "/images/clinic/tour-digital-zone.webp",
        alt: "Same-day CEREC Emax or 3–5 day lab zirconia bridge fabrication",
        caption: "03 · CEREC / Lab Fabrication",
      },
      {
        step: "Step 04",
        src: "/images/clinic/ba-veneers-after.webp",
        alt: "Precision bite calibration and fixed bridge bonding at Goel Dental",
        caption: "04 · Bite Check & Cementation",
      },
    ],
    figures: [
      {
        src: "/images/clinic/invisalign-case.webp",
        alt: "Digital 3D intraoral scanning for dental bridge fitting in South Delhi without putty impressions",
        caption: [
          { strong: "Step 2 — Digital 3D Optical Intraoral Scan: " },
          "Micron-level digital bridge margin capture without gagging from putty impression trays.",
        ],
      },
      {
        src: "/images/clinic/tour-operatories.webp",
        alt: "In-house CEREC CAD CAM machine milling same-day Emax dental bridge in Malviya Nagar Delhi",
        caption: [
          { strong: "Step 3 — Chairside CEREC Milling: " },
          "Eligible 3-unit Emax bridges are custom-milled in-house within 30–45 minutes.",
        ],
      },
    ],
  },
  pricing: {
    eyebrow: "PER-UNIT & 3-UNIT BRIDGE RATES",
    heading: "Dental Bridge Cost in South Delhi & How It Compares to Implants",
    intro:
      "Dental bridges are priced per unit (tooth)—and for branded multi-unit bridges, Goel Dental offers 10% off per unit on PFM and 15% off per unit on 3M™ and CEREC Emax compared to individual crown prices. Replacing 1 missing tooth requires 3 units:",
    tables: [
      {
        title: "Dental Bridge Cost by Material (Per Unit & Standard 3-Unit Bridge)",
        headers: ["Bridge Material & Tier", "Warranty & Value Advantage", "Delivery Time", "Bridge Rate Per Unit", "Standard 3-Unit Bridge (Replaces 1 Tooth)"],
        rows: [
          [
            [{ strong: "In-House CEREC Same-Day Emax Bridge" }],
            "10-Year CAD/CAM Warranty + 15% lesser per unit vs. single crown",
            "1 Visit (Same Day)",
            "₹11,900 – ₹15,300",
            "₹35,700 – ₹45,900",
          ],
          [
            [{ strong: "Outsourced Branded Metal-Free Bridge" }, " (3M™ & Lab Emax)"],
            "10-Year CAD/CAM Warranty + 15% lesser per unit vs. single crown",
            "2 Visits (3–5 working days)",
            "₹10,200 – ₹12,750",
            "₹30,600 – ₹38,250",
          ],
          [
            [{ strong: "Lab-Fabricated Monolithic Zirconia Bridge" }, " (Most Popular Value Choice)"],
            "5-Year Lab Warranty; metal-free strength & natural aesthetics",
            "2 Visits (3–5 working days)",
            "₹8,000",
            "₹24,000",
          ],
          [
            [{ strong: "Metal-Ceramic (PFM) Bridge" }],
            "10% lesser per unit vs. single PFM crown (₹6,500)",
            "2 Visits (3–5 working days)",
            "₹5,850",
            "₹17,550",
          ],
          [
            [{ strong: "Full Metal Bridge" }, " (Cobalt-Chromium)"],
            "Economical option for non-visible back molars",
            "2 Visits (3–5 working days)",
            "₹2,500",
            "₹7,500",
          ],
          [
            [{ strong: "Implant-Supported Fixed Bridge" }],
            "Multi-implant fixture & bridge package",
            "3–4 Months (Implant + Bridge)",
            "—",
            "Custom quote after clinical evaluation",
          ],
        ],
      },
      {
        title: "Dental Bridge vs. Dental Implant — Which Should You Choose?",
        headers: ["Comparison Factor", "Fixed Dental Bridge", "Single Dental Implant"],
        rows: [
          [
            "Adjacent Healthy Teeth",
            "Requires shaping the 2 neighboring teeth to hold the bridge",
            { strong: "Leaves healthy neighboring teeth 100% untouched" },
          ],
          [
            "Treatment Timeline",
            { strong: "Fast: 1 day (CEREC) to 3–5 days (Lab)" },
            "3 to 4 months for bone integration before final crown",
          ],
          [
            "Surgery Required?",
            { strong: "No surgery or stitches required" },
            "Minor 15–20 min surgical placement under local anesthesia",
          ],
          [
            "Jawbone Preservation",
            "Does not stimulate bone directly beneath the missing tooth gap",
            { strong: "Stimulates jawbone like a natural root, preventing shrinkage" },
          ],
          [
            "When It Wins",
            [{ strong: "Best when neighboring teeth already have large fillings/crowns" }, ", or when surgery is not desired"],
            [{ strong: "Best when neighboring teeth are completely healthy" }, " and unfilled"],
          ],
        ],
      },
    ],
    figure: {
      src: "/images/clinic/implant-model.webp",
      alt: "Comparison diagram of 3-unit fixed dental bridge vs single dental implant for missing tooth",
      caption: [
        { strong: "3-Unit Dental Bridge vs. Single Dental Implant: " },
        "Compare non-surgical fixed bridge support across adjacent anchor crowns versus a standalone titanium root implant.",
      ],
      cta: {
        label: "Explore Dental Implants",
        href: "/treatments/dental-implants",
      },
    },
    warranty: {
      heading: "Dental Bridge Warranty Coverage at Goel Dental",
      items: [
        [{ strong: "10-Year CAD/CAM Warranty (CEREC, Emax & 3M™): " }, "Covers discoloration, chipping, and dislodgement for 10 years."],
        [{ strong: "5-Year Lab Warranty (Monolithic Lab Zirconia Bridges): " }, "Covers manufacturing defects, chipping, and dislodgement for 5 years."],
        [
          { strong: "Standard Exclusions (Applies to All Warranties): " },
          "Breakage due to supporting tooth loss or a new tooth issue, accidental injury, hard biting (such as ice, bones, or hard nuts), damage caused by gum or bone disease or tobacco chewing, or damage resulting from dental work or general anesthesia performed at another clinic.",
        ],
      ],
      warrantyCard: {
        duration: "5 to 10-Yr",
        title: "Fixed Dental Bridge Warranty",
        subtitle: "10-Yr CEREC, Emax & 3M™ · 5-Yr Monolithic Zirconia",
        code: "GD-BRIDGE-WARRANTY",
        highlights: [
          "10-year CAD/CAM warranty on CEREC, Emax & 3M™",
          "5-year coverage on Monolithic Zirconia bridges",
          "Protects against chipping & dislodgement",
        ],
      },
    },
    banner: {
      eyebrow: "GET AN EXACT COMPARISON FOR YOUR GAP",
      heading: "Not Sure Whether a Zirconia Bridge or a Single Implant Suits Your Gap Best?",
      copy: "Visit our Malviya Nagar clinic for a digital evaluation—Dr. Shikha Goel will check your neighboring teeth and give you an exact written cost comparison for both options.",
      bookLabel: "Book Bridge Consultation",
      note: "Dental Bridge vs Implant Evaluation",
      whatsappText: "Hi Goel Dental, I would like to compare a 3-Unit Zirconia Bridge vs Dental Implant at your clinic.",
    },
  },
  specialists: {
    eyebrow: " RESTORATIVE & PROSTHETIC SPECIALIST",
    heading: "Meet Your Restorative & Prosthetic Specialist in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel MDS Endodontist and restorative dental bridge specialist in Malviya Nagar South Delhi",
        badge: "DIRECTOR · ENDODONTIST & RESTORATIVE DENTIST",
        title: "Dr. Shikha Goel — Director, Endodontist & Restorative Dentist",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Bridge & Occlusal Precision Expertise",
        expertise:
          "Over 16+ years in South Delhi, Dr. Shikha Goel focuses on precision-engineered fixed bridges that protect the long-term health of your supporting anchor teeth. Using 3D digital intraoral scans and chairside Dentsply Sirona CEREC CAD/CAM design, she calibrates connector thickness, gumline emergence, and bite load so your bridge feels natural and resists fracture for years.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "VERIFIED CLINICAL RESULTS",
    heading: "Real Fixed Dental Bridge Transformations at Goel Dental",
    sliders: [
      {
        id: "gd-br01",
        title: "Metal-Free Zirconia / Emax Fixed Bridge",
        system: "Digital Metal-Free Zirconia / Emax Bridge",
        shadeOrResult: "Metal-Free · Zirconia / Emax",
        summary:
          "Missing front/premolar tooth gap and old dark-margined bridge replaced with a metal-free Zirconia / Emax fixed bridge (shared with written patient consent).",
        beforeImage: "/images/clinic/ba-veneers-before.webp",
        afterImage: "/images/clinic/ba-veneers-after.webp",
        beforeLabel: "Before Bridge",
        afterLabel: "After Zirconia Bridge",
        altBefore: "Before and after front teeth zirconia dental bridge transformation at Goel Dental South Delhi",
        altAfter: "Before and after front teeth zirconia dental bridge transformation at Goel Dental South Delhi",
      },
    ],
    reviewsHeading: "Hear our Happily Bridged Patients",
    reviews: [
      {
        quote:
          "I visited Dr Shikha Goel due to severe tooth pain. She explained the cause and treatment in detail. I got one wisdom tooth removed and one root canal done... I got a single-day crown also in 1 hour, which saved me a visit.",
        cite: `— Rekha Uniyal, South Delhi (★★★★★) · Verified Google Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Dental Bridge Cost, Types & Care FAQs in Delhi",
    items: [
      {
        question: "1. How much does a 3-unit zirconia or PFM dental bridge cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, replacing 1 missing tooth requires a 3-unit dental bridge (two anchor crowns + one false tooth): a 3-unit Metal-Ceramic (PFM) bridge costs ₹17,550 (₹5,850/unit), a Lab-Fabricated Monolithic Zirconia bridge costs ₹24,000 (₹8,000/unit with a 5-year lab warranty), a 3M™ / Emax metal-free bridge costs ₹30,600 to ₹38,250 (₹10,200–₹12,750/unit), and a Same-Day CEREC Emax bridge costs ₹35,700 to ₹45,900 (₹11,900–₹15,300/unit with a 10-year warranty).",
      },
      {
        question: "2. Which material is best for a front teeth dental bridge?",
        answer:
          "For missing front teeth, Zirconia or Ivoclar Emax metal-free bridges are the top choice. Unlike PFM bridges—which have a dark metal core that can create a greyish shadow near the gums—metal-free ceramic and zirconia reflect light just like natural tooth enamel.",
      },
      {
        question: "3. Is getting a dental bridge painful?",
        answer:
          "No—the procedure is completely non-surgical. Gentle local anesthesia numbs the two supporting teeth while they are shaped and digitally scanned, and there are no incisions or stitches involved.",
      },
      {
        question: "4. How long does a dental bridge last, and what warranty comes with it?",
        answer:
          "With twice-daily brushing, cleaning underneath the false tooth using a floss threader or water flosser, and 6-month dental checkups, a well-fitted Zirconia or Emax bridge typically lasts 10 to 15+ years. Our Lab Zirconia bridges carry a 5-year lab warranty, while our 3M™, Emax, and CEREC CAD/CAM bridges include a 10-year warranty.",
      },
      {
        question: "5. Should I choose a dental bridge or a dental implant?",
        answer:
          "If the teeth on both sides of your missing tooth gap are completely healthy and unfilled, a Dental Implant is usually better because it avoids trimming healthy teeth. However, if those neighboring teeth already have large fillings, root canals, or old caps—or if you want a fixed tooth in 1 to 5 days without surgery—a dental bridge solves everything at once.",
      },
      {
        question: "6. How do I clean under a fixed dental bridge?",
        answer:
          "Because the three crowns in a bridge are joined together, standard floss cannot pass straight down between them. Instead, use a super-floss / floss threader, interdental brush, or water flosser daily to sweep food particles from underneath the middle false tooth and keep the supporting anchor teeth cavity-free.",
      },
    ],
  },
  related: {
    eyebrow: "RELATED TOOTH REPLACEMENT & CROWN OPTIONS",
    heading: "Explore Related Tooth Replacement & Crown Options at Goel Dental",
    links: [
      {
        badge: "Protect a Single Damaged or Root-Canal Tooth",
        label: "Dental Crowns & Tooth Caps (Same-Day CEREC Emax)",
        href: "/treatments/dental-crowns",
      },
      {
        badge: "Replace Missing Teeth Without Trimming Neighboring Teeth",
        label: "Dental Implants in Malviya Nagar (3D CBCT-Guided)",
        href: "/treatments/dental-implants",
      },
      {
        badge: "Multi-Teeth Replacement Without Natural Anchor Teeth",
        label: "All-on-4 & All-on-6 Implant Bridges",
        href: "/advanced-dentistry/all-on-4-6-dental-implants",
      },
      {
        badge: "Low cost Missing Teeth Replacement",
        label: "Dentures",
        href: "/treatments/dentures",
      },
    ],
  },
  finalCta: {
    heading: "Restore your missing teeth comfortably without surgery—schedule your digital bridge consultation today.",
    bookLabel: "Book Appointment",
    note: "Fixed Dental Bridge Consultation",
  },
};

