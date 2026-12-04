export interface DoctorProfile {
  slug: string;
  name: string;
  role: string;
  qualifications: string;
  registration?: string;
  experience: string;
  bio: string;
  specialties: string[];
  image: string;
  initials: string;
  phone: string;
}

export interface TechnologyItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  clinicalBenefit: string;
  image: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  system: string;
  shadeOrResult: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  altBefore: string;
  altAfter: string;
}

export interface FeeCategory {
  id: string;
  title: string;
  subtitle: string;
  rows: { item: string; note: string; fee: string }[];
}

export const CLINIC_INFO = {
  brandName: "Goel Dental",
  tagline: "Advanced Dentistry | India",
  trustStrip: "4.8★ (719+ Google Reviews) • QCI Certified • 16+ Years in South Delhi",
  phoneDisplay: "+91 93102 07552",
  phoneRaw: "+919310207552",
  phoneShort: "9310207552",
  emergencyPhoneDisplay: "+91 88269 48621",
  emergencyPhoneRaw: "+918826948621",
  landlineDisplay: "011-40560848",
  landlineRaw: "01140560848",
  email: "info@goeldentalcare.com",
  whatsappBase: "https://wa.me/919310207552",
  hoursPrimary: "Saturday – Thursday, 9:30 AM – 8:00 PM (Closed on Fridays)",
  hoursNote: "Friday: By emergency / prior appointment only",
  malviyaNagar: {
    name: "Malviya Nagar (Main Clinic)",
    address: "14/185, Ground Floor, Main Shivalik Road, Malviya Nagar, New Delhi 110017",
    landmark: "Next to Sunil Hospital, near Liberty showroom · 10 mins walk from Malviya Nagar Metro (Gate 1)",
    mapUrl: "https://maps.google.com/?q=Goel+Dental+14%2F185+Main+Shivalik+Road+Malviya+Nagar+New+Delhi",
  },
  kalkaji: {
    name: "Kalkaji Clinic",
    address: "DD-23, C/O Irene Hospital, Opp. Poornima Sethi Hospital, Kalkaji, New Delhi 110019",
    landmark: "Inside Irene Hospital, Block DD-23, Kalkaji",
    mapUrl: "https://maps.google.com/?q=Irene+Hospital+DD-23+Kalkaji+New+Delhi",
  },
};

