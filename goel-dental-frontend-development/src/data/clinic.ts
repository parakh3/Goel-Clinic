export interface DoctorProfile {
  slug: string;
  name: string;
  employmentBadge: "IN-HOUSE FULL-TIME" | "VISITING CONSULTANT";
  role: string;
  qualifications: string;
  registration?: string;
  experience: string;
  bio: string;
  specialties: string[];
  image?: string;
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
  imageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageFit?: "contain" | "cover";
  imageDarkBg?: boolean;
  imagePosition?: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  href: string;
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

export const PORTRAIT_CLINIC_IMAGES = new Set([
  "/images/clinic/dr-shikha-implant.webp",
  "/images/clinic/dr-shikha-goel.webp",
  "/images/clinic/dr-loveleen-gupta.webp",
  "/images/clinic/dr-prince-bedi.webp",
  "/images/clinic/dr-pravesh-bhardwaj.webp",
  "/images/clinic/dr-saloni-gupta.webp",
  "/images/clinic/dr-ambika-sharma.webp",
  "/images/clinic/opg-machine.webp",
  "/images/clinic/tour-opg.webp",
  "/images/clinic/tour-sterilisation.webp",
]);

export function isPortraitClinicImage(src: string): boolean {
  return PORTRAIT_CLINIC_IMAGES.has(src);
}

/**
 * Single source of truth for Google rating & review count across the entire site.
 * Update GOOGLE_REVIEW_COUNT here to update every page, badge, meta tag, and JSON-LD schema.
 */
export const GOOGLE_RATING = "4.8";
export const GOOGLE_REVIEW_COUNT = 723;

export const CLINIC_INFO = {
  brandName: "Goel Dental",
  tagline: "Advanced Dentistry | India",
  googleRating: GOOGLE_RATING,
  googleReviewCount: GOOGLE_REVIEW_COUNT,
  trustStrip: `${GOOGLE_RATING} (${GOOGLE_REVIEW_COUNT}+ Google Reviews) • QCI Certified • 16+ Years in South Delhi`,
  trustTickerItems: [
    "QCI Certified",
    `${GOOGLE_REVIEW_COUNT}+ Google Reviews`,
    "800+ Practo Reviews",
    "900+ Just Dial Reviews",
    "7 Step Strict Sterilization",
    "8 MDS Specialists",
    "16 Years of Trusted Dental Clinic",
    "Digital Dentistry",
  ],
  phoneDisplay: "+91 93102 07552",
  phoneRaw: "+919310207552",
  phoneShort: "9310207552",
  emergencyPhoneDisplay: "+91 88269 48621",
  emergencyPhoneRaw: "+918826948621",
  landlineDisplay: "011-40560848",
  landlineRaw: "01140560848",
  email: "info@goeldentalcare.com",
  whatsappBase: "https://wa.me/919310207552",
  social: {
    googleReviews:
      "https://www.google.com/search?q=Goel+Dental+Malviya+Nagar+New+Delhi+Reviews",
    youtube: "https://www.youtube.com/@goeldental",
    instagram: "https://www.instagram.com/goeldentalcare/",
    facebook: "https://www.facebook.com/goel.dental",
  },
  hoursPrimary: "Saturday – Thursday (9:30 AM to 8:00 PM)",
  hoursNote: "Friday: Closed (Prior appointment / emergency only) · Sunday: Open",
  malviyaNagar: {
    name: "Goel Dental — Malviya Nagar",
    address:
      "14/185-186, Lower Ground Floor, Main Shivalik Road, Malviya Nagar, New Delhi 110017",
    shortAddress:
      "14/185-186, Lower Ground Floor, Main Shivalik Road, Malviya Nagar, New Delhi - 110017",
    landmark: "Near Tata Motors",
    facilities: [
      "10 mins from Malviya Nagar Metro (Gate 1)",
      "Parking facility available",
      "Wheelchair available",
    ],
    mapUrl:
      "https://maps.google.com/?q=Goel+Dental+14%2F185-186+Main+Shivalik+Road+Malviya+Nagar+New+Delhi+110017",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Goel+Dental+14%2F185-186+Main+Shivalik+Road+Malviya+Nagar+New+Delhi+110017&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
};

export const DOCTORS: DoctorProfile[] = [
  {
    slug: "dr-shikha-goel",
    name: "Dr. Shikha Goel",
    employmentBadge: "IN-HOUSE FULL-TIME",
    role: "Director • Conservative Dentist, Endodontist & Implantologist",
    qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
    registration: "Reg. No. A-15208",
    experience: "16+ Years · Former Research Officer, AIIMS",
    bio: "Founder & Clinical Director of Goel Dental in South Delhi. With 16+ years of experience, Dr. Shikha specializes in 25× microscope-assisted root canals, same-day CEREC CAD/CAM E.max crowns & veneers, Swiss EMS GBT, Philips Zoom! whitening, and 3D CBCT-guided Osstem dental implants.",
    specialties: [
      "Microscopic Root Canal",
      "CEREC Same-Day Crowns",
      "E.max Veneers & Smile Design",
      "3D CBCT Dental Implants",
    ],
    image: "/images/clinic/dr-shikha-goel.webp",
    initials: "SG",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-loveleen-gupta",
    name: "Dr. Loveleen Gupta",
    employmentBadge: "IN-HOUSE FULL-TIME",
    role: "Prosthodontist & Full-Mouth Rehabilitation Specialist",
    qualifications: "BDS, MDS (Prosthodontics & Crown/Bridge)",
    experience: "10+ Years · In-House Full-Time",
    bio: "Full-time in-house Prosthodontist specializing in precision crowns, metal-free zirconia bridges, implant-supported prosthetics, complete & flexible dentures, and functional bite rehabilitation for natural comfort and aesthetics.",
    specialties: [
      "Precision Crowns & Bridges",
      "Full-Mouth Rehabilitation",
      "Implant Prosthetics",
      "Complete & Flexible Dentures",
    ],
    image: "/images/clinic/dr-loveleen-gupta.webp",
    initials: "LG",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-prince-bedi",
    name: "Dr. Prince Bedi",
    employmentBadge: "VISITING CONSULTANT",
    role: "Orthodontist & Dentofacial Orthopedist",
    qualifications: "BDS, MDS (Orthodontics & Dentofacial Orthopedics)",
    registration: "Reg. No. A-17146",
    experience: "12+ Years",
    bio: "Leads orthodontic care across Invisalign® & Novoalign clear aligners, metal, ceramic, and lingual braces, growth modification appliances for growing children, and 24-hour Erkoform retainers.",
    specialties: [
      "Invisalign® & Novoalign Aligners",
      "Metal, Ceramic & Lingual Braces",
      "Kids Growth Appliances",
      "24-Hr Erkoform Retainers",
    ],
    image: "/images/clinic/dr-prince-bedi.webp",
    initials: "PB",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-parvesh-bhardwaj",
    name: "Dr. Pravesh Bhardwaj",
    employmentBadge: "VISITING CONSULTANT",
    role: "Pediatric & Preventive Dentist",
    qualifications: "BDS, MDS (Pedodontics & Preventive Dentistry)",
    registration: "Reg. No. A-13171",
    experience: "11+ Years",
    bio: "Specializes in tear-free dental care for infants, children, and teens—providing fluoride & colorful glitter fillings, preventive pit & fissure sealants, pediatric pulp therapy, space maintainers, and Nitrous Oxide comfort care.",
    specialties: [
      "Kids Fillings & Sealants",
      "Pediatric Pulp Therapy",
      "Space Maintainers",
      "Nitrous Oxide Comfort Care",
    ],
    image: "/images/clinic/dr-pravesh-bhardwaj.webp",
    initials: "PB",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-saloni-gupta",
    name: "Dr. Saloni Gupta",
    employmentBadge: "VISITING CONSULTANT",
    role: "Oral & Maxillofacial Surgeon",
    qualifications: "BDS, MDS (Oral & Maxillofacial Surgery)",
    registration: "Reg. No. A-12918",
    experience: "11+ Years",
    bio: "Focuses on atraumatic simple extractions, impacted wisdom tooth surgical removals with PRF healing support, cyst enucleation, and gentle surgical care with Nitrous Oxide relaxation when needed.",
    specialties: [
      "Impacted Wisdom Teeth",
      "PRF Healing Support",
      "Atraumatic Extractions",
      "Nitrous Oxide Sedation",
    ],
    image: "/images/clinic/dr-saloni-gupta.webp",
    initials: "SG",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-ambika-sharma",
    name: "Dr. Ambika Sharma",
    employmentBadge: "VISITING CONSULTANT",
    role: "Periodontist & Gum Specialist",
    qualifications: "BDS, MDS (Periodontology)",
    registration: "Reg. No. HN-1338-A",
    experience: "13+ Years · Former Senior Resident, AIIMS (3 Years)",
    bio: "Specializes in laser gum depigmentation, gummy smile contouring, flap surgeries, bone grafting, splinting for mobile teeth, and periodontal maintenance alongside Swiss EMS GBT Airflow therapy.",
    specialties: [
      "Laser Gum Contouring",
      "Periodontal Flap & Bone Grafts",
      "EMS GBT Airflow Therapy",
      "Splinting for Mobile Teeth",
    ],
    image: "/images/clinic/dr-ambika-sharma.webp",
    initials: "AS",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-jatin-kalra",
    name: "Dr. Jatin Kalra",
    employmentBadge: "VISITING CONSULTANT",
    role: "Implantologist & Oral Rehabilitation Specialist",
    qualifications: "BDS, MDS · Advanced Implantology & Full-Arch Rehabilitation",
    experience: "14+ Years",
    bio: "Leads surgical implantology and full-arch reconstructions at Goel Dental, covering CBCT-guided single implants, Claronav robotic implant placement, All-on-4 / All-on-6 protocols, sinus lifts, and zygomatic/pterygoid implants for severe bone loss.",
    specialties: [
      "Dental Implants",
      "All-on-4 / All-on-6",
      "Zygomatic & Pterygoid Implants",
      "Robotic Implant Surgery",
    ],
    initials: "JK",
    phone: "+91 93102 07552",
  },
  {
    slug: "dr-akansha-uniyal",
    name: "Dr. Akansha Uniyal",
    employmentBadge: "IN-HOUSE FULL-TIME",
    role: "In-House Dentist & Oral Pathologist",
    qualifications: "BDS, MDS (Oral Pathology), Maulana Azad Dental College, New Delhi",
    experience: "8+ Years",
    bio: "Oversees thorough oral diagnosis, screening, digital X-ray interpretation, and patient education at Goel Dental's Malviya Nagar center.",
    specialties: [
      "Diagnostic Screening",
      "Oral Pathology",
      "Preventive Care",
      "Restorative Support",
    ],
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
    image: "/images/technology/labomed-25x-dental-operating-microscope.webp",
    imageAlt: "High-magnification surgical microscope for root canal care in South Delhi",
    ctaLabel: "Explore Microscopic Root Canal",
    ctaHref: "/advanced-dentistry/microscopic-root-canal",
    imageFit: "cover",
  },
  {
    id: "cerec-system",
    name: "CEREC CAD/CAM System",
    category: "Same-Day Restorations",
    summary: "Chairside 3D optical scanning, digital crown design, and precision ceramic/zirconia milling in a single visit.",
    clinicalBenefit: "Eliminates messy putty impressions, temporary crowns, and 7-day lab waits.",
    image: "/images/technology/dentsply-sirona-cerec-cad-cam-suite.webp",
    imageAlt: "Chairside optical scanner and milling unit for single-visit crowns in Delhi",
    ctaLabel: "Explore Same-Day Crowns",
    ctaHref: "/advanced-dentistry/same-day-cad-cam-crown",
    imageFit: "contain",
  },
  {
    id: "ems-gbt-air-flow",
    name: "Swiss EMS GBT Airflow",
    category: "Preventive Hygiene",
    summary: "Guided Biofilm Therapy using warm water and gentle erythritol powder jet polishing.",
    clinicalBenefit: "Painlessly removes tobacco, coffee, tea stains and biofilm without scratching enamel or implants.",
    image: "/images/technology/swiss-ems-gbt-airflow-prophylaxis-master.webp",
    imageAlt: "Warm-water biofilm polishing machine for painless stain removal at Goel Dental",
    ctaLabel: "Explore Air Flow Cleaning",
    ctaHref: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
    imageFit: "cover",
    imagePosition: "center 18%",
  },
  {
    id: "claronav-evo-robot",
    name: "Claronav EVO Dental Robot",
    category: "Robotic Implant Surgery",
    summary: "Dynamic real-time optical navigation guiding implant drill angle, depth, and trajectory to sub-millimeter accuracy.",
    clinicalBenefit: "Minimally invasive keyhole implant placement with faster healing and zero nerve/sinus guesswork.",
    image: "",
    imageAlt: "Optical computer-guided navigation system for keyhole implant surgery in Delhi",
    ctaLabel: "Explore Guided Implant Surgery",
    ctaHref: "/advanced-dentistry/computer-guided-implant-placement",
  },
  {
    id: "opg-cbct",
    name: "OPG & 3D CBCT Imaging",
    category: "Digital Diagnostics",
    summary: "On-site full-mouth panoramic OPG and ultra-low-dose 3D Cone Beam CT imaging.",
    clinicalBenefit: "Maps jawbone density, nerve paths, and impacted wisdom teeth in seconds before treatment starts.",
    image: "/images/technology/opg-3d-cbct-imaging-system.webp",
    imageAlt: "Low-dose panoramic and 3D cone beam scanner for jawbone diagnostics in Delhi",
    ctaLabel: "Explore Dental Implants",
    ctaHref: "/treatments/dental-implants",
    imageFit: "cover",
    imagePosition: "center 14%",
  },
  {
    id: "3d-intra-oral-scan",
    name: "3D Intraoral Digital Scanner",
    category: "Digital Impressions",
    summary: "Radiation-free optical camera capturing thousands of frames per second to build a micron-accurate 3D model.",
    clinicalBenefit: "No gagging from silicone trays; instant preview for Invisalign, crowns, and veneers.",
    image: "/images/technology/3d-intraoral-optical-scanner.webp",
    imageAlt: "Radiation-free digital camera capturing accurate 3D tooth impressions in South Delhi",
    ctaLabel: "Explore Invisalign & Clear Aligners",
    ctaHref: "/treatments/invisalign-clear-aligners",
    imageFit: "contain",
    imageDarkBg: true,
  },
  {
    id: "ray-face-scan",
    name: "RayFace 3D Facial Scanner",
    category: "Digital Smile Design",
    summary: "One-shot 3D facial capture aligning lip dynamics, facial symmetry, and dental proportions.",
    clinicalBenefit: "Lets you preview your bespoke smile makeover on your own face before touching a single tooth.",
    image: "/images/technology/rayface-3d-facial-scanner.webp",
    imageAlt: "One-shot 3D facial capture system for digital smile makeover previews in Delhi",
    ctaLabel: "Explore Digital Smile Design",
    ctaHref: "/advanced-dentistry/digital-smile-design",
    imageFit: "contain",
  },
  {
    id: "philips-zoom",
    name: "Philips Zoom! WhiteSpeed LED",
    category: "Cosmetic Whitening",
    summary: "Patented Blue LED accelerator with variable intensity settings paired with pH-balanced whitening gel.",
    clinicalBenefit: "Lifts natural enamel by 8–10+ shades in 45–60 minutes with gum barrier protection.",
    image: "/images/technology/philips-zoom-whitespeed-teeth-whitening.webp",
    imageAlt: "Blue LED light accelerator for fast in-clinic enamel whitening in Malviya Nagar",
    ctaLabel: "Explore Teeth Whitening",
    ctaHref: "/treatments/teeth-whitening",
    imageFit: "contain",
  },
  {
    id: "dental-laser",
    name: "Soft-Tissue Dental Laser",
    category: "Laser Dentistry",
    summary: "Precision diode laser for bloodless gum contouring, depigmentation, frenectomy, and canal disinfection.",
    clinicalBenefit: "Minimal bleeding, rarely needs stitches, and significantly faster soft-tissue recovery.",
    image: "/images/technology/soft-tissue-diode-dental-laser.webp",
    imageAlt: "Precision soft-tissue laser for bloodless gum contouring and depigmentation in Delhi",
    ctaLabel: "Explore Laser Gum Depigmentation",
    ctaHref: "/treatments/gum-depigmentation",
    imageFit: "cover",
  },
  {
    id: "erkoform-3d-motion",
    name: "Erkoform 3D Motion",
    category: "Thermoforming Lab",
    summary: "Automated precision thermoforming system for custom night guards, sports mouthguards, and clear retainers.",
    clinicalBenefit: "Uniform thickness and snug occlusal balance that protects teeth from nighttime grinding (bruxism).",
    image: "/images/technology/german-erkodent-erkoform-3d-motion.webp",
    imageAlt: "Automated German thermoforming press for custom night guards and retainers in Delhi",
    ctaLabel: "Explore Custom Night Guards",
    ctaHref: "/treatments/night-guard",
    imageFit: "cover",
  },
  {
    id: "3d-printing",
    name: "Medical-Grade 3D Printing",
    category: "Digital Prosthodontics",
    summary: "High-resolution biocompatible resin 3D printing for surgical implant guides, mock-up models, and prostheses.",
    clinicalBenefit: "Faster turnaround and exact digital fit for surgical guides, night guards, and temporary bridges.",
    image: "/images/technology/medical-grade-dental-3d-printer.webp",
    imageAlt: "High-resolution biocompatible resin printer for surgical guides and models in South Delhi",
    ctaLabel: "Explore 3D Prosthesis",
    ctaHref: "/advanced-dentistry/3d-printed-dental-prosthesis",
    imageFit: "contain",
    imageDarkBg: true,
  },
  {
    id: "nitrous-oxide",
    name: "Nitrous Oxide Conscious Sedation",
    category: "Anxiety-Free Care",
    summary: "Titrated laughing-gas relaxation for anxious adults and pediatric patients while remaining awake and responsive.",
    clinicalBenefit: "Wears off within minutes after treatment so you can comfortably return to your day.",
    image: "/images/technology/nitrous-oxide-conscious-sedation.webp",
    imageAlt: "Titrated laughing-gas relaxation unit for anxiety-free adult and kids care in Delhi",
    ctaLabel: "Explore Conscious Sedation",
    ctaHref: "/advanced-dentistry/conscious-sedation",
    imageFit: "contain",
  },
  {
    id: "digital-xray",
    name: "Digital RVG X-Ray Sensors",
    category: "Low-Dose Diagnostics",
    summary: "Instant chairside single-tooth digital radiographs displayed on screen with up to 80% less radiation than film.",
    clinicalBenefit: "Helps you visually see cavities, bone levels, and root canals alongside your dentist.",
    image: "/images/technology/digital-rvg-xray-sensors.webp",
    imageAlt: "Low-radiation chairside digital X-ray sensor for instant tooth diagnostics in Delhi",
    ctaLabel: "Explore Wisdom Tooth Extraction",
    ctaHref: "/treatments/wisdom-tooth-extraction",
    imageFit: "contain",
  },
  {
    id: "operating-loupes",
    name: "Ergonomic Surgical Loupes",
    category: "Precision Optics",
    summary: "High-clarity Galilean and Keplerian loupes with LED headlights worn during routine restorative and crown preps.",
    clinicalBenefit: "Sharper crown margins and ultra-conservative cavity preparations.",
    image: "/images/technology/ergonomic-surgical-loupes-led.webp",
    imageAlt: "High-clarity magnifying loupes with LED headlight for conservative cavity prep in Delhi",
    ctaLabel: "Explore Microscopic Fillings",
    ctaHref: "/advanced-dentistry/microscopic-tooth-fillings",
    imageFit: "cover",
  },
  {
    id: "xmart-rotary",
    name: "Dentsply X-Smart Rotary Endodontics",
    category: "Endodontics",
    summary: "Torque-controlled flexible nickel-titanium rotary instrumentation for curved and narrow root canals.",
    clinicalBenefit: "Enables calm, quiet, and single-sitting root canal shaping without manual fatigue.",
    image: "/images/technology/dentsply-sirona-x-smart-pro-plus-endomotor.webp",
    imageAlt: "Torque-controlled rotary motor for gentle single-sitting root canal shaping in Delhi",
    ctaLabel: "Explore Single-Sitting RCT",
    ctaHref: "/advanced-dentistry/single-sitting-root-canal",
    imageFit: "contain",
  },
  {
    id: "elements-system-b",
    name: "Elements System B 3D Obturation",
    category: "Endodontics",
    summary: "Continuous-wave warm gutta-percha obturation sealing main and accessory lateral root canals in 3D.",
    clinicalBenefit: "Hermetic root sealing to prevent bacterial re-infection long-term.",
    image: "/images/technology/sybronendo-elements-system-b-obturation.webp",
    imageAlt: "Continuous-wave warm gutta-percha unit for 3D root canal sealing in South Delhi",
    ctaLabel: "Explore RCT",
    ctaHref: "/treatments/root-canal-treatment",
    imageFit: "contain",
  },
  {
    id: "j-morita-apex-locator",
    name: "J. Morita Root ZX Apex Locator",
    category: "Endodontics",
    summary: "Japanese gold-standard electronic working-length measurement accurate even in the presence of fluid.",
    clinicalBenefit: "Prevents over-instrumentation beyond the root tip, drastically reducing post-RCT soreness.",
    image: "/images/technology/electronic-apex-locator-root-canal.webp",
    imageAlt: "Electronic root-length measurement device for accurate endodontic care in Malviya Nagar",
    ctaLabel: "Explore Painless RCT",
    ctaHref: "/advanced-dentistry/single-sitting-root-canal",
    imageFit: "contain",
  },
  {
    id: "renfert-sandblaster",
    name: "Renfert Micro-Sandblaster",
    category: "Adhesive Bonding",
    summary: "Aluminum-oxide micro-etching of tooth surfaces, crowns, and veneers prior to adhesive cementation.",
    clinicalBenefit: "Significantly boosts bond strength so ceramic crowns, inlays, and veneers stay securely bonded.",
    image: "/images/technology/renfert-micro-sandblaster-etching.webp",
    imageAlt: "Aluminum-oxide micro-etching tool for stronger ceramic crown bonding in South Delhi",
    ctaLabel: "Explore Inlays & Onlays",
    ctaHref: "/treatments/inlays-and-onlays",
    imageFit: "cover",
  },
  {
    id: "ultrasonic-scaler",
    name: "Piezo Ultrasonic Scaler",
    category: "Preventive Hygiene",
    summary: "Gentle high-frequency micro-vibrations with warm water irrigation to dislodge hardened calculus.",
    clinicalBenefit: "Efficiently clears stubborn tartar above and below the gumline with minimal sensitivity.",
    image: "/images/technology/piezo-ultrasonic-dental-scaler.webp",
    imageAlt: "High-frequency gentle water scaler for calculus and tartar removal in Malviya Nagar",
    ctaLabel: "Explore Ultrasonic Teeth Cleaning",
    ctaHref: "/treatments/teeth-cleaning-scaling",
    imageFit: "contain",
  },
  {
    id: "wh-implantmed-physiodispenser",
    name: "W&H Implantmed Physiodispenser",
    category: "Implantology & Oral Surgery",
    summary: "Austrian high-torque surgical implant motor with precise speed control (up to 80 Ncm) and sterile saline cooling.",
    clinicalBenefit: "Protects jawbone from overheating during implant placement and wisdom tooth surgery for smoother, faster healing.",
    image: "/images/technology/W&H-Physiodispenser.webp",
    imageAlt: "W&H Implantmed surgical physiodispenser unit for dental implant placement at Goel Dental South Delhi",
    ctaLabel: "Explore Dental Implants",
    ctaHref: "/treatments/dental-implants",
    imageFit: "contain",
  },
  {
    id: "runyes-class-b-autoclave",
    name: "Runyes Class-B Vacuum Autoclave",
    category: "Sterilization & Infection Control",
    summary: "Hospital-grade fractionated pre-vacuum steam sterilizer with triple-vacuum cycles and digital cycle tracking.",
    clinicalBenefit: "Eliminates 100% of bacteria, viruses, and spores inside hollow handpieces and sealed pouches for QCI-certified safety.",
    image: "/images/technology/runyes-class-b-vacuum-autoclave.webp",
    imageAlt: "Runyes Class-B vacuum autoclave sterilizer in the sterilization bay at Goel Dental South Delhi",
    ctaLabel: "Explore 7 Step Sterilization",
    ctaHref: "/about/sterilization",
    imageFit: "cover",
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "ems-gbt-stain-lift",
    title: "Dull Enamel & Heavy Stain Lift (EMS GBT + Whitening)",
    href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
    system: "Swiss EMS GBT + Clinical Whitening",
    shadeOrResult: "1 Visit • Stain & Shade Lift",
    summary: "Stubborn coffee, tea, and tartar deposits lifted gently in one appointment without scratching natural enamel.",
    beforeImage: "/images/clinic/ba-cleaning-before.webp",
    afterImage: "/images/clinic/ba-cleaning-after.webp",
    beforeLabel: "BEFORE CLEANING",
    afterLabel: "AFTER EMS GBT",
    altBefore: "Before Swiss EMS GBT teeth cleaning showing heavy coffee and tea stains at Goel Dental Malviya Nagar",
    altAfter: "After Swiss EMS GBT airflow cleaning and teeth whitening showing bright clean enamel in South Delhi",
  },
  {
    id: "veneers-smile-lift",
    title: "Front Teeth Gap Closure & Smile Design (E.max Veneers)",
    href: "/treatments/dental-veneers",
    system: "E.max Porcelain Veneers & Digital Smile Design",
    shadeOrResult: "1 Day (CEREC) • Gap & Shape",
    summary: "Prominent front spacing and uneven incisor proportions transformed with ultra-thin ceramic veneers matched to natural facial aesthetics.",
    beforeImage: "/images/clinic/ba-veneers-before.webp",
    afterImage: "/images/clinic/ba-veneers-after.webp",
    beforeLabel: "BEFORE VENEERS",
    afterLabel: "AFTER E.MAX",
    altBefore: "Before Emax porcelain veneers showing front midline teeth gap at Goel Dental South Delhi",
    altAfter: "After same-day CEREC Emax porcelain veneers closing front teeth gap in Malviya Nagar Delhi",
  },
  {
    id: "invisalign-alignment",
    title: "Midline Gap Closure & Arch Alignment",
    href: "/treatments/invisalign-clear-aligners",
    system: "Invisalign® Clear Aligners",
    shadeOrResult: "Wire-Free • 3D Planned",
    summary: "Front-tooth spacing closed discreetly without metal brackets using 3D digital scan-planned clear aligners.",
    beforeImage: "/images/clinic/ba-invisalign-before.webp",
    afterImage: "/images/clinic/ba-invisalign-after.webp",
    beforeLabel: "BEFORE ALIGNERS",
    afterLabel: "AFTER INVISALIGN",
    altBefore: "Before Invisalign clear aligners showing front tooth spacing in South Delhi patient",
    altAfter: "After Invisalign clear aligner treatment showing aligned gap-free smile at Goel Dental Delhi",
  },
];

export function ensureMinThreeCases<
  T extends { id: string; beforeImage: string }
>(primary: T[], min = 3): (T | BeforeAfterCase)[] {
  if (primary.length >= min) return primary;
  const result: (T | BeforeAfterCase)[] = [...primary];
  const seenImages = new Set(primary.map((c) => c.beforeImage));
  const seenIds = new Set(primary.map((c) => c.id));
  for (const fallback of BEFORE_AFTER_CASES) {
    if (result.length >= min) break;
    if (!seenImages.has(fallback.beforeImage) && !seenIds.has(fallback.id)) {
      result.push(fallback);
      seenImages.add(fallback.beforeImage);
      seenIds.add(fallback.id);
    }
  }
  return result;
}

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
    quote: "I visited Dr Shikha Goel due to severe tooth pain. She explained the cause and treatment in detail. I got one wisdom tooth removed and one root canal done... I got a single-day crown also in 1 hour, which saved me a visit.",
    author: "Rekha Uniyal",
    treatment: "Root Canal, Same-Day Crown & Wisdom Tooth",
    origin: "South Delhi",
  },
  {
    quote: "State of art center with readily available diagnostics, experts and implants, trained and courteous staff make it a seamless, hassle free and excellent experience supplemented with the expertise and thoroughness of Dr Shikha Bansal Goel.",
    author: "Anubhav Srivastava",
    treatment: "3D-Guided Dental Implants & Diagnostics",
    origin: "South Delhi",
  },
  {
    quote: "My son is currently undergoing treatment for teeth alignment with Dr Shikha Goel... I've also had my own teeth cleaned by her, and the experience was wonderful.",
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
  { id: "yzci_b4DlkQ", title: "Stress-free care & family recommendation", summary: "Comfort-first treatment, clear pricing, and attentive post-procedure follow-up in South Delhi." },
  { id: "mLdJ6nZorm8", title: "Porcelain veneers smile transformation", summary: "How digital smile design and Dr. Shikha Goel delivered natural-looking ceramic veneers." },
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
      { item: "Teeth Cleaning & Swiss EMS GBT Airflow", note: "Ultrasonic scaling (₹1,800–₹2,500) & warm-water EMS GBT biofilm therapy", fee: "₹1,800 – ₹8,000" },
      { item: "Tooth-Colored Composite Filling (3M™ / Dentsply / GIC)", note: "Mercury-free nano-hybrid restoration", fee: "₹1,200 – ₹4,500" },
      { item: "Custom Night Guard (Erkoform 3D Motion)", note: "Soft, dual-laminate, or hard bruxism splint (24-hr in-house lab)", fee: "₹2,500 onward" },
    ],
  },
  {
    id: "endodontics-crowns",
    title: "Root Canal, Same-Day Crowns & Extractions",
    subtitle: "Performed with rotary files, apex locator, and optional 25× microscope & CEREC milling.",
    rows: [
      { item: "Root Canal Treatment (Standard / Re-RCT / Microscopic 25×)", note: "MDS Endodontist (₹4,500–₹6,500) · Re-RCT (₹5,500–₹7,500) · Microscopic (₹10,000)", fee: "₹4,500 – ₹10,000" },
      { item: "Post & Core Build-up", note: "Fibre/cast post support for broken teeth", fee: "₹2,000 – ₹3,500" },
      { item: "Dental Crowns (Metal / PFM / Lab Metal-Free / CEREC E.max)", note: "Metal (₹2,500) · PFM (₹6,500) · 3M/Emax (₹12k–₹15k) · CEREC (₹14k–₹18k)", fee: "₹2,500 – ₹18,000" },
      { item: "CEREC E.max Inlays & Onlays", note: "Same-day partial ceramic molar restoration (7-yr warranty)", fee: "₹14,000 / tooth" },
      { item: "Dental Bridges (Non-Surgical Fixed Replacement)", note: "Metal (₹7.5k) · PFM (₹17.55k) · Zirconia (₹24k) · CEREC Emax (₹35.7k–₹45.9k / 3-unit)", fee: "₹2,500/unit onward" },
      { item: "Simple / Surgical Wisdom Tooth Extraction", note: "Non-surgical (₹1,500+) / OPG-guided Surgical with optional PRF (₹2,500+)", fee: "₹1,500 / ₹2,500+" },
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
      { item: "Composite Dental Bonding", note: "Per tooth · single-visit repair (3-yr warranty)", fee: "₹2,500" },
      { item: "Porcelain & CAD/CAM Veneers", note: "CAD/CAM Composite (₹8k · 5-yr) · Lab E.max Press (₹12k · 10-yr) · CEREC E.max (₹14k · 10-yr)", fee: "₹8,000 – ₹14,000" },
      { item: "Kids Tooth Fillings & Sealants", note: "GIC / Composite / Glitter (₹1,500–₹2,000) · Pit & Fissure Sealants (₹2,500/arch)", fee: "₹1,500 – ₹2,500" },
      { item: "Kids Root Canal & Apexogenesis", note: "Pulpotomy/Pulpectomy (₹4,000) · Apexogenesis (₹4,500) · 3M Kids Crown (₹3,500)", fee: "₹3,500 – ₹4,500" },
      { item: "Dental Braces (Metal / Ceramic / Lingual)", note: "All-inclusive packages with part-payment plans", fee: "₹35,000+ / ₹45,000+ / ₹75,000+" },
      { item: "Novoalign / Invisalign® Clear Aligners", note: "Novoalign (₹80k–₹1.3L) · Invisalign® (₹90k–₹2.5L) + EMI & 3D scan", fee: "₹80,000 – ₹2,50,000" },
      { item: "Custom Teeth Retainers (Erkoform 3D Motion)", note: "Clear removable / Hawley (₹3,500/arch · ₹6,500 both jaws) · Fixed Lingual (₹4,000)", fee: "₹3,500 – ₹6,500" },
    ],
  },
  {
    id: "implants-rehab",
    title: "Dental Implants & Full-Arch Rehabilitation",
    subtitle: "3D CBCT-guided & robotic placement; lifetime fixture warranty on select systems.",
    rows: [
      { item: "Adin / Alpha Bio / Dentium Dental Implant", note: "Adin (₹17,000) · Alpha Bio (₹25,000) · Dentium (₹30,000)", fee: "₹17,000 – ₹30,000" },
      { item: "Osstem Dental Implant", note: "Preferred digital system (Lifetime warranty)", fee: "₹35,000" },
      { item: "Nobel Biocare / Straumann / Ankylos Implant", note: "European precision systems (Lifetime warranty)", fee: "₹40,000 – ₹45,000" },
      { item: "All-on-4 Full-Arch Implant Rehabilitation", note: "Per arch (excluding final prosthesis)", fee: "₹90,000 – ₹1,00,000+" },
      { item: "Implant Crown (PFM / Same-Day CAD/CAM)", note: "Abutment & ceramic crown", fee: "₹8,500 – ₹17,000" },
    ],
  },
];

