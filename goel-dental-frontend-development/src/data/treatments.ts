export type TreatmentKind = "treatment" | "advanced";

export interface InternalCrossLink {
  label: string;
  description: string;
  href: string;
}

export interface TreatmentItem {
  slug: string;
  kind: TreatmentKind;
  group: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  priceLabel: string;
  duration: string;
  specialistSlug: string;
  overview: string[];
  highlights: string[];
  procedure: { step: string; title: string; detail: string }[];
  benefits: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  internalLinks: InternalCrossLink[];
  hasComboOffer?: boolean;
  comboOfferSummary?: string;
}

export const STANDARD_TREATMENTS: TreatmentItem[] = [
  {
    slug: "made-in-india-aligners",
    kind: "treatment",
    group: "Orthodontics",
    title: "Made in India Clear Aligners in Malviya Nagar, South Delhi",
    shortTitle: "Made in India Aligners",
    eyebrow: "ACCESSIBLE INVISIBLE ORTHODONTICS",
    summary: "Custom-designed Indian clear aligners planned from your 3D intraoral scan by our MDS orthodontists at a lower investment than imported aligners.",
    heroImage: "/images/clinic/invisalign-case.webp",
    heroAlt: "Custom clear aligner therapy at Goel Dental Malviya Nagar",
    priceLabel: "₹80,000 onward",
    duration: "6 – 14 Months Avg.",
    specialistSlug: "dr-prince-bedi",
    overview: [
      "Made-in-India clear aligners provide a discreet, removable alternative to fixed metal or ceramic braces for mild-to-moderate crowding, spacing, and orthodontic relapse.",
      "Every tray sequence is supervised in-clinic by our MDS Orthodontists and scanned on our 3D Intraoral Scanner—ensuring safe root movement rather than risky mail-order guesswork.",
    ],
    highlights: [
      "Starts at ₹80,000 onward with transparent written milestones",
      "Supervised directly by Dr. Prince Bedi & Dr. Shikha Goel",
      "3D digital scan—zero sticky putty impressions",
    ],
    procedure: [
      { step: "01", title: "3D Intraoral Scan", detail: "Captures full-arch bite geometry digitally." },
      { step: "02", title: "Specialist Staging", detail: "Orthodontist approves each tooth movement stage." },
      { step: "03", title: "Tray Delivery & Check-ups", detail: "Switch trays every 10–14 days with periodic reviews." },
    ],
    benefits: [
      { title: "Cost Effective", detail: "More accessible pricing than imported aligner brands." },
      { title: "Specialist Monitored", detail: "In-person tracking protects gum and root health." },
    ],
    faqs: [
      { question: "How do Made in India aligners compare to Invisalign?", answer: "Both are transparent and removable; Invisalign uses patented SmartTrack polymer and handles highly complex bite shifts, while Indian aligners work great for mild-to-moderate alignment at lower cost." },
    ],
    internalLinks: [
      { label: "Invisalign", description: "Compare global Invisalign clear aligners", href: "/treatments/invisalign-clear-aligners" },
      { label: "Metal, Ceramic & Lingual Braces", description: "Compare fixed braces options", href: "/treatments/dental-braces" },
      { label: "Dr. Prince Bedi (Orthodontist)", description: "MDS Orthodontist", href: "/about/team#dr-prince-bedi" },
    ],
  },
  {
    slug: "denture",
    kind: "treatment",
    group: "Restorative Care",
    title: "Complete, Cast Partial & Implant-Supported Dentures",
    shortTitle: "Denture",
    eyebrow: "COMFORTABLE REMOVABLE & FIXED PROSTHETICS",
    summary: "BPS biofunctional dentures, flexible partial dentures, and snap-on implant overdentures designed for natural chewing and facial support.",
    heroImage: "/images/clinic/tour-consultation.webp",
    heroAlt: "Custom denture and prosthodontic care at Goel Dental",
    priceLabel: "₹12,000 – ₹45,000 / arch",
    duration: "3 – 5 Visits",
    specialistSlug: "dr-loveleen-gupta",
    overview: [
      "Modern dentures are nothing like loose, bulky plates of the past. Our Prosthodontist crafts precision acrylic, flexible Valplast, Cobalt-Chrome cast partial, and Ivoclar BPS dentures tailored to your lip line and jaw movement.",
      "For patients tired of lower dentures slipping while speaking or eating, just 2 to 4 dental implants can anchor a rock-solid snap-on overdenture.",
    ],
    highlights: [
      "Ivoclar BPS, Flexible Partial & Cast Partial options",
      "Natural-looking multi-layered teeth matching facial age",
      "Implant-retained overdenture upgrades available",
    ],
    procedure: [
      { step: "01", title: "Ridge & Bite Assessment", detail: "Evaluates gum support and vertical facial height." },
      { step: "02", title: "Precision Impressions", detail: "Custom trays capture functional muscle borders." },
      { step: "03", title: "Wax Trial Preview", detail: "Check speech, smile line, and bite before final processing." },
      { step: "04", title: "Delivery & Sore-Spot Tuning", detail: "Adjusted carefully for comfortable daily wear." },
    ],
    benefits: [
      { title: "Restores Facial Volume", detail: "Supports cheeks and lips to reverse a sunken profile." },
      { title: "Clearer Speech & Chewing", detail: "Balanced occlusion makes meals enjoyable again." },
    ],
    faqs: [
      { question: "Can an existing loose denture be stabilized?", answer: "Yes—in many cases placing two implants in the lower jaw lets us convert or fabricate a snap-fit overdenture that will not lift while chewing." },
    ],
    internalLinks: [
      { label: "3D Printed Dental Prosthesis", description: "Digital 3D-printed precision dentures & prosthetics", href: "/advanced-dentistry/3d-printed-dental-prosthesis" },
      { label: "All-on-4 / All-on-6 Dental Implants", description: "Fixed non-removable full-arch teeth", href: "/advanced-dentistry/all-on-4-6-dental-implants" },
    ],
  },
  {
    slug: "post-and-core",
    kind: "treatment",
    group: "Restorative Care",
    title: "Post and Core Build-Up for Broken Teeth in South Delhi",
    shortTitle: "Post and Core",
    eyebrow: "STRUCTURAL TOOTH REINFORCEMENT",
    summary: "Tooth-coloured fibre post and core build-up that anchors a crown securely when very little natural tooth remains after root canal therapy.",
    heroImage: "/images/clinic/rct-model.webp",
    heroAlt: "Post and core reinforcement inside root-canal-treated tooth",
    priceLabel: "₹2,000 – ₹3,500",
    duration: "20 – 30 Mins",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "When deep decay or trauma leaves minimal tooth structure above the gums after a root canal, a crown alone does not have enough surface to grip.",
      "A flexible glass-fibre post placed gently into the upper portion of the sealed root canal acts as an internal anchor, supporting a strong core build-up ready for a crown.",
    ],
    highlights: [
      "Tooth-coloured glass-fibre posts match natural dentin flex",
      "Prevents crown dislodgement on heavily broken teeth",
      "Avoids unnecessary extraction of salvageable roots",
    ],
    procedure: [
      { step: "01", title: "Post Space Prep", detail: "Safe space prepared in the coronal third of the root canal." },
      { step: "02", title: "Fibre Post Cementation", detail: "Dual-cure resin bonds the fibre post cleanly inside the root." },
      { step: "03", title: "Core Build-Up", detail: "Tooth contour rebuilt ready for 3D crown scanning." },
    ],
    benefits: [
      { title: "Saves Badly Broken Teeth", detail: "Rebuilds teeth many patients assume must be pulled." },
      { title: "Shock-Absorbing", detail: "Fibre posts flex like natural teeth—far safer than stiff metal pins." },
    ],
    faqs: [
      { question: "Does placing a post hurt after a root canal?", answer: "No—the tooth nerve is already removed during root canal therapy, so post placement is typically painless even without anesthesia." },
    ],
    internalLinks: [
      { label: "Root Canal Treatment", description: "Required foundation before post & core", href: "/treatments/root-canal-treatment" },
      { label: "Same-Day CAD/CAM Crown", description: "Cap your reinforced tooth in the same visit", href: "/advanced-dentistry/same-day-cad-cam-crown" },
    ],
  },
];