export const DOCTORS: DoctorProfile[] = [
  {
    slug: "dr-shikha-goel",
    name: "Dr. Shikha Goel",
    role: "Director · Conservative Dentist, Endodontist & Cosmetic Specialist",
    qualifications: "BDS, MDS (Conservative Dentistry & Endodontics), Bapuji Dental College",
    registration: "Delhi State Dental Council Reg. No. A-15208",
    experience: "16+ Years · Former Research Officer, AIIMS",
    bio: "Founder & Clinical Director of Goel Dental in South Delhi. Trained in Esthetic Dentistry and Digital Smile Design, Dr. Shikha specializes in microscope-assisted single-sitting root canals, EMS GBT biofilm care, Philips Zoom! whitening, and same-day CEREC CAD/CAM ceramic crowns and minimal-prep Emax veneers.",
    specialties: ["Microscopic Root Canal", "CEREC Same-Day Crowns", "Emax Veneers & Smile Design", "Teeth Whitening"],
    image: "/images/clinic/dr-shikha-portrait.webp",
    initials: "SG",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-jatin-kalra",
    name: "Dr. Jatin Kalra",
    role: "Implantologist & Oral Rehabilitation Specialist",
    qualifications: "BDS, MDS · Advanced Implantology & Full-Arch Rehabilitation",
    experience: "14+ Years",
    bio: "Leads surgical implantology and full-arch reconstructions at Goel Dental, covering CBCT-guided single implants, Claronav robotic implant placement, All-on-4 / All-on-6 protocols, sinus lifts, and zygomatic/pterygoid implants for severe bone loss.",
    specialties: ["Dental Implants", "All-on-4 / All-on-6", "Zygomatic & Pterygoid Implants", "Robotic Implant Surgery"],
    image: "/images/clinic/dr-shikha-implant.webp",
    initials: "JK",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-ambika-sharma",
    name: "Dr. Ambika Sharma",
    role: "Periodontist & Gum Specialist",
    qualifications: "BDS (DAV Yamunanagar), MDS Periodontology (Govt Dental College, Ahmedabad)",
    experience: "13+ Years · Former Senior Resident, AIIMS (3 Years)",
    bio: "Specializes in laser gum depigmentation, gummy smile contouring, flap surgeries, bone grafting, splinting for mobile teeth, and periodontal maintenance alongside EMS GBT Airflow therapy.",
    specialties: ["Periodontal & Gum Surgery", "Laser Gum Lift", "Bone Grafting", "EMS GBT Maintenance"],
    image: "https://www.goeldentalcare.com/wp-content/uploads/2019/10/logo-1.jpg",
    initials: "AS",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-prince-bedi",
    name: "Dr. Prince Bedi",
    role: "Senior Orthodontist & Clear Aligner Specialist",
    qualifications: "BDS, MDS (Orthodontics & Dentofacial Orthopedics)",
    experience: "12+ Years",
    bio: "Plans customized smile alignment using Invisalign clear aligners, Made-in-India clear aligners, ceramic/self-ligating braces, and post-orthodontic Erkoform retainers for teens and adults.",
    specialties: ["Invisalign Clear Aligners", "Ceramic & Metal Braces", "Retainers", "Teen Orthodontics"],
    image: "https://www.goeldentalcare.com/wp-content/uploads/2019/10/dentist3.jpg",
    initials: "PB",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-saloni-gupta",
    name: "Dr. Saloni Gupta",
    role: "Oral & Maxillofacial Surgeon",
    qualifications: "BDS, MDS (Oral & Maxillofacial Surgery)",
    experience: "11+ Years",
    bio: "Focuses on atraumatic simple extractions, impacted wisdom tooth surgical removals, cyst enucleation, and painless surgical care using nitrous oxide conscious sedation for anxious patients.",
    specialties: ["Impacted Wisdom Teeth", "Atraumatic Extractions", "Minor Oral Surgery", "Sedation Care"],
    image: "/images/clinic/dr-sanchaita.webp",
    initials: "SG",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-loveleen-gupta",
    name: "Dr. Loveleen Gupta",
    role: "Pediatric & Preventive Dentist",
    qualifications: "BDS, MDS (Pedodontics & Preventive Dentistry)",
    experience: "10+ Years",
    bio: "Leads Goel Dental's dedicated child-friendly suite, providing painless kids' fillings, pulpectomies (kids' root canals), pit-and-fissure sealants, habit-breaking appliances, and laughing-gas comfort care.",
    specialties: ["Kids Dentistry", "Kids Root Canal", "Fluoride & Sealants", "Nitrous Oxide Comfort"],
    image: "/images/clinic/kids-checkup.webp",
    initials: "LG",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-lobseng-neegi",
    name: "Dr. Lobseng Neegi",
    role: "Prosthodontist & Restorative Dentist",
    qualifications: "BDS, MDS (Prosthodontics & Crown & Bridge)",
    experience: "10+ Years",
    bio: "Specializes in full-mouth rehabilitation, precision fixed partial dentures (bridges), implant-supported overdentures, and 3D-printed prosthetics designed via digital intraoral scans.",
    specialties: ["Full Mouth Rehab", "Crowns & Bridges", "Implant Dentures", "3D Printed Prosthesis"],
    image: "/images/clinic/dr-nisheet.webp",
    initials: "LN",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-akansha-uniyal",
    name: "Dr. Akansha Uniyal",
    role: "In-House Dentist & Oral Pathologist",
    qualifications: "BDS, MDS (Oral Pathology), Maulana Azad Dental College, New Delhi",
    experience: "8+ Years",
    bio: "Oversees thorough oral diagnosis, screening, digital X-ray interpretation, and patient education at Goel Dental's Malviya Nagar center.",
    specialties: ["Diagnostic Screening", "Oral Pathology", "Preventive Care", "Restorative Support"],
    image: "/images/clinic/dr-akansha.webp",
    initials: "AU",
    phone: "+91 93102 07552",
  },
];

