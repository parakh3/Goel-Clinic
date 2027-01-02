import { GOOGLE_REVIEW_COUNT } from "../clinic";
import type { DedicatedTreatmentSpec } from "@/components/treatments/dedicated-treatment-template";

export const INVISALIGN_SPEC: DedicatedTreatmentSpec = {
  slug: "invisalign-clear-aligners",
  schema: {
    name: "Invisalign® & Clear Aligners in Malviya Nagar, South Delhi",
    description:
      "Wire-free USA-engineered Invisalign® (₹90,000–₹2,50,000) and Indian-made Novoalign (₹80,000–₹1,30,000) clear aligners with 3D digital smile simulation and EMI at Goel Dental Malviya Nagar.",
    procedureType: "Orthodontics & Clear Aligners",
    performers: [
      { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Digital Smile Design" },
      { name: "Dr. Prince Bedi", specialty: "Orthodontics & Dentofacial Orthopedics" },
    ],
  },
  hero: {
    breadcrumbLabel: "Invisalign® & Clear Aligners",
    eyebrow: "FREE 3D DIGITAL SMILE SIMULATION · CERTIFIED INVISALIGN® PROVIDER",
    h1: "Invisalign® & Clear Aligners in Malviya Nagar, South Delhi",
    lead: [
      "Straighten gapped, crowded, or protruding teeth discreetly without metal wires or brackets. At Goel Dental, you preview a ",
      { strong: "3D digital simulation of your future smile" },
      " before starting—choosing between USA-engineered ",
      { strong: "Invisalign®" },
      " and Indian-made ",
      { strong: "Novoalign" },
      " clear aligners, backed by ",
      { strong: "MDS Orthodontic supervision, EMI options" },
      ", and ",
      { strong: "in-house Erkoform 3D Motion retainers" },
      " in Malviya Nagar. Starting at ",
      { strong: "₹80,000 onwards" },
      ".",
    ],
    heroImage: "/images/clinic/invisalign-case.webp",
    heroAlt: "Certified Invisalign provider showing 3D clear aligner simulation at Goel Dental Malviya Nagar",
    heroBadge: "Invisalign® & Novoalign · Starts ₹80,000+ (3D Preview)",
    cta: {
      bookLabel: "Book Free 3D Smile Scan",
      bookEvent: "book_free_3d_smile_scan",
      category: "invisalign_clear_aligners",
      concern: "Aligners/Braces",
      note: "Free 3D Smile Scan — Invisalign / Novoalign",
      whatsappText: "Hi Goel Dental, I would like to book a Free 3D Smile Scan for Invisalign® / Novoalign Clear Aligners in Malviya Nagar.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · CLEAR ALIGNER PRICING IN DELHI",
    question: "How much do Invisalign and clear aligners cost in South Delhi?",
    answer: [
      "At Goel Dental in Malviya Nagar, South Delhi, custom clear aligner treatment costs ",
      { strong: "₹80,000 to ₹1,30,000 for Indian-made Novoalign" },
      " aligners and ",
      { strong: "₹90,000 to ₹2,50,000 for USA-engineered Invisalign®" },
      ", with ",
      { strong: "EMI options available" },
      ". Most cases finish in ",
      { strong: "6 to 18 months" },
      " using 3D digital scanning.",
    ],
  },
  signs: {
    eyebrow: "WIRE-FREE REMOVABLE ORTHODONTICS",
    heading: "Dental Alignment Issues Treated with Invisalign® & Clear Aligners",
    intro: "Using custom-engineered, removable transparent trays, clear aligners gently guide teeth into ideal alignment for both working adults and teenagers:",
    bullets: [
      {
        title: "Front Teeth Gaps (Midline Diastema & Spacing)",
        text: "Closes single or multiple spaces between teeth cleanly without shaving down healthy enamel for veneers.",
      },
      {
        title: "Protruding or Outward-Slanting Front Teeth",
        text: "Gently pulls flared upper or lower front teeth back into a balanced, natural profile.",
      },
      {
        title: "Crowded & Overlapping Teeth",
        text: "Creates space and aligns twisted teeth so brushing and flossing become effortless.",
      },
      {
        title: "Overbite, Underbite & Crossbite",
        text: "Corrects uneven jaw closure that causes premature enamel wear or jaw strain.",
      },
      {
        title: "Orthodontic Relapse After Past Braces",
        text: "Re-aligns teeth that shifted back because old retainers were lost or stopped early.",
      },
    ],
  },
  steps: {
    eyebrow: "PREVIEW YOUR SMILE BEFORE YOU COMMIT",
    heading: "Your Digital Aligner Journey: Preview Your Smile Before You Commit",
    intro: "No messy putty molds and no guesswork—every stage is digitally mapped at our Malviya Nagar center:",
    items: [
      {
        num: "01",
        title: "Complimentary Consultation & Bite Check",
        detail:
          "Our orthodontic team evaluates your tooth alignment, gum health, and jaw bite to recommend whether Novoalign or Invisalign® (Express, Lite, Moderate, or Comprehensive) best suits your case.",
      },
      {
        num: "02",
        title: "In-House 3D Intraoral Scan & Smile Simulation",
        detail:
          "We capture a fast, radiation-free 3D digital scan of your teeth and generate a 3D pre- and post-treatment simulation—letting you see how your teeth will move week by week before approving your plan.",
      },
      {
        num: "03",
        title: "Custom Aligner Fabrication & Delivery",
        detail:
          "Once you approve your digital plan, your series of precision-trimmed, BPA-free aligner trays is custom-manufactured and delivered to our clinic. You wear each set for 20–22 hours daily, switching every 1–2 weeks.",
      },
      {
        num: "04",
        title: "Quick Progress Check-Ins (Every 6–8 Weeks)",
        detail:
          "Unlike metal braces that require monthly wire tightenings and emergency bracket repairs, aligner checkups are brief and spaced 6–8 weeks apart.",
      },
      {
        num: "05",
        title: "Same-Day In-House Retention",
        detail:
          "Once your final tray completes your smile, we fabricate custom clear retainers in-house within 24 hours on our German Erkoform 3D Motion system so your teeth stay permanently aligned.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/tour-consultation.webp",
        alt: "Complimentary orthodontic bite check and aligner consultation at Goel Dental",
        caption: "Bite & Alignment Check",
      },
      {
        step: "Step 02",
        src: "/images/clinic/tour-digital-zone.webp",
        alt: "In-house 3D intraoral optical scanner creating pre and post smile simulation",
        caption: "3D Scan & Smile Simulation",
      },
      {
        step: "Step 03",
        src: "/images/clinic/invisalign-case.webp",
        alt: "Precision-trimmed BPA-free Invisalign and Novoalign aligner trays",
        caption: "Custom Aligner Delivery",
      },
      {
        step: "Step 04",
        src: "/images/clinic/dr-shikha-reception.webp",
        alt: "Quick 6-to-8 week progress review with orthodontic specialist",
        caption: "6–8 Week Check-Ins",
      },
      {
        step: "Step 05",
        src: "/images/clinic/tour-operatories.webp",
        alt: "Same-day in-house German Erkoform clear retainer holding aligned teeth",
        caption: "In-House Erkoform Retention",
      },
    ],
    figures: [
      {
        src: "/images/clinic/tour-digital-zone.webp",
        alt: "In-house 3D intraoral optical scanner and digital smile simulation at Goel Dental South Delhi",
        cta: {
          label: "Understand Digital Smile Design",
          href: "/advanced-dentistry/digital-smile-design",
        },
        caption: [
          { strong: "3D Pre- & Post-Treatment Smile Simulation: " },
          "Preview your tooth movements and timeline digitally on screen before committing.",
        ],
      },
    ],
  },
  pricing: {
    eyebrow: "INVISALIGN® VS. NOVOALIGN · EMI OPTIONS",
    heading: "Invisalign® & Novoalign Clear Aligner Costs in South Delhi",
    intro: "We offer both global and Indian clear aligner systems under one roof so you can choose the right clinical precision and budget for your smile:",
    tables: [
      {
        title: "Clear Aligner Options & Fee Ranges",
        headers: ["Aligner System", "Origin & Material", "Best For", "Typical Duration", "Fee Range (INR)"],
        rows: [
          [
            [{ strong: "Novoalign Clear Aligners" }, " (Value Option)"],
            "Indian-Made medical-grade transparent polymer trays",
            "Mild-to-moderate front teeth gaps, minor crowding & post-braces relapse",
            "6 – 12 Months",
            "₹80,000 – ₹1,30,000",
          ],
          [
            { strong: "Invisalign® Express / Lite" },
            "USA-Engineered SmartTrack® polymer",
            "Minor front-tooth gaps, slight crowding, or touch-up alignment",
            "3 – 7 Months",
            "₹90,000 – ₹1,30,000",
          ],
          [
            [{ strong: "Invisalign® Moderate & Comprehensive" }, " (Global Gold Standard)"],
            "USA-Engineered SmartTrack® polymer with SmartForce® attachments",
            "Moderate-to-complex crowding, protruding teeth, rotations, deep bite & crossbite",
            "8 – 18 Months",
            "₹1,30,000 – ₹2,50,000",
          ],
        ],
      },
    ],
    figure: {
      src: "/images/clinic/invisalign-case.webp",
      alt: "Clinic-supervised Invisalign and Novoalign clear aligner trays at Goel Dental Malviya Nagar",
      caption: [
        { strong: "Clinic-Supervised Aligners vs. Mail-Order / Home Kits: " },
        "Unlike unsupervised at-home brands that rely on DIY impression putty, every Invisalign® and Novoalign case at Goel Dental is planned and monitored in person by MDS Orthodontists & Dr. Shikha Goel with chairside attachments and interproximal enamel polishing when needed for predictable root movement. ",
        { strong: "Clear Aligners vs. Fixed Braces: " },
        "Removable trays mean zero food restrictions, effortless brushing and flossing, and no cheek irritation from metal wires. ",
        { link: { label: "Explore Metallic & Ceramic Braces", href: "/treatments/dental-braces" } },
        ".",
      ],
    },
    banner: {
      eyebrow: "FLEXIBLE EMI & STAGED PAYMENT PLANS",
      heading: "Flexible EMI & Staged Payment Plans Available",
      copy: "Don't let upfront cost delay your smile transformation. Ask our Malviya Nagar front desk about EMI options on leading credit cards and milestone-based payment schedules after your complimentary 3D scan.",
      bookLabel: "Book Free 3D Smile Scan",
      note: "Free 3D Scan & EMI Discussion — Clear Aligners",
      whatsappText: "Hi Goel Dental, I would like to book a Free 3D Smile Scan and check EMI options for Clear Aligners.",
    },
  },
  specialists: {
    eyebrow: " CERTIFIED INVISALIGN® PROVIDER",
    heading: "Meet Your Digital Smile & Orthodontic Care Team in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel Director and Certified Invisalign Provider at Goel Dental Malviya Nagar",
        badge: "DIRECTOR & CERTIFIED INVISALIGN® PROVIDER",
        title: "Dr. Shikha Goel — Director & Certified Invisalign® Provider",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Digital Smile & Aligner Expertise",
        expertise:
          "With 16+ years of clinical experience in South Delhi and international training in Digital Smile Design and Invisalign®, Dr. Shikha Goel collaborates closely with Goel Dental's in-house MDS Orthodontic Specialists (Dr. Prince Bedi, Reg. No. A-17146) to combine facial smile aesthetics with precise digital tooth movement—having designed over 5,000+ confident smiles in Malviya Nagar.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "VERIFIED CLINICAL RESULTS",
    heading: "Real Clear Aligner Smile Transformations at Goel Dental",
    sliders: [
      {
        id: "gd-al01",
        title: "Midline Front Teeth Gap Closure",
        system: "Custom Clear Aligners",
        shadeOrResult: "Wire-Free · 3D Planned",
        summary: "Midline front teeth gap closure using custom clear aligners (shared with written patient consent).",
        beforeImage: "/images/clinic/ba-invisalign-before.webp",
        afterImage: "/images/clinic/ba-invisalign-after.webp",
        beforeLabel: "Before Aligners",
        afterLabel: "After Invisalign®",
        altBefore: "Before Invisalign clear aligners showing front midline gap at Goel Dental South Delhi",
        altAfter: "After Invisalign clear aligners closing midline front gap in Malviya Nagar Delhi",
      },
      {
        id: "gd-al02",
        title: "Outward-Protruding Front Teeth Alignment",
        system: "Invisalign® Clear Aligners",
        shadeOrResult: "Invisalign® · Alignment",
        summary: "Outward-protruding front teeth alignment without braces (shared with written patient consent).",
        beforeImage: "/images/clinic/ba-veneers-before.webp",
        afterImage: "/images/clinic/ba-veneers-after.webp",
        beforeLabel: "Before Alignment",
        afterLabel: "After Aligners",
        altBefore: "Before clear aligners showing protruding front teeth in South Delhi",
        altAfter: "After Invisalign alignment showing retracted balanced smile at Goel Dental",
      },
      {
        id: "gd-al03",
        title: "Generalized Spacing & Arch Symmetry",
        system: "3D-Planned Clear Aligners",
        shadeOrResult: "3D-Planned · Arch Symmetry",
        summary: "Generalized spacing and arch symmetry correction (shared with written patient consent).",
        beforeImage: "/images/clinic/ba-cleaning-before.webp",
        afterImage: "/images/clinic/ba-cleaning-after.webp",
        beforeLabel: "Before Arch Fix",
        afterLabel: "After Aligners",
        altBefore: "Before clear aligner therapy showing arch spacing at Goel Dental",
        altAfter: "After 3D clear aligner therapy showing symmetrical arch alignment",
      },
    ],
    reviewsHeading: "Listen to our Happily Aligned Patients",
    reviews: [
      {
        quote:
          "My son is currently undergoing treatment for teeth alignment with Dr. Shikha Goel, and I couldn't be more satisfied with the care he's receiving. Dr. Shikha Goel is both humble and extremely knowledgeable. Thank you so much for your excellent service.",
        cite: `— Richa Hora, South Delhi (★★★★★) · Verified Google Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Invisalign® & Clear Aligner Cost, Duration & Care FAQs in Delhi",
    items: [
      {
        question: "1. How much do Invisalign and clear aligners cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, Indian-made Novoalign clear aligners cost ₹80,000 to ₹1,30,000, while USA-engineered Invisalign® treatment ranges from ₹90,000 to ₹2,50,000 depending on case complexity and the number of aligner trays needed. Flexible EMI options are available on leading credit cards.",
      },
      {
        question: "2. What is the difference between Invisalign® and Indian-made clear aligners like Novoalign?",
        answer:
          "Both systems use custom 3D-scanned, removable transparent trays supervised in person by our MDS Orthodontic team. Novoalign (₹80,000–₹1,30,000) is an effective, budget-friendly Indian option for straightforward spacing and mild crowding, whereas Invisalign® uses patented SmartTrack® material and SmartForce® attachments engineered for faster, more predictable control over complex tooth rotations and bite corrections.",
      },
      {
        question: "3. Can Invisalign® or clear aligners fix front teeth gaps and protruding teeth?",
        answer:
          "Yes—clear aligners are highly effective for closing midline front teeth gaps, pulling back outward-protruding front teeth, relieving crowding, and correcting overbites, underbites, and crossbites without metal brackets.",
      },
      {
        question: "4. How long does clear aligner treatment take compared to metal braces?",
        answer:
          "Mild spacing or relapse cases often finish in 3 to 7 months, while full-arch alignment typically takes 8 to 18 months—frequently faster than conventional metal braces because digital 3D planning moves specific teeth simultaneously with every tray change.",
      },
      {
        question: "5. Is Invisalign® or Novoalign painful?",
        answer:
          "Clear aligners are far more comfortable than fixed braces because there are no sharp brackets or poking wires. You will feel gentle, temporary tightness for the first 1–2 days after switching to a new aligner set, which signals that your teeth are moving as planned.",
      },
      {
        question: "6. How many hours a day must I wear clear aligners, and can I eat normally?",
        answer:
          "For predictable results on schedule, wear your aligners for 20 to 22 hours every day, removing them only to eat, drink hot/colored beverages, brush, and floss. Because they are removable, you face zero food restrictions.",
      },
      {
        question: "7. Will my teeth shift back after finishing aligners?",
        answer:
          "Just like traditional braces, wearing a retainer after treatment keeps your teeth locked in their new positions. At Goel Dental, we fabricate custom clear retainers in-house within 24 hours on our German Erkoform 3D Motion machine so your smile stays straight for life.",
      },
    ],
  },
  related: {
    eyebrow: "ALL TEETH STRAIGHTENING & RETENTION OPTIONS",
    heading: "Explore All Teeth Straightening & Retention Options at Goel Dental",
    links: [
      {
        badge: "Fixed Bracket Options",
        label: "Metallic, Ceramic & Lingual Dental Braces (₹35,000+)",
        href: "/treatments/dental-braces",
      },
      {
        badge: "Early Alignment for Growing Kids",
        label: "Kids Orthodontics & Jaw Growth Guidance",
        href: "/treatments/kids-orthodontics",
      },
      {
        badge: "Post-Treatment Smile Protection",
        label: "In-House Custom Teeth Retainers (24-Hour Delivery)",
        href: "/treatments/teeth-retainers",
      },
      {
        badge: "Digital Smile Design",
        label: "AI driven Teeth alignment",
        href: "/advanced-dentistry/digital-smile-design",
      },
    ],
  },
  finalCta: {
    heading: "Preview your straightened smile in 3D before starting treatment.",
    bookLabel: "Book Free 3D Smile Scan",
    note: "Free 3D Scan — Invisalign / Novoalign Clear Aligners",
  },
};

export const TEETH_RETAINERS_SPEC: DedicatedTreatmentSpec = {
  slug: "teeth-retainers",
  schema: {
    name: "Custom Teeth Retainers in Malviya Nagar, South Delhi",
    description:
      "Same-day and 24-hour Erkodent Erkoform 3D Motion clear removable retainers (₹3,500/arch, ₹6,500 both jaws), Hawley retainers (₹3,500), and fixed lingual retainers (₹4,000) at Goel Dental.",
    procedureType: "Post-Orthodontic Retention",
    performers: [
      { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Restorative Orthodontics" },
      { name: "Dr. Prince Bedi", specialty: "Orthodontics" },
    ],
  },
  hero: {
    breadcrumbLabel: "Custom Teeth Retainers",
    eyebrow: "GERMAN ERKOFORM 3D MOTION LAB · SAME-DAY / 24-HR DELIVERY",
    h1: "Custom Teeth Retainers in Malviya Nagar, South Delhi",
    lead: [
      "Keep your straightened smile locked in place for life—whether you completed your braces or aligners at Goel Dental or relocated to Delhi after orthodontic treatment in another city. Fabricated ",
      { strong: "in-house on our German ERKODENT® Erkoform-3dmotion" },
      " unit using ",
      { strong: "branded medical-grade clear retainer sheets" },
      ", your custom removable retainer is delivered ",
      { strong: "same day or within 24 hours" },
      ".",
    ],
    heroImage: "/images/clinic/invisalign-case.webp",
    heroAlt: "Custom Erkodent clear orthodontic retainer fabricated in-house at Goel Dental Malviya Nagar",
    heroBadge: "Same-Day / 24-Hr Clear Retainers · ₹3,500 per arch",
    cta: {
      bookLabel: "Book Appointment",
      bookEvent: "book_appointment",
      category: "teeth_retainers",
      concern: "Aligners/Braces",
      note: "Urgent Replacement / Custom Teeth Retainer",
      whatsappText: "Hi Goel Dental, I lost/need a Custom Teeth Retainer made on your Erkoform 3D Motion machine.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · 24-HR IN-HOUSE RETENTION",
    question: "How much does a custom teeth retainer cost in South Delhi, and how fast is it ready?",
    answer: [
      "At Goel Dental in Malviya Nagar, South Delhi, custom clear removable retainers start at ",
      { strong: "₹3,500 per arch" },
      " (₹6,500 for both jaws). Fabricated ",
      { strong: "in-house on our German Erkoform 3D Motion machine" },
      " using branded thermoforming sheets, replacement retainers are ready ",
      { strong: "same day or within 24 hours" },
      ".",
    ],
  },
  signs: {
    eyebrow: "PREVENT TEETH FROM SHIFTING BACK",
    heading: "Signs You Need a Custom Orthodontic Retainer Right Away",
    intro:
      "Teeth naturally carry \"elastic memory\" and begin drifting back toward their original crowded positions within days of stopping retainer wear. Book an immediate fitting if:",
    checklist: {
      heading: "Book a Same-Day Scan Before Relapse Occurs",
      items: [
        "You moved to Delhi after completing Braces or Clear Aligners in another city and need a new retainer without traveling back",
        "You accidentally lost, threw away, or stepped on your current retainer and need an urgent replacement before teeth shift",
        "Your existing clear retainer feels tight, cracked, warped, or discolored from hot water or daily wear",
        "A permanent wire behind your front teeth came loose and you want a comfortable, easy-to-clean clear removable retainer instead",
        "You are finishing active orthodontic treatment and want a spare backup pair to keep your smile aligned permanently",
      ],
    },
  },
  steps: {
    eyebrow: "CHAIRSIDE IN-HOUSE PRECISION · NO LAB COURIERS",
    heading: "Why In-House German Erkoform 3D Motion Retainers Fit Better & Arrive Faster",
    intro:
      "Most clinics outsource retainers to external dental labs—causing 4-to-7-day delays while your teeth slowly shift—or use generic plastic sheets that crack or loosen quickly. At Goel Dental, every retainer is precision-formed chairside in Malviya Nagar:",
    items: [
      {
        num: "01",
        title: "Alignment & Bite Check (10 Mins)",
        detail:
          "Our dental team inspects your current tooth alignment and checks whether any minor relapse has started so your new retainer seats passively and comfortably.",
      },
      {
        num: "02",
        title: "High-Accuracy Arch Impression / Digital Scan (10 Mins)",
        detail:
          "We capture an exact impression or 3D digital model of your upper and/or lower teeth—recording every tooth contour down to the gumline.",
      },
      {
        num: "03",
        title: "In-House Thermoforming on ERKODENT® Erkoform-3dmotion (20 Mins)",
        detail:
          "Using dedicated branded Erkodent sheets (such as Erkodur crystal-clear rigid foils or multi-layer Erkoloc-Pro), our automated Erkoform-3dmotion unit uses touchless infrared heating and controlled vertical forming so the tray hugs every tooth uniformly.",
      },
      {
        num: "04",
        title: "Smooth Gumline Trimming & Chairside Fit Verification (10 Mins)",
        detail:
          "Each retainer is scalloped smoothly along your gumline so it stays virtually invisible, speech-friendly, and comfortable—ready to wear the same day or within 24 hours.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/tour-consultation.webp",
        alt: "Post-braces alignment and bite check before fabricating custom clear retainer",
        caption: "01 · Alignment & Bite Check",
      },
      {
        step: "Step 02",
        src: "/images/clinic/tour-digital-zone.webp",
        alt: "High-accuracy digital scan of upper and lower tooth arches",
        caption: "02 · 3D Arch Scan",
      },
      {
        step: "Step 03",
        src: "/images/clinic/invisalign-case.webp",
        alt: "German Erkodent Erkoform 3D Motion thermoforming unit molding clear retainer",
        caption: "03 · Erkoform 3D Motion Forming",
      },
      {
        step: "Step 04",
        src: "/images/clinic/ba-invisalign-after.webp",
        alt: "Smoothly scalloped invisible Erkodent retainer verified chairside",
        caption: "04 · Gumline Scalloping & Fit",
      },
    ],
  },
  pricing: {
    eyebrow: "CLEAR · HAWLEY · FIXED LINGUAL RETAINERS",
    heading: "Compare Orthodontic Retainer Types & Costs in South Delhi",
    intro: "Transparent single-arch and dual-arch retainer fees with same-day or 24-hour delivery:",
    tables: [
      {
        headers: ["Retainer Option", "Material & Appearance", "Best For", "Turnaround Time", "Estimated Fee"],
        rows: [
          [
            [{ strong: "Clear Removable Retainer" }, " (Erkodur — Most Chosen)"],
            "Crystal-clear, BPA-free branded Erkodent orthodontic sheet fabricated in-house",
            "Discreet all-day or nighttime wear after braces/aligners; out-of-town replacement cases",
            "Same Day / 24 Hours (Made in-house)",
            "₹3,500 per arch (₹6,500 for both jaws)",
          ],
          [
            { strong: "Hawley Wire & Acrylic Retainer" },
            "Custom acrylic palate base with a thin, adjustable stainless steel front wire",
            "Cases needing minor settling adjustments or extra long-term durability",
            "2–3 Working Days",
            "₹3,500 per arch",
          ],
          [
            { strong: "Fixed Bonded Lingual Retainer" },
            "Ultra-thin braided medical wire bonded invisibly behind the front 6 teeth",
            "Patients wanting 24/7 hands-free protection against front-tooth crowding",
            "1 Visit (30 mins)",
            "₹4,000 per arch",
          ],
        ],
      },
    ],
    banner: {
      eyebrow: "URGENT LOST OR BROKEN RETAINER?",
      heading: "Lost Your Retainer After Moving to Delhi?",
      copy: "Don't wait weeks for your old orthodontist—visit our Malviya Nagar clinic for an in-house Erkoform clear retainer fabricated within 24 hours before your teeth shift.",
      bookLabel: "Book Urgent Retainer Visit",
      note: "Urgent 24-Hour Clear Retainer Replacement",
      whatsappText: "Hi Goel Dental, I lost my retainer and need a 24-hour Erkoform clear retainer in Malviya Nagar.",
    },
  },
  specialists: {
    eyebrow: " ORTHODONTIC & IN-HOUSE LAB TEAM",
    heading: "Meet Your Orthodontic & Restorative Care Team in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel Director and Restorative Dental Surgeon at Goel Dental Malviya Nagar",
        badge: "DIRECTOR & RESTORATIVE DENTAL SURGEON",
        title: "Dr. Shikha Goel — Director & Restorative Dental Surgeon",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "In-House Appliance Precision",
        expertise:
          "Over 16+ years in South Delhi, Dr. Shikha Goel oversees Goel Dental's in-house digital and thermoforming laboratory—working alongside our visiting MDS Orthodontic Specialists (Dr. Prince Bedi, Reg. No. A-17146) to ensure every post-braces and post-aligner patient receives precision-molded Erkodent retainers that lock in their final smile alignment without lab delays.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "IN-HOUSE FABRICATION SHOWCASE",
    heading: "Crystal-Clear Comfort Trusted by South Delhi Patients",
    showcase: {
      src: "/images/technology/german-erkodent-erkoform-3d-motion.webp",
      alt: "German Erkodent Erkoform 3D Motion thermoforming unit fabricating ultra-clear custom teeth retainers in South Delhi",
      caption: [
        { strong: "In-House Retainer Showcase: " },
        "Ultra-clear, custom-trimmed Erkodent removable retainer fabricated on Goel Dental's Erkoform 3D Motion system—virtually invisible during conversations and office meetings.",
      ],
    },
    reviews: [
      {
        quote:
          "My son is currently undergoing treatment for teeth alignment with Dr. Shikha Goel, and I couldn't be more satisfied with the care he's receiving. Dr. Shikha Goel is both humble and extremely knowledgeable. Thank you so much for your excellent service.",
        cite: `— Richa Hora, South Delhi (★★★★★) · Verified Google Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Teeth Retainer Cost, Wear Time & Care FAQs in Delhi",
    items: [
      {
        question: "1. How much does a teeth retainer cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, custom clear removable retainers fabricated in-house cost starting ₹3,500 per arch (or ₹6,500 for both upper and lower jaws). Hawley wire retainers start at ₹3,500 per arch, and fixed lingual bonded retainers start at ₹4,000 per arch.",
      },
      {
        question: "2. Can I get a replacement retainer at Goel Dental if my braces were done in another city?",
        answer:
          "Yes—many students and professionals moving to Delhi visit us after losing or breaking their retainers. You do not need your old molds; we take a fresh precision impression or scan of your current teeth and fabricate a new clear retainer in-house within 24 hours.",
      },
      {
        question: "3. Why is an in-house Erkoform 3D Motion retainer better than mail-order or lab retainers?",
        answer:
          "Online impression kits take days to ship back and forth—giving your teeth time to shift—and often produce loose edges. Our in-house ERKODENT® Erkoform-3dmotion machine thermoforms genuine German orthodontic sheets under controlled infrared heat, delivering a tight, uniform, comfortable fit the same day or next day.",
      },
      {
        question: "4. How many hours a day do I need to wear my removable retainer?",
        answer:
          "Immediately after braces or aligners come off, orthodontists typically advise wearing your clear retainer full-time (20–22 hours a day, removing only to eat and brush) for the first 3 to 6 months while jawbone stabilizes, followed by every night while sleeping long-term.",
      },
      {
        question: "5. Which is better: a clear removable retainer or a permanent fixed wire retainer?",
        answer:
          "A clear removable retainer covers the entire arch, keeps back teeth aligned too, and makes brushing and flossing effortless. A fixed bonded wire stays glued behind the front 6 teeth 24/7 so you never forget to wear it, though it requires careful flossing around the wire. Many patients pair a fixed lower wire with a clear upper retainer for maximum security.",
      },
      {
        question: "6. How should I clean and store my clear teeth retainer?",
        answer:
          "Rinse your retainer with cool or lukewarm water every time you remove it, and brush it gently with a soft toothbrush and mild liquid soap (avoid hot water, which warps the plastic, and avoid regular toothpaste, which creates cloudy micro-scratches). Always keep it in its hard protective case—never wrapped in a restaurant napkin!",
      },
    ],
  },
  related: {
    eyebrow: "STRAIGHTENING & RETENTION OPTIONS",
    heading: "Looking to Straighten Crowded or Gapped Teeth Before Retention?",
    links: [
      {
        badge: "Nearly Invisible Teeth Straightening",
        label: "Clear Aligners & Invisalign® in Malviya Nagar",
        href: "/treatments/invisalign-clear-aligners",
      },
      {
        badge: "Comprehensive Braces Options",
        label: "Metallic & Ceramic Tooth-Colored Braces (₹35,000+)",
        href: "/treatments/dental-braces",
      },
      {
        badge: "Grind Your Teeth at Night?",
        label: "In-House Custom Night Guards (Erkoform 3D Motion)",
        href: "/treatments/night-guard",
      },
      {
        badge: "You Are Into Combat Sports",
        label: "Sports Guard",
        href: "/treatments/sports-mouthguard",
      },
    ],
  },
  finalCta: {
    heading: "Protect your straight smile without waiting weeks—fabricated in-house at Goel Dental.",
    bookLabel: "Book Appointment",
    note: "Custom Teeth Retainer Fitting",
  },
};

export const NIGHT_GUARD_SPEC: DedicatedTreatmentSpec = {
  slug: "night-guard",
  schema: {
    name: "Custom Night Guard for Teeth Grinding in Malviya Nagar, South Delhi",
    description:
      "In-house custom Erkodent Erkoform 3D Motion night guards (Soft, Dual-Laminate, Hard Occlusal Splints) starting ₹2,500 onwards crafted within 60 minutes at Goel Dental Malviya Nagar.",
    procedureType: "Occlusal Splint Therapy",
    performers: [
      { name: "Dr. Loveleen Gupta", specialty: "Prosthodontics & Occlusal Rehabilitation" },
      { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" },
    ],
  },
  hero: {
    breadcrumbLabel: "Custom Night Guard",
    eyebrow: "GERMAN ERKODENT® ERKOFORM-3DMOTION · READY WITHIN 60 MINUTES",
    h1: "Custom Night Guard for Teeth Grinding in Malviya Nagar, South Delhi",
    lead: [
      "Protect your natural tooth enamel, jaw joints, and ceramic crowns from unconscious nighttime grinding (bruxism) and clenching. Unlike clinics that outsource generic guards to outside labs, Goel Dental fabricates every night guard ",
      { strong: "in-house on our German ERKODENT® Erkoform-3dmotion machine" },
      " using ",
      { strong: "branded medical-grade sheets" },
      "—customized in multiple thicknesses for mild, moderate, or severe cases starting ",
      { strong: "₹2,500 onwards" },
      ".",
    ],
    heroImage: "/images/clinic/tour-digital-zone.webp",
    heroAlt: "Custom Erkodent night guard fabricated in-house on Erkoform 3D Motion at Goel Dental Malviya Nagar",
    heroBadge: "60-Min In-House Custom Night Guard · From ₹2,500+",
    cta: {
      bookLabel: "Book Appointment",
      bookEvent: "book_appointment",
      category: "night_guard",
      concern: "Veneers/Crowns",
      note: "Custom Night Guard Fitting (Erkoform 3D Motion)",
      whatsappText: "Hi Goel Dental, I grind/clench my teeth and would like a Custom Night Guard made in-house.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · MULTIPLE THICKNESSES IN 60 MINUTES",
    question: "How much does a custom dental night guard cost in South Delhi, and how fast is it made?",
    answer: [
      "At Goel Dental in Malviya Nagar, South Delhi, custom night guards start at ",
      { strong: "₹2,500 onwards" },
      " depending on sheet thickness (",
      { strong: "Soft, Dual-Laminate, or Hard Occlusal Splint" },
      "). Fabricated ",
      { strong: "in-house on our German Erkoform 3D Motion" },
      " machine using branded thermoforming sheets, your guard is delivered within ",
      { strong: "60 minutes" },
      ".",
    ],
  },
  signs: {
    eyebrow: "BRUXISM & RESTORATION PROTECTION",
    heading: "Signs You Need a Night Guard for Teeth Grinding or Clenching",
    intro:
      "Most people grind or clench their teeth during deep sleep without realizing it—generating biting forces up to 3 to 6 times stronger than normal chewing. Book an occlusal checkup if you notice:",
    checklist: {
      heading: "Protect Natural Enamel, Crowns, Veneers & TMJ Joints",
      items: [
        "Waking up with dull morning headaches, temple soreness, or neck and jaw tension",
        "Flattened, worn-down, or chipped biting edges on your front or back teeth",
        "Unexplained sensitivity to cold water caused by micro-cracks and thinned enamel",
        "Clicking, popping, or stiffness in your jaw joint (TMJ) when opening wide or chewing",
        "Recent investment in Dental Crowns, Porcelain Veneers, or Dental Implants that need overnight protection against porcelain chipping",
      ],
    },
  },
  steps: {
    eyebrow: "IN-HOUSE ERKOFORM 3D MOTION FABRICATION VS. OUTSOURCED GUARDS",
    heading: "Why In-House German Erkoform 3D Motion Fabrication Beats Lab & Online Guards",
    intro:
      "Most clinics send impressions to external labs—leaving zero control over sheet quality or bite balance—while store-bought \"boil-and-bite\" guards feel bulky and trigger more clenching. At Goel Dental, every step happens chairside in our Malviya Nagar clinic:",
    items: [
      {
        num: "01",
        title: "Bite & Wear-Pattern Evaluation (10 Mins)",
        detail:
          "Our restorative team checks enamel wear facets, jaw muscle tenderness, and existing crowns or fillings to prescribe the exact sheet thickness and hardness your bite needs.",
      },
      {
        num: "02",
        title: "High-Precision Arch & Bite Recording (10 Mins)",
        detail:
          "We capture an accurate impression/scan of your teeth and record your opposing bite relationship so the guard distributes jaw pressure evenly.",
      },
      {
        num: "03",
        title: "In-House Thermoforming on ERKODENT® Erkoform-3dmotion (20 Mins)",
        detail:
          "Using authentic, BPA-free branded Erkodent sheets (from flexible 1.5 mm foils up to multi-layered 4.0+ mm splints), our automated German Erkoform-3dmotion unit uses touchless infrared heating and vertical pre-stretching to form a guard with uniform thickness—imprinting your opposing bite directly during forming.",
      },
      {
        num: "04",
        title: "Chairside Edge Polishing & Occlusal Fit Check (10 Mins)",
        detail:
          "Edges are smoothly tapered away from your gums and bite contacts are calibrated chairside so you sleep comfortably from night one—without waiting a week for an outside courier.",
      },
    ],
  },
  pricing: {
    eyebrow: "SOFT · DUAL-LAMINATE · HARD OCCLUSAL SPLINTS",
    heading: "Compare Custom Night Guard Thicknesses & Costs in South Delhi",
    intro: "Because mild stress clenching requires a very different appliance from heavy nighttime grinding or TMJ jaw pain, we stock multiple branded sheet thicknesses in-house:",
    tables: [
      {
        headers: ["Night Guard Type & Branded Sheet", "Thickness & Construction", "Best For", "Turnaround Time", "Fee Structure"],
        rows: [
          [
            { strong: "Soft Flexible Night Guard (Erkoflex)" },
            "1.5 mm – 2.0 mm cushioned, flexible medical-grade polymer",
            "Mild teeth clenching, light bruxism & daytime stress habits",
            "Within 60 Minutes (Made in-house)",
            "₹2,500 onwards (by thickness)",
          ],
          [
            [{ strong: "Dual-Laminate Night Guard" }, " (Erkodent Dual-Layer — Most Chosen)"],
            "2.5 mm – 3.5 mm soft comfort inner layer fused to a tough, wear-resistant outer shell",
            "Moderate-to-heavy grinders & protecting Ceramic Crowns, Veneers & Implants",
            "Within 60 Minutes (Made in-house)",
            "From ₹3,500+ (confirmed after checkup)",
          ],
          [
            { strong: "Hard Occlusal / TMJ Splint (Erkodur Rigid)" },
            "2.0 mm – 4.0 mm rigid, bite-calibrated copolyester splint",
            "Severe bruxism, jaw joint (TMJ) clicking/pain & significant enamel wear",
            "Within 60 Minutes (Made in-house)",
            "Custom calibrated fee (from ₹5,000+)",
          ],
        ],
      },
    ],
    banner: {
      eyebrow: "PROTECT CERAMIC CROWNS & VENEERS",
      heading: "Recently Got Ceramic Crowns, Veneers, or Implants?",
      copy: "A custom dual-laminate night guard is the simplest protection against accidental porcelain chipping while you sleep.",
      bookLabel: "Book Night Guard Fitting",
      note: "Custom Dual-Laminate Night Guard Fitting",
      whatsappText: "Hi Goel Dental, I want to book a Custom Night Guard fitting on your Erkoform 3D Motion machine.",
    },
  },
  specialists: {
    eyebrow: " PROSTHODONTICS & OCCLUSAL SPECIALIST",
    heading: "Meet Your Restorative & Occlusal Care Specialist in Malviya Nagar",
    cards: [
      {
        initials: "LG",
        name: "Dr. Loveleen Gupta",
        image: "/images/clinic/dr-loveleen-gupta.webp",
        imageAlt: "Dr. Loveleen Gupta Prosthodontist and Full-Mouth Rehabilitation Specialist at Goel Dental Malviya Nagar",
        badge: "IN-HOUSE FULL-TIME · PROSTHODONTIST",
        title: "Dr. Loveleen Gupta — In-House Prosthodontist & Occlusal Specialist",
        qualifications: "BDS, MDS (Prosthodontics & Crown/Bridge) · 10+ Years Experience",
        expertiseTitle: "Occlusal & Enamel Preservation Expertise",
        expertise:
          "Over 10+ years in South Delhi, Dr. Loveleen Gupta has specialized in treating bruxism-induced enamel fractures, cracked teeth, and worn crowns. Working with Goel Dental's in-house ERKODENT® Erkoform-3dmotion thermoforming suite and genuine branded sheets, she personally selects the ideal guard thickness and calibrates bite contacts chairside—stopping tooth wear early before it leads to root canals or full-mouth reconstructions.",
        profileHref: "/about/team#dr-loveleen-gupta",
        profileLabel: "Know more about Dr. Loveleen Gupta",
      },
    ],
  },
  results: {
    eyebrow: "CUSTOM NIGHT GUARD SHOWCASE",
    heading: "Precision Fit & Comfort Trusted by South Delhi Patients",
    showcase: {
      src: "/images/clinic/tour-consultation.webp",
      alt: "Custom Dual-Laminate Erkodent Night Guard precision-trimmed on Erkoform 3D Motion",
      caption: [
        "Custom Dual-Laminate Erkodent Night Guard formed on our Erkoform 3D Motion unit—precision-trimmed to hug the teeth securely without irritating the gums or gagging.",
      ],
    },
    reviews: [
      {
        quote:
          "State of art center with readily available diagnostics, experts and implants, trained and courteous staff make it a seamless, hassle free and excellent experience supplemented with the expertise and thoroughness of Dr Shikha Bansal Goel. Overall excellent management and client experience.",
        cite: `— Anubhav Srivastava, South Delhi (★★★★★) · Verified Google Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Custom Night Guard & Teeth Grinding FAQs in Delhi",
    items: [
      {
        question: "1. How much does a custom night guard cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, custom-fabricated night guards start at ₹2,500 onwards for flexible soft guards, scaling according to dual-laminate and rigid TMJ occlusal splint thicknesses depending on the branded sheet thickness prescribed for your grinding severity.",
      },
      {
        question: "2. Why is an in-house Erkoform 3D Motion night guard better than a lab-made or online guard?",
        answer:
          "Online \"boil-and-bite\" guards are bulky, uneven in thickness, and can actually trigger more jaw clenching. Meanwhile, clinics that outsource to external labs cannot control sheet brand or thickness. Our in-house ERKODENT® Erkoform-3dmotion machine uses touchless infrared heating and genuine German thermoforming sheets to create a slim, uniform, bite-imprinted guard right inside our clinic.",
      },
      {
        question: "3. Should a night guard be worn on the upper teeth or lower teeth?",
        answer:
          "In most cases, an upper night guard is preferred because it feels more natural, leaves full space for your tongue to rest comfortably, and stays securely in place during sleep. However, if you have specific dental restorations or bite alignment needs on your lower arch, Dr. Loveleen Gupta may recommend a custom lower guard instead.",
      },
      {
        question: "4. Which thickness of night guard do I need: Soft, Dual-Laminate, or Hard?",
        answer:
          "Light clenchers do best with a 1.5–2.0 mm soft guard for easy adaptation. Moderate-to-heavy grinders—and patients with zirconia/ceramic crowns, veneers, or implants—benefit most from a dual-laminate guard (soft inside for comfort, hard outside to resist wear). Severe grinders with TMJ jaw pain require a rigid bite-calibrated splint.",
      },
      {
        question: "5. How fast is my night guard ready, and is it easy to sleep with?",
        answer:
          "Because everything is fabricated in-house without external lab couriers, your guard is ready within 60 minutes. Most patients adapt completely within 1 to 3 nights, thanks to its slim, custom-trimmed profile that avoids touching the gums or palate.",
      },
      {
        question: "6. Will a night guard stop me from grinding, or just protect my teeth?",
        answer:
          "A custom night guard acts as a shock-absorbing cushion between your upper and lower teeth—preventing enamel wear, protecting crowns and fillings from cracking, and relaxing overworked jaw muscles so you wake up free of morning headaches.",
      },
      {
        question: "7. How long does a custom night guard last, and how should I clean it?",
        answer:
          "With daily care, a branded Erkodent night guard typically lasts 1.5 to 3+ years depending on grinding intensity. Rinse it under cool running water every morning, clean gently with a soft toothbrush and mild liquid soap (never hot water or abrasive toothpaste, which can warp or scratch it), and store it in its ventilated protective case.",
      },
    ],
  },
  related: {
    eyebrow: "ALREADY EXPERIENCING WORN OR CRACKED TEETH?",
    heading: "Already Experiencing Worn, Chipped, or Cracked Teeth from Grinding?",
    links: [
      {
        badge: "Restore Chipped Enamel Conservatively",
        label: "Tooth-Colored Composite Fillings in Malviya Nagar",
        href: "/treatments/tooth-colored-fillings",
      },
      {
        badge: "Protect Severely Worn or Cracked Molars",
        label: "Dental Crowns & Tooth Caps (Same-Day CEREC Emax)",
        href: "/treatments/dental-crowns",
      },
      {
        badge: "Deep Nerve Pain from a Cracked Tooth?",
        label: "Root Canal Treatment in Malviya Nagar",
        href: "/treatments/root-canal-treatment",
      },
      {
        badge: "Hold Your Newly Aligned Teeth in Place",
        label: "Same Day Removable Retainer",
        href: "/treatments/teeth-retainers",
      },
    ],
  },
  finalCta: {
    heading: "Protect your teeth and wake up free from jaw tension—fabricated in-house at Goel Dental.",
    bookLabel: "Book Appointment",
    note: "Custom Night Guard Evaluation & Fitting",
  },
};

export const TEETH_CLEANING_SPEC: DedicatedTreatmentSpec = {
  slug: "teeth-cleaning-scaling",
  schema: {
    name: "Teeth Cleaning and Scaling in Malviya Nagar, South Delhi",
    description:
      "Ultrasonic scaling and enamel polishing in Malviya Nagar, South Delhi starting at ₹1,800 (10% Off 1 Person / 15% Off 2 People), deep gum scaling ₹1,500/quadrant.",
    procedureType: "Preventive Periodontal Hygiene",
    performers: [{ name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Preventive Care" }],
  },
  hero: {
    breadcrumbLabel: "Teeth Cleaning & Scaling",
    eyebrow: "PIEZO ULTRASONIC SCALING & POLISHING",
    h1: "Teeth Cleaning and Scaling in Malviya Nagar, South Delhi",
    lead: [
      "Remove stubborn plaque, hardened tartar, and surface stains in a single ",
      { strong: "30-to-40-minute visit" },
      " with modern ultrasonic scaling and enamel polishing. Performed by specialist dentists at our Main Shivalik Road clinic—starting at ",
      { strong: "₹1,800" },
      ".",
    ],
    heroImage: "/images/clinic/scaling-polishing.webp",
    heroAlt: "Piezo ultrasonic teeth scaling and polishing treatment at Goel Dental Malviya Nagar South Delhi",
    heroBadge: "Ultrasonic Scaling & Polishing · Starts ₹1,800 (Up to 15% Off)",
    cta: {
      bookLabel: "Book Appointment",
      bookEvent: "book_appointment",
      category: "teeth_cleaning_scaling",
      concern: "Cleaning/GBT",
      note: "Ultrasonic Teeth Cleaning & Scaling",
      whatsappText: "Hi Goel Dental, I would like to book Teeth Cleaning & Scaling (10% Off 1 / 15% Off 2).",
      checkOfferLabel: "Check Offer (10%–15% Off)",
      checkOfferMode: "scaling",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · 2027 SCALING & POLISHING FEES",
    question: "What is professional teeth cleaning and scaling, and how much does it cost in Delhi?",
    answer: [
      "Professional teeth cleaning (scaling and polishing) removes hardened tartar, bacterial plaque, and surface stains using gentle ultrasonic vibrations and prophylactic polishing. At Goel Dental in Malviya Nagar, South Delhi, treatment is completed in ",
      { strong: "one 30–40 minute visit, costing ₹1,800 to ₹2,500 per person" },
      ".",
    ],
  },
  signs: {
    eyebrow: "STOP BLEEDING GUMS & TARTAR BUILDUP",
    heading: "Signs You Need Professional Teeth Cleaning & Tartar Removal",
    intro:
      "Even with thorough twice-daily brushing and flossing, mineral deposits harden into calculus (tartar) behind your lower front teeth and along the gumline. Book a professional cleaning if you notice:",
    checklist: {
      heading: "Common Indicators for Ultrasonic Scaling & Polishing",
      items: [
        [{ strong: "Bleeding gums while brushing or flossing" }, " caused by plaque buildup irritating the gumline"],
        [{ strong: "Persistent bad breath (halitosis)" }, " that returns shortly after brushing or using mouthwash"],
        [{ strong: "Yellow or brown tartar crusts" }, " visible along the back of your lower teeth or between gaps"],
        [{ strong: "Surface stains from tea, coffee, or smoking" }, " that regular toothpaste cannot polish away"],
        [{ strong: "Puffy, tender, or receding gums" }, " requiring gentle subgingival (deep) cleaning to prevent tooth loosening"],
      ],
    },
  },
  steps: {
    eyebrow: "WATER-COOLED PIEZO ULTRASONIC TECHNOLOGY",
    heading: "Step-by-Step Ultrasonic Scaling & Polishing Procedure",
    intro: [
      "Your appointment is designed for comfort and enamel safety, using modern ",
      { link: { label: "in-house ultrasonic dental technology", href: "/about/technology" } },
      " rather than harsh manual scraping:",
    ],
    items: [
      {
        num: "01",
        title: "Oral & Gum Health Assessment (5 Mins)",
        detail: "Your dentist checks your teeth and gumline to identify calcified tartar deposits, staining, and any early signs of gum inflammation.",
      },
      {
        num: "02",
        title: "Piezo Ultrasonic Scaling (20 Mins)",
        detail:
          "High-frequency, water-cooled ultrasonic micro-vibrations gently break apart hardened tartar above and along the gumline without scratching healthy tooth enamel.",
      },
      {
        num: "03",
        title: "Prophylactic Enamel Polishing (10 Mins)",
        detail: "A smooth, low-abrasion polishing paste is applied using a soft rotating cup to buff away tea/coffee stains and leave enamel slick so new plaque cannot easily stick.",
      },
      {
        num: "04",
        title: "Preventive Home-Care Plan (5 Mins)",
        detail: "You receive personalized brushing, flossing, and 6-month preventive recall guidance before leaving.",
      },
    ],
  },
  pricing: {
    eyebrow: "TRANSPARENT 2027 HYGIENE FEES · SOLO & DUO PRIVILEGE",
    heading: "Compare Teeth Cleaning Options & Costs in South Delhi",
    intro: "Compare routine ultrasonic scaling & polishing with deep periodontal cleaning and root planing:",
    tables: [
      {
        headers: ["Treatment Option", "Best For", "Visits / Duration", "Estimated Fee"],
        rows: [
          [
            { strong: "Routine Ultrasonic Scaling & Polishing" },
            "6-month preventive hygiene, mild-to-moderate tartar & surface stains",
            "1 Visit (30–40 mins)",
            "₹1,800 – ₹2,500",
          ],
          [
            { strong: "Deep Gum Cleaning (Subgingival Scaling)" },
            "Bleeding gums, gum inflammation & heavy tartar below the gumline",
            "1–2 Visits (45 mins each)",
            "Approx. ₹1,500 per quadrant",
          ],
          [
            { strong: "Root Planing" },
            "Deep periodontal pockets & smoothing infected tooth root surfaces",
            "1–2 Visits",
            "Approx. ₹800 per tooth",
          ],
        ],
      },
    ],
    banner: {
      eyebrow: "SPECIAL ONLINE HYGIENE OFFER",
      heading: "Special Online Hygiene Offer Available Today",
      copy: "Planning a solo hygiene visit or booking together with your partner or family member? Enter your name and mobile number to unlock an instant 10% off for 1 person or 15% off for 2 people on ultrasonic scaling and polishing.",
      bookLabel: "Book Appointment",
      note: "Scaling & Polishing",
      whatsappText: "Hi Goel Dental, I want to unlock the Scaling & Polishing Offer (10% Off 1 / 15% Off 2).",
      checkOfferLabel: "Check Offer (10%–15% Off)",
      checkOfferMode: "scaling",
    },
  },
  specialists: {
    eyebrow: " PREVENTIVE & COSMETIC DENTIST",
    heading: "Meet Your Lead Dentist in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel MDS Director and Cosmetic Preventive Dentist at Goel Dental Malviya Nagar",
        badge: "DIRECTOR · ENDODONTIST & COSMETIC DENTIST",
        title: "Dr. Shikha Goel — Director, Endodontist & Cosmetic Dentist",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Experience",
        expertise:
          "16+ years in South Delhi; specializing in minimally invasive preventive, restorative, and laser-assisted dentistry at Goel Dental, Malviya Nagar.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "VERIFIED HYGIENE TRANSFORMATIONS",
    heading: "Real Tartar & Stain Removal Results at Goel Dental",
    sliders: [
      {
        id: "gd-sc01",
        title: "Lower Anterior Calculus & Coffee/Tea Stain Removal",
        system: "Piezo Ultrasonic Scaling & Polishing",
        shadeOrResult: "Single Visit · 35 Mins",
        summary:
          "Lower anterior calculus and tea/coffee stain removal after a single 35-minute Ultrasonic Scaling & Polishing session (shared with written patient consent).",
        beforeImage: "/images/clinic/ba-cleaning-before.webp",
        afterImage: "/images/clinic/ba-cleaning-after.webp",
        beforeLabel: "Before Scaling",
        afterLabel: "After Polishing",
        altBefore: "Before ultrasonic teeth scaling showing tartar and tea stains at Goel Dental Delhi",
        altAfter: "After ultrasonic teeth scaling and polishing showing clean enamel in Malviya Nagar",
      },
    ],
    reviews: [
      {
        quote:
          "Clean clinic, clear written fees before starting, and genuinely gentle care. My cleaning removed stubborn coffee stains without any sensitivity.",
        cite: `— Ananya Verma, Saket, New Delhi (★★★★★) · Verified Google Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Teeth Cleaning & Scaling Cost FAQs in Delhi",
    items: [
      {
        question: "1. How much does teeth scaling and polishing cost in Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, routine ultrasonic teeth scaling and polishing costs between ₹1,800 and ₹2,500 per person, depending on tartar buildup and staining. Booking for two people automatically includes a 15% discount (click Check Offer to unlock up to 15% off).",
        answerRich: [
          "At Goel Dental in Malviya Nagar, routine ultrasonic teeth scaling and polishing costs between ₹1,800 and ₹2,500 per person, depending on tartar buildup and staining. Booking for two people automatically includes a 15% discount (click ",
          { modalOffer: { label: "Check Offer", mode: "scaling" } },
          " to unlock up to 15% off).",
        ],
      },
      {
        question: "2. What is the cost of deep cleaning and root planing in Delhi?",
        answer:
          "When tartar extends deep beneath the gums, specialized deep gum cleaning costs approximately ₹1,500 per quadrant, while targeted root planing to smooth infected root surfaces costs approximately ₹800 per tooth.",
      },
      {
        question: "3. Does professional teeth scaling weaken teeth or create gaps?",
        answer:
          "No—ultrasonic scaling uses gentle water-cooled vibrations that remove hardened tartar without scratching healthy enamel. Any small spaces felt afterward were previously filled with swollen gums and calcified tartar; once the deposits are cleared, healthy gum tissue tightens naturally around the teeth.",
      },
      {
        question: "4. Is teeth polishing necessary after ultrasonic scaling?",
        answer:
          "Yes—scaling removes hardened tartar deposits, leaving microscopic roughness on the tooth surface. Polishing immediately afterward smoothens the enamel, removes lingering surface stains from tea or coffee, and slows down future plaque accumulation.",
      },
      {
        question: "5. Can teeth cleaning remove yellow stains, or do I need teeth whitening?",
        answer:
          "Scaling and polishing effectively removes external yellow or brown stains caused by tea, coffee, turmeric, and tobacco. However, if your teeth have deep internal discoloration and you want them several shades brighter, pairing your cleaning with professional in-office teeth whitening delivers the best aesthetic result.",
      },
      {
        question: "6. How often should I get professional teeth cleaning (dant safai) done?",
        answer:
          "Most patients benefit from professional dental scaling and polishing once every 6 months to prevent gum inflammation (gingivitis) and cavities. If you have braces, diabetes, a history of bleeding gums, or heavy tea/coffee intake, your dentist may recommend a hygiene visit every 3 to 4 months.",
      },
    ],
  },
  related: {
    eyebrow: "SENSITIVE TEETH, BRACES, VENEERS OR IMPLANTS?",
    heading: "Looking for an Ultra-Gentle Cleaning Option?",
    intro: "You may also like to know about our advanced, warm-water airflow cleaning method:",
    links: [
      {
        badge: "Warm-Water Swiss Biofilm Care",
        label: "Explore EMS Guided Biofilm Therapy (GBT) at Goel Dental",
        href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
      },
      {
        badge: "Want Brighter Natural Enamel Shades?",
        label: "In-Office Teeth Whitening (Pola / Dash / Philips Zoom!)",
        href: "/treatments/teeth-whitening",
      },
    ],
  },
  finalCta: {
    heading: "Ready for a cleaner, healthier smile?",
    bookLabel: "Book Appointment",
    note: "Ultrasonic Scaling & Polishing",
    checkOfferLabel: "Check Offer (10%–15% Off)",
    checkOfferMode: "scaling",
  },
};

export const TOOTH_COLORED_FILLINGS_SPEC: DedicatedTreatmentSpec = {
  slug: "tooth-colored-fillings",
  schema: {
    name: "Tooth-Colored Fillings in Malviya Nagar, South Delhi",
    description:
      "Minimally invasive 3M and Dentsply nano-hybrid composite & fluoride GIC cavity fillings by MDS specialist Dr. Shikha Goel in Malviya Nagar, South Delhi starting ₹1,200 onwards.",
    procedureType: "Conservative Restorative Dentistry",
    performers: [{ name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" }],
  },
  hero: {
    breadcrumbLabel: "Tooth-Colored Fillings",
    eyebrow: "MERCURY-FREE 3M™ & DENTSPLY COMPOSITE · 30–45 MINS",
    h1: "Tooth-Colored Fillings in Malviya Nagar, South Delhi",
    lead: [
      "Restore decayed, chipped, or gapped teeth in a single ",
      { strong: "30-to-45-minute visit" },
      " using natural-shade ",
      { strong: "3M™ and Dentsply" },
      " composite resins. Performed under magnification by ",
      { strong: "Dr. Shikha Goel (MDS Conservative Dentistry)" },
      " at our Main Shivalik Road clinic—starting at ",
      { strong: "₹1,200 onwards" },
      ".",
    ],
    heroImage: "/images/clinic/tour-operatories.webp",
    heroAlt: "3M and Dentsply tooth-colored composite filling procedure at Goel Dental Malviya Nagar South Delhi",
    heroBadge: "3M™ & Dentsply Composite Fillings · Starts ₹1,200+",
    cta: {
      bookLabel: "Book Appointment",
      bookEvent: "book_appointment",
      category: "tooth_colored_fillings",
      concern: "Tooth Pain",
      note: "Tooth-Colored Filling Consultation",
      whatsappText: "Hi Goel Dental, I would like to book an appointment for a Tooth-Colored Filling (starting ₹1,200+) in Malviya Nagar.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · INVISIBLE CAVITY & CHIP REPAIR",
    question: "What are tooth-colored fillings, and how much does a cavity filling cost in Delhi?",
    answer: [
      "Tooth-colored fillings use durable, shade-matched composite resin or fluoride-releasing glass ionomer (GIC) to repair decayed, cracked, or chipped teeth without visible metal. At Goel Dental in Malviya Nagar, South Delhi, fillings are completed by MDS specialists in ",
      { strong: "one 30–45 minute visit, starting at ₹1,200 per tooth" },
      ".",
    ],
  },
  signs: {
    eyebrow: "HALT EARLY DECAY BEFORE ROOT CANAL IS NEEDED",
    heading: "Signs You Need a Cavity or Cosmetic Tooth Filling",
    intro:
      "Early decay and enamel wear often start silently before turning into a deep toothache requiring a root canal. Book a restorative checkup if you notice:",
    checklist: {
      heading: "Early Warning Signs to Fill a Cavity",
      items: [
        [{ strong: "Sensitivity to cold water, sweets, or hot tea" }, " lingering on a specific tooth"],
        [{ strong: "Visible dark spots, pits, or a small hole" }, " on the chewing surface of your molars"],
        [{ strong: "White chalky lines or hairline enamel cracks" }, " indicating early demineralization"],
        [{ strong: "Chipped edges or small gaps between front teeth" }, " affecting your smile confidence"],
        [{ strong: "Old, cracked, or dark silver (amalgam) fillings" }, " leaking at the edges or showing when you laugh"],
      ],
    },
  },
  steps: {
    eyebrow: "MINIMALLY INVASIVE BIOMIMETIC RESTORATION",
    heading: "Step-by-Step Minimally Invasive Tooth Filling Procedure",
    intro: "Unlike traditional drilling that removes healthy tooth structure, our conservative approach preserves maximum natural enamel:",
    items: [
      {
        num: "01",
        title: "Digital Check & Shade Matching (5 Mins)",
        detail:
          "Using an intraoral camera (and digital RVG X-ray if decay is deep), your specialist checks cavity depth and selects a 3M™ or Dentsply resin shade that blends invisibly with your natural enamel.",
      },
      {
        num: "02",
        title: "Gentle Decay Removal & Isolation (15 Mins)",
        detail:
          "Under dental magnification, only the softened decayed tissue is removed while isolating the tooth from moisture so the bond stays watertight.",
      },
      {
        num: "03",
        title: "Layered Composite Bonding & LED Curing (15 Mins)",
        detail:
          "Tooth-colored resin is placed in thin, sculpted layers and hardened within seconds using a high-intensity LED curing light for high chewing strength.",
      },
      {
        num: "04",
        title: "Bite Alignment & High-Gloss Polishing (5 Mins)",
        detail:
          "Your bite is checked with articulating paper and polished smooth so the restored tooth feels completely natural immediately.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 1",
        src: "/images/clinic/tour-digital-zone.webp",
        alt: "Digital check and tooth shade matching at Goel Dental Malviya Nagar",
        caption: "Digital Check & Shade Match",
      },
      {
        step: "Step 2",
        src: "/images/clinic/microscope.webp",
        alt: "Dental magnification microscope for gentle decay removal at Goel Dental",
        caption: "Gentle Decay Removal",
      },
      {
        step: "Step 3",
        src: "/images/clinic/tour-operatories.webp",
        alt: "Clinical operatory for layered composite bonding and LED curing in South Delhi",
        caption: "Composite Bonding & LED Cure",
      },
      {
        step: "Step 4",
        src: "/images/clinic/dr-shikha-reception.webp",
        alt: "Bite alignment check and final composite polishing with specialist dentist",
        caption: "Bite Check & Gloss Polish",
      },
    ],
  },
  pricing: {
    eyebrow: "CHOOSE THE RIGHT BIOCOMPATIBLE MATERIAL",
    heading: "Compare Tooth Filling Types & Costs in South Delhi",
    intro: "Review transparent material options for adult cavities, gumline wear, and extensive molar damage:",
    tables: [
      {
        headers: ["Filling Material / Option", "Best For", "Key Clinical Benefit", "Visits / Duration", "Fee Range"],
        rows: [
          [
            { strong: "Fluoride-Releasing GIC (Glass Ionomer Cement)" },
            "Gumline cavities, root surfaces & Kids Tooth Fillings",
            "Releases protective fluoride to prevent recurrent decay",
            "1 Visit (25–30 mins)",
            "₹1,200 onwards",
          ],
          [
            { strong: "3M™ / Dentsply Nano-Hybrid Composite Resin" },
            "Front teeth, molars, chipped edges & small gap closures",
            "Exact natural tooth shade match; strong, mercury-free chemical bond",
            "1 Visit (30–45 mins)",
            "₹1,200 onwards (based on cavity depth & surfaces)",
          ],
          [
            [{ strong: "Indirect Ceramic / Porcelain Inlays & Onlays" }, " (", { link: { label: "CEREC Emax", href: "/treatments/inlays-and-onlays" } }, ")"],
            "Extensive molar cavities where standard direct fillings may fracture",
            "Lab-calibrated/CEREC precision ceramic with maximum chewing durability",
            "1 Visit",
            "Custom quote after digital scan",
          ],
        ],
      },
    ],
    banner: {
      eyebrow: "CHAIRSIDE INTRAORAL CAMERA PREVIEW",
      heading: "Not sure which filling material your tooth needs?",
      copy: "Your dentist will show you the exact cavity on our chairside screen and confirm the final written cost before starting treatment.",
      bookLabel: "Book Clinical Checkup",
      note: "Cavity Evaluation & Tooth-Colored Filling",
      whatsappText: "Hi Goel Dental, I would like a checkup for a cavity / Tooth-Colored Filling in Malviya Nagar.",
    },
  },
  specialists: {
    eyebrow: " CONSERVATIVE & ENDODONTIC SPECIALIST",
    heading: "Meet Your Restorative & Endodontic Specialist in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel MDS Director Endodontist and Conservative Dentist at Goel Dental Malviya Nagar",
        badge: "DIRECTOR · ENDODONTIST & COSMETIC DENTIST",
        title: "Dr. Shikha Goel — Director, Endodontist & Cosmetic Dentist",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Experience",
        expertise:
          "16+ years in South Delhi; specializing in minimally invasive tooth-colored restorations, cosmetic composite bonding, and microscopic root canal treatments at Goel Dental, Malviya Nagar.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "VERIFIED RESTORATIVE RESULTS",
    heading: "Real Cavity & Cosmetic Bonding Results at Goel Dental",
    sliders: [
      {
        id: "gd-fl01",
        title: "Molar Restoration & Front Chipped Edge Bonding",
        system: "3M™ / Dentsply Nano-Hybrid Composite Resin",
        shadeOrResult: "Single Visit · 40 Mins",
        summary:
          "Molar cavity restoration and front-tooth chipped edge bonding using shade-matched 3M™ composite resin in a single 40-minute visit (shared with written patient consent).",
        beforeImage: "/images/clinic/ba-veneers-before.webp",
        afterImage: "/images/clinic/ba-veneers-after.webp",
        beforeLabel: "Before Filling",
        afterLabel: "After Composite",
        altBefore: "Before 3M composite tooth filling showing cavity and chipped edge at Goel Dental",
        altAfter: "After tooth-colored 3M composite restoration blending with natural enamel in South Delhi",
      },
    ],
    reviews: [
      {
        quote:
          "Clean clinic, clear written fees before starting, and genuinely gentle care. My restorations feel completely natural when chewing and invisible when smiling.",
        cite: `— Ananya Verma, Saket, New Delhi (★★★★★) · Verified Google Patient Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED ANSWERS",
    heading: "Tooth Filling Cost & Material FAQs in Delhi",
    items: [
      {
        question: "1. How much does a tooth-colored filling cost in South Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, tooth-colored fillings start at ₹1,200 onwards per tooth. The final cost depends on the filling material chosen (3M™ / Dentsply composite resin vs. fluoride-releasing GIC) and how many tooth surfaces are affected by decay.",
      },
      {
        question: "2. Which tooth filling is best: Composite resin, Fluoride (GIC), or Ceramic Inlays?",
        answer:
          "For most adult front and back teeth, 3M™ or Dentsply composite resin delivers the best blend of natural aesthetics and high chewing strength. Fluoride-releasing GIC is ideal for root surfaces and children's tooth fillings, while custom ceramic inlays and onlays protect large molar cavities.",
      },
      {
        question: "3. Can old black or silver (chandi/masala) fillings be replaced with white fillings?",
        answer:
          "Yes—many patients visit us to replace dark, corroded silver amalgam fillings with mercury-free, tooth-colored composite resin. Your dentist safely removes the old metal filling, checks for any hidden decay underneath, and bonds a natural-shade restoration in one visit.",
      },
      {
        question: "4. How long do composite tooth fillings last on back molar teeth?",
        answer:
          "Modern nano-hybrid composite fillings from 3M™ and Dentsply typically last 7 to 10+ years on chewing molars when placed under proper moisture isolation and maintained with routine 6-month dental checkups.",
      },
      {
        question: "5. Can composite fillings fix small gaps between front teeth or white cracks?",
        answer:
          "Yes—cosmetic composite bonding can seamlessly close small front-tooth gaps (diastema), repair chipped edges, and mask white enamel spots or hairline cracks in a single visit without grinding down healthy teeth for crowns.",
      },
      {
        question: "6. Can I eat and drink right after getting a tooth-colored filling?",
        answer:
          "Yes—because composite resin is instantly hardened with a specialized LED curing light before you leave the chair, you can drink water and eat soft-to-normal foods right away (unless local anesthesia was used for a deep cavity, in which case wait 1–2 hours until numbness wears off).",
      },
    ],
  },
  related: {
    eyebrow: "RELATED RESTORATIVE & PEDIATRIC CARE",
    heading: "Explore Related Restorative Treatments at Goel Dental",
    links: [
      {
        badge: "Large Molar Cavity or Fractured Cusp?",
        label: "Dental Inlays and Onlays (CEREC Emax, 7-Yr Warranty)",
        href: "/treatments/inlays-and-onlays",
      },
      {
        badge: "Looking for Gentle Cavity Care for Your Child?",
        label: "Kids Tooth Fillings & Sealants in Malviya Nagar",
        href: "/treatments/kids-fillings",
      },
      {
        badge: "Single-Visit Front Gaps & Chipped Edges",
        label: "Cosmetic Dental Bonding (₹2,500/tooth)",
        href: "/treatments/dental-bonding",
      },
      {
        badge: "DEEP CAVITY REQUIRING PRECISION",
        label: "Microscopic Tooth Fillings (25× Magnification)",
        href: "/advanced-dentistry/microscopic-tooth-fillings",
      },
    ],
  },
  finalCta: {
    heading: "Ready to restore your tooth comfortably?",
    bookLabel: "Book Appointment",
    note: "Tooth-Colored Composite Filling",
  },
};