export const ALL_ADVANCED_TREATMENTS: TreatmentItem[] = [
  {
    slug: "microscopic-root-canal",
    kind: "advanced",
    group: "Microscopic & Laser",
    title: "Microscopic Root Canal Treatment (25× Magnification)",
    shortTitle: "Microscopic Root Canal",
    eyebrow: "DENTAL OPERATING MICROSCOPE",
    summary: "Save complex, calcified and failed root canal teeth with 25× magnification, 50,000-lux illumination, live apex tracking and 3D warm obturation.",
    heroImage: "/images/clinic/microscope.webp",
    heroAlt: "Dr. Shikha Goel operating a 25x dental microscope for microscopic root canal treatment in South Delhi",
    priceLabel: "₹8,000 – ₹12,000",
    duration: "1 – 2 Visits",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "Human molars contain microscopic extra canals (often narrower than a human hair) that are invisible to the naked eye. Missing even one canal is the #1 reason standard root canals fail later.",
      "At Goel Dental, Dr. Shikha Goel works under 4× to 25× coaxial optical magnification to pinpoint calcified canals, clean cracks conservatively, and perform complex re-root-canal treatments with exceptional precision.",
    ],
    highlights: [
      "Up to 25× shadow-free optical magnification",
      "Locates hidden 4th/5th molar canals accurately",
      "Ideal for re-RCT, broken instrument retrieval & calcified teeth",
      "Paired with J. Morita Apex Locator & Elements System B 3D obturation",
    ],
    procedure: [
      { step: "01", title: "Microscopic Diagnosis", detail: "High-magnification inspection spots hairline cracks and extra orifices." },
      { step: "02", title: "Micro-Conservative Access", detail: "Preserves critical peri-cervical dentin strength." },
      { step: "03", title: "Ultrasonic & Rotary Disinfection", detail: "Deep bacterial clearance throughout branched canal anatomy." },
      { step: "04", title: "3D Warm Gutta-Percha Seal", detail: "Hermetic seal verified visually under the microscope." },
    ],
    benefits: [
      { title: "Highest Tooth-Saving Odds", detail: "Rescues teeth previously recommended for extraction." },
      { title: "Minimal Invasive Drilling", detail: "Illuminated zoom preserves strong outer tooth walls." },
    ],
    faqs: [
      { question: "When should I choose Microscopic RCT over standard RCT?", answer: "For upper/lower molars, re-root-canals (failed previous RCT), suspected tooth cracks, or curved calcified roots." },
    ],
    internalLinks: [
      { label: "Dental Operating Microscope", description: "See our magnification & optics suite", href: "/about/technology#dental-microscope" },
      { label: "Dr. Shikha Goel (Endodontist)", description: "MDS Endodontist & former AIIMS Research Officer", href: "/about/team#dr-shikha-goel" },
      { label: "Single Sitting RCT & Crown", description: "Combine microscopic RCT with a same-day crown", href: "/advanced-dentistry/single-sitting-root-canal-and-crown" },
    ],
  },
  {
    slug: "microscopic-tooth-fillings",
    kind: "advanced",
    group: "Microscopic & Laser",
    title: "Microscopic Tooth-Coloured Fillings in South Delhi",
    shortTitle: "Microscopic Tooth Fillings",
    eyebrow: "MAGNIFIED BIOMIMETIC RESTORATION",
    summary: "Cavity removal and layered nano-composite bonding performed under 4×–25× operating microscope vision to protect deep nerves and avoid root canals.",
    heroImage: "/images/clinic/microscope.webp",
    heroAlt: "Microscopic tooth fillings performed under dental microscope at Goel Dental",
    priceLabel: "₹2,500 – ₹4,000",
    duration: "35 – 50 Mins",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "When decay sits fractions of a millimeter away from the tooth nerve, blind drilling risks exposing the pulp and triggering a root canal.",
      "Performing deep cavity restorations under the dental microscope lets Dr. Shikha Goel selectively clear infected dentin while keeping the healthy protective roof over the nerve intact.",
    ],
    highlights: [
      "Protects vital tooth nerves in deep cavities",
      "Identifies hidden micro-cracks beneath old leaking fillings",
      "Gap-free layered composite adaptation",
    ],
    procedure: [
      { step: "01", title: "High-Zoom Inspection", detail: "Spot hidden recurrent decay around old restorations." },
      { step: "02", title: "Selective Caries Removal", detail: "Precise decay clearance protecting nerve vitality." },
      { step: "03", title: "Bioactive Liner & Bonding", detail: "Seals dentin tubules against post-filling sensitivity." },
    ],
    benefits: [
      { title: "Can Avoid Root Canals", detail: "Precision excavation preserves nerve health in borderline cavities." },
      { title: "Zero Margin Gaps", detail: "Smooth microscopic finishing stops future stain seepage." },
    ],
    faqs: [
      { question: "Who benefits most from microscopic fillings?", answer: "Patients with deep sensitivity, failing old silver/white fillings, or suspected hairline enamel cracks." },
    ],
    internalLinks: [
      { label: "Dental Microscope Technology", description: "Learn how magnification protects natural teeth", href: "/about/technology#dental-microscope" },
      { label: "Dr. Shikha Goel", description: "Conservative Dentistry & Endodontics Specialist", href: "/about/team#dr-shikha-goel" },
    ],
  },
  {
    slug: "ems-gbt-airflow-teeth-cleaning",
    kind: "advanced",
    group: "Microscopic & Laser",
    title: "Swiss EMS GBT Airflow Teeth Cleaning in Malviya Nagar, South Delhi",
    shortTitle: "EMS GBT Airflow Teeth Cleaning",
    eyebrow: "GUIDED BIOFILM THERAPY · SWISS EMS PROTOCOL",
    summary: "Swiss EMS Guided Biofilm Therapy uses warm water and ultra-fine 14-micron erythritol powder to remove biofilm and stains without scratching enamel or triggering cold sensitivity.",
    heroImage: "/images/clinic/ba-cleaning-after.webp",
    heroAlt: "Swiss EMS Airflow Prophylaxis Master unit for Guided Biofilm Therapy at Goel Dental Malviya Nagar",
    priceLabel: "₹8,000 / session",
    duration: "About 45 Mins",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "Swiss EMS Guided Biofilm Therapy (GBT) is the modern global upgrade over traditional scraping and gritty rubber-cup polishing.",
      "First, a harmless violet disclosing dye highlights invisible plaque biofilm so nothing is missed. Next, a gentle warm-water jet mixed with ultra-fine erythritol powder (14 microns) sweeps away stubborn tobacco, gutka, coffee, and tea stains—with virtually zero cold sensitivity.",
    ],
    highlights: [
      "Warm water + fine erythritol jet—ideal for sensitive teeth",
      "Safest cleaning for implants, E.max veneers, braces & crowns",
      "Clears heavy tobacco, cigarette & coffee stains in 1 visit",
    ],
    procedure: [
      { step: "01", title: "Biofilm Disclosing Dye", detail: "Makes 100% of plaque biofilm visible to guide precision cleaning." },
      { step: "02", title: "Airflow Warm-Water Jet", detail: "Gentle erythritol mist lifts stains from pits, fissures & interdental gaps." },
      { step: "03", title: "No-Pain Piezon Follow-Up", detail: "Smart ultrasonic tip targets only remaining mineralized tartar." },
      { step: "04", title: "Final Hygiene Check", detail: "Leaves enamel silky smooth without abrasive scratching." },
    ],
    benefits: [
      { title: "Pain-Free Comfort", detail: "Body-temperature water eliminates icy ultrasonic zingers." },
      { title: "Implant & Veneer Safe", detail: "Will not scratch titanium abutments or glossy ceramics." },
      { title: "Pre-Whitening Booster", detail: "Delivers significantly brighter, even bleaching results." },
    ],
    faqs: [
      { question: "Can EMS GBT remove tobacco and gutka stains?", answer: "Yes! EMS GBT Airflow is our #1 recommended first step for heavy external tar, nicotine, and pan/tea stains." },
    ],
    internalLinks: [
      { label: "Professional Teeth Whitening", description: "Pair EMS GBT + Whitening for ₹2,500 OFF combo privilege", href: "/treatments/teeth-whitening" },
      { label: "Ultrasonic Scaling & Polishing", description: "Compare routine scaling with Swiss EMS GBT", href: "/treatments/teeth-cleaning-scaling" },
      { label: "Dr. Shikha Goel", description: "Director & Conservative Dentistry Specialist", href: "/about/team#dr-shikha-goel" },
    ],
    hasComboOffer: false,
  },
  {
    slug: "same-day-cad-cam-crown",
    kind: "advanced",
    group: "CAD/CAM & 3D",
    title: "Same-Day CAD/CAM Ceramic & Zirconia Crowns",
    shortTitle: "Same Day CAD CAM Teeth Ceramic / Zirconia Crown",
    eyebrow: "SINGLE-VISIT CEREC DIGITAL DENTISTRY",
    summary: "Receive a permanent, natural-looking metal-free CEREC Ceramic or Zirconia crown in one visit with zero messy putty impressions.",
    heroImage: "/images/clinic/tour-digital-zone.webp",
    heroAlt: "Dentsply Sirona CEREC CAD CAM milling machine crafting a same-day ceramic crown in South Delhi",
    priceLabel: "₹14,000 / crown",
    duration: "45 – 60 Mins (1 Visit)",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "Skip the messy rubber impressions, fragile plastic temporary caps, and second clinic trip. With Germany's Dentsply Sirona CEREC CAD/CAM system in our Malviya Nagar clinic, your permanent ceramic crown is engineered and bonded in one appointment.",
      "Patients love watching their bespoke crown designed in 3D on screen and milled to micron precision from solid Swiss/German ceramic blocks.",
    ],
    highlights: [
      "Completed in a single 45–60 minute visit",
      "100% digital 3D optical scan—zero gagging putty",
      "No temporary crowns that fall off or trap food",
      "Ultra-accurate marginal seal prevents recurrent decay",
    ],
    procedure: [
      { step: "01", title: "Digital 3D Optical Scan", detail: "Captures your tooth and opposing bite in seconds." },
      { step: "02", title: "CAD Chairside Design", detail: "Dr. Shikha customizes contacts, anatomy, and occlusion in 3D." },
      { step: "03", title: "Precision CAM Milling", detail: "Milled from high-strength ceramic/zirconia block & glazed." },
      { step: "04", title: "Permanent Bonding", detail: "Checked and bonded securely the very same day." },
    ],
    benefits: [
      { title: "Huge Time Saver", detail: "Ideal for busy professionals and international travellers." },
      { title: "Single Anesthesia Visit", detail: "Tooth is numbed once—never twice." },
    ],
    faqs: [
      { question: "Are same-day CEREC crowns as strong as lab crowns?", answer: "Yes—CEREC blocks are industrially sintered under high pressure, eliminating hand-layering air bubbles for superior fracture strength." },
    ],
    internalLinks: [
      { label: "CEREC CAD/CAM System", description: "Tour our in-house digital milling unit", href: "/about/technology#cerec-system" },
      { label: "Single Sitting RCT", description: "Compare same-day endodontic treatment", href: "/advanced-dentistry/single-sitting-root-canal" },
      { label: "Dr. Shikha Goel", description: "CEREC & Cosmetic Dentistry Lead", href: "/about/team#dr-shikha-goel" },
    ],
  },
  {
    slug: "same-day-cad-cam-bridge",
    kind: "advanced",
    group: "CAD/CAM & 3D",
    title: "Same-Day CAD/CAM Ceramic & Zirconia Teeth Bridges",
    shortTitle: "Same Day CAD CAM Teeth Bridge",
    eyebrow: "DIGITAL FIXED TEETH BRIDGE",
    summary: "Replace a missing tooth permanently in a single visit with a metal-free CEREC Zirconia or Ceramic bridge, with zero putty impressions.",
    heroImage: "/images/clinic/tour-digital-zone.webp",
    heroAlt: "Dentsply Sirona CEREC CAD CAM milling unit creating a same-day zirconia teeth bridge",
    priceLabel: "₹14,000 / unit",
    duration: "1 Visit",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "Avoid the hassle of multiple visits and temporary dentures. Our CEREC CAD/CAM system allows precise ceramic or zirconia bridges to be designed and milled in-house, ensuring a perfect fit and natural appearance.",
      "The bridge is bonded securely in one appointment, restoring your smile and chewing function immediately.",
    ],
    highlights: [
      "Completed in a single visit—no need for temporary bridges",
      "Metal-free zirconia or ceramic for a natural look",
      "Ultra-accurate fit with 3D digital scanning",
    ],
    procedure: [
      { step: "01", title: "Digital 3D Scan", detail: "Captures the tooth gap and bite in seconds." },
      { step: "02", title: "CAD Design", detail: "Dr. Shikha designs the bridge in 3D, customizing every detail." },
      { step: "03", title: "CAM Milling", detail: "The bridge is milled from a solid block of zirconia or ceramic." },
      { step: "04", title: "Bonding", detail: "The bridge is bonded in place, completing your restoration." },
    ],
    benefits: [
      { title: "Single-Visit Convenience", detail: "Get your bridge in just one appointment." },
      { title: "Natural Aesthetics", detail: "Zirconia or ceramic material blends seamlessly with your teeth." },
    ],
    faqs: [
      { question: "How strong are same-day zirconia bridges?", answer: "Same-day zirconia bridges are highly durable and designed to withstand normal chewing forces. Zirconia is known for its strength and aesthetic qualities." },
    ],
    internalLinks: [
      { label: "CEREC CAD/CAM System", description: "Explore our digital bridge fabrication process", href: "/about/technology#cerec-system" },
      { label: "Fixed Dental Bridges", description: "Learn about traditional vs. CAD/CAM bridges", href: "/treatments/dental-bridges" },
      { label: "Dr. Shikha Goel", description: "Restorative & Digital Dentistry Director", href: "/about/team#dr-shikha-goel" },
    ],
  },
  {
    slug: "same-day-cad-cam-porcelain-ceramic-zirconia-veneer",
    kind: "advanced",
    group: "CAD/CAM & 3D",
    title: "Same-Day CAD/CAM Porcelain & Ceramic Veneers",
    shortTitle: "Same Day CAD CAM Porcelain / Ceramic / Zirconia Veneer",
    eyebrow: "INSTANT DIGITAL SMILE MAKEOVER",
    summary: "Digitally designed, custom-shaded E.max ceramic veneers scanned, milled, and bonded in minimal visits with 3D facial proportion matching.",
    heroImage: "/images/clinic/ba-veneers-after.webp",
    heroAlt: "Same-day CAD/CAM ceramic veneers at Goel Dental",
    priceLabel: "₹12,000 – ₹14,000 / tooth",
    duration: "1 Day (Select Cases)",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "Whether repairing a fractured front tooth before a wedding or redesigning your upper smile line on a tight travel schedule, our CEREC CAD/CAM system allows precision ceramic veneers to be designed from your 3D smile scan and milled in-house.",
      "Hand-characterized and glazed on site by Dr. Shikha Goel for natural incisal translucency.",
    ],
    highlights: [
      "Biocopy feature replicates ideal tooth textures",
      "Stain-proof glass ceramic with 10-year warranty",
      "Ideal for wedding & NRI fast-track makeovers",
    ],
    procedure: [
      { step: "01", title: "3D Smile Design", detail: "RayFace & intraoral scans lock in ideal tooth shape." },
      { step: "02", title: "Minimal-Prep Scan", detail: "Ultra-conservative enamel polishing and optical capture." },
      { step: "03", title: "Milling, Glazing & Bonding", detail: "Individually bonded with light-cured aesthetic resin." },
    ],
    benefits: [
      { title: "Single-Day Speed", detail: "Walk out with permanent ceramic veneers instead of fragile temps." },
      { title: "Precision Fit", detail: "Micron-level CAD adaptation keeps gums pink and healthy." },
    ],
    faqs: [
      { question: "Can I preview the veneer shape before milling?", answer: "Yes, we review the 3D design and can place a quick temporary mock-up in your mouth to verify length and speech." },
    ],
    internalLinks: [
      { label: "CEREC CAD/CAM System", description: "Inside Goel Dental's digital milling lab", href: "/about/technology#cerec-system" },
      { label: "Porcelain Veneers", description: "Full overview of E.max veneers", href: "/treatments/dental-veneers" },
      { label: "Dr. Shikha Goel", description: "Esthetic & Digital Smile Design Lead", href: "/about/team#dr-shikha-goel" },
    ],
  },
  {
    slug: "same-day-cad-cam-implant-crown",
    kind: "advanced",
    group: "CAD/CAM & 3D",
    title: "Same-Day CAD/CAM Implant Crown in South Delhi",
    shortTitle: "Same Day CAD CAM Implant Crown",
    eyebrow: "DIGITAL IMPLANT PROSTHETICS",
    summary: "Scan-body 3D digital impressions and custom titanium-base zirconia implant crowns delivered rapidly with exact emergence profile.",
    heroImage: "/images/clinic/implant-model.webp",
    heroAlt: "Custom CAD/CAM implant crown on titanium abutment at Goel Dental",
    priceLabel: "₹14,000 – ₹17,000",
    duration: "Same Day / 1 Visit",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "Once your dental implant has integrated with the jawbone, restoring it with a custom screw-retained CAD/CAM crown ensures clean gum contours and effortless future maintenance.",
      "Using digital scan-bodies, we skip impression copings and putty completely, designing a custom zirconia crown milled on-site for exact bite balance.",
    ],
    highlights: [
      "Screw-retained design avoids hidden subgingival cement",
      "Custom emergence profile trains gums naturally",
      "Digital scan-body accuracy eliminates distortion",
    ],
    procedure: [
      { step: "01", title: "Scan-Body Placement", detail: "Small optical marker attached to the healed implant." },
      { step: "02", title: "3D Optical Capture", detail: "Captures exact 3D implant hex angle and gum collar." },
      { step: "03", title: "Milling & Torque Fit", detail: "Crown bonded to Ti-base and torqued precisely to manufacturer spec." },
    ],
    benefits: [
      { title: "Healthier Implant Gums", detail: "Screw-retained crowns prevent cement-induced peri-implantitis." },
      { title: "Exact Bite Calibration", detail: "Protects the implant from destructive side-to-side overload." },
    ],
    faqs: [
      { question: "Does the implant crown fee include the implant surgery?", answer: "No, implant fixtures (₹17,000–₹55,000) and implant crowns (₹8,500–₹17,000) are itemized transparently." },
    ],
    internalLinks: [
      { label: "Dental Implants", description: "Explore Adin, Osstem, Nobel Biocare & Straumann systems", href: "/treatments/dental-implants" },
      { label: "CEREC CAD/CAM System", description: "Learn about our digital crown fabrication", href: "/about/technology#cerec-system" },
      { label: "Dr. Shikha Goel", description: "Restorative & Implant Prosthetics Lead", href: "/about/team#dr-shikha-goel" },
    ],
  },
  {
    slug: "3d-printed-dental-prosthesis",
    kind: "advanced",
    group: "CAD/CAM & 3D",
    title: "3D Printed Dental Prosthesis & Surgical Guides",
    shortTitle: "3D Printed Dental Prosthesis",
    eyebrow: "ADDITIVE DIGITAL MANUFACTURING",
    summary: "Biocompatible medical-grade 3D printing for immediate implant bridges, surgical guides, trial smiles, splints, and precision dentures.",
    heroImage: "/images/clinic/tour-digital-zone.webp",
    heroAlt: "3D printed dental prosthesis and surgical guides at Goel Dental",
    priceLabel: "Custom Quoted",
    duration: "Same / Next Day",
    specialistSlug: "dr-loveleen-gupta",
    overview: [
      "Medical-grade resin 3D printing allows us to translate digital CBCT and intraoral scan plans directly into physical prostheses, full-arch All-on-4 provisional bridges, occlusal splints, and 3D surgical guides within hours.",
      "Digital archiving means if a denture or splint ever breaks years later, a spare can be reprinted identically from your saved file.",
    ],
    highlights: [
      "FDA/CE-certified biocompatible dental resins",
      "Instant digital backups—easy replacement anytime",
      "Powers guided implant templates & immediate All-on-4 bridges",
    ],
    procedure: [
      { step: "01", title: "Digital File Capture", detail: "Intraoral scan + CBCT merged in CAD software." },
      { step: "02", title: "High-Res 3D Printing", detail: "Micron-layer printing in medical biocompatible resin." },
      { step: "03", title: "UV Cure & Characterization", detail: "Post-cured, polished, and fitted chairside." },
    ],
    benefits: [
      { title: "Rapid Delivery", detail: "Provisional fixed teeth or dentures produced in hours." },
      { title: "Digital Repeatability", detail: "Zero shrinkage compared to traditional boiled acrylic." },
    ],
    faqs: [
      { question: "Are 3D printed teeth safe inside the mouth?", answer: "Yes, we exclusively use certified Class IIa biocompatible dental resins approved for long-term oral use." },
    ],
    internalLinks: [
      { label: "3D Printing Technology", description: "See how our in-house 3D printing lab operates", href: "/about/technology#3d-printing" },
      { label: "Dentures & Prosthetics", description: "Compare BPS, cast partial, and flexible dentures", href: "/treatments/dentures" },
    ],
  },
  {
    slug: "digital-smile-design",
    kind: "advanced",
    group: "CAD/CAM & 3D",
    title: "Digital Smile Design (RayFace 3D)",
    shortTitle: "Digital Smile Design",
    eyebrow: "AI & RAYFACE 3D FACIAL HARMONY",
    summary: "One-shot RayFace 3D facial scanning merged with intraoral 3D scans so you can preview your custom smile makeover before treatment starts.",
    heroImage: "/images/clinic/zoom-whitening.webp",
    heroAlt: "Digital Smile Design and RayFace 3D preview at Goel Dental",
    priceLabel: "Included in Cosmetic Consult",
    duration: "20 – 30 Mins",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "Great cosmetic dentistry isn't about cookie-cutter white chicklet teeth—it's about matching tooth length, curvature, and shade to your lip dynamics, eye line, and facial symmetry.",
      "Our RayFace 3D Facial Scanner captures your full face in a single 0.5-second snapshot and merges it with your 3D tooth scan, allowing Dr. Shikha Goel to simulate whitening, veneers, bonding, or alignment on your actual 3D face.",
    ],
    highlights: [
      "0.5-second radiation-free 3D RayFace scan",
      "Merges facial posture with exact tooth measurements",
      "Co-design your tooth shape & brightness with Dr. Shikha",
    ],
    procedure: [
      { step: "01", title: "RayFace 3D Portrait", detail: "Captures relaxed, natural smile, and side-profile geometry." },
      { step: "02", title: "3D Intraoral Merge", detail: "Aligns digital teeth accurately inside your 3D face." },
      { step: "03", title: "Smile Preview & Plan", detail: "Compare whitening vs. bonding vs. veneers visually." },
    ],
    benefits: [
      { title: "Zero Guesswork", detail: "Approve the aesthetics before any irreversible step." },
      { title: "Clear Cost Roadmap", detail: "Know exact teeth count and fees upfront." },
    ],
    faqs: [
      { question: "Can I see my smile simulation on the same day?", answer: "Yes, during your cosmetic consultation we capture the 3D scans and walk through options on screen with you." },
    ],
    internalLinks: [
      { label: "RayFace 3D Scanner", description: "Explore the hardware behind 3D Smile Design", href: "/about/technology#ray-face-scan" },
      { label: "3D Intraoral Scan", description: "No-putty digital dental impressions", href: "/about/technology#3d-intra-oral-scan" },
      { label: "Teeth Whitening", description: "See when bleaching vs. veneers fits your shade goal", href: "/treatments/teeth-whitening" },
    ],
  },
  {
    slug: "front-teeth-cosmetic-dentistry",
    kind: "advanced",
    group: "CAD/CAM & 3D",
    title: "Front Teeth Cosmetic Dentistry & Gap Closure in South Delhi",
    shortTitle: "Front Teeth Cosmetic Dentistry",
    eyebrow: "CONSERVATIVE ANTERIOR AESTHETICS",
    summary: "Bespoke front-tooth care combining RayFace Digital Smile Design, dental bonding, CEREC ceramic crowns, and 10-year-warranty E.max porcelain veneers.",
    heroImage: "/images/clinic/ba-veneers-after.webp",
    heroAlt: "Front teeth cosmetic dentistry transformation at Goel Dental",
    priceLabel: "From ₹2,500 / tooth",
    duration: "1 – 2 Visits",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "Front teeth dictate your smile confidence, speech, and facial harmony. Whether you have midline gaps (diastema), fractured corners, uneven edges, old discolored fillings, or fluorosis stains, one-size-fits-all treatment never works.",
      "Dr. Shikha Goel evaluates your enamel biology first—choosing conservatively between Zoom! whitening, direct composite bonding, Invisalign alignment, or ultra-thin E.max veneers.",
    ],
    highlights: [
      "Guided by RayFace Digital Smile Design & 3D Intraoral Scans",
      "Options from ₹2,500 bonding to ₹14,000 E.max veneers",
      "Laser gummy-smile contouring available for short teeth",
    ],
    procedure: [
      { step: "01", title: "3D Facial & Enamel Scan", detail: "Maps tooth proportions and smile arc." },
      { step: "02", title: "Conservative Plan Selection", detail: "Compare whitening, bonding, aligners, or veneers." },
      { step: "03", title: "Precision Execution", detail: "Single-visit bonding or CEREC / lab E.max ceramics." },
    ],
    benefits: [
      { title: "Natural Enamel Texture", detail: "Subtle surface mamelons and incisal translucency—never fake." },
      { title: "Multi-Modality Expertise", detail: "Endodontics, laser gums & ceramics under one roof." },
    ],
    faqs: [
      { question: "Can a gap between my front two teeth be closed without braces?", answer: "Yes, small-to-moderate gaps can often be closed in one sitting with composite bonding or in days with E.max veneers; wider crowding/gaps may benefit from Invisalign." },
    ],
    internalLinks: [
      { label: "Dr. Shikha Goel", description: "Cosmetic & Conservative Dentistry Specialist", href: "/about/team#dr-shikha-goel" },
      { label: "Dental Bonding", description: "Single-sitting drill-free edge & gap repair", href: "/treatments/dental-bonding" },
      { label: "Same-Day CAD/CAM Crown", description: "Replace dark front caps with natural ceramic", href: "/advanced-dentistry/same-day-cad-cam-crown" },
      { label: "CEREC System", description: "Chairside CAD/CAM ceramic fabrication", href: "/about/technology#cerec-system" },
      { label: "Porcelain Veneers (10-Yr Warranty)", description: "Ultra-thin stain-proof E.max ceramics", href: "/treatments/dental-veneers" },
      { label: "3D Intraoral Scan", description: "Radiation-free digital optical dental scan", href: "/about/technology#3d-intra-oral-scan" },
      { label: "RayFace 3D Scan", description: "Preview your front smile in 3D before starting", href: "/about/technology#ray-face-scan" },
    ],
  },
  {
    slug: "single-sitting-root-canal",
    kind: "advanced",
    group: "Microscopic & Laser",
    title: "Single-Sitting Root Canal Treatment in Malviya Nagar, South Delhi",
    shortTitle: "Single Sitting Root Canal",
    eyebrow: "45–60 MINUTE ONE-VISIT ENDODONTICS",
    summary: "Complete an uncomplicated root canal in one 45–60 minute visit with digital RVG diagnosis, rotary NiTi shaping, EndoVac disinfection and 3D warm obturation.",
    heroImage: "/images/clinic/rct-model.webp",
    heroAlt: "Single-sitting root canal treatment at Goel Dental South Delhi",
    priceLabel: "₹4,500 – ₹8,500",
    duration: "45 – 60 Mins (1 Visit)",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "Gone are the days when every root canal took 3 to 4 painful trips. With flexible rotary NiTi instrumentation, electronic apex measurement, and ultrasonic irrigant activation, most uncomplicated teeth without active pus swelling can be completely cleaned and sealed in one sitting.",
    ],
    highlights: [
      "Completed in a single 45–60 minute visit",
      "No temporary dressings leaking between sittings",
      "Performed by MDS Endodontist Dr. Shikha Goel",
    ],
    procedure: [
      { step: "01", title: "Suitability Check", detail: "Digital X-ray confirms absence of acute weeping abscess." },
      { step: "02", title: "Rotary & Ultrasonic Clean", detail: "Thorough canal disinfection in one session." },
      { step: "03", title: "3D Warm Seal", detail: "Hermetic gutta-percha filling finishes the root canal immediately." },
    ],
    benefits: [
      { title: "Saves Time & Leave", detail: "Ideal for busy professionals and out-of-station patients." },
      { title: "Lower Re-Contamination", detail: "Immediate permanent root seal eliminates mid-treatment leakage." },
    ],
    faqs: [
      { question: "Is single-sitting RCT as effective as multi-visit RCT?", answer: "Clinical studies show equivalent high success rates when teeth are properly selected and disinfected under rubber dam isolation." },
    ],
    internalLinks: [
      { label: "Single Sitting RCT", description: "Compare same-day endodontic treatment", href: "/advanced-dentistry/single-sitting-root-canal" },
      { label: "Microscopic Root Canal", description: "Up to 25× magnification for complex teeth", href: "/advanced-dentistry/microscopic-root-canal" },
      { label: "Dr. Shikha Goel", description: "Meet our Endodontic Director", href: "/about/team#dr-shikha-goel" },
    ],
  },
  {
    slug: "single-sitting-root-canal-and-crown",
    kind: "advanced",
    group: "CAD/CAM & 3D",
    title: "Single-Sitting Root Canal & Same-Day CEREC Crown",
    shortTitle: "Single Sitting RCT & Crown",
    eyebrow: "COMPLETE TOOTH RESCUE IN ONE VISIT",
    summary: "Save your aching tooth and receive your permanent metal-free CEREC CAD/CAM ceramic crown in one continuous appointment.",
    heroImage: "/images/clinic/tour-digital-zone.webp",
    heroAlt: "Single-sitting root canal and same-day CEREC crown at Goel Dental",
    priceLabel: "₹19,500 – ₹22,500 (Combined)",
    duration: "2 – 2.5 Hours (1 Visit)",
    specialistSlug: "dr-shikha-goel",
    overview: [
      "Patients consistently tell us this is Goel Dental's biggest convenience: finish your root canal under Dr. Shikha Goel's microscope or loupes, scan the tooth digitally with CEREC, and walk out the very same day with your permanent ceramic crown bonded.",
      "Zero temporary caps breaking at dinner, zero return trips across Delhi traffic.",
    ],
    highlights: [
      "Complete RCT + Core Build-up + Permanent Crown in 1 visit",
      "Eliminates post-RCT tooth fracture risk while waiting for lab caps",
      "Watch your ceramic crown milled live in clinic",
    ],
    procedure: [
      { step: "01", title: "Single-Sitting Root Canal", detail: "Rotary + ultrasonic disinfection and 3D warm obturation." },
      { step: "02", title: "Core Build-Up & 3D Scan", detail: "Tooth reinforced and scanned optically with CEREC." },
      { step: "03", title: "Milling & Final Bonding", detail: "Permanent ceramic crown milled, glazed, and bonded same visit." },
    ],
    benefits: [
      { title: "One Numbing Session", detail: "No repeat injections or second-visit sensitivity." },
      { title: "Immediate Protection", detail: "Tooth is protected against cracking from day one." },
    ],
    faqs: [
      { question: "Can international or visiting patients complete RCT and crown in 1 day?", answer: "Yes! As long as the tooth does not have acute swelling requiring drainage first, the full root canal and CEREC crown finish in ~2.5 hours." },
    ],
    internalLinks: [
      { label: "CEREC CAD/CAM System", description: "See the technology enabling same-day crowns", href: "/about/technology#cerec-system" },
      { label: "Microscopic Root Canal", description: "High-magnification endodontics", href: "/advanced-dentistry/microscopic-root-canal" },
      { label: "Dr. Shikha Goel", description: "Director & Endodontic Specialist", href: "/about/team#dr-shikha-goel" },
    ],
  },
  // {
  //   slug: "robotic-dentistry",
  //   kind: "advanced",
  //   group: "CAD/CAM & 3D",
  //   title: "Robotic Dental Implant Surgery (Claronav EVO) in Delhi",
  //   shortTitle: "Robotic Dentistry",
  //   eyebrow: "CLARONAV EVO DYNAMIC NAVIGATION",
  //   summary: "Sub-millimeter real-time robotic optical navigation for minimally invasive, keyhole dental implant placement without guesswork.",
  //   heroImage: "/images/clinic/implant-model.webp",
  //   heroAlt: "Robotic dental implant surgery using Claronav EVO at Goel Dental",
  //   priceLabel: "Guided Implant Upgrade",
  //   duration: "30 – 45 Mins",
  //   specialistSlug: "dr-jatin-kalra",
  //   overview: [
  //     "Goel Dental brings Claronav EVO dynamic surgical navigation—often called robotic GPS for dental implants—to South Delhi.",
  //     "Linked directly to your 3D CBCT scan, dual optical cameras track the surgical handpiece in real time on a screen, guiding exact angle, depth, and nerve clearance down to fractions of a millimeter—often without cuts or stitches.",
  //   ],
  //   highlights: [
  //     "Powered by Claronav EVO dynamic navigation system",
  //     "Flapless keyhole placement reduces swelling & bruising",
  //     "Real-time visual feedback protects nerves and sinus floor",
  //   ],
  //   procedure: [
  //     { step: "01", title: "3D CBCT Virtual Plan", detail: "Ideal implant angle and depth mapped digitally on your jawbone." },
  //     { step: "02", title: "Optical Registration", detail: "Tiny lightweight tracker aligns patient jaw to 3D scan." },
  //     { step: "03", title: "Guided Keyhole Placement", detail: "Dr. Jatin Kalra follows live sub-millimeter target guidance." },
  //   ],
  //   benefits: [
  //     { title: "Superior Safety", detail: "Virtually eliminates risk of sinus perforation or nerve proximity." },
  //     { title: "Faster Recovery", detail: "Minimal soft-tissue trauma means minimal post-op discomfort." },
  //   ],
  //   faqs: [
  //     { question: "Does a robot do the surgery alone without the doctor?", answer: "No—our MDS Implantologist holds full tactile control at every millisecond while Claronav EVO provides live 3D GPS guidance like an aircraft autopilot display." },
  //   ],
  //   internalLinks: [
  //     { label: "Claronav EVO Dental Robot", description: "Technical details of our robotic navigation system", href: "/about/technology#claronav-evo-robot" },
  //     { label: "Dental Implants", description: "Compare implant brands & pricing", href: "/treatments/dental-implants" },
  //     { label: "Dr. Jatin Kalra (Implantologist)", description: "Lead Robotic & Full-Arch Implant Surgeon", href: "/about/team#dr-jatin-kalra" },
  //   ],
  // },
  {
    slug: "all-on-4-6-dental-implants",
    kind: "advanced",
    group: "Implants & Surgery",
    title: "All-on-4 & All-on-6 Full-Arch Dental Implants in Delhi",
    shortTitle: "All On 4 / 6 Dental Implants",
    eyebrow: "FULL MOUTH FIXED TEETH REHABILITATION",
    summary: "Replace an entire upper or lower arch of missing or failing teeth with fixed, non-removable implant bridges supported by 4 or 6 strategic implants.",
    heroImage: "/images/clinic/implant-model.webp",
    heroAlt: "All-on-4 and All-on-6 full-arch dental implants at Goel Dental",
    priceLabel: "₹90,000 – ₹1,00,000+ / arch (fixtures)",
    duration: "1 – 2 Surgical Days + Fixed Bridge",
    specialistSlug: "dr-jatin-kalra",
    overview: [
      "If you wear loose full dentures or have multiple failing teeth, All-on-4 and All-on-6 protocols anchor an entire arch of 12 fixed teeth onto just 4 or 6 strategically angled implants—often avoiding complex bone grafts.",
      "In suitable bone quality, immediate fixed provisional bridges can be delivered within 48–72 hours so you never walk out without teeth.",
    ],
    highlights: [
      "Full arch of fixed teeth—never slips like dentures",
      "Angled back implants maximize native bone, often skipping grafts",
      "Planned via 3D CBCT & 3D-printed surgical guides",
      "Ideal for international dental tourism (save 65–75% vs US/UK/AU)",
    ],
    procedure: [
      { step: "01", title: "CBCT & Smile Planning", detail: "Free implant consult + 3D bone volume mapping." },
      { step: "02", title: "4 or 6 Implants Placed", detail: "Precision placement under local anesthesia or sedation." },
      { step: "03", title: "Provisional Fixed Teeth", detail: "3D-printed or acrylic immediate bridge where stability allows." },
      { step: "04", title: "Final Zirconia / Malo Bridge", detail: "Permanent titanium-bar or monolithic zirconia arch after healing." },
    ],
    benefits: [
      { title: "Chew Naturally Again", detail: "Restores ~90% of natural biting force." },
      { title: "No Palate Coverage", detail: "Taste food properly without plastic covering the roof of your mouth." },
    ],
    faqs: [
      { question: "How long do international patients need in Delhi for All-on-4?", answer: "Stage 1 (implants + fixed temporary teeth) usually requires 5–7 days in New Delhi; Stage 2 (final zirconia bridge) takes 5–7 days after 3–4 months of healing." },
    ],
    internalLinks: [
      { label: "Dr. Jatin Kalra (Implantologist)", description: "Lead Full-Arch Implant Specialist", href: "/about/team#dr-jatin-kalra" },
      { label: "International Patients Hub", description: "Flight, stay & cost guide for overseas visitors", href: "/international-patients" },
      { label: "Zygomatic Dental Implants", description: "Graftless option when upper jaw bone is severely thin", href: "/advanced-dentistry/zygomatic-dental-implants" },
    ],
  },
  {
    slug: "zygomatic-dental-implants",
    kind: "advanced",
    group: "Implants & Surgery",
    title: "Zygomatic Dental Implants for Severe Bone Loss",
    shortTitle: "Zygomatic Dental Implants",
    eyebrow: "GRAFTLESS FULL-ARCH REHABILITATION",
    summary: "Specialized extra-long implants anchored in dense cheekbone (zygoma) for patients told they have too little upper jawbone for standard implants.",
    heroImage: "/images/clinic/opg-machine.webp",
    heroAlt: "3D CBCT planning for Zygomatic dental implants at Goel Dental",
    priceLabel: "Custom CBCT Evaluation",
    duration: "Single Surgical Stage",
    specialistSlug: "dr-jatin-kalra",
    overview: [
      "Long-term denture wear or severe gum disease can resorb upper jawbone down to paper-thin levels. Instead of waiting 9–12 months for hip-bone or major sinus grafts, Zygomatic implants anchor securely into the dense, lifelong cheekbone (zygoma).",
    ],
    highlights: [
      "Bypasses major sinus bone grafting in severe atrophy",
      "Enables fixed upper teeth even in extreme bone loss",
      "3D CBCT & stereolithographic planning",
    ],
    procedure: [
      { step: "01", title: "3D CBCT Zygoma Scan", detail: "Measures zygomatic arch density and sinus path." },
      { step: "02", title: "Specialist Placement", detail: "Performed by experienced maxillofacial & implant team." },
      { step: "03", title: "Fixed Bridge Loading", detail: "Restores full upper smile stability." },
    ],
    benefits: [
      { title: "Hope After Being Turned Away", detail: "Fixed teeth when conventional implants are impossible." },
      { title: "Single Surgery", detail: "Avoids staged multi-month bone grafts." },
    ],
    faqs: [
      { question: "Who is a candidate for Zygomatic implants?", answer: "Patients with severe upper-jaw bone resorption who want fixed teeth without 9-month staged bone grafting." },
    ],
    internalLinks: [
      { label: "Dr. Jatin Kalra (Implantologist)", description: "Advanced Full-Arch & Zygomatic Surgeon", href: "/about/team#dr-jatin-kalra" },
      { label: "Pterygoid Dental Implants", description: "Posterior tuberosity anchor implants", href: "/advanced-dentistry/pterygoid-dental-implants" },
    ],
  },
  {
    slug: "pterygoid-dental-implants",
    kind: "advanced",
    group: "Implants & Surgery",
    title: "Pterygoid Dental Implants (No Sinus Lift Required)",
    shortTitle: "Pterygoid Dental Implants",
    eyebrow: "POSTERIOR UPPER JAW ANCHORAGE",
    summary: "Dense cortical bone anchorage behind the upper sinus to give back molars rock-solid fixed implant support without sinus lift surgery.",
    heroImage: "/images/clinic/opg-machine.webp",
    heroAlt: "Pterygoid implant 3D planning at Goel Dental",
    priceLabel: "Custom CBCT Evaluation",
    duration: "Single Surgical Stage",
    specialistSlug: "dr-jatin-kalra",
    overview: [
      "The back of the upper jaw often loses bone beneath the sinus cavity. Pterygoid implants engage the ultra-dense pterygoid plate of bone behind the sinus—eliminating cantilevers and skipping sinus augmentation delays.",
    ],
    highlights: [
      "Skips sinus lift grafting in the back upper jaw",
      "Supports full molar chewing strength without cantilevers",
      "Often paired with All-on-4 / All-on-6 arches",
    ],
    procedure: [
      { step: "01", title: "3D CBCT Assessment", detail: "Maps exact pterygoid plate trajectory." },
      { step: "02", title: "Precision Placement", detail: "Engages dense cortical bone cleanly." },
      { step: "03", title: "Fixed Prosthesis Support", detail: "Allows posterior molar chewing immediately after healing." },
    ],
    benefits: [
      { title: "Zero Sinus Complications", detail: "Works alongside the sinus rather than lifting its membrane." },
      { title: "Stronger Posterior Bite", detail: "Prevents bridge flexing at back molars." },
    ],
    faqs: [
      { question: "Are Pterygoid implants safe?", answer: "Yes, when planned with 3D CBCT imaging and placed by trained implant specialists, they show excellent long-term stability." },
    ],
    internalLinks: [
      { label: "Dr. Jatin Kalra (Implantologist)", description: "Implant & Oral Rehabilitation Specialist", href: "/about/team#dr-jatin-kalra" },
      { label: "Sinus Lift Surgery", description: "Compare Pterygoid implants with sinus augmentation", href: "/advanced-dentistry/sinus-lift-surgery" },
    ],
  },
  {
    slug: "computer-guided-implant-placement",
    kind: "advanced",
    group: "CAD/CAM & 3D",
    title: "Computer-Guided Keyhole Dental Implant Placement",
    shortTitle: "Computer Guided Implant Placement",
    eyebrow: "3D PRINTED SURGICAL SLEEVE PRECISION",
    summary: "Virtual 3D CBCT implant surgery transferred to a custom 3D-printed surgical template for suture-free, predictable keyhole placement.",
    heroImage: "/images/clinic/implant-model.webp",
    heroAlt: "Computer-guided dental implant placement at Goel Dental",
    priceLabel: "CBCT + Guide Supplement",
    duration: "30 Mins",
    specialistSlug: "dr-jatin-kalra",
    overview: [
      "By merging your 3D CBCT jawbone scan with your 3D intraoral gum scan, we design the final tooth position first and work backward to place the implant in the exact ideal spot via a custom 3D-printed surgical sleeve.",
    ],
    highlights: [
      "Pinpoint angle & depth planned virtually beforehand",
      "Often stitch-free (flapless) with minimal bleeding",
      "Ideal for diabetic patients, seniors & multiple implants",
    ],
    procedure: [
      { step: "01", title: "Dual 3D Scan Merge", detail: "CBCT bone + optical gum surface fused digitally." },
      { step: "02", title: "3D Surgical Stent Print", detail: "Biocompatible guide printed with titanium sleeves." },
      { step: "03", title: "Keyhole Placement", detail: "Implant placed accurately through the sleeve in minutes." },
    ],
    benefits: [
      { title: "Faster Healing", detail: "Tiny 4mm openings heal much faster than traditional incisions." },
      { title: "Crown-Driven Accuracy", detail: "Guarantees straight, natural-looking screw-retained crowns." },
    ],
    faqs: [
      { question: "Who benefits most from computer-guided implants?", answer: "Patients placing multiple implants, front-tooth aesthetic implants, or anyone wanting minimal downtime and swelling." },
    ],
    internalLinks: [
      // { label: "Robotic Dentistry (Claronav EVO)", description: "Real-time dynamic navigation alternative", href: "/advanced-dentistry/robotic-dentistry" },
      { label: "Dental Implants", description: "Explore all implant brands & pricing", href: "/treatments/dental-implants" },
    ],
  },
  {
    slug: "sinus-lift-surgery",
    kind: "advanced",
    group: "Implants & Surgery",
    title: "Sinus Lift & Bone Grafting Surgery in South Delhi",
    shortTitle: "Sinus Lift Surgery",
    eyebrow: "IMPLANT SITE PREPARATION",
    summary: "Gentle direct and indirect sinus floor elevation with biocompatible bone grafts to build safe vertical bone height for upper molar implants.",
    heroImage: "/images/clinic/opg-machine.webp",
    heroAlt: "CBCT evaluation for sinus lift surgery at Goel Dental",
    priceLabel: "₹12,000 – ₹30,000",
    duration: "45 – 60 Mins",
    specialistSlug: "dr-jatin-kalra",
    overview: [
      "After upper back molars are missing for years, the maxillary sinus naturally expands downward, leaving too little bone height to hold a standard implant.",
      "A gentle indirect (crestal) or lateral-window sinus lift elevates the delicate sinus membrane and places mineral bone graft—creating solid bone foundation for lifelong upper molar implants.",
    ],
    highlights: [
      "3D CBCT mapping of sinus septa and membrane thickness",
      "Piezo-surgical instrumentation protects the delicate sinus lining",
      "FDA/CE-certified xenograft & synthetic bone minerals",
    ],
    procedure: [
      { step: "01", title: "3D Sinus CBCT", detail: "Measures exact residual bone height in millimeters." },
      { step: "02", title: "Membrane Elevation", detail: "Gentle lifting under local anesthesia." },
      { step: "03", title: "Bone Graft & Implant", detail: "Simultaneous implant placement when 4–5mm native bone exists." },
    ],
    benefits: [
      { title: "Enables Back Molars", detail: "Restores full chewing power in long-missing molar sites." },
      { title: "Piezo Safety", detail: "Ultrasonic bone tips cut only bone without tearing soft membrane." },
    ],
    faqs: [
      { question: "Can my implant be placed at the same time as a sinus lift?", answer: "Often yes! When 4–5mm of native bone remains for initial stability, we perform the sinus lift and place the implant in the same visit." },
    ],
    internalLinks: [
      { label: "Dental Implants", description: "Implant options after bone preparation", href: "/treatments/dental-implants" },
      { label: "Pterygoid Dental Implants", description: "Graftless upper back jaw alternative", href: "/advanced-dentistry/pterygoid-dental-implants" },
    ],
  },
];