export const TECHNOLOGIES: TechnologyItem[] = [
  {
    id: "dental-microscope",
    name: "Dental Operating Microscope",
    category: "Endodontics & Magnification",
    summary: "4× to 25× optical magnification with shadow-free coaxial illumination for finding hidden canals and hairline fractures.",
    clinicalBenefit: "Increases root canal success rates and preserves healthy tooth structure during microscopic fillings.",
    image: "/images/clinic/microscope.webp",
  },
  {
    id: "cerec-system",
    name: "CEREC CAD/CAM System",
    category: "Same-Day Restorations",
    summary: "Chairside 3D optical scanning, digital crown design, and precision ceramic/zirconia milling in a single visit.",
    clinicalBenefit: "Eliminates messy putty impressions, temporary crowns, and 7-day lab waits.",
    image: "/images/clinic/tour-digital-zone.webp",
  },
  {
    id: "ems-gbt-air-flow",
    name: "Swiss EMS GBT Airflow",
    category: "Preventive Hygiene",
    summary: "Guided Biofilm Therapy using warm water and gentle erythritol powder jet polishing.",
    clinicalBenefit: "Painlessly removes tobacco, coffee, tea stains and biofilm without scratching enamel or implants.",
    image: "/images/clinic/scaling-polishing.webp",
  },
  {
    id: "claronav-evo-robot",
    name: "Claronav EVO Dental Robot",
    category: "Robotic Implant Surgery",
    summary: "Dynamic real-time optical navigation guiding implant drill angle, depth, and trajectory to sub-millimeter accuracy.",
    clinicalBenefit: "Minimally invasive keyhole implant placement with faster healing and zero nerve/sinus guesswork.",
    image: "/images/clinic/implant-model.webp",
  },
  {
    id: "opg-cbct",
    name: "OPG & 3D CBCT Imaging",
    category: "Digital Diagnostics",
    summary: "On-site full-mouth panoramic OPG and ultra-low-dose 3D Cone Beam CT imaging.",
    clinicalBenefit: "Maps jawbone density, nerve paths, and impacted wisdom teeth in seconds before treatment starts.",
    image: "/images/clinic/opg-machine.webp",
  },
  {
    id: "3d-intra-oral-scan",
    name: "3D Intraoral Digital Scanner",
    category: "Digital Impressions",
    summary: "Radiation-free optical camera capturing thousands of frames per second to build a micron-accurate 3D model.",
    clinicalBenefit: "No gagging from silicone trays; instant preview for Invisalign, crowns, and veneers.",
    image: "/images/clinic/invisalign-case.webp",
  },
  {
    id: "ray-face-scan",
    name: "RayFace 3D Facial Scanner",
    category: "Digital Smile Design",
    summary: "One-shot 3D facial capture aligning lip dynamics, facial symmetry, and dental proportions.",
    clinicalBenefit: "Lets you preview your bespoke smile makeover on your own face before touching a single tooth.",
    image: "/images/clinic/zoom-whitening.webp",
  },
  {
    id: "philips-zoom",
    name: "Philips Zoom! WhiteSpeed LED",
    category: "Cosmetic Whitening",
    summary: "Patented Blue LED accelerator with variable intensity settings paired with pH-balanced whitening gel.",
    clinicalBenefit: "Lifts natural enamel by 8–10+ shades in 45–60 minutes with gum barrier protection.",
    image: "/images/clinic/zoom-whitening.webp",
  },
  {
    id: "dental-laser",
    name: "Soft-Tissue Dental Laser",
    category: "Laser Dentistry",
    summary: "Precision diode laser for bloodless gum contouring, depigmentation, frenectomy, and canal disinfection.",
    clinicalBenefit: "Minimal bleeding, rarely needs stitches, and significantly faster soft-tissue recovery.",
    image: "/images/clinic/tour-operatories.webp",
  },
  {
    id: "erkoform-3d-motion",
    name: "Erkoform 3D Motion",
    category: "Thermoforming Lab",
    summary: "Automated precision thermoforming system for custom night guards, sports mouthguards, and clear retainers.",
    clinicalBenefit: "Uniform thickness and snug occlusal balance that protects teeth from nighttime grinding (bruxism).",
    image: "/images/clinic/invisalign-case.webp",
  },
  {
    id: "3d-printing",
    name: "Medical-Grade 3D Printing",
    category: "Digital Prosthodontics",
    summary: "High-resolution biocompatible resin 3D printing for surgical implant guides, mock-up models, and prostheses.",
    clinicalBenefit: "Faster turnaround and exact digital fit for surgical guides, night guards, and temporary bridges.",
    image: "/images/clinic/tour-digital-zone.webp",
  },
  {
    id: "nitrous-oxide",
    name: "Nitrous Oxide Conscious Sedation",
    category: "Anxiety-Free Care",
    summary: "Titrated laughing-gas relaxation for anxious adults and pediatric patients while remaining awake and responsive.",
    clinicalBenefit: "Wears off within minutes after treatment so you can comfortably return to your day.",
    image: "/images/clinic/kids-checkup.webp",
  },
  {
    id: "digital-xray",
    name: "Digital RVG X-Ray Sensors",
    category: "Low-Dose Diagnostics",
    summary: "Instant chairside single-tooth digital radiographs displayed on screen with up to 80% less radiation than film.",
    clinicalBenefit: "Helps you visually see cavities, bone levels, and root canals alongside your dentist.",
    image: "/images/clinic/tour-opg.webp",
  },
  {
    id: "operating-loupes",
    name: "Ergonomic Surgical Loupes",
    category: "Precision Optics",
    summary: "High-clarity Galilean and Keplerian loupes with LED headlights worn during routine restorative and crown preps.",
    clinicalBenefit: "Sharper crown margins and ultra-conservative cavity preparations.",
    image: "/images/clinic/patient-dentist.webp",
  },
  {
    id: "xmart-rotary",
    name: "Dentsply X-Smart Rotary Endodontics",
    category: "Endodontics",
    summary: "Torque-controlled flexible nickel-titanium rotary instrumentation for curved and narrow root canals.",
    clinicalBenefit: "Enables calm, quiet, and single-sitting root canal shaping without manual fatigue.",
    image: "/images/clinic/rct-model.webp",
  },
  {
    id: "elements-system-b",
    name: "Elements System B 3D Obturation",
    category: "Endodontics",
    summary: "Continuous-wave warm gutta-percha obturation sealing main and accessory lateral root canals in 3D.",
    clinicalBenefit: "Hermetic root sealing to prevent bacterial re-infection long-term.",
    image: "/images/clinic/rct-model.webp",
  },
  {
    id: "j-morita-apex-locator",
    name: "J. Morita Root ZX Apex Locator",
    category: "Endodontics",
    summary: "Japanese gold-standard electronic working-length measurement accurate even in the presence of fluid.",
    clinicalBenefit: "Prevents over-instrumentation beyond the root tip, drastically reducing post-RCT soreness.",
    image: "/images/clinic/microscope.webp",
  },
  {
    id: "renfert-sandblaster",
    name: "Renfert Micro-Sandblaster",
    category: "Adhesive Bonding",
    summary: "Aluminum-oxide micro-etching of tooth surfaces, crowns, and veneers prior to adhesive cementation.",
    clinicalBenefit: "Significantly boosts bond strength so ceramic crowns, inlays, and veneers stay securely bonded.",
    image: "/images/clinic/tour-sterilisation.webp",
  },
  {
    id: "ultrasonic-scaler",
    name: "Piezo Ultrasonic Scaler",
    category: "Preventive Hygiene",
    summary: "Gentle high-frequency micro-vibrations with warm water irrigation to dislodge hardened calculus.",
    clinicalBenefit: "Efficiently clears stubborn tartar above and below the gumline with minimal sensitivity.",
    image: "/images/clinic/scaling-polishing.webp",
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "ems-gbt-stain-lift",
    title: "Dull Enamel & Heavy Stain Lift (EMS GBT + Brightening)",
    system: "Swiss EMS GBT + Clinical Whitening",
    shadeOrResult: "Single-visit stain clearance",
    summary: "Heavy extrinsic coffee, tea, and tartar deposits lifted painlessly in one appointment without scratching enamel.",
    beforeImage: "/images/clinic/ba-cleaning-before.webp",
    afterImage: "/images/clinic/ba-cleaning-after.webp",
    beforeLabel: "Before Cleaning",
    afterLabel: "After EMS GBT",
    altBefore: "Before and after Philips Zoom teeth whitening shade improvement at Goel Dental Delhi",
    altAfter: "Teeth after EMS Airflow cleaning and brightening at Goel Dental Malviya Nagar",
  },
  {
    id: "veneers-smile-lift",
    title: "Yellowed & Uneven Front Teeth Brightening",
    system: "E.max Porcelain Veneers & Digital Smile Design",
    shadeOrResult: "Permanent shade & symmetry lift",
    summary: "Uneven, discolored upper incisors transformed with ultra-thin ceramic veneers matched to natural facial aesthetics.",
    beforeImage: "/images/clinic/ba-veneers-before.webp",
    afterImage: "/images/clinic/ba-veneers-after.webp",
    beforeLabel: "Before Veneers",
    afterLabel: "After E.max",
    altBefore: "Before and after professional yellow teeth bleaching and veneers in Malviya Nagar South Delhi",
    altAfter: "Front teeth after E.max ceramic veneers at Goel Dental South Delhi",
  },
  {
    id: "invisalign-alignment",
    title: "Gap Closure & Smile Alignment",
    system: "Invisalign Clear Aligners",
    shadeOrResult: "Balanced, gap-free arch",
    summary: "Wide front-tooth spacing closed discreetly using digital 3D scan-planned clear aligners.",
    beforeImage: "/images/clinic/ba-invisalign-before.webp",
    afterImage: "/images/clinic/ba-invisalign-after.webp",
    beforeLabel: "Before Aligners",
    afterLabel: "After Invisalign",
    altBefore: "Wide gaps between front teeth before Invisalign treatment at Goel Dental",
    altAfter: "Before and after single-visit and aligner smile transformation at Goel Dental",
  },
];