export const HEADER_TREATMENTS_LINKS = [
  { label: "General Dentistry", href: "/treatments/general-dentistry" },
  { label: "Teeth Cleaning", href: "/treatments/teeth-cleaning-scaling" },
  { label: "Tooth Colored Fillings", href: "/treatments/tooth-colored-fillings" },
  { label: "Root Canal Treatment", href: "/treatments/root-canal-treatment" },
  { label: "Dental Implants", href: "/treatments/dental-implants" },
  { label: "Teeth Whitening", href: "/treatments/teeth-whitening" },
  { label: "Porcelain Veneers", href: "/treatments/dental-veneers" },
  { label: "Invisalign & Clear Aligners", href: "/treatments/invisalign-clear-aligners" },
  { label: "Tooth Crown & Bridge", href: "/treatments/dental-crowns" },
  { label: "Wisdom Tooth Extraction", href: "/treatments/wisdom-tooth-extraction" },
];

export const HEADER_ADVANCED_LINKS = [
  { label: "Microscopic Root Canal", href: "/advanced-dentistry/microscopic-root-canal" },
  { label: "EMS GBT Airflow Cleaning", href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning" },
  { label: "Same Day CAD/CAM Crown", href: "/advanced-dentistry/same-day-cad-cam-crown" },
  { label: "Digital Smile Design", href: "/advanced-dentistry/digital-smile-design" },
  { label: "3D Printed Prosthesis", href: "/advanced-dentistry/3d-printed-dental-prosthesis" },
  { label: "Single Sitting Root Canal", href: "/advanced-dentistry/single-sitting-root-canal" },
  // { label: "Robotic Implant Dentistry", href: "/advanced-dentistry/robotic-dentistry" },
  { label: "All-on-4 / 6 Dental Implants", href: "/advanced-dentistry/all-on-4-6-dental-implants" },
  { label: "Zygomatic & Pterygoid Implants", href: "/advanced-dentistry/zygomatic-pterygoid-dental-implants" },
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