const ADVANCED_SLUG_ALLOWLIST = new Set([
  "microscopic-root-canal",
  "microscopic-tooth-fillings",
  "ems-gbt-airflow-teeth-cleaning",
  "same-day-cad-cam-crown",
  "same-day-cad-cam-bridge",
  "same-day-cad-cam-porcelain-ceramic-zirconia-veneer",
  "same-day-cad-cam-implant-crown",
  "3d-printed-dental-prosthesis",
  "digital-smile-design",
  "front-teeth-cosmetic-dentistry",
  "single-sitting-root-canal",
  "robotic-dentistry",
  "all-on-4-6-dental-implants",
  "computer-guided-implant-placement",
  "sinus-lift-surgery",
  "zygomatic-pterygoid-dental-implants",
]);

const combinedImplantTreatment: TreatmentItem = {
  slug: "zygomatic-pterygoid-dental-implants",
  kind: "advanced",
  group: "Complex Full Arch & Surgical Implantology",
  title: "Zygomatic & Pterygoid Dental Implants for Severe Upper-Jaw Bone Loss",
  shortTitle: "Zygomatic & Pterygoid Dental Implants",
  eyebrow: "GRAFTLESS ADVANCED IMPLANT ANCHORAGE",
  summary: "Specialist dental implant solutions that anchor fixed replacement teeth in the cheekbone or posterior upper-jaw bone when conventional implants are not feasible.",
  heroImage: "/images/clinic/opg-machine.webp",
  heroAlt: "3D CBCT planning for zygomatic and pterygoid dental implants",
  priceLabel: "Custom CBCT evaluation",
  duration: "Specialist consultation + surgical stage",
  specialistSlug: "dr-jatin-kalra",
  overview: [
    "Zygomatic and pterygoid implants are advanced alternatives for severe upper-jaw bone loss. Zygomatic implants use the dense cheekbone, while pterygoid implants engage the posterior upper-jaw bone.",
    "Treatment eligibility depends on 3D CBCT bone mapping, sinus anatomy, bite requirements, and the patient's medical and periodontal status.",
  ],
  highlights: [
    "3D CBCT-led graftless implant planning",
    "Options for severe upper-jaw resorption",
    "Fixed full-arch rehabilitation when suitable",
  ],
  procedure: [
    { step: "01", title: "CBCT & Medical Assessment", detail: "Maps bone, sinus and nerve anatomy before surgery." },
    { step: "02", title: "Specialist Implant Planning", detail: "Selects zygomatic, pterygoid or conventional implant support." },
    { step: "03", title: "Fixed Prosthesis Rehabilitation", detail: "Restores the upper arch with a planned temporary or final bridge." },
  ],
  benefits: [
    { title: "Avoids Major Grafts", detail: "May eliminate staged sinus or bone graft delays in selected cases." },
    { title: "Specialist-Led Planning", detail: "Uses 3D anatomy to assess risk and long-term fixed teeth support." },
  ],
  faqs: [
    { question: "Are Zygomatic and Pterygoid implants suitable for every patient?", answer: "No. Suitability requires specialist clinical and 3D imaging assessment. Conventional, guided, All-on-4/6, sinus-lift or grafting options may be safer or more appropriate for individual anatomy." },
  ],
  internalLinks: [
    { label: "All-on-4 & All-on-6 Implants", description: "Compare full-arch fixed implant rehabilitation", href: "/advanced-dentistry/all-on-4-6-dental-implants" },
    { label: "Sinus Lift Surgery", description: "Compare graft-based upper molar implant preparation", href: "/advanced-dentistry/sinus-lift-surgery" },
  ],
};