export const CLINIC_TOUR_PHOTOS = [
  { src: "/images/clinic/tour-entrance.webp", title: "Ground-Level Clinic Entrance", caption: "Easy street-level access on Main Shivalik Road, Malviya Nagar" },
  { src: "/images/clinic/tour-reception.webp", title: "Reception & Waiting Lounge", caption: "Calm, unhurried welcome area with transparent fee guidance" },
  { src: "/images/clinic/tour-operatories.webp", title: "Private Treatment Operatories", caption: "Bright, ergonomically equipped rooms including a separate kids' suite" },
  { src: "/images/clinic/tour-digital-zone.webp", title: "CEREC & 3D Digital Zone", caption: "On-site intraoral scanning, CAD/CAM design, and ceramic milling" },
  { src: "/images/clinic/tour-opg.webp", title: "On-Site OPG & CBCT Imaging", caption: "Immediate panoramic X-rays and 3D CT bone mapping under one roof" },
  { src: "/images/clinic/tour-sterilisation.webp", title: "Class-B Autoclave Sterilisation", caption: "Dedicated infection-control bay with pouched, colour-coded instruments" },
  { src: "/images/clinic/tour-consultation.webp", title: "Private Consultation Room", caption: "Review your X-rays and written treatment plan before deciding" },
  { src: "/images/clinic/hero-reception.webp", title: "Clinical Care Floor", caption: "Multi-specialty specialists collaborating under one roof" },
];

