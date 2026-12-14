import type { DedicatedAdvancedPageEntry } from "@/data/treatment-pages/advanced-tooth-saving";

export const ADVANCED_CEREC_PAGES: Record<string, DedicatedAdvancedPageEntry> = {
  "same-day-cad-cam-crown": {
    metaTitle: "Same Day Ceramic & Zirconia Tooth Crown Delhi | Goel Dental",
    metaDescription:
      "Get a permanent, natural-looking metal-free CEREC Ceramic or Zirconia crown in 1 visit with zero messy putty impressions in South Delhi. ₹14k, 10-yr warranty.",
    spec: {
      slug: "same-day-cad-cam-crown",
      schema: {
        name: "Same-Day CAD/CAM Ceramic & Zirconia Crowns",
        description:
          "Single-visit Dentsply Sirona CEREC CAD/CAM ceramic and zirconia tooth crowns milled chairside in Malviya Nagar, South Delhi with up to a 10-year warranty.",
        procedureType: "Chairside CAD/CAM Prosthodontic Restoration",
        performers: [
          { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Restorative CAD/CAM" },
          { name: "Dr. Loveleen Gupta", specialty: "Prosthodontics & Crown/Bridge" },
        ],
      },
      hero: {
        parentCrumb: { label: "Advanced Dentistry", href: "/advanced-dentistry" },
        breadcrumbLabel: "Same Day CAD CAM Crown",
        eyebrow: "CHAIRSIDE CEREC® SAME-DAY SUITE · 1-VISIT DELIVERY",
        h1: "Same-Day CAD/CAM Ceramic & Zirconia Crowns in Malviya Nagar, South Delhi",
        lead: [
          "Walk out with a permanent, ",
          { strong: "natural-looking metal-free Ceramic or Zirconia tooth crown in a single visit" },
          "—with ",
          { strong: "zero messy putty impressions" },
          ", no fragile temporary plastic caps, and no 7-day external lab wait. Powered by our in-house ",
          { strong: "Dentsply Sirona CEREC® CAD/CAM suite" },
          ", Dr. Shikha Goel (MDS) and Dr. Loveleen Gupta (MDS Prosthodontics) digitally scan, mill, and glaze your custom tooth cap chairside at ",
          { strong: "₹14,000" },
          ", backed by up to a ",
          { strong: "10-year written warranty" },
          ".",
        ],
        heroImage: "/images/clinic/tour-digital-zone.webp",
        heroAlt:
          "Dentsply Sirona CEREC CAD CAM milling machine crafting same day ceramic crown at Goel Dental South Delhi",
        heroBadge: "Zero Putty Scan · Permanent CEREC Crown in 1 Visit · ₹14,000",
        cta: {
          bookLabel: "Book Same-Day Crown",
          bookEvent: "book_same_day_crown",
          category: "same_day_cad_cam_crown",
          concern: "Veneers/Crowns",
          note: "Same-Day CEREC Ceramic / Zirconia Crown (₹14,000, 10-Yr Warranty)",
          whatsappText:
            "Hi Goel Dental, I would like to book a Same-Day CAD/CAM Ceramic or Zirconia Crown (₹14,000) in Malviya Nagar.",
        },
      },
      quickAnswer: {
        eyebrow: "QUICK ANSWER · FOR GOOGLE AI OVERVIEWS & PATIENTS",
        question: "How fast and how much is a same-day ceramic or zirconia crown in Delhi?",
        answer: [
          "At Goel Dental in Malviya Nagar, South Delhi, our in-house Dentsply Sirona CEREC CAD/CAM unit scans, mills, and bonds permanent ",
          { strong: "metal-free Ceramic, E.max, or Zirconia crowns in 1 visit (20–30 mins milling)" },
          " with zero messy putty impressions. Cost is ",
          { strong: "₹14,000 per crown" },
          ", backed by a ",
          { strong: "10-year warranty" },
          ".",
        ],
      },
      signs: {
        eyebrow: "WHY OUR CHAIRSIDE CEREC SUITE BEATS TRADITIONAL LAB CROWNS",
        heading: "Zero Messy Putty Impressions, Natural-Looking Aesthetics & 1-Visit Delivery",
        intro:
          "Traditional clinics take gag-inducing putty molds and send them to an external lab—leaving you with loose temporary plastic caps for a week and giving the dentist minimal control over final shade or bite fit. At Goel Dental, your entire crown is crafted chairside under one roof:",
        cards: [
          {
            num: "01",
            title: "No Messy Putty Impressions",
            detail:
              "A gentle 3-minute 3D optical intraoral scanner captures a 20-micron-accurate digital model of your tooth—eliminating alginate trays, gagging, and mold distortion.",
          },
          {
            num: "02",
            title: "Natural-Looking Metal-Free Aesthetics",
            detail:
              "Translucent IPS e.max® CAD, CEREC Tessera®, and multi-layered CEREC MTL® Zirconia mimic real tooth enamel light reflection—eliminating the dark grey gumline shadow of PFM caps.",
          },
          {
            num: "03",
            title: "Permanent Crown in One Appointment",
            detail:
              "Protect a root-canal-treated or cracked tooth immediately without wearing a fragile temporary cap or making a second clinic trip.",
          },
          {
            num: "04",
            title: "10-Year Written CAD/CAM Warranty",
            detail:
              "Every chairside CEREC crown includes documented up to 10-year warranty protection for complete peace of mind.",
          },
        ],
        figure: {
          src: "/images/clinic/tour-digital-zone.webp",
          alt: "Digital 3D intraoral optical scan without messy putty impressions for same day crown in Delhi",
          caption: [
            { strong: "Chairside 3D Optical Scan & CAM Milling: " },
            "No messy impression trays, no loose temporary caps, and micron-level digital margin accuracy.",
          ],
        },
      },
      steps: {
        eyebrow: "OUR 4-STEP SAME-DAY CROWN WORKFLOW",
        heading: "How We Design, Mill & Bond Your Tooth Crown in One Sitting",
        intro: "Complete tooth restoration from scan to permanent ceramic bonding in about 45–60 minutes:",
        items: [
          {
            num: "01",
            title: "Conservative Tooth Preparation (10 Mins)",
            detail:
              "Under gentle local comfort anesthesia, only minimal outer enamel is shaped so your new cap fits flush along the gumline without feeling bulky.",
          },
          {
            num: "02",
            title: "3D Optical Intraoral Scan (3 Mins)",
            detail:
              "Our digital camera wand scans your prepared tooth and opposing bite in seconds—displaying a live 3D model on screen with zero putty trays.",
          },
          {
            num: "03",
            title: "3D CAD Smile Design & Chairside Milling (20–30 Mins)",
            detail:
              "Our specialists customize exact tooth contours, contact points, and bite alignment on CAD software, then mill your solid ceramic or zirconia block right inside our clinic.",
          },
          {
            num: "04",
            title: "Custom Shade Glazing & Permanent Bonding (15 Mins)",
            detail:
              "Your crown is custom-stained, glazed in our ceramic furnace for natural tooth luster, bite-verified, and permanently bonded before you leave.",
          },
        ],
        figures: [
          {
            src: "/images/clinic/implant-model.webp",
            alt: "CEREC MTL Zirconia Tessera and IPS emax CAD blocks for natural looking tooth crowns in Delhi",
            caption: [
              { strong: "Genuine Industrial Ceramic & Zirconia Blocks: " },
              "Milled from high-purity German & Swiss CEREC MTL® Zirconia, Tessera®, and IPS e.max® CAD blocks.",
            ],
          },
        ],
      },
      pricing: {
        eyebrow: "CHAIRSIDE CEREC CROWN MATERIALS, 2026 FEE & 10-YEAR WARRANTY",
        heading: "Same-Day Ceramic & Zirconia Crown Options and Fee in South Delhi",
        intro:
          "Compare all three chairside CAD/CAM ceramic materials—each delivered in a single visit at one transparent ₹14,000 fee.",
        tables: [
          {
            title: "Chairside CAD/CAM Crown Material Guide",
            headers: [
              "Chairside CEREC Crown Block",
              "Material Strength & Aesthetics",
              "Best Clinical Indication",
              "Delivery Time",
              "2026 Fee (Per Crown)",
            ],
            rows: [
              [
                { strong: "CEREC MTL® Multi-Layered Zirconia" },
                "Yttrium-oxide-enriched zirconia with natural shade gradient & ultra-high bite strength",
                "Back molars & heavy-chewing teeth needing fracture resistance + natural look",
                { strong: "1 Visit (~20 min mill)" },
                "₹14,000",
              ],
              [
                { strong: "CEREC Tessera® Advanced Lithium Disilicate" },
                "Lithium disilicate + virgilite glassy zirconia matrix for strength + translucency",
                "Both front and back teeth needing lifelike shine and high durability",
                { strong: "1 Visit (~30 min mill)" },
                "₹14,000",
              ],
              [
                { strong: "IPS e.max® CAD Glass-Ceramic" },
                "High-aesthetic lithium disilicate ceramic with natural enamel light transmission",
                "Visible front teeth where seamless color and translucency are top priority",
                { strong: "1 Visit (~30 min mill)" },
                "₹14,000",
              ],
            ],
            afterNote: [
              "Comparing traditional multi-visit Metal crowns (₹2,500) or PFM crowns (₹6,500)? Explore our full ",
              { link: { label: "Dental Crowns & Tooth Caps Guide", href: "/treatments/dental-crowns" } },
              ".",
            ],
          },
        ],
        warranty: {
          heading: "Up to a 10-Year CAD/CAM Crown Warranty",
          items: [
            [
              { strong: "What Is Covered: " },
              "Discoloration, chipping, and dislodgement under normal oral function for up to 10 years.",
            ],
            [
              { strong: "What Is Not Covered: " },
              "Breakage due to tooth loss or a new tooth issue, accidental injury, hard biting (ice, bones, hard nuts), damage from gum/bone disease or tobacco chewing, or damage resulting from dental work, handling, or general anesthesia performed at another clinic.",
            ],
          ],
        },
        banner: {
          eyebrow: "PERMANENT CROWN WITHOUT PUTTY IMPRESSIONS",
          heading: "Need a Natural-Looking Tooth Crown Today Without Putty Impressions?",
          copy: "Book a 1-visit chairside CEREC scan, mill, and permanent ceramic bonding session at our Malviya Nagar clinic.",
          bookLabel: "Book Same-Day Crown",
          note: "Same-Day CAD/CAM Ceramic / Zirconia Crown",
          whatsappText:
            "Hi Goel Dental, I would like to book a Same-Day CEREC Crown without messy putty impressions.",
        },
      },
      specialists: {
        eyebrow: "LEAD CAD/CAM & PROSTHODONTIC SPECIALISTS",
        heading: "Meet Your Same-Day Crown Specialists in Malviya Nagar",
        cards: [
          {
            initials: "SG",
            name: "Dr. Shikha Goel",
            image: "/images/clinic/dr-shikha-portrait.webp",
            imageAlt: "Dr. Shikha Goel and Dr. Loveleen Gupta MDS Prosthodontist for same day crowns in South Delhi",
            badge: "CLINICAL DIRECTOR & RESTORATIVE SPECIALIST (FULL-TIME ON-SITE)",
            title: "Dr. Shikha Goel — Clinical Director & Restorative Specialist",
            qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
            registration: "A-15208",
            expertiseTitle: "Chairside CAD/CAM Expertise",
            expertise:
              "With 16+ years in South Delhi, she specializes in conservative tooth preparation, digital CEREC smile design, and single-sitting post-RCT ceramic crowns.",
            profileHref: "/about/team#dr-shikha-goel",
            profileLabel: "View full profile of Dr. Shikha Goel",
          },
          {
            initials: "LG",
            name: "Dr. Loveleen Gupta",
            imageAlt: "Dr. Loveleen Gupta Full-Time Prosthodontist for Same-Day Crowns at Goel Dental",
            badge: "FULL-TIME PROSTHODONTIST (FULL-TIME ON-SITE)",
            title: "Dr. Loveleen Gupta — Full-Time Prosthodontist",
            qualifications: "BDS, MDS (Prosthodontics & Crown/Bridge)",
            expertiseTitle: "Prosthodontic Expertise",
            expertise:
              "Specializes in precision occlusion, metal-free zirconia crowns, and natural-looking ceramic restorations for balanced chewing harmony.",
            profileHref: "/about/team#dr-loveleen-gupta",
            profileLabel: "View full profile of Dr. Loveleen Gupta",
          },
        ],
      },
      results: {
        eyebrow: "EQUIPMENT SHOWCASE & VERIFIED PATIENT REVIEW",
        heading: "Real Same-Day CEREC Crown Results at Goel Dental",
        showcase: {
          src: "/images/clinic/tour-digital-zone.webp",
          alt: "Before and after same day metal free zirconia and ceramic tooth crown at Goel Dental South Delhi",
          caption: [
            { strong: "Chairside Sirona CEREC Suite + Glazing Furnace: " },
            "Replaces chipped or dark metal-margin caps with seamless, metal-free ceramic/zirconia crowns in one hour (shared with written patient consent).",
          ],
        },
        reviews: [
          {
            quote:
              "I got one root canal done and a single-day crown in 1 hour, which saved me a separate clinic visit.",
            cite: "— Rekha Uniyal, South Delhi (★★★★★ Verified Google Review)",
          },
        ],
      },
      faqs: {
        eyebrow: "6 DENTIST-REVIEWED FAQS",
        heading: "Same-Day Ceramic & Zirconia Crown FAQs in South Delhi",
        items: [
          {
            question: "1. How much does a same-day ceramic or zirconia crown cost in Delhi?",
            answer:
              "At Goel Dental in Malviya Nagar, chairside CEREC metal-free Ceramic, E.max, and Zirconia crowns cost ₹14,000 per crown, delivered in a single visit with zero temporary caps and up to a 10-year written warranty.",
          },
          {
            question: "2. Do I have to bite into messy putty trays for a CEREC crown?",
            answer:
              "No. We use a 3D optical intraoral scanner wand that captures a complete digital impression of your tooth in about 3 minutes—eliminating messy putty molds and gagging.",
          },
          {
            question: "3. How long does it take to get a same-day crown at Goel Dental?",
            answer:
              "Once your tooth is prepared and digitally scanned, our in-house CEREC chamber mills a Zirconia crown in ~20 minutes and an E.max/Tessera ceramic crown in ~30 minutes—completing your entire visit in 45–60 minutes.",
          },
          {
            question: "4. Which is better for my tooth: Zirconia or E.max ceramic crown?",
            answer:
              "Both are 100% metal-free and durable. IPS e.max® CAD offers lifelike enamel translucency ideal for front teeth, while CEREC MTL® Zirconia provides maximum fracture strength with natural multi-layered shading for back molars.",
          },
          {
            question: "5. Do metal-free ceramic or zirconia crowns cause black lines near the gums?",
            answer:
              "No. Unlike traditional Porcelain-Fused-to-Metal (PFM) caps that can show a grey metal rim at the gumline over time, all-ceramic and zirconia crowns are tooth-colored throughout and look completely natural.",
          },
          {
            question: "6. What warranty comes with same-day crowns at Goel Dental?",
            answer:
              "All chairside CEREC CAD/CAM crowns include up to a 10-year written warranty covering discoloration, chipping, and dislodgement under normal chewing function.",
          },
        ],
      },
      related: {
        eyebrow: "EXPLORE RELATED SAME-DAY CEREC & RESTORATIVE SERVICES",
        heading: "Related Same-Day CEREC Restorations",
        links: [
          {
            badge: "NERVE CARE + CROWN IN 1 VISIT",
            label: "Single Sitting Root Canal Treatment",
            href: "/advanced-dentistry/single-sitting-root-canal",
          },
          {
            badge: "REPLACE MISSING TEETH IN 1 VISIT",
            label: "Same Day CAD CAM Teeth Bridge",
            href: "/advanced-dentistry/same-day-cad-cam-bridge",
          },
          {
            badge: "SAME-DAY CAP OVER AN IMPLANT",
            label: "Same Day CAD CAM Implant Crown",
            href: "/advanced-dentistry/same-day-cad-cam-implant-crown",
          },
          {
            badge: "FRONT TOOTH SMILE MAKEOVER",
            label: "Same Day CAD CAM Porcelain / Ceramic / Zirconia Veneer",
            href: "/advanced-dentistry/same-day-cad-cam-veneer",
          },
          {
            badge: "COMPARE ALL CROWN TIERS",
            label: "Dental Crowns & Tooth Caps (Metal, PFM & Lab)",
            href: "/treatments/dental-crowns",
          },
        ],
      },
      finalCta: {
        heading: "Protect your teeth with watertight precision same-day crowns at Goel Dental.",
        bookLabel: "Book Your Crown Visit",
        note: "Same-Day CEREC Crown Appointment",
      },
    },
  },

  "same-day-cad-cam-bridge": {
    metaTitle: "Same Day Zirconia & Ceramic Teeth Bridge Delhi | Goel Dental",
    metaDescription:
      "Replace a missing tooth in 1 visit with a metal-free CEREC Zirconia bridge in South Delhi. Zero putty impressions, ₹12,000–₹14,000/unit & 10-year warranty.",
    spec: {
      slug: "same-day-cad-cam-bridge",
      schema: {
        name: "Same-Day CAD/CAM Ceramic & Zirconia Teeth Bridges",
        description:
          "Single-visit metal-free Dentsply Sirona CEREC Zirconia and E.max fixed dental bridges milled chairside in Malviya Nagar, South Delhi.",
        procedureType: "Chairside CAD/CAM Fixed Prosthodontics",
        performers: [
          { name: "Dr. Loveleen Gupta", specialty: "Prosthodontics & Crown/Bridge" },
          { name: "Dr. Shikha Goel", specialty: "Conservative & Restorative CAD/CAM Dentistry" },
        ],
      },
      hero: {
        parentCrumb: { label: "Advanced Dentistry", href: "/advanced-dentistry" },
        breadcrumbLabel: "Same Day CAD CAM Teeth Bridge",
        eyebrow: "CHAIRSIDE CEREC® SAME-DAY SUITE · PERMANENT IN 1 VISIT",
        h1: "Same-Day CAD/CAM Ceramic & Zirconia Teeth Bridges in Malviya Nagar, South Delhi",
        lead: [
          "Replace a missing tooth permanently in a ",
          { strong: "single clinic visit" },
          " with a natural-looking, metal-free ",
          { strong: "CEREC® Zirconia or Ceramic Dental Bridge" },
          "—with ",
          { strong: "zero messy putty impressions" },
          ", no fragile temporary bridges, and no 7-day external lab wait. Using our in-house ",
          { strong: "Dentsply Sirona CEREC® CAD/CAM suite" },
          ", Dr. Loveleen Gupta (MDS Prosthodontics) and Dr. Shikha Goel (MDS) digitally scan, design, mill, and glaze your fixed bridge chairside at ",
          { strong: "₹14,000 per unit" },
          " (bridge cost = per-unit price × number of units), backed by up to a ",
          { strong: "10-year written warranty" },
          ".",
        ],
        heroImage: "/images/clinic/tour-digital-zone.webp",
        heroAlt:
          "Dentsply Sirona CEREC CAD CAM milling unit creating same day zirconia teeth bridge at Goel Dental South Delhi",
        heroBadge: "Same-Day 3-Unit Zirconia Bridge · Zero Putty · ₹14,000 / unit",
        cta: {
          bookLabel: "Book Same-Day Bridge",
          bookEvent: "book_same_day_bridge",
          category: "same_day_cad_cam_bridge",
          concern: "Veneers/Crowns",
          note: "Same-Day CAD/CAM Teeth Bridge Consultation (₹14,000 / unit)",
          whatsappText:
            "Hi Goel Dental, I want to enquire about a Same-Day CEREC Ceramic or Zirconia Teeth Bridge (₹14,000/unit) in Malviya Nagar.",
        },
      },
      quickAnswer: {
        eyebrow: "QUICK ANSWER · FOR GOOGLE AI OVERVIEWS & PATIENTS",
        question: "Can a dental bridge be made on the same day, and how much does it cost in Delhi?",
        answer: [
          "Yes—at Goel Dental in Malviya Nagar, South Delhi, our in-house Dentsply Sirona CEREC CAD/CAM suite mills permanent ",
          { strong: "3-unit metal-free Zirconia bridges in 1 visit" },
          " with zero putty impressions. Cost is ",
          { strong: "₹14,000 per unit × number of units" },
          ", backed by a ",
          { strong: "10-year warranty" },
          ".",
        ],
      },
      signs: {
        eyebrow: "WHY CHOOSE A CHAIRSIDE CEREC BRIDGE OVER TRADITIONAL BRIDGES",
        heading: "Fixed Missing-Tooth Replacement in One Day — No Putty Molds, No Dark Gum Lines",
        intro:
          "Traditional bridges require gag-inducing alginate impressions, awkward plastic temporaries that can come loose while eating, and 2–3 return visits over a week. Our chairside CEREC workflow solves every drawback:",
        cards: [
          {
            num: "01",
            title: "Zero Messy Putty Impressions",
            detail:
              "A 3-minute 3D optical intraoral scanner captures a digital model of your gap and bite with 20-micron accuracy—no impression trays or gagging.",
          },
          {
            num: "02",
            title: "Natural-Looking Metal-Free Aesthetics",
            detail:
              "Multi-layered CEREC MTL® Zirconia and CEREC Tessera® replicate natural enamel translucency and tooth shade gradients—eliminating black metal gumlines.",
          },
          {
            num: "03",
            title: "Immediate Fixed Chewing & Smile Restoration",
            detail:
              "Walk in with a missing-tooth gap and walk out the same day with a permanently bonded, custom-glazed fixed bridge.",
          },
          {
            num: "04",
            title: "10-Year Written CAD/CAM Warranty",
            detail: "Every chairside CEREC bridge unit carries documented 10-year warranty protection.",
          },
        ],
        figure: {
          src: "/images/clinic/implant-model.webp",
          alt: "3-unit metal free zirconia dental bridge replacing a missing tooth without messy putty impressions",
          caption: [
            { strong: "3-Unit Fixed Zirconia Restoration: " },
            "Two supporting anchor crowns seamlessly joined to replace a missing tooth in a single solid ceramic block.",
          ],
        },
      },
      steps: {
        eyebrow: "OUR 4-STEP SAME-DAY BRIDGE WORKFLOW",
        heading: "How We Design, Mill & Bond Your Teeth Bridge in One Sitting",
        intro: "Four digital chairside steps take you from missing gap to fixed chewing confidence in one visit:",
        items: [
          {
            num: "01",
            title: "Precision Abutment Preparation (15–20 Mins)",
            detail:
              "Under gentle local comfort anesthesia, the two neighboring anchor teeth are conservatively shaped to support the bridge securely.",
          },
          {
            num: "02",
            title: "3D Optical Intraoral Scan (3 Mins)",
            detail:
              "Our digital camera wand scans your upper and lower arches in seconds, mapping exact bite clearance and gumline contours on screen.",
          },
          {
            num: "03",
            title: "3D CAD Bridge Engineering & Milling (30–40 Mins)",
            detail:
              "Our Prosthodontist designs connector strength, natural tooth anatomy, and contact points on CAD software, then mills the solid multi-unit block right inside our clinic.",
          },
          {
            num: "04",
            title: "Custom Shade Glazing & Bonding (15 Mins)",
            detail:
              "Your bridge is stained, sintered/glazed in our high-temperature furnace for lifelike enamel shine, bite-verified, and permanently bonded before you leave.",
          },
        ],
        figures: [
          {
            src: "/images/clinic/tour-digital-zone.webp",
            alt: "Digital 3D intraoral optical scan for same day dental bridge in Malviya Nagar South Delhi",
            caption: [
              { strong: "Digital 3D Optical Scan & Custom CAD Engineering: " },
              "Ensures smooth pontic-to-gum adaptation and comfortable biting contacts from day one.",
            ],
          },
        ],
      },
      pricing: {
        eyebrow: "SAME-DAY BRIDGE MATERIALS, PER-UNIT PRICING & WARRANTY",
        heading: "Same-Day Zirconia & Ceramic Teeth Bridge Cost in South Delhi",
        intro: [
          { strong: "Transparent Bridge Pricing Formula: " },
          "Total Bridge Cost = Per-Unit Price ₹14,000 × Total Number of Units in the Bridge. For example, replacing 1 missing tooth with a 3-unit bridge (2 supporting crowns + 1 replacement pontic) = 3 × ₹14,000 (₹42,000), confirmed in writing before treatment begins.",
        ],
        tables: [
          {
            title: "Chairside CEREC Bridge Material Options",
            headers: ["Chairside CEREC Bridge Material", "Clinical Strength & Aesthetics", "Visits & Delivery", "2026 Per-Unit Fee"],
            rows: [
              [
                { strong: "Emax® Multi-Layered Zirconia Bridge / CEREC" },
                "Ultra-high flexural strength for back & front 3-unit bridges with natural shade gradient",
                { strong: "1 Visit (Same Day)" },
                "₹14,000 / unit",
              ],
              [
                { strong: "Emax® Lithium Disilicate Bridge" },
                "High-translucency lithium disilicate + virgilite matrix for front-tooth bridges",
                { strong: "1 Visit (Same Day)" },
                "₹14,000 / unit",
              ],
            ],
            afterNote: [
              "Comparing multi-visit PFM or outsourced lab bridges? View ",
              { link: { label: "Dental Bridges in Malviya Nagar", href: "/treatments/dental-bridges" } },
              ". Want to replace a missing tooth without shaping healthy neighboring teeth? Explore ",
              { link: { label: "Computer Guided Implant Placement", href: "/advanced-dentistry/computer-guided-implant-placement" } },
              ".",
            ],
          },
        ],
        warranty: {
          heading: "Up to a 10-Year CAD/CAM Bridge Warranty",
          items: [
            [
              { strong: "What Is Covered: " },
              "Discoloration, chipping, and dislodgement under normal oral function for up to 10 years.",
            ],
            [
              { strong: "What Is Not Covered: " },
              "Breakage due to tooth loss or a new tooth issue, accidental injury, hard biting (ice, bones, hard nuts), damage from gum/bone disease or tobacco chewing, or damage resulting from dental work, handling, or general anesthesia performed at another clinic.",
            ],
          ],
        },
        banner: {
          eyebrow: "1-VISIT GAP REPLACEMENT",
          heading: "Ready to Close a Missing Tooth Gap in One Visit?",
          copy: "Get an exact written 3-unit or multi-unit CAD/CAM bridge estimate and digital 3D scan at our Malviya Nagar center.",
          bookLabel: "Book Same-Day Bridge",
          note: "Same-Day CAD/CAM Teeth Bridge Visit",
          whatsappText:
            "Hi Goel Dental, I would like to book a Same-Day CEREC Dental Bridge consultation.",
        },
      },
      specialists: {
        eyebrow: "LEAD PROSTHODONTIC & CAD/CAM SPECIALISTS",
        heading: "Meet Your Same-Day Bridge Specialists in Malviya Nagar",
        cards: [
          {
            initials: "SG",
            name: "Dr. Shikha Goel",
            image: "/images/clinic/dr-shikha-portrait.webp",
            imageAlt: "Dr. Loveleen Gupta MDS Prosthodontist and Dr. Shikha Goel for same day dental bridges in Delhi",
            badge: "CLINICAL DIRECTOR & RESTORATIVE SPECIALIST (FULL-TIME ON-SITE)",
            title: "Dr. Shikha Goel — Clinical Director & Restorative Specialist",
            qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
            registration: "A-15208",
            expertiseTitle: "Chairside CAD/CAM Expertise",
            expertise:
              "With 16+ years in South Delhi, she manages chairside CEREC digital smile design, conservative abutment preparation, shade designing, and final hand finish for the most natural look.",
            profileHref: "/about/team#dr-shikha-goel",
            profileLabel: "Explore Dr. Shikha Goel’s credentials",
          },
          {
            initials: "LG",
            name: "Dr. Loveleen Gupta",
            imageAlt: "Dr. Loveleen Gupta Full-Time Prosthodontist for Same-Day Dental Bridges",
            badge: "FULL-TIME PROSTHODONTIST (FULL-TIME ON-SITE)",
            title: "Dr. Loveleen Gupta — Full-Time Prosthodontist",
            qualifications: "BDS, MDS (Prosthodontics & Crown/Bridge)",
            expertiseTitle: "Prosthodontic Expertise",
            expertise:
              "Specializes in precision multi-unit zirconia bridges, occlusal bite harmony, and natural-looking metal-free fixed prosthetics.",
            profileHref: "/about/team#dr-loveleen-gupta",
            profileLabel: "Explore Dr. Loveleen Gupta’s credentials",
          },
        ],
      },
      results: {
        eyebrow: "EQUIPMENT SHOWCASE & PATIENT REVIEW",
        heading: "Natural-Looking Same-Day Bridges at Goel Dental",
        showcase: {
          src: "/images/clinic/tour-digital-zone.webp",
          alt: "Before and after same day metal free zirconia teeth bridge at Goel Dental Malviya Nagar Delhi",
          caption: [
            { strong: "Chairside Sirona CEREC Bridge Milling + Same-Day Fit: " },
            "Closes missing-tooth gaps permanently with seamless 3-unit metal-free zirconia bridges designed and glazed in one visit (shared with written patient consent).",
          ],
        },
        reviews: [
          {
            quote:
              "Clean clinic, clear written fees before starting, and seamless digital care with Dr. Shikha Goel and her specialist team in Malviya Nagar.",
            cite: "— Verified Patient, South Delhi (★★★★★ Verified Google Review from 719+ Listings)",
          },
        ],
      },
      faqs: {
        eyebrow: "5 DENTIST-REVIEWED FAQS",
        heading: "Same-Day Dental Bridge FAQs in South Delhi",
        items: [
          {
            question: "1. How much does a zirconia or ceramic dental bridge cost in Delhi?",
            answer:
              "At Goel Dental in Malviya Nagar, chairside CEREC metal-free bridges cost ₹14,000 per unit, multiplied by the total number of units in your bridge (for example, a 3-unit bridge replacing one missing tooth equals 3 units = ₹42,000).",
          },
          {
            question: "2. Can a dental bridge really be completed in a single visit?",
            answer:
              "Yes. With our in-house Dentsply Sirona CEREC 3D optical scanner, CAD software, milling unit, and glazing furnace, up to a 3-unit zirconia or ceramic bridge can be designed, milled, glazed, and permanently bonded in one visit.",
          },
          {
            question: "3. Are messy putty impressions required for a CEREC bridge?",
            answer:
              "No. We use a 3D intraoral optical scanner wand that captures a complete digital model of your teeth in 3 minutes—with zero messy trays or gagging.",
          },
          {
            question: "4. Should I choose a dental bridge or a dental implant for a missing tooth?",
            answer:
              "A same-day bridge restores your tooth in 1 visit without surgery, making it ideal when neighboring teeth already need crowns or when you want immediate fixed teeth. If adjacent teeth are completely healthy and untouched, Computer Guided Implant Placement preserves them without grinding.",
          },
          {
            question: "5. What warranty comes with a same-day CEREC bridge?",
            answer:
              "All chairside CEREC CAD/CAM bridges include up to a 10-year written warranty covering discoloration, chipping, and dislodgement under normal chewing function.",
          },
        ],
      },
      related: {
        eyebrow: "EXPLORE RELATED SAME-DAY CEREC & MISSING TOOTH SOLUTIONS",
        heading: "Related Missing-Tooth & Same-Day Solutions",
        links: [
          {
            badge: "SINGLE-TOOTH SAME-DAY CAPS",
            label: "Same Day CAD CAM Ceramic / Zirconia Crown",
            href: "/advanced-dentistry/same-day-cad-cam-crown",
          },
          {
            badge: "SAME-DAY CAP OVER AN IMPLANT",
            label: "Same Day CAD CAM Implant Crown",
            href: "/advanced-dentistry/same-day-cad-cam-implant-crown",
          },
          {
            badge: "FRONT TOOTH SMILE MAKEOVERS",
            label: "Same Day CAD CAM Porcelain / Ceramic / Zirconia Veneer",
            href: "/advanced-dentistry/same-day-cad-cam-veneer",
          },
          {
            badge: "SURGICAL TOOTH REPLACEMENT",
            label: "Computer Guided Implant Placement",
            href: "/advanced-dentistry/computer-guided-implant-placement",
          },
        ],
      },
      finalCta: {
        heading: "Replace your missing teeth with watertight precision same-day Teeth Bridge care at Goel Dental.",
        bookLabel: "Book Your Bridge Visit",
        note: "Same-Day CAD/CAM Teeth Bridge Visit",
      },
    },
  },
};

