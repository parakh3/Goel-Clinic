import { GOOGLE_REVIEW_COUNT } from "../clinic";
import type { DedicatedTreatmentSpec } from "@/components/treatments/dedicated-treatment-template";

export const SPORTS_MOUTHGUARD_SPEC: DedicatedTreatmentSpec = {
  slug: "sports-mouthguard",
  schema: {
    name: "Custom Sports Mouthguards (German Erkoform® 3D Motion) in Malviya Nagar, South Delhi",
    description:
      "Protect teeth & braces during cricket, football, boxing & MMA with custom German Erkoform 3D Motion sports guards in Malviya Nagar, South Delhi. 24-hr delivery.",
    procedureType: "Preventive Sports Dentistry & Thermoformed Appliances",
    performers: [
      { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Restorative Care" },
      { name: "Dr. Prince Bedi", specialty: "Orthodontics & Dentofacial Orthopedics" },
      { name: "Dr. Pravesh Bhardwaj", specialty: "Pedodontics & Preventive Dentistry" },
    ],
  },
  hero: {
    breadcrumbLabel: "Custom Sports Guard",
    eyebrow: "GERMAN ERKODENT® ERKOFORM-3DMOTION · 24-HR IN-HOUSE DELIVERY",
    h1: "Custom Sports Mouthguards (German Erkoform® 3D Motion) in Malviya Nagar, South Delhi",
    lead: [
      "Prevent chipped front teeth, knocked-out permanent incisors, lip lacerations, and jaw impact injuries during contact and ball sports with a ",
      { strong: "precision-fitted Custom Sports Mouthguard" },
      " fabricated in-house on our ",
      { strong: "German ERKODENT® Erkoform-3dmotion" },
      " machine. Unlike bulky store-bought \"boil-and-bite\" guards that fall out or restrict breathing, our custom-laminated sports guards lock securely onto your upper teeth—delivered within ",
      { strong: "24 hours" },
      " at our Malviya Nagar center for children, teens, adult athletes, and braces wearers.",
    ],
    heroImage: "/images/clinic/tour-digital-zone.webp",
    heroAlt:
      "Custom laminated German Erkoform sports mouthguard at Goel Dental Malviya Nagar South Delhi",
    heroBadge: "24-Hr In-House Erkoform Lab · Braces-Safe Protection",
    cta: {
      bookLabel: "Book Custom Sports Guard",
      bookEvent: "book_sports_mouthguard",
      category: "sports_mouthguard",
      concern: "Sports/Night Guard",
      note: "Custom Sports Mouthguard Fitting (German Erkoform 3D Motion)",
      whatsappText:
        "Hi Goel Dental, I would like to book a Custom Sports Mouthguard fitting on your German Erkoform 3D Motion lab in Malviya Nagar.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · CUSTOM SPORTS MOUTHGUARD",
    question: "Why choose a custom German Erkoform sports mouthguard over store-bought boil-and-bite guards?",
    answer: [
      "A custom sports mouthguard fabricated on Goel Dental's in-house ",
      { strong: "German Erkoform® 3D Motion" },
      " system uses multi-layer shock-absorbing foils molded precisely to your dental arch. Delivered in ",
      { strong: "24 hours" },
      " in Malviya Nagar, South Delhi, it stays locked in place without restricting breathing or speech.",
    ],
  },
  signs: {
    eyebrow: "WHO NEEDS A CUSTOM SPORTS GUARD",
    heading: "Sports & Active Patients Who Need Custom Dental Protection",
    intro:
      "A single elbow, cricket ball, or fall on the court can fracture a front tooth or push it out of its socket—leading to costly root canals, porcelain veneers, or implants. Custom sports guards are essential for:",
    checklist: {
      heading: "Essential Athletic & Smile Protection For",
      items: [
        [
          { strong: "Cricket, Field Hockey & Squash Players: " },
          "Protects upper front teeth and lips against high-speed ball or stick impacts without interfering with shouting calls on the field.",
        ],
        [
          { strong: "Football, Basketball & Rugby Athletes: " },
          "Absorbs sudden elbow-to-jaw collisions and falls during fast-paced contact play.",
        ],
        [
          { strong: "Boxing, MMA, Karate, Taekwondo & Kickboxing: " },
          "Multi-layered heavy-duty shock absorption cushions both upper teeth and lower jaw joints (TMJ) against direct strikes.",
        ],
        [
          { strong: "Gym Lifters & CrossFit Athletes: " },
          "Prevents involuntary heavy jaw clenching and cracked molars during max-effort deadlifts and squats.",
        ],
        [
          { strong: "Children & Teens Wearing Braces or Aligners: " },
          "A direct hit while wearing metal or ceramic brackets can cut inner lips severely—custom orthodontic sports guards cushion brackets cleanly while leaving space for tooth movement.",
        ],
        [
          { strong: "Patients With Porcelain Veneers, Crowns or Implants: " },
          "Shields high-value ceramic restorations from accidental sports trauma.",
        ],
      ],
    },
  },
  steps: {
    eyebrow: "STEP-BY-STEP 24-HOUR IN-HOUSE ERKOFORM® 3D MOTION WORKFLOW",
    heading: "How We Fabricate Your Custom Sports Guard In-House Within 24 Hours",
    intro:
      "Because Goel Dental owns an in-house German ERKODENT® Erkoform-3dmotion thermoforming lab, you do not have to wait a week for an external technician:",
    items: [
      {
        num: "01",
        title: "Dental Arch & Bite Assessment (10 Mins)",
        detail:
          "Dr. Shikha Goel (or Dr. Prince Bedi for braces wearers) evaluates your sport's impact level, bite alignment, and any erupting teeth or orthodontic brackets.",
      },
      {
        num: "02",
        title: "Precision Arch Impression / 3D Model Capture (5 Mins)",
        detail:
          "We capture an exact model of your upper teeth and opposing bite so every groove and gum margin is replicated accurately.",
      },
      {
        num: "03",
        title: "German Erkoform® 3D Motion Pressure-Lamination (In-House Lab)",
        detail:
          "Using genuine multi-layered ERKODENT® Playsafe® EVA foils (with optional reinforced front impact inserts), our automated Erkoform-3dmotion unit heats and pressure-forms the guard with uniform thickness across front incisors and back molars.",
      },
      {
        num: "04",
        title: "Bite Calibration, Edge Polishing & Fit Check (24-Hour Delivery)",
        detail:
          "Your guard is trimmed, smoothly rounded around the gums, and bite-verified in your mouth—so you can breathe, swallow, and speak clearly without clenching to hold it in.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/tour-consultation.webp",
        alt: "Dental arch and sport impact assessment at Goel Dental Malviya Nagar",
        caption: "Arch & Bite Assessment",
      },
      {
        step: "Step 02",
        src: "/images/clinic/tour-digital-zone.webp",
        alt: "3D digital model capture for custom sports mouthguard",
        caption: "Precision 3D Model Capture",
      },
      {
        step: "Step 03",
        src: "/images/clinic/invisalign-case.webp",
        alt: "German Erkoform 3D Motion multi-layer sports mouthguard thermoforming",
        caption: "Erkoform® Lamination",
      },
      {
        step: "Step 04",
        src: "/images/clinic/dr-shikha-reception.webp",
        alt: "Fit check and breathing comfort calibration at Goel Dental",
        caption: "Polishing & Fit Check",
      },
    ],
  },
  pricing: {
    eyebrow: "CUSTOM ERKOFORM® VS. STORE-BOUGHT BOIL-AND-BITE",
    heading: "Why Custom Erkoform® Sports Guards Outperform Store-Bought Guards",
    intro:
      "Compare retention, airflow, shock absorption, and braces safety between custom in-house sports mouthguards and generic store-bought options:",
    tables: [
      {
        headers: [
          "Feature",
          "Goel Dental Custom Erkoform® 3D Motion Guard",
          "Store-Bought \"Boil-and-Bite\" Guard",
        ],
        rows: [
          [
            { strong: "Retention & Fit" },
            [
              { strong: "Snaps securely onto upper teeth — " },
              "stays put even when mouth is open",
            ],
            "Loose & bulky; requires constant jaw clenching to keep from falling out",
          ],
          [
            { strong: "Breathing & On-Field Speech" },
            { strong: "Unrestricted airflow & clear speech during intense play" },
            "Bulky palate coverage restricts breathing and muffles speech",
          ],
          [
            { strong: "Shock Absorption & Thickness" },
            [
              { strong: "Uniform multi-layer laminated thickness " },
              "(2 to 3 layers based on sport)",
            ],
            "Bites thin over front teeth during boiling — leaving zero protection where impact hits",
          ],
          [
            { strong: "Safe for Braces & Growing Kids?" },
            [
              { strong: "Yes — " },
              "engineered with relief channels for brackets and erupting adult teeth",
            ],
            "Cannot adapt safely around orthodontic brackets",
          ],
          [
            { strong: "Turnaround Time" },
            { strong: "24 Hours (In-House German Lab)" },
            "Immediate, but poor fit and short lifespan",
          ],
          [
            { strong: "Fee Policy" },
            { strong: "Customized by sport impact tier (Light, Medium, or Heavy Contact)" },
            "Low upfront cost, high risk of expensive dental injury",
          ],
        ],
      },
    ],
    banner: {
      eyebrow: "GETTING READY FOR A TOURNAMENT OR ACADEMY SEASON?",
      heading: "Getting Ready for a Tournament, Academy Season, or Martial Arts Grading?",
      copy: "Book a 15-minute impression visit at our Malviya Nagar center and pick up your custom-fitted Erkoform® sports guard within 24 hours or 60 minutes in case of emergency.",
      bookLabel: "Book Custom Sports Guard",
      note: "Tournament / Academy Custom Sports Mouthguard",
      whatsappText:
        "Hi Goel Dental, I have a tournament/academy season coming up and need a Custom Sports Mouthguard.",
    },
  },
  specialists: {
    eyebrow: "LEAD PREVENTIVE, ORTHODONTIC & PEDIATRIC SPECIALISTS",
    heading: "Meet Your Custom Sports Guard Specialists in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel MDS Director at Goel Dental Malviya Nagar South Delhi",
        badge: "CLINICAL DIRECTOR & RESTORATIVE DENTIST",
        title: "Dr. Shikha Goel — Clinical Director & Restorative Dentist",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "In-House Erkoform Lab Specialist",
        expertise:
          "Specializes in digital prosthetics, in-house Erkoform thermoformed appliances, and enamel/crown protection for active adults and athletes.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Know more about Dr. Shikha Goel",
      },
      {
        initials: "PB",
        name: "Dr. Prince Bedi",
        image: "/images/clinic/dr-prince-bedi.webp",
        imageAlt: "Dr. Prince Bedi MDS Orthodontist at Goel Dental Malviya Nagar",
        badge: "CONSULTANT ORTHODONTIST",
        title: "Dr. Prince Bedi — Consultant Orthodontist",
        qualifications: "BDS, MDS (Orthodontics & Dentofacial Orthopedics)",
        registration: "A-17146",
        expertiseTitle: "Braces-Safe Athletic Protection",
        expertise:
          "Designs custom orthodontic relief sports guards for teens and adults undergoing braces or clear aligner treatment.",
        profileHref: "/about/team#dr-prince-bedi",
        profileLabel: "Know more about Dr. Prince Bedi",
      },
      {
        initials: "PB",
        name: "Dr. Pravesh Bhardwaj",
        image: "/images/clinic/dr-pravesh-bhardwaj.webp",
        imageAlt: "Dr. Pravesh Bhardwaj MDS Pedodontist at Goel Dental Malviya Nagar",
        badge: "CONSULTANT PEDIATRIC DENTIST",
        title: "Dr. Pravesh Bhardwaj — Consultant Pediatric Dentist",
        qualifications: "BDS, MDS (Pedodontics & Preventive Dentistry)",
        registration: "A-13171",
        expertiseTitle: "Growing Athletes & Contact Sports",
        expertise:
          "Crafts comfortable, growth-accommodating mouthguards for school-age children playing contact and ball sports.",
        profileHref: "/about/team#dr-parvesh-bhardwaj",
        profileLabel: "Know more about Dr. Pravesh Bhardwaj",
      },
    ],
  },
  results: {
    eyebrow: "IN-HOUSE LAB SHOWCASE & PATIENT FEEDBACK",
    heading: "Precision German Lab Appliances Made Under One Roof",
    showcase: {
      src: "/images/technology/german-erkodent-erkoform-3d-motion.webp",
      alt: "German Erkodent Erkoform 3D Motion thermoforming unit for 24-hour custom night guards retainers and sports guards in South Delhi",
      caption: [
        { strong: "Erkoform® 3D Motion Lab: " },
        "An automated vacuum thermoforming system that uses touchless infrared heating and controlled vertical pressure to mold medical-grade foils with uniform thickness. At Goel Dental, it fabricates custom night guards, orthodontic retainers, bleaching trays, and shock-absorbing sports mouthguards in-house within 24 hours.",
      ],
    },
    reviewsHeading: "Hear from Patients Happy with Fast Delivery",
    reviews: [
      {
        quote:
          "State of art center with readily available diagnostics, experts and in-house lab making everything seamless and fast. Trained and courteous staff make every visit effortless.",
        cite: `— Anubhav Srivastava, South Delhi (★★★★★) · Verified Google Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED FAQS",
    heading: "Custom Sports Mouthguard FAQs in South Delhi",
    items: [
      {
        question: "1. How quickly can I get a custom sports mouthguard at Goel Dental?",
        answer:
          "Because our German Erkoform thermoforming lab is located inside our Malviya Nagar center, your custom sports guard is fabricated and fitted within 24 hours of your impression visit.",
      },
      {
        question: "2. Can I wear a custom sports mouthguard if I have braces?",
        answer:
          "Yes. Standard store-bought guards cannot mold around brackets safely, whereas our orthodontist designs custom guards with built-in relief channels that protect lips and brackets while allowing teeth to keep moving.",
      },
      {
        question: "3. Are custom sports mouthguards suitable for growing children?",
        answer:
          "Yes. For children with a mix of baby and permanent teeth, we build controlled space into the guard so incoming adult teeth can erupt naturally without crowding.",
      },
      {
        question: "4. Do I need a mouthguard for upper teeth only, or both jaws?",
        answer:
          "In most sports, a precision upper-arch guard protects both upper and lower jaws effectively while keeping breathing and speech unrestricted; double-arch guards are made for select heavy-combat disciplines when requested.",
      },
      {
        question: "5. How do I clean and store my sports mouthguard?",
        answer:
          "Rinse your guard with cool water immediately after practice, brush it gently with a soft toothbrush and mild soap (never hot water, which warps thermoformed foils), and store it in its ventilated case.",
      },
      {
        question: "6. How often should a sports mouthguard be replaced?",
        answer:
          "Growing children typically need a new guard every 6 to 12 months as new permanent teeth erupt, while adult athletes should replace theirs every 1 to 2 seasons or whenever edges show wear.",
      },
    ],
  },
  related: {
    eyebrow: "RELATED PROTECTIVE & IN-HOUSE LAB APPLIANCES",
    heading: "Explore Related Protective & In-House Lab Appliances",
    links: [
      {
        badge: "NIGHTTIME TEETH GRINDING & JAW PAIN PROTECTION",
        label: "Custom Night Guard",
        href: "/treatments/night-guard",
      },
      {
        badge: "24-HOUR POST-BRACES SMILE RETENTION",
        label: "Custom Teeth Retainers",
        href: "/treatments/teeth-retainers",
      },
      {
        badge: "FIXED & REMOVABLE BRACES FOR ATHLETES",
        label: "Dental Braces",
        href: "/treatments/dental-braces",
      },
      {
        badge: "EMERGENCY REPAIR FOR CHIPPED FRONT TEETH",
        label: "Dental Bonding",
        href: "/treatments/dental-bonding",
      },
    ],
  },
  finalCta: {
    heading: "Get Custom Sports guard, Night Guard, Retainer in a single 60-minute visit at Goel Dental.",
    bookLabel: "Book Same-Day Appointment",
    note: "Custom Sports Mouthguard Fitting",
  },
};

export const GUM_DEPIGMENTATION_SPEC: DedicatedTreatmentSpec = {
  slug: "gum-depigmentation",
  schema: {
    name: "Laser Gum Depigmentation (Dark Gum Lightening) in Malviya Nagar, South Delhi",
    description:
      "Lighten dark or black gums safely in 1 visit with stitch-free Laser Gum Depigmentation by Experienced Periodontist in Malviya Nagar, South Delhi.",
    procedureType: "Periodontal Laser Aesthetics",
    performers: [
      { name: "Dr. Ambika Sharma", specialty: "Periodontology & Gum Aesthetics" },
      { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Cosmetic Care" },
    ],
  },
  hero: {
    breadcrumbLabel: "Laser Gum Depigmentation",
    eyebrow: "STITCH-FREE SOFT-TISSUE LASER · 45–60 MINS",
    h1: "Laser Gum Depigmentation (Dark Gum Lightening) in Malviya Nagar, South Delhi",
    lead: [
      "Restore a natural, healthy coral-pink gum appearance in a ",
      { strong: "single 45-to-60-minute visit" },
      " — with ",
      { strong: "no scalpels, no stitches, and minimal bleeding" },
      ". Performed at our Malviya Nagar center by Consultant Periodontist ",
      { strong: "Dr. Ambika Sharma (MDS Periodontology)" },
      " alongside ",
      { strong: "Dr. Shikha Goel (MDS)" },
      ", our soft-tissue dental laser gently removes excess melanin pigment from dark or patchy gums so your smile looks balanced and confident.",
    ],
    heroImage: "/images/clinic/tour-operatories.webp",
    heroAlt:
      "Laser gum depigmentation for dark gums at Goel Dental Malviya Nagar South Delhi",
    heroBadge: "Single-Visit Laser · Zero Scalpels or Stitches",
    cta: {
      bookLabel: "Book Gum Consultation",
      bookEvent: "book_gum_depigmentation",
      category: "gum_depigmentation",
      concern: "Bleeding Gums / Dark Gums",
      note: "Laser Gum Depigmentation Consultation",
      whatsappText:
        "Hi Goel Dental, I would like to book a Laser Gum Depigmentation (dark gum lightening) consultation with Dr. Ambika Sharma.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · SINGLE-VISIT LASER GUM LIGHTENING",
    question: "What is laser gum depigmentation, and how long does it take in South Delhi?",
    answer: [
      "Laser gum depigmentation (gum bleaching) is a ",
      { strong: "single-visit, stitch-free procedure" },
      " that uses a soft-tissue dental laser to vaporize excess melanin causing dark or black gums. At Goel Dental in Malviya Nagar, South Delhi, ",
      { strong: "Dr. Ambika Sharma (MDS Periodontology)" },
      " completes treatment in ",
      { strong: "45–60 minutes" },
      " with fast 5–7 day healing.",
    ],
  },
  signs: {
    eyebrow: "WHY GUMS TURN DARK & WHO QUALIFIES",
    heading: "Common Causes of Dark or Black Gums—And When Laser Depigmentation Helps",
    intro:
      "Healthy gums naturally frame your teeth, yet excess melanin pigment can make gums appear dark brown, purple, or patchy—even when your teeth are bright and clean. Laser gum depigmentation safely lightens dark gums caused by:",
    checklist: {
      heading: "Causes & Candidacy Assessment",
      items: [
        [
          { strong: "Natural Genetics & Ethnicity (Physiologic Melanin): " },
          "The most common cause — excess melanin concentration in the outer gum tissue layer despite completely healthy gums.",
        ],
        [
          { strong: "Smoking & Tobacco Use (Smoker's Melanosis): " },
          "Nicotine and heat stimulate melanin-producing cells, darkening the upper and lower front gums over time.",
        ],
        [
          { strong: "Systemic Medications or Hormonal Shifts: " },
          "Certain prescriptions can trigger localized dark patches along the gumline.",
        ],
        [
          { strong: "Candidacy Requirement (Healthy, Firm Gums First): " },
          "Laser depigmentation is performed on healthy, disease-free gums. If you currently have bleeding gums, tartar buildup, or active gum infection, we perform Swiss EMS GBT Airflow Cleaning or periodontal therapy first before lightening the tissue.",
        ],
      ],
    },
  },
  steps: {
    eyebrow: "STEP-BY-STEP STITCH-FREE LASER WORKFLOW",
    heading: "How Single-Visit Laser Gum Depigmentation Works at Goel Dental",
    intro:
      "Performed gently under local comfort care with calibrated diode laser precision:",
    items: [
      {
        num: "01",
        title: "Periodontal & Gum Thickness Evaluation (10 Mins)",
        detail:
          "Dr. Ambika Sharma (MDS Periodontology) examines your gum biotype, melanin depth, and smile line (how much gum shows when you smile) to plan symmetrical upper and/or lower arch treatment.",
      },
      {
        num: "02",
        title: "Topical Numbing & Targeted Local Comfort Care (5 Mins)",
        detail:
          "Topical numbing gel and gentle local anesthesia ensure you feel zero sharp discomfort throughout the procedure.",
      },
      {
        num: "03",
        title: "Precision Soft-Tissue Laser Melanin Removal (30–40 Mins)",
        detail:
          "Using a calibrated dental diode laser, Dr. Ambika Sharma gently sweeps away the thin, pigmented outer epithelial layer—sealing tiny blood vessels simultaneously for a virtually bloodless, scalpel-free, and stitch-free session.",
      },
      {
        num: "04",
        title: "Soothing Protective Dressing & Aftercare (5 Mins)",
        detail:
          "A soothing protective gel/dressing is applied, and you walk out the same day with clear dietary instructions (avoiding spicy, acidic, or very hot foods for 48–72 hours while fresh pink tissue regenerates).",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/tour-consultation.webp",
        alt: "Periodontal gum thickness and melanin evaluation at Goel Dental",
        caption: "Gum Thickness Evaluation",
      },
      {
        step: "Step 02",
        src: "/images/clinic/dr-shikha-reception.webp",
        alt: "Topical numbing gel and gentle local comfort preparation",
        caption: "Topical Numbing & Comfort",
      },
      {
        step: "Step 03",
        src: "/images/clinic/tour-operatories.webp",
        alt: "Stitch-free diode laser gum bleaching procedure at Goel Dental Malviya Nagar",
        caption: "Soft-Tissue Laser Removal",
      },
      {
        step: "Step 04",
        src: "/images/clinic/scaling-polishing.webp",
        alt: "Protective dressing and soothing post-laser aftercare guidance",
        caption: "Protective Dressing & Care",
      },
    ],
  },
  pricing: {
    eyebrow: "LASER GUM DEPIGMENTATION VS. CONVENTIONAL SCALPEL SURGERY",
    heading: "Why Soft-Tissue Dental Laser Outperforms Traditional Gum Scraping",
    intro:
      "Compare healing speed, comfort, bleeding control, and session time between modern diode laser depigmentation and scalpel surgery:",
    tables: [
      {
        headers: [
          "Clinical Factor",
          "Goel Dental Soft-Tissue Laser Depigmentation",
          "Traditional Scalpel / Surgical Scraping",
        ],
        rows: [
          [
            { strong: "Blades & Stitches" },
            { strong: "Zero scalpels, zero sutures" },
            "Requires surgical blade excision & stitches",
          ],
          [
            { strong: "Bleeding During Procedure" },
            [
              { strong: "Minimal to none — " },
              "laser seals capillaries instantly",
            ],
            "Moderate bleeding requiring pressure/sutures",
          ],
          [
            { strong: "Session Duration" },
            { strong: "1 Visit (45–60 minutes)" },
            "1–2 visits with longer chair time",
          ],
          [
            { strong: "Post-Procedure Comfort & Healing" },
            [
              "Mild tenderness for 24–48 hrs; ",
              { strong: "pink tissue heals in 5–7 days" },
            ],
            "Higher post-op soreness; 2–3 weeks full recovery",
          ],
          [
            { strong: "Fee Policy" },
            { strong: "Customized after periodontal checkup (upper arch, lower arch, or both arches)" },
            "Varies by surgical extent",
          ],
        ],
      },
    ],
    banner: {
      eyebrow: "BRIGHTER, EVEN-TONED SMILE FROM TEETH TO GUMS",
      heading: "Want a Brighter, Even-Toned Smile From Teeth to Gums?",
      copy: "Schedule a gum evaluation with Dr. Ambika Sharma (MDS Periodontology) at our Malviya Nagar center to confirm whether single-arch or full-smile laser depigmentation suits you best.",
      bookLabel: "Book Gum Consultation",
      note: "Laser Gum Depigmentation Evaluation",
      whatsappText:
        "Hi Goel Dental, I want to schedule a Laser Gum Depigmentation evaluation with Dr. Ambika Sharma.",
    },
  },
  specialists: {
    eyebrow: "LEAD PERIODONTAL & AESTHETIC CARE SPECIALISTS",
    heading: "Meet Your Periodontal & Smile Aesthetics Team in Malviya Nagar",
    cards: [
      {
        initials: "AS",
        name: "Dr. Ambika Sharma",
        image: "/images/clinic/dr-ambika-sharma.webp",
        imageAlt: "Dr. Ambika Sharma MDS Periodontist at Goel Dental Malviya Nagar Delhi",
        badge: "CONSULTANT PERIODONTIST & GUM SPECIALIST",
        title: "Dr. Ambika Sharma — Consultant Periodontist & Gum Specialist",
        qualifications: "BDS, MDS (Periodontology)",
        registration: "HN-1338-A",
        expertiseTitle: "Laser Gum Aesthetics & Periodontal Care",
        expertise:
          "Specializes in laser gum depigmentation, gummy smile laser contouring, periodontal flap care, and soft-tissue aesthetics—delivering symmetrical, natural pink gum lines with gentle laser precision.",
        profileHref: "/about/team#dr-ambika-sharma",
        profileLabel: "Check Credentials — Dr. Ambika Sharma",
      },
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel Clinical Director and Cosmetic Dentist at Goel Dental Malviya Nagar",
        badge: "CLINICAL DIRECTOR & COSMETIC DENTIST (FULL-TIME ON-SITE)",
        title: "Dr. Shikha Goel — Clinical Director & Cosmetic Dentist",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Comprehensive Tooth-and-Gum Smile Design",
        expertise:
          "With 16+ years in South Delhi, she coordinates comprehensive smile makeovers—pairing laser gum lightening with Philips Zoom! Whitening, E.max Porcelain Veneers, or Swiss EMS GBT when patients want a complete tooth-and-gum transformation.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "Check Credentials — Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "SMILE AESTHETICS SHOWCASE & PATIENT FEEDBACK",
    heading: "Natural Pink Gums & Balanced Smile Transformations at Goel Dental",
    sliders: [
      {
        id: "gd-lg01",
        title: "Smile-Zone Pink Gum & Enamel Refresh",
        system: "Soft-Tissue Diode Laser + Hygiene Prep",
        shadeOrResult: "1 Visit · 45–60 Mins",
        summary:
          "Illustrative before-and-after clinical smile showcase highlighting clean enamel and balanced pink gum framing (dedicated dark-gum cases uploaded post patient consent).",
        beforeImage: "/images/clinic/ba-cleaning-before.webp",
        afterImage: "/images/clinic/ba-cleaning-after.webp",
        beforeLabel: "Before Care",
        afterLabel: "After Care",
        altBefore: "Before laser gum depigmentation dark gum lightening at Goel Dental South Delhi",
        altAfter: "After laser gum depigmentation showing healthy pink gums at Goel Dental Malviya Nagar",
      },
    ],
    reviewsHeading: "Hear from Happy Depigmented Patients",
    reviews: [
      {
        quote:
          "Clean clinic, clear written fees before starting, and genuinely gentle care with Dr. Shikha Goel and her specialist team in South Delhi.",
        cite: `— Ananya Verma, Saket, New Delhi (★★★★★) · Verified Google Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED FAQS",
    heading: "Laser Gum Depigmentation FAQs in South Delhi",
    items: [
      {
        question: "1. Is laser gum depigmentation painful?",
        answer:
          "No. With topical numbing gel and gentle local anesthesia, you feel zero pain during the laser session. Afterward, mild gum sensitivity similar to a slight pizza-burn sensation may last 24–48 hours and settles easily with standard prescribed care.",
      },
      {
        question: "2. How many visits does laser gum lightening take, and how fast do gums heal?",
        answer:
          "Most patients complete both upper and lower arches in one 45–60 minute visit. The surface layer heals within 5 to 7 days, revealing fresh, natural coral-pink gum tissue.",
      },
      {
        question: "3. Are the results of laser gum depigmentation permanent?",
        answer:
          "For non-smokers with genetic melanin pigmentation, results typically last many years to permanently. However, continued smoking or heavy tobacco use stimulates melanin cells again, which can cause dark pigment to gradually return over time.",
      },
      {
        question: "4. What should I eat or avoid after laser gum depigmentation?",
        answer:
          "For the first 48 to 72 hours, eat soft, cool-to-lukewarm foods (yogurt, smoothies, khichdi, mashed vegetables) and avoid hot, spicy, crunchy, or acidic foods, alcohol, and smoking while the delicate new pink gum layer matures.",
      },
      {
        question: "5. Can laser gum depigmentation be combined with teeth whitening or veneers?",
        answer:
          "Yes. Many patients pair laser gum lightening with Swiss EMS GBT Cleaning, Philips Zoom! Whitening, or E.max Porcelain Veneers—typically completing gum depigmentation and healing first so final veneer shades and margins match your newly pink gumline seamlessly.",
      },
      {
        question: "6. How is the cost of laser gum depigmentation decided?",
        answer:
          "Because some patients only show their upper front gums when smiling while others require both upper and lower arches—and some need pre-laser gum cleaning first—fees are confirmed in writing after Dr. Ambika Sharma's clinical checkup.",
      },
    ],
  },
  related: {
    eyebrow: "EXPLORE RELATED GUM HEALTH & SMILE AESTHETICS CARE",
    heading: "Explore Related Gum Health & Smile Aesthetics Care",
    links: [
      {
        badge: "GENTLE BIOFILM & TOBACCO STAIN REMOVAL",
        label: "Swiss EMS GBT Airflow Teeth Cleaning",
        href: "/advanced-dentistry/ems-gbt-airflow-teeth-cleaning",
      },
      {
        badge: "BRIGHTEN NATURAL ENAMEL SHADE",
        label: "Professional Teeth Whitening in Malviya Nagar",
        href: "/treatments/teeth-whitening",
      },
      {
        badge: "COMPLETE FRONT-TOOTH SMILE MAKEOVERS",
        label: "E.max Porcelain & CAD/CAM Veneers",
        href: "/treatments/dental-veneers",
      },
      {
        badge: "PREVIEW YOUR TOOTH & GUM PROPORTIONS IN 3D",
        label: "Digital Smile Design",
        href: "/advanced-dentistry/digital-smile-design",
      },
    ],
  },
  finalCta: {
    heading: "Regain your Gum Beauty, Laser Depigmentation in a single 60-minute visit at Goel Dental.",
    bookLabel: "Book Gum Therapy Appointment",
    note: "Laser Gum Depigmentation Consultation",
  },
};

export const POST_AND_CORE_SPEC: DedicatedTreatmentSpec = {
  slug: "post-and-core",
  schema: {
    name: "Dental Post and Core Treatment (Teeth Pin Buildup) in Malviya Nagar, South Delhi",
    description:
      "Save broken root-canal teeth from extraction with Fiber, Metal & Custom Cast Post and Core buildup in Malviya Nagar, South Delhi. Starts ₹2,500 – ₹5,000.",
    procedureType: "Endodontic Structural Tooth Reinforcement",
    performers: [
      { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" },
      { name: "Dr. Loveleen Gupta", specialty: "Prosthodontics & Crown/Bridge" },
    ],
  },
  hero: {
    breadcrumbLabel: "Post and Core Treatment",
    eyebrow: "STRUCTURAL TOOTH REINFORCEMENT · ₹2,500 – ₹5,000",
    h1: "Dental Post and Core Treatment (Teeth Pin Buildup) in Malviya Nagar, South Delhi",
    lead: [
      "Save a badly broken or deeply decayed root-canal-treated tooth from extraction by rebuilding its internal foundation. Using ",
      { strong: "Glass Fiber Posts, Prefabricated Metal Posts, or Custom Cast Posts" },
      " (with all leading international brands available), ",
      { strong: "Dr. Shikha Goel (MDS Conservative Dentistry & Endodontics)" },
      " can anchor a high-strength composite core inside your natural tooth root so it can securely hold a protective crown—priced at ",
      { strong: "₹2,500 – ₹5,000 per tooth" },
      ".",
    ],
    heroImage: "/images/clinic/rct-model.webp",
    heroAlt:
      "Dr. Shikha Goel MDS Endodontist evaluating tooth for dental post and core buildup in South Delhi",
    heroBadge: "Non-Surgical Tooth Rescue · ₹2,500 – ₹5,000",
    cta: {
      bookLabel: "Book Consultation",
      bookEvent: "book_post_and_core",
      category: "post_and_core",
      concern: "Tooth Pain",
      note: "Dental Post and Core (Teeth Pin Buildup) Consultation",
      whatsappText:
        "Hi Goel Dental, I have a broken root-canal tooth and want to check if a Post and Core buildup (₹2,500–₹5,000) can save it.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · TEETH PIN BUILDUP COST",
    question: "What is a dental post and core (teeth pin), and how much does it cost in Delhi?",
    answer: [
      "A dental post and core (commonly called a ",
      { strong: "teeth pin buildup" },
      ") places a medical-grade fiber or metal post inside a root-canal-treated tooth to anchor a new core and crown when over 50% of natural tooth structure is lost. At Goel Dental in Malviya Nagar, South Delhi, it costs ",
      { strong: "₹2,500 – ₹5,000" },
      ".",
    ],
  },
  signs: {
    eyebrow: "WHEN YOU NEED A POST & CORE",
    heading: "Why a Post and Core Can Rescue a Tooth You Thought Needed Extraction",
    intro:
      "When deep decay, a fracture, or an old failing filling destroys more than half of the visible tooth above the gumline, a standard tooth cap has nothing solid to grip onto and will quickly come loose. Instead of pulling out your healthy tooth root and replacing it with an implant, a Post and Core rebuilds the missing stump from the inside out.",
    checklist: {
      heading: "Book an Evaluation If You Notice",
      items: [
        [
          { strong: "More Than 50% of Tooth Structure Missing: " },
          "Severe decay or breakdown leaving thin, short walls above the gumline after a root canal.",
        ],
        [
          { strong: "Tooth Broke After Root Canal Before Capping: " },
          "A root-canal-treated tooth chipped or snapped off near the gumline while chewing.",
        ],
        [
          { strong: "Loose or Repeatedly Falling Crown: " },
          "An existing tooth cap keeps dislodging because the underlying core is too short to retain it.",
        ],
        [
          { strong: "Important Reassurance: " },
          "Unlike a dental implant (which is placed into jawbone), a dental post sits passively inside the already root-canal-treated nerve space—requiring no bone drilling and no surgery.",
        ],
      ],
    },
  },
  steps: {
    eyebrow: "STEP-BY-STEP POST AND CORE PROCEDURE (1–2 VISITS)",
    heading: "How Dental Post and Core Buildup Works at Goel Dental",
    intro:
      "Completed cleanly inside your existing root-canal-treated tooth to anchor a durable protective cap:",
    items: [
      {
        num: "01",
        title: "Digital RVG X-Ray & Root Seal Check (5 Mins)",
        detail:
          "Dr. Shikha Goel verifies on a low-radiation digital radiograph that your root canal seal at the root tip is completely infection-free and the root walls are strong.",
      },
      {
        num: "02",
        title: "Gentle Post-Space Preparation (10 Mins)",
        detail:
          "Because the tooth has already had a root canal and has no live nerve, preparing space in the upper portion of the canal is comfortable—usually requiring little to no anesthesia.",
      },
      {
        num: "03",
        title: "Post Selection & Precision Bonding (15 Mins)",
        detail:
          "Depending on bite load and crown material, we cement a Tooth-Colored Glass Fiber Post, Prefabricated Metal Post, or Custom Lab-Cast Post (across all major global dental brands) securely into the canal using dual-cure resin cement.",
      },
      {
        num: "04",
        title: "Composite Core Sculpting & Crown Preparation (15 Mins)",
        detail:
          "High-strength core buildup composite is bonded around the post and shaped into an ideal tooth stump—ready immediately for a Same-Day CEREC Ceramic Crown or custom lab cap.",
      },
    ],
    stepPhotos: [
      {
        step: "Step 01",
        src: "/images/clinic/tour-opg.webp",
        alt: "Digital RVG X-ray verifying root canal seal at Goel Dental",
        caption: "RVG X-Ray & Seal Check",
      },
      {
        step: "Step 02",
        src: "/images/clinic/microscope.webp",
        alt: "Gentle magnified post-space preparation inside sealed root canal",
        caption: "Post-Space Preparation",
      },
      {
        step: "Step 03",
        src: "/images/clinic/rct-model.webp",
        alt: "Glass fiber or metal post precision bonding inside root canal",
        caption: "Post Bonding & Retention",
      },
      {
        step: "Step 04",
        src: "/images/clinic/tour-digital-zone.webp",
        alt: "Composite core sculpting ready for CEREC crown scanning",
        caption: "Core Sculpting & Crown Prep",
      },
    ],
  },
  pricing: {
    eyebrow: "POST & CORE OPTIONS, BRANDS & TRANSPARENT 2027 FEE RANGE",
    heading: "Fiber Post vs. Metal Post vs. Custom Cast Post & Fee in South Delhi",
    intro:
      "At Goel Dental, all major international post systems and brands are available, and fees stay within a clear, predictable range based on post design and visits required:",
    tables: [
      {
        headers: [
          "Post & Core Type",
          "Clinical Advantage & Best Use",
          "Visits Required",
          "2027 Fee Range (Per Tooth)",
        ],
        rows: [
          [
            { strong: "Glass Fiber Post + Composite Core" },
            "Tooth-colored & light-transmitting (no grey shadow under metal-free E.max or Zirconia crowns); flexes naturally like dentin",
            "1 Visit (~35–45 mins)",
            "₹2,500 – ₹5,000",
          ],
          [
            { strong: "Prefabricated Metal Post + Core" },
            "High-rigidity medical-grade post for select back molar foundations",
            "1 Visit (~35–45 mins)",
            "₹2,500 – ₹5,000",
          ],
          [
            { strong: "Custom Cast Post & Core" },
            "Individually patterned and cast to match wide, oval, or severely compromised root canals",
            "2 Visits (3–5 working days)",
            "₹2,500 – ₹5,000",
          ],
        ],
        afterNote: [
          { em: "Note: Post and core reinforces the internal foundation of the tooth; a protective " },
          { link: { label: "Dental Crown / Cap", href: "/treatments/dental-crowns" } },
          { em: " is placed over the core afterward to shield the tooth from chewing fractures—available in 1 visit via our chairside CEREC CAD/CAM unit." },
        ],
      },
    ],
    banner: {
      eyebrow: "TOLD YOUR BROKEN ROOT-CANAL TOOTH NEEDS EXTRACTION?",
      heading: "Told Your Broken Root-Canal Tooth Needs Extraction?",
      copy: "Visit Goel Dental or share a recent X-ray to our Malviya Nagar clinic—Dr. Shikha Goel (MDS Endodontics) will check if a ₹2,500 – ₹5,000 Post and Core can save your natural root.",
      bookLabel: "Book Consultation",
      note: "Post & Core Evaluation — Save Broken Tooth",
      whatsappText:
        "Hi Goel Dental, I was told my broken root-canal tooth needs extraction and want a second opinion on Post & Core.",
    },
  },
  specialists: {
    eyebrow: "LEAD ENDODONTIC & PROSTHODONTIC SPECIALISTS",
    heading: "Meet Your Tooth-Saving Endodontic & Prosthodontic Team in Malviya Nagar",
    cards: [
      {
        initials: "SG",
        name: "Dr. Shikha Goel",
        image: "/images/clinic/dr-shikha-goel.webp",
        imageAlt: "Dr. Shikha Goel MDS Endodontist at Goel Dental Malviya Nagar South Delhi",
        badge: "CLINICAL DIRECTOR & ENDODONTIST (FULL-TIME ON-SITE)",
        title: "Dr. Shikha Goel — Clinical Director & Endodontist",
        qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
        registration: "A-15208",
        expertiseTitle: "Microscopic Root Preservation & Buildups",
        expertise:
          "With 16+ years in South Delhi, she specializes in 25× microscope-assisted root canal preservation and biomimetic fiber post-and-core buildups for severely broken teeth.",
        profileHref: "/about/team#dr-shikha-goel",
        profileLabel: "More about Dr. Shikha Goel",
      },
    ],
  },
  results: {
    eyebrow: "DIGITAL X-RAY SHOWCASE & VERIFIED PATIENT REVIEW",
    heading: "Real Tooth-Saving Restorations at Goel Dental",
    showcase: {
      src: "/images/clinic/microscope.webp",
      alt: "Post-treatment digital X-ray of fiber post and core buildup under ceramic crown at Goel Dental",
      caption: [
        { strong: "Seated Post & Core Foundation: " },
        "Precision-bonded fiber or cast post anchoring a permanent ceramic crown inside the sealed root canal (shared with patient consent).",
      ],
    },
    reviewsHeading: "Hear From Happy Patients",
    reviews: [
      {
        quote:
          "I visited Dr Shikha Goel due to severe tooth pain. She explained the cause and treatment in detail. I got one root canal done and a single-day crown in 1 hour, which saved me a visit.",
        cite: `— Rekha Uniyal, South Delhi (★★★★★) · Verified Google Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED FAQS",
    heading: "Dental Post and Core (Teeth Pin) FAQs in South Delhi",
    items: [
      {
        question: "1. How much does dental post and core (teeth pin) treatment cost in Delhi?",
        answer:
          "At Goel Dental in Malviya Nagar, dental post and core treatment costs ₹2,500 to ₹5,000 per tooth, covering Glass Fiber Posts, Prefabricated Metal Posts, and Custom Cast Posts across all leading dental brands.",
      },
      {
        question: "2. Is post and core treatment painful?",
        answer:
          "No. A dental post is only placed inside a tooth that has already undergone a root canal—meaning the nerve is no longer present, so the procedure is comfortable and typically requires little or no anesthesia.",
      },
      {
        question: "3. Which is better: a Glass Fiber Post or a Metal / Custom Cast Post?",
        answer:
          "Glass Fiber Posts are tooth-colored, metal-free, and bond chemically to tooth structure—making them ideal under translucent ceramic or zirconia crowns in a single visit. Custom Cast Posts are tailored in a lab when root canals are very wide or irregularly shaped.",
      },
      {
        question: "4. Do I still need a dental crown after a post and core buildup?",
        answer:
          "Yes. The post and core rebuilds the missing inner stump of your tooth, while a protective Dental Crown covers the outer surface to distribute chewing forces evenly and prevent the root from splitting.",
      },
      {
        question: "5. What is the difference between a dental post and a dental implant?",
        answer:
          "A dental post saves your existing natural tooth root after a root canal by anchoring a core inside the canal. A dental implant is a titanium screw surgically placed into the jawbone only after a natural tooth has been completely extracted.",
      },
      {
        question: "6. Can a tooth that broke off at the gumline after a root canal still be saved?",
        answer:
          "In many cases, yes. As long as the root beneath the gumline is healthy, crack-free, and has sufficient height, Dr. Shikha Goel can reinforce it with a post and core and restore it with a permanent crown—avoiding extraction.",
      },
    ],
  },
  related: {
    eyebrow: "EXPLORE RELATED ROOT CANAL & CROWN SERVICES",
    heading: "Explore Related Root Canal & Crown Services",
    links: [
      {
        badge: "ROOT CANAL CARE BEFORE YOUR POST & CORE",
        label: "Root Canal Treatment in Malviya Nagar (1–2 Visits)",
        href: "/treatments/root-canal-treatment",
      },
      {
        badge: "25× MAGNIFICATION FOR COMPLEX & REPEAT RCT",
        label: "Microscopic Root Canal Treatment",
        href: "/advanced-dentistry/microscopic-root-canal",
      },
      {
        badge: "PROTECT YOUR REINFORCED TOOTH IN ONE VISIT",
        label: "Same-Day CAD/CAM Ceramic & Zirconia Crown",
        href: "/advanced-dentistry/same-day-cad-cam-crown",
      },
      {
        badge: "COMPARE ALL TOOTH CAP OPTIONS",
        label: "Dental Crowns & Tooth Caps in Malviya Nagar",
        href: "/treatments/dental-crowns",
      },
    ],
  },
  finalCta: {
    heading: "Post and Core Treatment is Best Handled by an Endodontist. Book your consultation with our Endodontist Today at Goel Dental.",
    bookLabel: "Book Appointment with Endodontist",
    note: "Post and Core Treatment Consultation",
  },
};

export const DENTURES_SPEC: DedicatedTreatmentSpec = {
  slug: "dentures",
  schema: {
    name: "Complete, Flexible & Partial Dentures in Malviya Nagar, South Delhi",
    description:
      "Restore comfortable chewing & a natural smile with Complete, Flexible & Cast Partial Dentures by MDS Prosthodontist Dr. Loveleen Gupta in South Delhi.",
    procedureType: "Prosthodontics & Removable Denture Rehabilitation",
    performers: [
      { name: "Dr. Loveleen Gupta", specialty: "Prosthodontics & Crown/Bridge" },
      { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Restorative Care" },
    ],
  },
  hero: {
    breadcrumbLabel: "Dentures",
    eyebrow: "FULL-TIME IN-HOUSE PROSTHODONTIST · 3–5 APPOINTMENTS",
    h1: "Complete, Flexible & Partial Dentures in Malviya Nagar, South Delhi",
    lead: [
      "Regain comfortable chewing, clear speech, and natural facial support with custom-crafted dentures designed by our full-time in-house Prosthodontist. Whether you need a lightweight ",
      { strong: "Flexible Partial Denture" },
      ", a precision ",
      { strong: "Cast Partial Denture" },
      ", or ",
      { strong: "Complete Full-Arch Dentures" },
      ", every prosthesis is individually fitted at our Malviya Nagar center through meticulous bite registration and wax try-in trials—with an exact written fee plan shared after your clinical evaluation.",
    ],
    heroImage: "/images/clinic/tour-consultation.webp",
    heroAlt:
      "Custom complete flexible and cast partial dentures consultation at Goel Dental Malviya Nagar South Delhi",
    heroBadge: "BPS® · Valplast® Flexible · Cast Partial",
    cta: {
      bookLabel: "Book Denture Consultation",
      bookEvent: "book_denture_consultation",
      category: "dentures",
      concern: "Missing Teeth / Dentures",
      note: "Denture Consultation with Dr. Loveleen Gupta (MDS Prosthodontics)",
      whatsappText:
        "Hi Goel Dental, I would like to book a Denture consultation with Dr. Loveleen Gupta (MDS Prosthodontics) in Malviya Nagar.",
    },
  },
  quickAnswer: {
    eyebrow: "QUICK ANSWER · CUSTOM DENTURE OPTIONS",
    question: "What types of dentures are available at Goel Dental in South Delhi?",
    answer: [
      "At Goel Dental in Malviya Nagar, South Delhi, full-time MDS Prosthodontist ",
      { strong: "Dr. Loveleen Gupta" },
      " crafts ",
      { strong: "Conventional Acrylic Complete Dentures, High-Impact / BPS® Precision Dentures, Flexible Partial Dentures, and Cast Partial Dentures" },
      ". Completed in ",
      { strong: "3 to 5 appointments" },
      ", fees are customized after jaw and gum evaluation.",
    ],
  },
  signs: {
    eyebrow: "SIGNS YOU NEED NEW OR REPLACEMENT DENTURES",
    heading: "When Should You Consider Custom Dentures—Or Upgrade Old, Loose Plates?",
    intro:
      "Missing multiple teeth or wearing worn-down dentures affects far more than eating—it causes cheeks and lips to sink inward, strains jaw joints, and limits nutrition. Book a prosthodontic consultation if you experience:",
    checklist: {
      heading: "Signs It Is Time for Custom Prosthodontic Care",
      items: [
        [
          { strong: "Multiple Missing Teeth in One or Both Jaws: " },
          "Difficulty chewing roti, vegetables, or nuts comfortably without sore gums.",
        ],
        [
          { strong: "Loose, Slipping, or Clicking Old Dentures: " },
          "Natural jawbone reshaping over the years causes older dentures to lose suction and rock while speaking or eating.",
        ],
        [
          { strong: "Painful Gum Ulcers or Sore Spots: " },
          "Uneven bite pressure or worn acrylic bases rubbing against delicate gum ridges.",
        ],
        [
          { strong: "Sunken Facial Profile or Deep Corner-of-Mouth Lines: " },
          "Worn-down denture teeth reduce vertical bite height, making the lower face appear aged.",
        ],
        [
          { strong: "Visible Metal Clasps on Older Partial Plates: " },
          "Upgrading to gum-colored Flexible Dentures eliminates metallic hooks when you smile.",
        ],
      ],
    },
  },
  steps: {
    eyebrow: "STEP-BY-STEP PROSTHODONTIC DENTURE FITTING WORKFLOW (3–5 VISITS)",
    heading: "How Custom Dentures Are Crafted for Suction, Comfort & Natural Aesthetics",
    intro:
      "A well-fitting denture cannot be rushed—it requires capturing how your lips, cheeks, and tongue move during speaking and swallowing:",
    items: [
      {
        num: "01",
        title: "Oral & Jaw Ridge Examination (Visit 1)",
        detail:
          "Dr. Loveleen Gupta (MDS Prosthodontics) evaluates gum health, jawbone height, and existing teeth (with a Digital OPG X-ray if needed) and takes primary diagnostic impressions.",
      },
      {
        num: "02",
        title: "Custom Tray Border Molding & Final Impression (Visit 2)",
        detail:
          "Using an individualized custom tray, we record the exact functional border of your gums and muscle movements—the critical step that creates natural suction and stability.",
      },
      {
        num: "03",
        title: "Jaw Relation & Bite Height Registration (Visit 3)",
        detail:
          "We measure your exact vertical bite height, speech clarity, lip support, jaw alignment, and natural smile line, and select tooth shades and shapes suited to your age and facial features.",
      },
      {
        num: "04",
        title: "Wax Teeth Try-In Before Final Processing (Visit 4)",
        detail:
          "You preview your new teeth set in wax inside your mouth—checking speech clarity, lip support, and smile appearance before the final denture is processed.",
      },
      {
        num: "05",
        title: "Final Delivery, Bite Calibration & Follow-Up Adjustments (Visit 5)",
        detail:
          "Your finished denture is fitted, bite-balanced, and fine-tuned during complimentary follow-up checks to ensure zero sore spots.",
      },
    ],
    stepPhotos: [
      {
        step: "Visit 1",
        src: "/images/clinic/tour-consultation.webp",
        alt: "Oral and jaw ridge examination with Dr. Loveleen Gupta",
        caption: "Jaw & Gum Evaluation",
      },
      {
        step: "Visit 2",
        src: "/images/clinic/tour-operatories.webp",
        alt: "Custom tray border molding and functional impression",
        caption: "Border Molding & Impression",
      },
      {
        step: "Visit 3",
        src: "/images/clinic/dr-shikha-reception.webp",
        alt: "Bite height registration and natural shade selection",
        caption: "Bite Height & Shade Check",
      },
      {
        step: "Visit 4",
        src: "/images/clinic/invisalign-case.webp",
        alt: "Prosthodontic wax try-in and lip support check before processing",
        caption: "Wax Teeth Try-In Preview",
      },
      {
        step: "Visit 5",
        src: "/images/clinic/tour-reception.webp",
        alt: "Final denture delivery and bite calibration adjustments",
        caption: "Final Delivery & Calibration",
      },
    ],
  },
  pricing: {
    eyebrow: "DENTURE TYPES COMPARISON & FIXED IMPLANT ALTERNATIVES",
    heading: "Compare Complete, Flexible & Partial Denture Options at Goel Dental",
    intro:
      "Every denture plan and fee is personalized in writing after your clinical jaw and gum evaluation:",
    tables: [
      {
        headers: [
          "Denture Type",
          "Material & Design",
          "Best Clinical Indication",
          "Visits Required",
          "Fee",
        ],
        rows: [
          [
            { strong: "Flexible Partial Denture (Valplast® / Lucitone FRS®)" },
            "Thin, lightweight & unbreakable, flexible, biocompatible nylon base with invisible gum-colored clasps",
            "Replacing 1 to several missing teeth without visible metal wires or surgery",
            "3 – 4 Visits",
            "Customized after checkup",
          ],
          [
            { strong: "Cast Partial Denture (CPD)" },
            "Ultra-thin precision Cobalt-Chromium framework with acrylic teeth",
            "Strong, long-lasting partial tooth replacement anchored securely to healthy natural teeth",
            "4 – 5 Visits",
            "Customized after checkup",
          ],
          [
            { strong: "Conventional Acrylic Complete Denture" },
            "High-grade heat-cured acrylic full upper and/or lower denture",
            "Full-arch tooth replacement restoring chewing and facial fullness",
            "4 – 5 Visits",
            "Customized after checkup",
          ],
          [
            { strong: "High-Impact / BPS® Precision Complete Denture" },
            "Shatter-resistant, high-density base with natural multi-layered teeth & balanced occlusion",
            "Patients seeking maximum suction, durability, and lifelike tooth characterization",
            "4 – 5 Visits",
            "Customized after checkup",
          ],
        ],
        afterNote: [
          { strong: "Tired of Loose Lower Dentures or Want Fixed Teeth Without Removable Plates? " },
          "Lower jawbones naturally shrink faster than upper jaws, which can make lower removable dentures feel unstable over time. Ask our team about ",
          { strong: "Implant-Supported Overdentures (Snap-On Dentures)" },
          " (2 to 4 dental implants lock your lower denture firmly in place), ",
          { link: { label: "All-on-4 / All-on-6 Dental Implants", href: "/advanced-dentistry/all-on-4-6-dental-implants" } },
          ", or ",
          { link: { label: "Computer Guided Implant Placement", href: "/advanced-dentistry/computer-guided-implant-placement" } },
          ".",
        ],
      },
    ],
    banner: {
      eyebrow: "COMFORTABLE DENTURES OR RELINING CHECKUP",
      heading: "Need Comfortable, Natural-Looking Dentures or a Relining Checkup?",
      copy: "Book a prosthodontic evaluation with Dr. Loveleen Gupta (MDS Prosthodontics) at our Malviya Nagar center for a written custom plan.",
      bookLabel: "Book Denture Consultation",
      note: "Denture / Relining Consultation",
      whatsappText:
        "Hi Goel Dental, I would like to book a Denture / Relining consultation with Dr. Loveleen Gupta.",
    },
  },
  specialists: {
    eyebrow: "LEAD PROSTHODONTIC SPECIALIST",
    heading: "Meet Your Full-Time Prosthodontist in Malviya Nagar",
    cards: [
      {
        initials: "LG",
        name: "Dr. Loveleen Gupta",
        image: "/images/clinic/dr-loveleen-gupta.webp",
        imageAlt: "Dr. Loveleen Gupta MDS Prosthodontist and denture specialist in Malviya Nagar South Delhi",
        badge: "IN-HOUSE FULL-TIME · PROSTHODONTIST",
        title: "Dr. Loveleen Gupta — In-House Full-Time Prosthodontist & Full-Mouth Rehabilitation Specialist",
        qualifications: "BDS, MDS (Prosthodontics & Crown/Bridge)",
        expertiseTitle: "Prosthodontic Expertise",
        expertise:
          "Available full-time on-site at Goel Dental, Dr. Loveleen Gupta specializes in complete dentures, flexible and cast partial dentures, implant-supported overdentures, and full-mouth bite rehabilitation—combining meticulous functional impression techniques with natural facial aesthetics so patients eat and speak with confidence. Collaborative Care: Supported by Clinical Director Dr. Shikha Goel (BDS, MDS, Reg. No. A-15208) for pre-prosthetic tooth preservation and implant-retained options.",
        profileHref: "/about/team#dr-loveleen-gupta",
        profileLabel: "Know more about Dr. Loveleen Gupta",
      },
    ],
  },
  results: {
    eyebrow: "PROSTHODONTIC CARE SHOWCASE & PATIENT FEEDBACK",
    heading: "Comfortable, Natural-Looking Dentures Trusted by South Delhi Families",
    showcase: {
      src: "/images/clinic/tour-consultation.webp",
      alt: "Comfortable custom-fitted dentures and full-mouth rehabilitation at Goel Dental South Delhi",
      caption: [
        { strong: "Personalized Functional Fit: " },
        "Natural-looking complete, BPS®, cast partial, and flexible dentures fitted with meticulous border molding, bite registration, and wax teeth try-in trials.",
      ],
    },
    reviewsHeading: "Hear from our Happily Dentured Patients",
    reviews: [
      {
        quote:
          "Trained and courteous staff make it a seamless, hassle-free experience supplemented with thorough specialist care.",
        cite: `— Anubhav Srivastava, South Delhi (★★★★★) · Verified Google Review (From ${GOOGLE_REVIEW_COUNT}+ Clinic Reviews)`,
      },
    ],
  },
  faqs: {
    eyebrow: "DENTIST-REVIEWED FAQS",
    heading: "Complete, Flexible & Partial Dentures FAQs in South Delhi",
    items: [
      {
        question: "1. How many appointments does it take to get custom dentures at Goel Dental?",
        answer:
          "Crafting well-fitted dentures typically takes 3 to 5 appointments over 7 to 10 days, including custom-tray border molding, jaw bite registration, and a wax teeth try-in so you can approve the look and comfort before final processing.",
      },
      {
        question: "2. What is the difference between a Flexible Denture and a regular acrylic partial denture?",
        answer:
          "Flexible dentures use a thin, lightweight, gum-colored nylon base with invisible clasps—making them much more comfortable and natural-looking than bulky acrylic plates with metal wires.",
      },
      {
        question: "3. Why is a wax try-in visit important before finishing my dentures?",
        answer:
          "During the wax try-in, your new teeth are set in wax so Dr. Loveleen Gupta can verify your smile line, lip support, bite balance, and speech clarity in person—allowing adjustments before the denture is permanently processed.",
      },
      {
        question: "4. Can a loose lower denture be made more stable?",
        answer:
          "Yes. Because the lower jawbone shrinks over time and tongue movement can lift a standard lower plate, placing 2 to 4 dental implants underneath allows your denture to snap securely into place without slipping.",
      },
      {
        question: "5. How long do dentures last, and when do they need relining?",
        answer:
          "With proper daily cleaning and overnight soaking, dentures typically last 5 to 8 years. Because jawbone contours gradually reshape over time, periodic relining every 2–3 years keeps the fit snug and prevents sore spots.",
      },
      {
        question: "6. How should I clean and care for my dentures daily?",
        answer:
          "Brush your dentures gently every day using a soft denture brush and non-abrasive denture cleanser (never regular gritty toothpaste, which scratches acrylic), rinse after meals, and soak them overnight in water or denture solution to keep them from warping.",
      },
    ],
  },
  related: {
    eyebrow: "EXPLORE RELATED TOOTH REPLACEMENT & PROSTHODONTIC CARE",
    heading: "Explore Related Tooth Replacement & Prosthodontic Care",
    links: [
      {
        badge: "SNAP-ON & FIXED FULL-ARCH TEETH",
        label: "All-on-4 / All-on-6 Dental Implants",
        href: "/advanced-dentistry/all-on-4-6-dental-implants",
      },
      {
        badge: "SINGLE & MULTIPLE IMPLANT REPLACEMENT",
        label: "Computer Guided Implant Placement",
        href: "/advanced-dentistry/computer-guided-implant-placement",
      },
      {
        badge: "NON-SURGICAL FIXED REPLACEMENT FOR 1–3 TEETH",
        label: "Dental Bridges in Malviya Nagar",
        href: "/treatments/dental-bridges",
      },
      {
        badge: "SAME-DAY METAL-FREE TOOTH CAPS",
        label: "Same-Day CAD/CAM Ceramic & Zirconia Crown",
        href: "/advanced-dentistry/same-day-cad-cam-crown",
      },
    ],
  },
  finalCta: {
    heading: "Dentures are Best Handled by a Prosthodontist. Book your consultation with our Prosthodontist Today at Goel Dental.",
    bookLabel: "Book Appointment with Prosthodontist",
    note: "Denture Consultation with Dr. Loveleen Gupta",
  },
};