export const PATIENT_REVIEWS = [
  {
    quote: "I visited Dr Shikha Goel due to severe tooth pain. She explained the cause and treatment in detail. I got one wisdom tooth removed and one root canal done… I got a single-day crown also in 1 hour, which saved me a visit.",
    author: "Rekha Uniyal",
    treatment: "Root Canal, Same-Day Crown & Wisdom Tooth",
    origin: "South Delhi",
  },
  {
    quote: "I went for an RCT. Full treatment was done in a single sitting, and even the crown was delivered the same day. Dr Shikha involved me in designing my crown.",
    author: "Sandeep Goyal",
    treatment: "Single-Sitting RCT & CAD/CAM Crown",
    origin: "Malviya Nagar",
  },
  {
    quote: "My son is currently undergoing treatment for teeth alignment with Dr Shikha Goel… I've also had my own teeth cleaned by her, and the experience was wonderful.",
    author: "Richa Hora",
    treatment: "Kids Orthodontics & Teeth Cleaning",
    origin: "South Delhi",
  },
  {
    quote: "Clean clinic, clear written fees before starting, and genuinely gentle care. My EMS Airflow cleaning removed stubborn coffee stains without any sensitivity.",
    author: "Ananya Verma",
    treatment: "EMS GBT Airflow Cleaning",
    origin: "Saket, New Delhi",
  },
];