const ADVANCED_CLUSTER_MAP: Record<string, { group: string; order: number }> = {
  "ems-gbt-airflow-teeth-cleaning": { group: "Advanced Tooth Saving Procedures", order: 1 },
  "microscopic-root-canal": { group: "Advanced Tooth Saving Procedures", order: 2 },
  "single-sitting-root-canal": { group: "Advanced Tooth Saving Procedures", order: 3 },
  "microscopic-tooth-fillings": { group: "Advanced Tooth Saving Procedures", order: 4 },
  "same-day-cad-cam-crown": { group: "Chairside CEREC Same-Day Suite", order: 5 },
  "same-day-cad-cam-bridge": { group: "Chairside CEREC Same-Day Suite", order: 6 },
  "same-day-cad-cam-implant-crown": { group: "Chairside CEREC Same-Day Suite", order: 7 },
  "same-day-cad-cam-porcelain-ceramic-zirconia-veneer": { group: "Chairside CEREC Same-Day Suite", order: 8 },
  "digital-smile-design": { group: "3D Digital Smile and Lab Suite", order: 9 },
  "front-teeth-cosmetic-dentistry": { group: "3D Digital Smile and Lab Suite", order: 10 },
  "3d-printed-dental-prosthesis": { group: "3D Digital Smile and Lab Suite", order: 11 },
  "computer-guided-implant-placement": { group: "Complex Full Arch & Surgical Implantology", order: 12 },
  "all-on-4-6-dental-implants": { group: "Complex Full Arch & Surgical Implantology", order: 13 },
  "zygomatic-pterygoid-dental-implants": { group: "Complex Full Arch & Surgical Implantology", order: 14 },
  "sinus-lift-surgery": { group: "Complex Full Arch & Surgical Implantology", order: 15 },
  "robotic-dentistry": { group: "Complex Full Arch & Surgical Implantology", order: 16 },
};

export const ADVANCED_TREATMENTS: TreatmentItem[] = [
  ...ALL_ADVANCED_TREATMENTS.filter((treatment) => ADVANCED_SLUG_ALLOWLIST.has(treatment.slug)).map((treatment) => ({
    ...treatment,
    group: ADVANCED_CLUSTER_MAP[treatment.slug]?.group ?? treatment.group,
  })),
  combinedImplantTreatment,
].sort((a, b) => (ADVANCED_CLUSTER_MAP[a.slug]?.order ?? 99) - (ADVANCED_CLUSTER_MAP[b.slug]?.order ?? 99));

export const ALL_TREATMENTS: TreatmentItem[] = [...STANDARD_TREATMENTS, ...ADVANCED_TREATMENTS];

export function getTreatmentBySlug(slug: string, kind?: TreatmentKind): TreatmentItem | undefined {
  return ALL_TREATMENTS.find((item) => item.slug === slug && (!kind || item.kind === kind));
}

