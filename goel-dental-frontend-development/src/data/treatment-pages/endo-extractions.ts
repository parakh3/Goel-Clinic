import { GOOGLE_REVIEW_COUNT } from "../clinic";
import type { DedicatedTreatmentSpec } from "@/components/treatments/dedicated-treatment-template";

export const ROOT_CANAL_SPEC: DedicatedTreatmentSpec = {
  slug: "root-canal-treatment",
  disableAutoSchema: true,
  schema: {
    name: "Painless Root Canal Treatment in Malviya Nagar, South Delhi",
    description:
      "Painless Endodontic Root Canal Treatment (₹4,500–₹6,500), Repeat RCT (₹5,500–₹7,500), Microscopic RCT (₹8,000–₹12,000), and Same-Day CEREC crowns at Goel Dental Malviya Nagar.",
    procedureType: "Endodontics",
    performers: [{ name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" }],
  },
  hero: {
    breadcrumbLabel: "Root Canal Treatment",
    eyebrow: "SIRONA RVG · SYSTEM-B · SAME-DAY CEREC CROWN SUITE",
    h1: "Painless Root Canal Treatment in Malviya Nagar, South Delhi",
    lead: [
      "Save your natural tooth from extraction in ",
      { strong: "1 to 2 visits" },
      " with specialist endodontic care by ",
      { strong: "Dr. Shikha Goel (MDS Endodontist)" },
      ". Using Sirona digital X-rays, electronic apex locators, and our in-house ",
      { strong: "CEREC CAD/CAM crown system" },
      ", we complete both your root canal and permanent crown with zero extra lab waiting trips—RCT starting at ",
      { strong: "₹4,500 onwards" },
      ".",
    ],
    heroImage: "/images/clinic/rct-model.webp",
    heroAlt: "Rotary root canal treatment and 3D obturation with CEREC crown at Goel Dental Malviya Nagar",
    heroBadge: "Specialist Endodontic RCT · Starting ₹4,500+ (1–2 Visits)",
    cta: {
      bookLabel: "Book Appointment",
      bookEvent: "book_appointment",
      category: "root_canal_treatment",
      concern: "Tooth Pain",
      note: "Root Canal Treatment Consultation",
      whatsappText: "Hi Goel Dental, I would like to book a Root Canal Treatment consultation (RCT + CEREC Crown Offer) in Malviya Nagar.",
      checkOfferLabel: "Check RCT + Crown Offer",
      checkOfferMode: "rct",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · 2027 SOUTH DELHI RCT FEES",
    question: "What is root canal treatment, and how much does RCT with a cap cost in Delhi?",
    answer: [
      "Root canal treatment (RCT) removes infected nerve tissue from inside a decayed or cracked tooth to save it from extraction. At Goel Dental in Malviya Nagar, South Delhi, MDS Endodontist Dr. Shikha Goel performs RCT starting at ",
      { strong: "₹4,500" },
      ", with optional same-visit ",
      { strong: "CEREC crowns (starting ₹14,000)" },
      " completed in 1–2 total visits.",
    ],
  },
  signs: {
    eyebrow: "SAVE YOUR NATURAL TOOTH BEFORE AN ABSCESS FORMS",
    heading: "Signs You Need a Root Canal to Save Your Natural Tooth",
    intro:
      "When deep decay, a crack, or an old filling reaches the inner nerve (pulp), infection builds up inside the root. Book an endodontic evaluation before an abscess forms if you notice:",
    checklist: {
      heading: "Book an Immediate Endodontic Evaluation If You Notice",
      items: [
        [{ strong: "Lingering sharp or throbbing pain" }, " after drinking hot tea/coffee or cold water"],
        [{ strong: "Pain or tenderness when biting down" }, " or tapping on a specific molar"],
        [{ strong: "Spontaneous toothache at night" }, " that radiates toward your jaw, ear, or temple"],
        [{ strong: "Swollen, tender gums or a small pimple-like bump (pus discharge)" }, " near the tooth root"],
        [{ strong: "Darkening or discoloration of a single tooth" }, " following an old sports injury or fall"],
        [
          { strong: "Severe breakdown of tooth structure" },
          " requiring a ",
          { link: { label: "Post and Core", href: "/treatments/post-and-core" } },
          " buildup prior to placing a protective cap",
        ],
      ],
    },
    checklistSideImage: {
      src: "/images/rct/signs-you-need-root-canal-treatment.webp",
      title: "6 Warning Signs You Need a Root Canal Treatment",
      alt: "Six warning signs you need root canal treatment: hot and cold sensitivity, pain when biting down, spontaneous night toothache, swollen gums or gum pimple, darkened tooth, and deep decay or cracked tooth at Goel Dental South Delhi",
      footnote: "Book an Endodontic Evaluation immediately if you have any of these 6 signs",
    },
  },
  steps: {
    eyebrow: "ENDODONTIC PRECISION & 1–2 VISIT CEREC ADVANTAGE",
    heading: "Step-by-Step Painless Root Canal Procedure at Goel Dental",
    intro:
      "While a routine painless root canal and crown may take 3 to 5 visits elsewhere, Goel Dental streamlines your care into 1 to 3 visits—relying on advanced root canal and crown technology.",
    hideStepCards: true,
    stepPhotosLayout: "carousel",
    stepPhotosClampLines: 1,
    stepPhotosFivePerRowScroll: true,
    stepPhotosNote:
      "*The 10-step sequence above illustrates our complete endodontic capabilities and is intended for informational purposes only.",
    items: [
      {
        num: "01",
        title: "High-Definition Sirona RVG X-Ray & Microscopic Evaluation",
        detail:
          "We start with an instant, low-radiation Sirona Digital RVG X-ray—paired with high-magnification optics or our 25× dental operating microscope—to map your exact root anatomy and detect hidden or calcified canals.",
      },
      {
        num: "02",
        title: "Topical Numbing Gel & Painless Local Anesthesia",
        detail:
          "A flavored topical numbing jelly is applied to your gum first so you barely feel the gentle local anesthesia, ensuring your tooth is completely numb before treatment begins.",
      },
      {
        num: "03",
        title: "Sterile Tooth Isolation (Rubber Dam or Cotton Isolation)",
        detail:
          "Your tooth is isolated using a protective Rubber Dam sheet or sterile cotton rolls to keep the area dry, clean, and free from saliva or bacteria throughout the procedure.",
      },
      {
        num: "04",
        title: "Vibration-Free Access with Electronic High-Speed Handpiece",
        detail:
          "Using a precision electronic high-speed handpiece, we create a smooth, vibration-free opening into the tooth without the jarring noise or chatter of conventional drills.",
      },
      {
        num: "05",
        title: "Gentle Pulp Removal & Rotary Shaping (Dentsply X-Smart Pro+)",
        detail:
          "Infected nerve tissue is gently cleared using flexible NiTi files on the Dentsply Sirona X-Smart Pro+ endomotor—and if any deep sensitivity remains, Endodontist Dr. Shikha Goel uses targeted intracanal anesthesia for complete comfort.",
      },
      {
        num: "06",
        title: "Deep Canal Disinfection & Ultrasonic Irrigation",
        detail:
          "The shaped root canals are thoroughly flushed with antimicrobial irrigants to eliminate bacteria from microscopic side branches inside the root.",
      },
      {
        num: "07",
        title: "Precision Root-Tip Measurement (J. Morita / Integrated Apex Locator)",
        detail:
          "Using a Japanese J. Morita electronic apex locator and the X-Smart Pro+ integrated sensor, we pinpoint the exact tip of every root down to a fraction of a millimeter—preventing over-instrumentation or post-op soreness.",
      },
      {
        num: "08",
        title: "Intracanal Medication or Single-Sitting Readiness Check",
        detail:
          "If active pus or swelling is present, a soothing antibacterial dressing is placed inside the canal for a few days; if the canal is clean and dry, we proceed directly to permanent sealing in the very same visit.",
      },
      {
        num: "09",
        title: "Bacteria-Tight 3D Root Sealing (System-B Warm Obturation)",
        detail:
          "Finally, the disinfected canals are sealed permanently from root tip to crown using biocompatible gutta-percha and our SybronEndo Elements System-B warm obturation unit to lock out future infection.",
      },
      {
        num: "10",
        title: "Protective Core Buildup & Same-Day CEREC Crown",
        detail:
          "Once the root canals are sealed, we rebuild the tooth's core strength and digitally scan, mill, and bond a permanent CEREC Ceramic or Zirconia crown right in the clinic—protecting your tooth against fracture in the very same sitting without extra lab visits.",
      },
    ],
    stepPhotos: [
      {
        step: "STEP 01",
        src: "/images/rct/sirona-digital-rvg.webp",
        alt: "Sirona digital RVG X-ray and 25x dental operating microscope for root canal diagnosis at Goel Dental South Delhi",
        caption: "High-Definition Sirona RVG X-Ray & Microscopic Evaluation",
        contain: true,
      },
      {
        step: "STEP 02",
        src: "/images/rct/topical-numbing-gel-painless-rct-anesthesia.webp",
        alt: "Flavored topical numbing gel and gentle local anesthesia for painless root canal treatment in Malviya Nagar",
        caption: "Topical Numbing Gel & Painless Local Anesthesia",
      },
      {
        step: "STEP 03",
        src: "/images/rct/rubber-dam-tooth-isolation-root-canal.webp",
        alt: "Protective dental rubber dam isolation keeping tooth dry and sterile during endodontic RCT in South Delhi",
        caption: "Sterile Tooth Isolation (Rubber Dam or Cotton Isolation)",
      },
      {
        step: "STEP 04",
        src: "/images/rct/electronic-high-speed-handpiece-vibration-free.webp",
        alt: "Precision electronic high-speed dental handpiece for smooth vibration-free root canal access at Goel Dental",
        caption: "Vibration-Free Access with Electronic High-Speed Handpiece",
      },
      {
        step: "STEP 05",
        src: "/images/technology/dentsply-sirona-x-smart-pro-plus-endomotor.webp",
        alt: "Dentsply Sirona X-Smart Pro Plus rotary endomotor used by Dr. Shikha Goel for gentle pulp cleaning in Delhi",
        caption: "Gentle Pulp Removal & Rotary Shaping (Dentsply X-Smart Pro+)",
        contain: true,
      },
      {
        step: "STEP 06",
        src: "/images/rct/ultrasonic-root-canal-disinfection-irrigation.webp",
        alt: "Deep antimicrobial irrigation and ultrasonic disinfection of shaped root canals at Goel Dental Malviya Nagar",
        caption: "Deep Canal Disinfection & Ultrasonic Irrigation",
        contain: true,
      },
      {
        step: "STEP 07",
        src: "/images/technology/electronic-apex-locator-root-canal.webp",
        alt: "J Morita and integrated electronic apex locator measuring exact root tip length during RCT in South Delhi",
        caption: "Precision Root-Tip Measurement (J. Morita / Integrated Apex Locator)",
        contain: true,
      },
      {
        step: "STEP 08",
        src: "/images/rct/intracanal-medication-single-sitting-rct-check.webp",
        alt: "Antibacterial intracanal dressing and dryness check for single-sitting or two-visit root canal at Goel Dental",
        caption: "Intracanal Medication or Single-Sitting Readiness Check",
      },
      {
        step: "STEP 09",
        src: "/images/rct/sybronendo-elements-system-b-obturation.webp",
        alt: "SybronEndo Elements System B 3D warm gutta-percha obturation sealing root canals permanently in South Delhi",
        caption: "Bacteria-Tight 3D Root Sealing (System-B Warm Obturation)",
      },
      {
        step: "STEP 10",
        src: "/images/technology/dentsply-sirona-cerec-cad-cam-suite.webp",
        alt: "Chairside CEREC CAD CAM scanner and milling unit crafting same-day ceramic crown after RCT at Goel Dental",
        caption: "Protective Core Buildup & Same-Day CEREC Crown",
        contain: true,
      },
    ],
  },
  pricing: {
    eyebrow: "STAGE-WISE TRANSPARENT PRICING",
    heading: "Root Canal Treatment & Dental Cap Costs in South Delhi",
    intro:
      "To keep your treatment transparent and stress-free, fees are structured in two clear stages—you pay only for your root canal during the initial visit, and choose your protective crown once your tooth is completely comfortable:",
    tables: [
      {
        title: "Stage 1: Endodontist Root Canal Fees (Dr. Shikha Goel, MDS)",
        headers: ["Procedure Type", "Clinical Indication", "Visits Required", "Fee Range"],
        rows: [
          [
            { strong: "Standard Endodontist Root Canal (RCT)" },
            "Infected front teeth, premolars & molars performed by an MDS Endodontist",
            "1–2 Visits (based on infection & pain settlement)",
            "₹4,500 – ₹6,500",
          ],
          [
            { strong: "Repeat Root Canal Treatment (Re-RCT)" },
            "Re-treating a previously failed or re-infected root canal",
            "2–3 Visits",
            "₹5,500 – ₹7,500",
          ],
          [
            [{ strong: "Microscopic Root Canal Treatment" }, " (", { link: { label: "25× Magnification", href: "/advanced-dentistry/microscopic-root-canal" } }, ")"],
            "Calcified canals, extra molar anatomy & broken instrument retrieval",
            "1–2 Visits",
            "₹8,000 – ₹12,000",
          ],
        ],
      },
      {
        title: "Stage 2: Protective Tooth Cap / Crown Options (Placed After RCT Settles)",
        headers: ["Crown / Cap Option", "Material & Fabrication", "Total Clinic Visits (RCT + Cap)", "Crown Fee"],
        rows: [
          [
            [{ strong: "In-House CEREC Same-Day Crown" }, " (Most Chosen)"],
            "Precision-milled Ceramic or Zirconia made chairside during your final RCT visit",
            "1–2 Visits Total (No extra crown visits)",
            "₹14,000 – ₹18,000",
          ],
          [
            { strong: "Outsourced Lab Metal-Free Crown (3M, Emax, Others)" },
            "Custom lab-crafted Zirconia / All-Ceramic crown",
            "3–4 Visits Total (1–2 extra visits for lab trial)",
            "₹12,000 – ₹15,000",
          ],
          [
            { strong: "Metal-Ceramic (PFM) Crown" },
            "Porcelain fused over a traditional metal base",
            "3–4 Visits Total (1–2 extra visits for lab trial)",
            "₹6,500",
          ],
          [
            { strong: "Metal only Crown" },
            "Cobalt Chromium Crowns",
            "3–4 Visits Total (1–2 extra visits for lab trial)",
            "₹2,500",
          ],
        ],
        afterNote: [
          "Explore all crown materials and shades on our ",
          { link: { label: "Dental Crowns & Tooth Caps", href: "/treatments/dental-crowns" } },
          " page.",
        ],
      },
    ],
    banner: {
      eyebrow: "RCT + SAME-DAY CEREC CROWN PRIVILEGE",
      heading: "Planning Both RCT & a Same-Day CEREC Crown?",
      copy: "Use the Cost Estimator above to check your eligible discount tier and unlock a 15-day Privilege Voucher toward your in-house CEREC Ceramic or Zirconia crown, or open our Post RCT Care Guide below.",
      bookLabel: "Book Appointment",
      note: "Root Canal + Same-Day CEREC Crown Consultation",
      whatsappText: "Hi Goel Dental, I would like to claim the RCT + Same-Day CEREC Crown offer.",
      ctaLink: {
        label: "Post RCT Care Guide",
        href: "/downloads/post-rct-care-guide.pdf",
        download: false,
      },
    },
  },
  specialists: {
    eyebrow: " SENIOR ENDODONTIST",
    heading: "Meet Your Root Canal Specialist in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel MDS Senior Endodontist in Malviya Nagar South Delhi",
        badge: "DIRECTOR & SENIOR ENDODONTIST",
        title: "Dr. Shikha Goel — Director & Senior Endodontist",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Endodontic Expertise",
        expertise:
          "With over 16 years of specialized endodontic practice in South Delhi and prior experience as a Research Officer at AIIMS, Dr. Shikha Goel is dedicated to saving complex, severely decayed, and previously failed root-canal teeth that might otherwise be extracted. By combining electronic apex location, System-B 3D warm obturation, dental microscopy, and same-visit CEREC restorations, she delivers predictable, long-lasting root canal outcomes at Goel Dental, Malviya Nagar.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "VERIFIED CLINICAL RESULTS",
    heading: "Patient Reviews for Root Canal Treatment at Goel Dental",
    sliders: [],
    reviews: [
      {
        quote:
          "I visited Dr Shikha Goel due to severe tooth pain. She explained the cause and treatment in detail. I got one wisdom tooth removed and one root canal done... I got a single-day crown also in 1 hour, which saved me a visit.",
        cite: `— Rekha Uniyal, South Delhi (★★★★★) · Verified Google Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
      {
        quote:
          "Clean clinic, clear written fees before starting, and genuinely gentle care. Everything from X-rays to my tooth restoration was explained clearly before beginning.",
        cite: "— Ananya Verma, Saket, New Delhi (★★★★★) · Verified Google Patient Review",
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Root Canal Treatment & Capping Cost FAQs in Delhi",
    items: [
      {
        question: "1. How much does root canal treatment cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, standard root canal treatment performed by MDS Endodontist Dr. Shikha Goel costs ₹4,500 to ₹6,500 per tooth, depending on whether it is a single-rooted front tooth or a multi-rooted back molar. Repeat RCT costs ₹5,500 to ₹7,500, and Microscopic RCT is ₹8,000 – ₹12,000.",
      },
      {
        question: "2. After how many days of RCT is capping done, and how much does a cap cost?",
        answer:
          "Once your tooth is completely pain-free on the final day of your root canal, capping can be done immediately—with zero waiting days—using our in-house CEREC CAD/CAM machine (₹14,000–₹18,000) in that very same visit. If you choose an outsourced lab Metal-Free Zirconia crown (₹12,000–₹15,000) or PFM crown (₹6,500), capping takes 1–2 additional visits over 5–7 days.",
      },
      {
        question: "3. How many sittings are required for a root canal and crown at Goel Dental?",
        answer:
          "While traditional clinics require 3 to 5 visits, Goel Dental completes your entire RCT and crown in 1 to 2 visits. Uncomplicated cases qualify for our Single-Sitting Root Canal & Crown protocol, while teeth with active pus or swelling take 2 visits so infection settles fully before sealing.",
      },
      {
        question: "4. Is a tooth cap mandatory after root canal treatment?",
        answer:
          "Yes, for almost all back molars and premolars. After removing the infected pulp, a tooth becomes drier and more brittle under heavy chewing forces; placing a protective crown prevents vertical tooth fractures and seals out bacteria for years.",
      },
      {
        question: "5. Is root canal treatment painful, and will it hurt afterward?",
        answer:
          "Modern rotary endodontics under targeted local anesthesia is no more uncomfortable than getting a routine filling. Mild tenderness when biting is normal for 2–3 days after cleaning deep root inflammation and settles easily with standard prescribed medication.",
      },
      {
        question: "6. What if my tooth is badly broken or my child needs a root canal?",
        answer:
          "If very little natural crown remains above the gumline, we strengthen the foundation first using a fiber Post and Core before placing your cap. For young patients with deep milk-tooth cavities, explore our dedicated Kids Root Canal Treatment service.",
      },
      {
        question: "7. What happens if I delay or avoid a root canal treatment?",
        answer:
          "Delaying a needed root canal allows bacteria inside the infected pulp to spread deeper into the root tip and surrounding jawbone, forming a painful dental abscess, facial swelling, or bone loss. Painkillers and antibiotics only calm symptoms temporarily without removing the trapped infection—and waiting too long often leaves the tooth too damaged to save, requiring extraction and a costlier dental implant or bridge later.",
      },
      {
        question: "8. Single-sitting RCT vs. 2-visit RCT: Which is better for my tooth?",
        answer:
          "Both approaches have the exact same long-term success rate when matched to the right clinical condition. Uncomplicated, vital teeth without active pus are ideal for our Single-Sitting Root Canal & Same-Day CEREC Crown protocol—saving you extra travel across South Delhi—whereas teeth with acute infection, swelling, or complex curved canals benefit from a 2-visit protocol with a soothing antibacterial dressing in between so the root heals completely before sealing.",
      },
      {
        question: "9. What can I eat after a root canal, and when can I chew normally?",
        answer:
          "Once the local anesthesia wears off (usually 2 to 3 hours after your appointment), you can eat soft foods like dal-rice, khichdi, curd, smoothies, or soft idlis while chewing on the opposite side of your mouth. Avoid biting hard nuts, ice, or sticky foods on the treated tooth until your permanent CEREC or lab crown is cemented—once your protective cap is in place, you can chew comfortably and normally again.",
      },
    ],
  },
  related: {
    eyebrow: "SPECIALIZED ENDODONTIC HUB",
    heading: "Explore Specialized Root Canal & Crown Services at Goel Dental",
    links: [
      {
        badge: "Complex Molar or Calcified Canal Care?",
        label: "Microscopic Root Canal Treatment (25× Magnification)",
        href: "/advanced-dentistry/microscopic-root-canal",
      },
      {
        badge: "One-Day Completion",
        label: "Single-Sitting Root Canal Treatment",
        href: "/advanced-dentistry/single-sitting-root-canal",
      },
      {
        badge: "Severely Broken Tooth Structure?",
        label: "Post and Core Foundation Buildup",
        href: "/treatments/post-and-core",
      },
      {
        badge: "Compare Crown Shades & Warranties",
        label: "Same-Day CEREC Ceramic / Zirconia Crowns",
        href: "/advanced-dentistry/same-day-cad-cam-crown",
      },
      {
        badge: "Gentle Nerve Care for Milk Teeth",
        label: "Kids Root Canal Treatment (Pulpotomy & Pulpectomy)",
        href: "/treatments/kids-root-canal-treatment",
      },
      {
        badge: "EXPLORE IF FILLINGS CAN HELP",
        label: "Tooth Fillings",
        href: "/treatments/tooth-colored-fillings",
      },
    ],
  },
  finalCta: {
    heading: "Save your natural tooth in 1–2 visits with specialist endodontic care.",
    bookLabel: "Book Appointment",
    note: "Root Canal Treatment Consultation",
    checkOfferLabel: "Check RCT + Crown Offer",
    checkOfferMode: "rct",
  },
};

export const NON_SURGICAL_EXTRACTION_SPEC: DedicatedTreatmentSpec = {
  slug: "non-surgical-tooth-extraction",
  schema: {
    name: "Simple (Non-Surgical) Tooth Extraction in Malviya Nagar, South Delhi",
    description:
      "Gentle, non-surgical tooth extraction in Malviya Nagar, South Delhi by Dr. Shikha Goel completed in 15–20 minutes under local comfort anesthesia starting ₹1,500 onwards.",
    procedureType: "Oral Surgery & Exodontia",
    performers: [{ name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Dental Surgery" }],
  },
  hero: {
    breadcrumbLabel: "Simple Tooth Extraction",
    eyebrow: "NO STITCHES OR GUM INCISIONS · 15–20 MINS",
    h1: "Simple (Non-Surgical) Tooth Extraction in Malviya Nagar, South Delhi",
    lead: [
      "Have a severely decayed, loose, or broken tooth removed safely in a ",
      { strong: "single 15-to-20-minute visit" },
      " without stitches or gum incisions. Performed under gentle local anesthesia by ",
      { strong: "Dr. Shikha Goel" },
      " at our Main Shivalik Road, Malviya Nagar clinic—starting at ",
      { strong: "₹1,500 onwards" },
      ".",
    ],
    heroImage: "/images/clinic/tour-operatories.webp",
    heroAlt: "Simple non-surgical tooth extraction setup under strict sterilization at Goel Dental Malviya Nagar",
    heroBadge: "Simple Non-Surgical Extraction · ₹1,500+ (15–20 Mins)",
    cta: {
      bookLabel: "Book Appointment",
      bookEvent: "book_appointment",
      category: "non_surgical_extraction",
      concern: "Tooth Pain",
      note: "Simple Tooth Extraction Consultation",
      whatsappText: "Hi Goel Dental, I would like to enquire about Simple (Non-Surgical) Tooth Extraction (₹1,500+) in Malviya Nagar.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · SINGLE-VISIT ATRAUMATIC REMOVAL",
    question: "What is a non-surgical tooth extraction, and how much does it cost in Delhi?",
    answer: [
      "A non-surgical (simple) tooth extraction removes a visible, damaged, or loose tooth gently without cutting gum tissue or bone. At Goel Dental in Malviya Nagar, South Delhi, the procedure is completed under local anesthesia in ",
      { strong: "one 15–20 minute visit, starting at ₹1,500 onwards" },
      ".",
    ],
  },
  signs: {
    eyebrow: "ATRAUMATIC TOOTH REMOVAL",
    heading: "When Is a Non-Surgical Tooth Extraction Recommended?",
    intro:
      "While our primary goal is always to save your natural tooth through a filling or root canal, a simple extraction is the safest option when you have:",
    checklist: {
      heading: "Clinical Reasons for a Simple Extraction",
      items: [
        [{ strong: "Severe tooth decay or a broken crown" }, " where too little healthy tooth structure remains to hold a cap"],
        [{ strong: "Advanced gum disease (periodontitis)" }, " causing a tooth to become loose in its socket"],
        [{ strong: "Retained baby (milk) teeth" }, " blocking permanent teeth from erupting properly in children"],
        [{ strong: "Overcrowded teeth" }, " requiring planned space creation prior to orthodontic braces or aligners"],
        [{ strong: "A cracked tooth root" }, " causing recurring gum swelling or localized infection"],
      ],
    },
  },
  steps: {
    eyebrow: "HOSPITAL-GRADE CLASS-B STERILIZATION",
    heading: "Step-by-Step Gentle Tooth Extraction Procedure",
    intro:
      "Every extraction at Goel Dental follows hospital-grade sterilization and pre-procedure medical screening to ensure smooth healing:",
    items: [
      {
        num: "01",
        title: "Digital X-Ray & Medical Screening (5 Mins)",
        detail:
          "We take a quick digital RVG X-ray to check root shape and review your medical history—especially blood thinners, diabetes, or blood pressure—before starting.",
      },
      {
        num: "02",
        title: "Targeted Local Anesthesia (5 Mins)",
        detail:
          "A numbing gel followed by gentle local anesthesia completely numbs the tooth and surrounding gum so you feel only light pressure, never sharp pain.",
      },
      {
        num: "03",
        title: "Atraumatic Tooth Loosening & Removal (5–10 Mins)",
        detail:
          "Using precision dental elevators and forceps, your dentist gently widens the socket and lifts the tooth out intact without cutting bone or placing stitches.",
      },
      {
        num: "04",
        title: "Socket Care & Aftercare Guidance (5 Mins)",
        detail:
          "Sterile gauze is placed to form a healthy blood clot, and you receive clear written recovery instructions before heading home.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/tour-opg.webp",
        alt: "Digital RVG X-ray and medical screening before extraction at Goel Dental Malviya Nagar",
        caption: "Digital X-Ray & Medical Screening",
      },
      {
        step: "Step 02",
        src: "/images/clinic/dr-shikha-reception.webp",
        alt: "Gentle numbing gel and local anesthesia consultation at Goel Dental South Delhi",
        caption: "Targeted Local Anesthesia",
      },
      {
        step: "Step 03",
        src: "/images/clinic/tour-operatories.webp",
        alt: "Atraumatic non-surgical tooth removal operatory at Goel Dental Malviya Nagar",
        caption: "Atraumatic Loosening & Removal",
      },
      {
        step: "Step 04",
        src: "/images/clinic/tour-sterilisation.webp",
        alt: "Sterile socket care and recovery guidance at Goel Dental",
        caption: "Socket Care & Aftercare Guide",
      },
    ],
  },
  pricing: {
    eyebrow: "SIMPLE VS. SURGICAL EXTRACTION PRICING",
    heading: "Compare Tooth Extraction Types & Costs in South Delhi",
    intro: "Review the transparent clinical difference and starting fee for simple vs. surgical extractions:",
    tables: [
      {
        headers: ["Procedure Type", "Best For", "Anaesthesia & Recovery", "Starting Fee"],
        rows: [
          [
            { strong: "Simple (Non-Surgical) Tooth Extraction" },
            "Fully visible decayed teeth, loose teeth, broken crowns & kids' milk teeth",
            "Local anesthesia; 15–20 mins; no stitches required",
            "₹1,500 onwards",
          ],
          [
            { strong: "Surgical / Wisdom Tooth Extraction" },
            "Impacted wisdom teeth, broken roots below the gumline & ankylosed teeth",
            "Local anesthesia (conscious sedation optional); handled by Oral Surgeon",
            "Custom quote after X-ray / CBCT (₹2,500+)",
          ],
        ],
      },
    ],
    warranty: {
      heading: "Need Wisdom Tooth Removal or Replacement After Extraction?",
      items: [
        [
          { strong: "Are you looking for Wisdom Teeth Extraction? " },
          "Wisdom tooth extraction is technically different from simple tooth extraction. Know more on our ",
          { link: { label: "Wisdom & Surgical Tooth Extraction", href: "/treatments/wisdom-tooth-extraction" } },
          " page.",
        ],
        [
          { strong: "Planning to replace an extracted tooth? " },
          "Once your socket heals, our team offers complete tooth replacement options—including ",
          { link: { label: "Dental Implants", href: "/treatments/dental-implants" } },
          ", ",
          { link: { label: "Dental Bridges", href: "/treatments/dental-bridges" } },
          ", and ",
          { link: { label: "Dentures", href: "/treatments/dentures" } },
          "—under one roof.",
        ],
      ],
      cta: {
        bookLabel: "Book Clinical Checkup",
        whatsappButtonText: "Ask on WhatsApp",
        note: "Simple Tooth Extraction / Replacement Evaluation",
        whatsappText:
          "Hi Goel Dental, I would like to ask about Wisdom Tooth Removal or Tooth Replacement after an extraction.",
      },
    },
    banner: undefined,
  },
  specialists: {
    eyebrow: " SENIOR DENTAL SURGEON",
    heading: "Meet Your Lead Dentist in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel MDS Director and Senior Dental Surgeon in Malviya Nagar South Delhi",
        badge: "DIRECTOR & SENIOR DENTAL SURGEON",
        title: "Dr. Shikha Goel — Director & Senior Dental Surgeon",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Clinical Focus",
        expertise: [
          "With 16+ years of clinical experience in South Delhi, Dr. Shikha Goel focuses on conservative tooth preservation first—and when extraction is unavoidable, performs gentle, atraumatic removals that protect surrounding bone for future implants or bridges. Complex surgical and impacted wisdom teeth cases are managed in-house alongside our visiting Oral & Maxillofacial Surgeon, Dr. Saloni Gupta. ",
          { link: { label: "Know more about Dr. Saloni Gupta", href: "/about/team#dr-saloni-gupta" } },
        ],
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "VERIFIED PATIENT REVIEWS",
    heading: "What South Delhi Patients Say About Comfortable Extractions",
    reviews: [
      {
        quote:
          "I visited Dr Shikha Goel due to severe tooth pain. She explained the cause and treatment in detail. I got one wisdom tooth removed and one root canal done... I got a single-day crown also in 1 hour, which saved me a visit.",
        cite: `— Rekha Uniyal, South Delhi (★★★★★) · Verified Google Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  infectionControl: {
    id: "strict-infection-control",
    eyebrow: "STRICT INFECTION CONTROL & SAFETY",
    heading: "7-Step Class-B Autoclave Sterilization",
    imageSrc: "/images/clinic/tour-sterilisation.webp",
    imageAlt: "7-Step Class-B Autoclave Sterilization bay at Goel Dental Malviya Nagar South Delhi",
    badgeTitle: "7-Step Class-B Autoclave Sterilization",
    detail: [
      "Every extraction instrument is individually pouched, sterilized in medical-grade ",
      { strong: "Class-B autoclaves" },
      ", and opened chairside for complete infection safety.",
    ],
    linkHref: "/about/sterilization",
    linkLabel: "Explore Our 7-Step Sterilization Protocol",
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Non-Surgical Tooth Extraction Cost & Recovery FAQs",
    items: [
      {
        question: "1. How much does a simple (non-surgical) tooth extraction cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, simple non-surgical tooth extraction starts at ₹1,500 onwards per tooth. The exact fee depends on the tooth's position (front tooth vs. multi-rooted molar) and whether a digital X-ray or medication is needed.",
      },
      {
        question: "2. What is the difference between a simple extraction and a surgical extraction?",
        answer:
          "A simple extraction removes a tooth that is fully visible above the gums using gentle loosening instruments without incisions or stitches. A surgical or wisdom tooth extraction is needed when a tooth is trapped under the gums, impacted in bone, or broken at the root level.",
      },
      {
        question: "3. Is a non-surgical tooth extraction painful?",
        answer:
          "No—before touching the tooth, your dentist applies topical numbing gel and local anesthesia so the area is completely numb. You will feel mild pushing or pressure as the tooth is loosened, but no sharp pain during the procedure.",
      },
      {
        question: "4. Can I get a tooth extracted if I have diabetes, high BP, or take blood thinners?",
        answer:
          "Yes, with proper medical precautions. Please inform us beforehand if you take blood thinners (like aspirin or clopidogrel) or have high blood pressure or diabetes—we coordinate with your physician if needed and check your vitals to ensure safe clotting and healing.",
      },
      {
        question: "5. How long does recovery take after a simple tooth extraction?",
        answer:
          "Most patients resume normal daily routines the next day, while initial gum healing takes 3 to 5 days. Bite firmly on the sterile gauze for 30–45 minutes afterward, avoid spitting, smoking, or using a straw for 24 hours, and eat soft, cool foods on the first day.",
      },
      {
        question: "6. Do I need to replace a tooth after extraction?",
        answer:
          "Except for wisdom teeth or planned orthodontic extractions, leaving an empty space can cause neighboring teeth to tilt and affect chewing. After healing, your dentist will guide you on replacing the missing tooth with a dental implant, bridge, or removable denture.",
      },
    ],
  },
  related: {
    eyebrow: "RELATED ORAL SURGERY & TOOTH REPLACEMENT",
    heading: [
      "Have an Impacted Wisdom Tooth or ",
      { underline: "a tooth broken below the gumline?" },
    ],
    links: [
      {
        badge: "Impacted Molar or Root Below the Gumline?",
        label: "Explore Wisdom & Surgical Tooth Extraction",
        href: "/treatments/wisdom-tooth-extraction",
      },
      {
        badge: "Replace Extracted Teeth Permanently",
        label: "3D CBCT-Guided Dental Implants",
        href: "/treatments/dental-implants",
      },
      {
        badge: "Non-Surgical Fixed Replacement",
        label: "Metal-Free Zirconia & CEREC Dental Bridges",
        href: "/treatments/dental-bridges",
      },
      {
        badge: "LOW COST MISSING TEETH REPLACEMENT",
        label: "Dentures",
        href: "/treatments/dentures",
      },
    ],
  },
  finalCta: {
    heading: "Need a gentle, stress-free tooth extraction?",
    bookLabel: "Book Appointment",
    note: "Simple Non-Surgical Tooth Extraction",
  },
};

export const WISDOM_EXTRACTION_SPEC: DedicatedTreatmentSpec = {
  slug: "wisdom-tooth-extraction",
  disableAutoSchema: true,
  schema: {
    name: "Wisdom & Surgical Tooth Extraction in Malviya Nagar, South Delhi",
    description:
      "Safe minimally invasive wisdom tooth extraction in Malviya Nagar, South Delhi with in-house Digital OPG X-ray, Class-B sterilization, Oral Surgeon care & optional PRF faster healing starting ₹2,500 onwards.",
    procedureType: "Oral & Maxillofacial Surgery",
    performers: [{ name: "Dr. Saloni Gupta", specialty: "Oral & Maxillofacial Surgery" }],
  },
  hero: {
    breadcrumbLabel: "Wisdom Tooth Extraction",
    eyebrow: "IN-HOUSE DIGITAL OPG X-RAY · OPTIONAL PRF HEALING",
    h1: "Wisdom & Surgical Tooth Extraction in Malviya Nagar, South Delhi",
    lead: [
      "Get fast relief from painful, impacted, or swollen wisdom teeth (akal daad) in a single visit. With our ",
      { strong: "in-house Digital OPG X-ray" },
      " and ",
      { strong: "PRF faster-healing facility" },
      ", our oral surgery specialist diagnoses and performs minimally invasive, comfortable extractions on the very same day—starting at ",
      { strong: "₹2,500 onwards" },
      ".",
    ],
    heroImage: "/images/clinic/opg-machine.webp",
    heroAlt: "In-house Digital OPG X-ray for wisdom tooth extraction at Goel Dental Malviya Nagar South Delhi",
    heroBadge: "Same-Day OPG + Surgical Wisdom Removal · ₹2,500+",
    cta: {
      bookLabel: "Book Appointment",
      bookEvent: "book_appointment",
      category: "wisdom_tooth_extraction",
      concern: "Tooth Pain",
      note: "Wisdom Tooth Extraction & OPG Checkup",
      whatsappText: "Hi Goel Dental, I have wisdom tooth pain and would like to book a same-day OPG & surgical evaluation.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · SAME-DAY OPG & PRF EXTRACTION",
    question: "How much does wisdom tooth extraction cost in South Delhi, and how long does it take?",
    answer: [
      "Surgical wisdom tooth extraction removes impacted, sideways, or broken third molars under local anesthesia. At Goel Dental in Malviya Nagar, South Delhi, our ",
      { strong: "in-house OPG X-ray and PRF healing protocol" },
      " allow same-visit diagnosis and comfortable removal in ",
      { strong: "30–45 minutes, starting at ₹2,500 onwards" },
      ".",
    ],
  },
  signs: {
    eyebrow: "PREVENT SECOND-MOLAR DECAY & SWELLING",
    heading: "Signs You Need Impacted Wisdom Tooth or Surgical Removal",
    intro:
      "Third molars typically erupt between ages 18 and 25, often without enough jaw space. Book an evaluation if you experience:",
    checklist: {
      heading: "Early Symptoms of an Impacted Third Molar",
      items: [
        [{ strong: "Throbbing pain or jaw stiffness" }, " at the back of your upper or lower jaw"],
        [{ strong: "Swollen, red, or bleeding gums (pericoronitis)" }, " trapping food behind a half-erupted wisdom tooth"],
        [{ strong: "Sideways or horizontal impaction" }, " pressing against and damaging the healthy neighboring molar"],
        [{ strong: "Deep decay or a fractured tooth broken below the gumline" }, " that cannot be removed with a simple non-surgical extraction"],
        [{ strong: "Recurring cheek biting, bad taste, or cyst/infection" }, " around an unerupted tooth"],
      ],
    },
    checklistSideImage: {
      src: "/images/wisdom-tooth/signs-of-impacted-wisdom-tooth-extraction.webp",
      alt: "Causes of Wisdom Teeth Pain",
    },
  },
  steps: {
    eyebrow: "DIAGNOSIS & SURGERY UNDER ONE ROOF",
    heading: "Same-Visit Wisdom Tooth Surgery with In-House OPG, PRF & 7-Step Sterilization",
    intro:
      "You never have to waste hours visiting an outside diagnostic lab for a full-mouth X-ray before your treatment. Everything is completed under one roof at our Main Shivalik Road clinic:",
    hideStepCards: true,
    items: [
      {
        num: "01",
        title: "Instant In-House Digital OPG X-Ray (5 Mins)",
        detail: [
          "We capture a high-definition panoramic ",
          { link: { label: "Digital OPG X-ray", href: "/about/technology#opg-cbct" } },
          " right inside the clinic to map root curvature and nerve proximity—allowing immediate treatment in the very same visit.",
        ],
      },
      {
        num: "02",
        title: "Two-Step Comfort Anesthesia (5 Mins)",
        detail:
          "We apply a flavored topical numbing jelly first so you barely feel the gentle local anesthesia administration. Within minutes, the tooth and surrounding jaw are completely numb for a virtually pain-free experience.",
      },
      {
        num: "03",
        title: "Minimally Invasive Surgical Removal & 7-Step Sterilization (20–30 Mins)",
        detail:
          "Using individually pouched, Class-B autoclaved micro-surgical instruments, our specialist sections and lifts the impacted tooth cleanly with minimal tissue trauma.",
      },
      {
        num: "04",
        title: "In-House PRF (Platelet-Rich Fibrin) Healing (Optional for deep extractions)",
        detail:
          "For deep bony extractions, we prepare a natural PRF membrane from a small sample of your own blood right in the clinic. Placed directly into the socket before suturing, PRF releases growth factors that accelerate gum and bone healing, minimize swelling, and prevent dry socket.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/opg-machine.webp",
        alt: "In-house Digital OPG X-ray machine for wisdom tooth surgical planning at Goel Dental",
        caption: "Instant In-House Digital OPG X-Ray",
      },
      {
        step: "Step 02",
        src: "/images/wisdom-tooth/two-step-comfort-anesthesia-wisdom-tooth.webp",
        alt: "Dentist preparing flavored topical numbing gel applicator for painless local anesthesia at Goel Dental Delhi",
        caption: "Two-Step Comfort Anesthesia",
      },
      {
        step: "Step 03",
        src: "/images/wisdom-tooth/class-b-autoclave-sterilized-microsurgical-instruments.webp",
        alt: "Individually pouched Class-B autoclave sterilized micro-surgical dental instruments on sterile tray at Goel Dental",
        caption: "Minimally Invasive Removal",
      },
      {
        step: "Step 04",
        src: "/images/wisdom-tooth/in-house-prf-centrifuge-wisdom-tooth-healing.webp",
        alt: "Clinical PRF centrifuge machine and sterile glass tubes for accelerated wisdom tooth socket healing at Goel Dental",
        caption: "In-House PRF Faster Healing",
      },
    ],
    stepPhotosNote:
      "*Note: Images are for representational purpose only, actual equipment shown may differ",
  },
  pricing: {
    eyebrow: "SURGICAL VS. SIMPLE EXTRACTION FEES",
    heading: "Compare Surgical vs. Simple Tooth Extraction Costs in South Delhi",
    intro: "Compare impacted third-molar surgical fees with routine extractions transparently:",
    tables: [
      {
        headers: ["Procedure Type", "When It Is Needed", "Diagnostic & Healing Support", "Starting Fee"],
        rows: [
          [
            { strong: "Wisdom / Surgical Tooth Extraction Category 1" },
            "Impacted wisdom teeth (Partially Erupted, soft tissue impaction)",
            "In-house Digital OPG + Local Anesthesia + optional PRF faster-healing socket graft (30–45 mins)",
            { strong: "₹2,500 – ₹5,500" },
          ],
          [
            { strong: "Wisdom / Surgical Tooth Extraction Category 2" },
            "Deep Bony / Horizontal Impaction / Cyst / Partially Broken",
            "In-house Digital OPG + Local Anesthesia + optional PRF faster-healing socket graft (30–45 mins)",
            { strong: "₹5,500 – ₹8,500" },
          ],
          [
            { strong: "Optional In-House PRF Faster-Healing Membrane" },
            "Prepared in house with 5 – 10 ml of your own blood",
            "Placed at extraction site for faster healing",
            { strong: "₹2,500" },
          ],
          [
            { strong: "Simple (Non-Surgical) Extraction" },
            "Fully erupted loose teeth, severely decayed crowns above the gums & milk teeth",
            "Digital RVG X-ray + Local Anesthesia; 15–20 mins; no stitches",
            { strong: "₹1,500 - ₹2,500" },
          ],
        ],
      },
    ],
    journey: {
      heading: "Painless Wisdom Tooth Extraction Journey",
      imageSrc: "/images/wisdom-tooth/wisdom-tooth-extraction-7-day-recovery-journey.webp",
      imageAlt:
        "7-day wisdom tooth extraction journey at Goel Dental South Delhi: Day 1 OPG/CBCT scan, same-day extraction and optional PRF, Days 2 to 6 recovery and medication, and Day 7 stitch removal",
      ctaLabel: "Download Post Extraction Instructions",
      ctaHref: "/downloads/post-extraction-care-instructions.pdf",
      download: true,
    },
    banner: {
      eyebrow: "SAME-DAY IN-HOUSE OPG EVALUATION",
      heading: "Have an Existing OPG X-Ray or Experiencing Acute Wisdom Tooth Swelling?",
      copy: "Share your X-ray on WhatsApp or visit our Malviya Nagar clinic for an instant in-house OPG scan and clear cost estimate before surgery.",
      bookLabel: "Book Same-Day Visit",
      note: "Same-Day Wisdom Tooth Surgery / OPG Evaluation",
      whatsappText: "Hi Goel Dental, I have wisdom tooth pain and want to share my symptoms / OPG X-ray for a quote.",
      whatsappButtonText: "Send Xray on WhatsApp",
    },
  },
  specialists: {
    eyebrow: " ORAL & MAXILLOFACIAL SURGEON",
    heading: "Meet Your Oral Surgery Specialist in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Saloni Gupta",
        image: "/images/clinic/dr-saloni-gupta.webp",
        imageAlt: "Dr. Saloni Gupta Consultant Oral and Maxillofacial Surgeon at Goel Dental Malviya Nagar",
        badge: "CONSULTANT ORAL & MAXILLOFACIAL SURGEON",
        title: "Dr. Saloni Gupta — Consultant Oral & Maxillofacial Surgeon",
        qualifications: "BDS, MDS (Oral & Maxillofacial Surgery)",
        registration: "A-12918",
        expertiseTitle: "Clinical Expertise",
        expertise:
          "Dr. Saloni Gupta leads complex surgical extractions and impacted third-molar procedures at Goel Dental. Known among South Delhi patients for her calm chairside manner and gentle surgical precision, she focuses on atraumatic tooth sectioning and PRF-assisted socket healing to minimize post-operative swelling, protect adjacent nerves, and accelerate tissue recovery.",
        profileHref: "/about/team#dr-saloni-gupta",
        profileLabel: "Know more about Dr. Saloni Gupta",
      },
    ],
  },
  results: {
    eyebrow: "VERIFIED PATIENT REVIEWS",
    heading: "Why South Delhi Patients Trust Goel Dental for Wisdom Tooth Surgery",
    reviews: [
      {
        quote:
          "I visited Dr Shikha Goel due to severe tooth pain. She explained the cause and treatment in detail. I got one wisdom tooth removed and one root canal done... I got a single-day crown also in 1 hour, which saved me a visit.",
        cite: `— Rekha Uniyal, South Delhi (★★★★★) · Verified Google Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  infectionControl: {
    id: "strict-infection-control",
    eyebrow: "PATIENT SAFETY & SURGICAL STERILIZATION",
    heading: "Strict Infection Control & Safety",
    imageSrc: "/images/wisdom-tooth/qci-certified-7-step-sterilization-badge.webp",
    imageAlt: "QCI Certified Clinic 7-Step Class-B Sterilization Protocol trust badge at Goel Dental South Delhi",
    imageContain: true,
    badgeTitle: "Strict Infection Control & Safety",
    detail: [
      "Single-use surgical blades, sterile saline irrigation, and individually pouched ",
      { strong: "Class-B autoclaved surgical kits" },
      " ensure hospital-grade safety for every patient.",
    ],
    linkHref: "/about/sterilization",
    linkLabel: "Explore Our 7-Step Sterilization Protocol",
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Wisdom Tooth Extraction Cost & Recovery FAQs",
    items: [
      {
        question: "1. How much does wisdom tooth extraction cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, surgical wisdom tooth extraction starts at ₹2,500 onwards per tooth. The exact fee depends on whether the wisdom tooth is partially erupted (soft-tissue impaction) or deeply locked in jawbone (bony or horizontal impaction), and whether PRF faster-healing therapy is advised—all confirmed transparently after your in-house OPG X-ray.",
      },
      {
        question: "2. Can my wisdom tooth be extracted on the very same visit?",
        answer:
          "Yes—because Goel Dental has an in-house Digital OPG X-ray machine, you do not need to travel to an outside scan center. Unless severe acute pus/infection requires 2–3 days of antibiotics first, we diagnose and remove your wisdom tooth in the same appointment.",
      },
      {
        question: "3. Is surgical wisdom tooth removal painful, and how do you prevent needle pain?",
        answer:
          "The procedure is performed under effective local anesthesia, so you feel only mild pressure—never sharp pain. To eliminate needle discomfort, we first apply a topical numbing gel on the gum before administering anesthesia slowly and gently.",
      },
      {
        question: "4. Do I need stitches after wisdom tooth surgery, and does stitch removal hurt?",
        answer:
          "Small, fine stitches are often placed after surgical removal to keep food particles out and help the gum heal faster. We use either self-dissolving sutures or quick-release sutures removed after 7 days—a 2-minute, completely painless step that requires no anesthesia.",
      },
      {
        question: "5. How long does recovery take, and how does PRF help after deep extraction?",
        answer:
          "Most patients return to desk work or college within 24 to 48 hours, with mild swelling subsiding in 3 to 4 days. For deep extractions, we recommend our in-house PRF (Platelet-Rich Fibrin) placement—a 100% natural concentrate derived from your own blood that speeds up tissue regeneration, reduces post-op discomfort, and prevents dry socket.",
      },
      {
        question: "6. Does removing an upper wisdom tooth affect eyesight or loosen nearby teeth?",
        answer:
          "No—that is a common myth. Upper wisdom tooth roots sit in the upper jawbone and have zero connection to your optic nerves or eyesight, nor does removing an impacted third molar loosen adjacent teeth; in fact, it protects your healthy second molar from decay and pressure damage.",
      },
    ],
  },
  related: {
    eyebrow: "RELATED TOOTH EXTRACTION CARE",
    heading: "Need Routine Removal for a Fully Visible Tooth?",
    links: [
      {
        badge: "Fully Visible, Loose, or Decayed Tooth?",
        label: "Explore Simple (Non-Surgical) Tooth Extraction",
        href: "/treatments/non-surgical-tooth-extraction",
      },
      {
        badge: "In-House Panoramic Jaw Scan",
        label: "Digital OPG X-Ray & 3D CBCT Diagnostics",
        href: "/about/technology#opg-cbct",
      },
      {
        badge: "Sudden Jaw Swelling or Severe Pain?",
        label: "Same-Day Emergency Dental Care",
        href: "/emergency-dental-care",
      },
      {
        badge: "SAVE YOUR TOOTH WITHOUT EXTRACTIONS",
        label: "Natural Tooth Fillings",
        href: "/treatments/tooth-colored-fillings",
      },
    ],
  },
  finalCta: {
    heading: "Relieve wisdom tooth pain today—diagnosis and surgery under one roof.",
    bookLabel: "Book Appointment",
    note: "Wisdom Tooth Extraction & OPG Checkup",
  },
};