export const VIDEO_TESTIMONIALS = [
  { id: "BbLaB6RNURU", title: "Same-day crown & root canal experience", summary: "Patient shares how single-sitting care and digital crown milling saved multiple clinic visits." },
  { id: "yzci_b4DlkQ", title: "Why she recommends Goel Dental", summary: "Comfort-first treatment, clear pricing, and attentive post-procedure follow-up in South Delhi." },
  { id: "mLdJ6nZorm8", title: "Cosmetic veneers & smile makeover journey", summary: "How digital smile design and Dr. Shikha Goel delivered natural-looking ceramic veneers." },
];

export const FEE_CATEGORIES: FeeCategory[] = [
  {
    id: "consultation-preventive",
    title: "Consultation, Diagnostics & Preventive Care",
    subtitle: "Written treatment plan provided after examination; no hidden charges.",
    rows: [
      { item: "Implant / Cosmetic Consultation", note: "Includes preliminary smile assessment", fee: "₹0 (Free)" },
      { item: "General Specialist Consultation", note: "Detailed oral exam & written plan", fee: "₹500" },
      { item: "Digital X-Ray (RVG) / Full-Mouth OPG", note: "Single-tooth RVG / Full-mouth panoramic", fee: "₹150 / ₹500" },
      { item: "3D CBCT Scan", note: "For implants, root anatomy & wisdom teeth", fee: "₹2,500 – ₹4,500" },
      { item: "Ultrasonic Scaling & Polishing", note: "Plaque, tartar & surface stain removal", fee: "₹1,500 – ₹2,500" },
      { item: "Swiss EMS GBT Airflow Cleaning", note: "Warm-water erythritol biofilm & tobacco stain therapy", fee: "₹3,500 – ₹4,500" },
      { item: "Tooth-Coloured Composite Filling", note: "Depending on cavity depth", fee: "₹800 – ₹2,500" },
    ],
  },
  {
    id: "endodontics-crowns",
    title: "Root Canal, Same-Day Crowns & Extractions",
    subtitle: "Performed with rotary files, apex locator, and optional microscope & CEREC milling.",
    rows: [
      { item: "Root Canal Treatment (Front / Premolar / Molar)", note: "Standard specialist endodontics", fee: "₹4,500 / ₹5,500 / ₹6,500" },
      { item: "Single-Sitting Root Canal", note: "When clinically indicated", fee: "₹7,500" },
      { item: "Microscopic Root Canal (4×–25× Zeiss/Dental Microscope)", note: "Complex molars, cracks & re-RCT", fee: "₹8,500" },
      { item: "Post & Core Build-up", note: "Fibre/cast post support for broken teeth", fee: "₹2,000 – ₹3,500" },
      { item: "Metal-Free Zirconia Crown", note: "3M Lava Essential / CAD-CAM Zirconia", fee: "₹8,000 – ₹12,000" },
      { item: "Same-Day CEREC CAD/CAM Ceramic Crown", note: "Scanned, designed & fitted in 1 visit", fee: "₹12,000 – ₹14,000" },
      { item: "Simple / Surgical Wisdom Tooth Extraction", note: "Depending on impaction", fee: "₹500 / ₹2,500 – ₹6,500" },
    ],
  },
  {
    id: "cosmetic-ortho",
    title: "Whitening, Veneers & Orthodontics",
    subtitle: "Hygiene + Whitening combo vouchers available (up to ₹2,500 OFF).",
    rows: [
      { item: "Pola Office Whitening (45 mins)", note: "4–6 shades lift", fee: "₹6,000" },
      { item: "Philips Dash Chairside Whitening (45 mins)", note: "6–8 shades lift with Relief ACP", fee: "₹8,000" },
      { item: "Philips Zoom! WhiteSpeed LED (45–60 mins)", note: "8–10+ shades lift · Gold Standard", fee: "₹18,000" },
      { item: "Composite Dental Bonding / Veneer", note: "Per tooth · conservative edge/gap repair", fee: "₹2,000 – ₹3,500" },
      { item: "E.max Porcelain Veneers (10-Year Warranty)", note: "Per tooth · ultra-thin CAD/CAM ceramic", fee: "₹10,000 – ₹14,000" },
      { item: "Metal / Ceramic Braces", note: "Full-arch orthodontic plan", fee: "₹30,000 – ₹45,000" },
      { item: "Made-in-India Aligners / Invisalign", note: "3D scan-planned clear aligner therapy", fee: "₹80,000 / ₹2,00,000+" },
    ],
  },
  {
    id: "implants-rehab",
    title: "Dental Implants & Full-Arch Rehabilitation",
    subtitle: "Includes international FDA/CE-approved systems; implant crown billed separately.",
    rows: [
      { item: "Adin / Alpha Bio Dental Implant", note: "Per implant fixture", fee: "₹17,000" },
      { item: "Osstem Dental Implant", note: "Per implant fixture", fee: "₹35,000" },
      { item: "Nobel Biocare Dental Implant", note: "Swedish precision implant", fee: "₹40,000 – ₹45,000" },
      { item: "Straumann Dental Implant", note: "Swiss premium implant", fee: "₹55,000" },
      { item: "All-on-4 Full-Arch Implant Rehabilitation", note: "Per arch (excluding final prosthesis)", fee: "₹90,000 – ₹1,00,000+" },
      { item: "Implant Crown (PFM / Same-Day CAD/CAM)", note: "Abutment & ceramic crown", fee: "₹8,500 – ₹17,000" },
    ],
  },
];

export const HEADER_TREATMENTS_LINKS = [
  { label: "General Dentistry", href: "/treatments/general-dentistry" },
  { label: "Teeth Cleaning", href: "/treatments/scaling-and-polishing" },
  { label: "Tooth Colored Fillings", href: "/treatments/tooth-coloured-fillings" },
  { label: "Root Canal Treatment", href: "/treatments/root-canal" },
  { label: "Dental Implants", href: "/treatments/dental-implants" },
  { label: "Teeth Whitening", href: "/treatments/teeth-whitening" },
  { label: "Porcelain Veneers", href: "/treatments/dental-veneers" },
  { label: "Invisalign & Braces", href: "/treatments/invisalign" },
  { label: "Tooth Crown & Bridge", href: "/treatments/dental-crowns" },
  { label: "Wisdom Tooth Extraction", href: "/treatments/wisdom-teeth-extraction" },
];

export const HEADER_ADVANCED_LINKS = [
  { label: "Microscopic Root Canal", href: "/advanced-dentistry/microscopic-root-canal" },
  { label: "EMS GBT Airflow Cleaning", href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning" },
  { label: "Same Day CAD/CAM Crown", href: "/advanced-dentistry/same-day-cad-cam-crown" },
  { label: "3D Smile Analysis", href: "/advanced-dentistry/3d-smile-analysis" },
  { label: "3D Printed Prosthesis", href: "/advanced-dentistry/3d-printed-dental-prosthesis" },
  { label: "Single Sitting RCT & Crown", href: "/advanced-dentistry/single-sitting-root-canal-and-crown" },
  { label: "Robotic Implant Dentistry", href: "/advanced-dentistry/robotic-dentistry" },
  { label: "All-on-4 / 6 Dental Implants", href: "/advanced-dentistry/all-on-4-6-dental-implants" },
  { label: "Zygomatic Dental Implants", href: "/advanced-dentistry/zygomatic-dental-implants" },
  { label: "Front Teeth Cosmetic Care", href: "/advanced-dentistry/front-teeth-cosmetic-dentistry" },
];

export const HEADER_ABOUT_LINKS = [
  { label: "About Goel Dental", href: "/about" },
  { label: "Team of Dentists", href: "/about/team" },
  { label: "Technology (19 Systems)", href: "/about/technology" },
  { label: "Sterilization Protocol", href: "/about/sterilization" },
  { label: "Clinic Images & Tour", href: "/about/clinic-tour" },
  { label: "Credibility & Reviews", href: "/about/credibility" },
];

