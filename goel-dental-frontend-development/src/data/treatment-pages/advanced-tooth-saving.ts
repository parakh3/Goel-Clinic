import type { DedicatedTreatmentSpec } from "@/components/treatments/dedicated-treatment-template";

export interface DedicatedAdvancedPageEntry {
  metaTitle: string;
  metaDescription: string;
  spec: DedicatedTreatmentSpec;
}

export const ADVANCED_TOOTH_SAVING_PAGES: Record<string, DedicatedAdvancedPageEntry> = {
  "ems-gbt-airflow-teeth-cleaning": {
    metaTitle: "EMS GBT Airflow Teeth Cleaning Cost Delhi | Goel Dental",
    metaDescription:
      "Experience gentle, warm-water Swiss EMS Guided Biofilm Therapy (GBT) & air polishing in Malviya Nagar, South Delhi. Zero sensitivity, tobacco stain removal.",
    spec: {
      slug: "ems-gbt-airflow-teeth-cleaning",
      schema: {
        name: "Swiss EMS GBT Airflow Teeth Cleaning",
        description:
          "Warm-water Swiss EMS Guided Biofilm Therapy (GBT) and 14-micron erythritol air polishing for stain removal, sensitive teeth, implants, and veneers in Malviya Nagar, South Delhi.",
        procedureType: "Preventive Periodontal Biofilm Therapy",
        performers: [
          { name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" },
          { name: "Dr. Ambika Sharma", specialty: "Periodontology & Gum Care" },
        ],
      },
      hero: {
        parentCrumb: { label: "Advanced Dentistry", href: "/advanced-dentistry" },
        breadcrumbLabel: "EMS GBT Airflow Teeth Cleaning",
        eyebrow: "GUIDED BIOFILM THERAPY · SWISS EMS PROTOCOL",
        h1: "Swiss EMS GBT Airflow Teeth Cleaning in Malviya Nagar, South Delhi",
        lead: [
          "Upgrade from cold, scraping ultrasonic scaling to ",
          { strong: "Swiss EMS Guided Biofilm Therapy (GBT)" },
          "—the world’s gentlest, warmth-regulated air-polishing and biofilm removal system. Using a patented disclosing dye, ",
          { strong: "warm water" },
          ", and ultra-fine ",
          { strong: "14-micron erythritol powder" },
          ", Goel Dental lifts stubborn plaque, tartar, and coffee or tobacco stains without scratching enamel or triggering cold sensitivity—starting at ",
          { strong: "₹8,000" },
          " (consultation fee waived; Duo and Family group privileges available).",
        ],
        heroImage: "/images/clinic/tour-operatories.webp",
        heroAlt:
          "Swiss EMS Airflow Prophylaxis Master machine for Guided Biofilm Therapy at Goel Dental Malviya Nagar South Delhi",
        heroBadge: "Warm-Water Swiss EMS GBT · Zero Cold Sensitivity · ₹8,000",
        cta: {
          bookLabel: "Book EMS GBT Session",
          bookEvent: "book_ems_gbt_session",
          category: "ems_gbt_airflow",
          concern: "Cleaning/GBT",
          note: "Swiss EMS GBT Airflow Session (₹8,000 / Duo / Family)",
          whatsappText:
            "Hi Goel Dental, I would like to book a warm-water Swiss EMS GBT Airflow Teeth Cleaning session (starting ₹8,000, consultation waived).",
        },
      },
      quickAnswer: {
        eyebrow: "QUICK ANSWER · FOR GOOGLE AI OVERVIEWS & PATIENTS",
        question: "What is Swiss EMS GBT Airflow teeth cleaning, and how much does it cost in Delhi?",
        answer: [
          { strong: "Swiss EMS Guided Biofilm Therapy (GBT)" },
          " is a gentle, warm-water air-polishing treatment that removes bacterial plaque, tartar, and tobacco/coffee stains without scraping enamel or causing sensitivity. At Goel Dental in Malviya Nagar, South Delhi, EMS GBT costs ",
          { strong: "₹8,000 per session" },
          " (",
          { strong: "₹14,000 for 2 people" },
          "; ",
          { strong: "₹6,500/person for 3 or more" },
          ").",
        ],
      },
      signs: {
        eyebrow: "WHO BENEFITS MOST FROM SWISS EMS GBT",
        heading: "Why Patients Across South Delhi Choose EMS GBT Over Routine Scaling",
        intro: [
          "Conventional metal scaler tips vibrate against tooth enamel and spray cold water—often leaving sensitive teeth aching and scratching delicate dental work. Because ",
          { strong: "EMS Airflow®" },
          " cleans primarily with a regulated stream of ",
          { strong: "warm water and biocompatible erythritol powder" },
          ", it is the gold-standard hygiene protocol for:",
        ],
        cards: [
          {
            num: "01",
            title: "Heavy Tea, Coffee, Red Wine & Tobacco Stains",
            detail:
              "Lifts stubborn external tar and dark nicotine discoloration effortlessly—restoring your enamel’s natural bright luster without abrasive pastes.",
          },
          {
            num: "02",
            title: "Sensitive Teeth & Exposed Root Necks",
            detail: [
              "Built-in water heating (",
              { strong: "up to 40°C" },
              ') eliminates the sharp "zing" of cold-water scaling.',
            ],
          },
          {
            num: "03",
            title: "Dental Implants, Porcelain Veneers & Crowns",
            detail: [
              "Metal ultrasonic tips can micro-scratch titanium implants and glazed ceramics; erythritol air polishing cleans around restorations with ",
              { strong: "zero surface abrasion" },
              ". ",
              { link: { label: "Compare Dental Implants & Veneers", href: "/treatments/dental-implants" } },
            ],
          },
          {
            num: "04",
            title: "Braces, Aligners & Deep Gum Pockets",
            detail: [
              "Sweeps hidden bacterial biofilm around brackets in half the time and gently flushes pockets up to 4–9 mm—paired with ",
              { strong: "Dr. Ambika Sharma (MDS)" },
              " for targeted periodontal therapy.",
            ],
          },
        ],
        figure: {
          src: "/images/clinic/ba-cleaning-after.webp",
          alt: "EMS GBT air polishing safe for dental implants porcelain veneers braces and sensitive teeth in Delhi",
          caption: [
            { strong: "Implant, Veneer & Sensitivity Safe: " },
            "Ultra-fine 14-micron erythritol mist cleans around braces, ",
            { link: { label: "Porcelain Veneers", href: "/treatments/dental-veneers" } },
            ", and ",
            { link: { label: "Ceramic Crowns", href: "/treatments/dental-crowns" } },
            " without micro-scratching glazed surfaces.",
          ],
        },
      },
      steps: {
        eyebrow: "STEP-BY-STEP SWISS EMS GBT PROTOCOL",
        heading: "How Swiss Guided Biofilm Therapy (GBT) Works in 45 Minutes",
        intro:
          "Unlike blind scaling—where invisible bacterial film is easily missed—EMS GBT follows a clinically proven, visual step-by-step protocol:",
        items: [
          {
            num: "01",
            title: "Oral & Gum Health Assessment (5 Mins)",
            detail: [
              { strong: "Dr. Shikha Goel" },
              " (or ",
              { strong: "Dr. Ambika Sharma" },
              " for complex periodontal cases) examines your gums, pocket depths, implants, and existing restorations.",
            ],
          },
          {
            num: "02",
            title: "Biofilm Disclosing Visualization (3 Mins)",
            detail:
              "A harmless plant-based disclosing solution is applied to your teeth, temporarily tinting invisible bacterial plaque pink/purple—showing you and your clinician the exact zones harboring bacteria.",
          },
          {
            num: "03",
            title: "Warm-Water EMS Airflow® & Perioflow® (20 Mins)",
            detail: [
              "Using the Swiss ",
              { strong: "EMS Airflow® Prophylaxis Master" },
              " handpiece, a gentle jet of warm water, air, and ",
              { strong: "14µm PLUS erythritol powder" },
              " sweeps away 100% of disclosed biofilm, early tartar, and tobacco/coffee stains from enamel, gums, tongue, and subgingival pockets.",
            ],
          },
          {
            num: "04",
            title: "Targeted Piezon® No-Pain Scaling (10 Mins)",
            detail:
              "Because most soft deposits are already cleared by Airflow, our smart Piezon® PS tip only touches remaining hardened calculus—adjusting vibration power automatically for maximum comfort.",
          },
          {
            num: "05",
            title: "Final Quality Check & Enamel Protection (5 Mins)",
            detail:
              "Your teeth are inspected under magnification to confirm zero residual biofilm, leaving your mouth feeling silky-smooth and refreshed.",
          },
        ],
        figures: [
          {
            src: "/images/clinic/ba-cleaning-before.webp",
            alt: "Biofilm disclosing visualization and warm-water erythritol air polishing during EMS GBT in South Delhi",
            caption: [
              { strong: "Disclosing Dye + Warm-Water Erythritol Jet: " },
              "100% of invisible bacterial biofilm is disclosed before targeted warm-water air polishing removes stains gently.",
            ],
          },
        ],
      },
      pricing: {
        eyebrow: "EMS GBT VS. ROUTINE SCALING & 2026 FEE TIERS",
        heading: "EMS GBT Airflow vs. Routine Ultrasonic Scaling & 2026 Fees in South Delhi",
        intro:
          "Compare every comfort and safety factor between warm-water Swiss EMS GBT and traditional scaling, alongside our upfront 2026 individual, duo, and family packages.",
        tables: [
          {
            title: "Part 1: Clinical & Comfort Comparison",
            headers: ["Clinical Factor", "Swiss EMS GBT Airflow® Therapy", "Routine Ultrasonic Scaling & Polishing"],
            rows: [
              [
                { strong: "Water Temperature" },
                [{ strong: "Warm-water regulated" }, " (zero cold shock)"],
                "Room-temperature / cold water spray",
              ],
              [
                { strong: "Plaque Visualization" },
                [{ strong: "Patented disclosing dye reveals 100%" }, " of invisible biofilm before cleaning"],
                "Visual estimation without biofilm dye",
              ],
              [
                { strong: "Cleaning Mechanism" },
                [{ strong: "Warm air + 14µm erythritol powder jet" }, " + smart Piezon® tip only where tartar exists"],
                "Direct metal ultrasonic tip vibration across all tooth surfaces",
              ],
              [
                { strong: "Enamel & Restoration Safety" },
                [{ strong: "100% safe & non-abrasive" }, " on enamel, implants, veneers, crowns & braces"],
                "Requires extra caution around ceramic veneers & implants",
              ],
              [
                { strong: "Tobacco & Deep Stain Removal" },
                [{ strong: "Exceptional —" }, " lifts heavy nicotine, tea & coffee stains gently"],
                "Moderate — relies on coarse abrasive polishing paste",
              ],
            ],
          },
          {
            title: "Part 2: Transparent 2026 EMS GBT Session & Group Fees",
            subtitle:
              "(Every session includes full-mouth EMS Airflow® + Piezon® scaling, with your ₹500 specialist consultation fee completely waived)",
            headers: ["EMS GBT Package Tier", "Ideal For", "Session Duration", "2026 Fee (INR)"],
            rows: [
              [
                { strong: "Individual Swiss EMS GBT Session" },
                "Children, Adults, smokers/coffee drinkers, sensitive teeth, implant & veneer maintenance",
                "1 Visit (~45 mins)",
                "₹8,000 (Consultation waived)",
              ],
              [
                { strong: "Duo EMS GBT Privilege (2 People)" },
                "Couples, spouses, or parent + teen booking together",
                "Same-Day / Flexible",
                "₹14,000 total (₹7,000 per person)",
              ],
              [
                { strong: "Family / Group EMS GBT Pass (3+ People)" },
                "Families of 3 or more scheduling annual preventive hygiene",
                "Flexible Scheduling",
                "₹6,500 per person (25% group savings)",
              ],
            ],
          },
        ],
        banner: {
          eyebrow: "BOOK INDIVIDUAL, DUO OR FAMILY EMS GBT",
          heading: "Want Fresh, Stain-Free Teeth Without Scraping or Sensitivity?",
          copy: "Book your individual, couple, or family Swiss EMS GBT session at our Malviya Nagar clinic—open Saturday through Thursday (including Sundays).",
          bookLabel: "Book EMS GBT Session",
          note: "Swiss EMS GBT Airflow Booking (Consultation Waived)",
          whatsappText:
            "Hi Goel Dental, I want to book an Individual / Duo / Family Swiss EMS GBT session in Malviya Nagar.",
        },
      },
      specialists: {
        eyebrow: "LEAD CLINICAL & PERIODONTAL CARE TEAM (E-E-A-T)",
        heading: "Meet Your Preventive & Periodontal Hygiene Specialists in Malviya Nagar",
        cards: [
          {
            initials: "SG",
            name: "Dr. Shikha Goel",
            image: "/images/clinic/dr-shikha-portrait.webp",
            imageAlt:
              "Dr. Shikha Goel and Dr. Ambika Sharma MDS Periodontist at Goel Dental Malviya Nagar South Delhi",
            badge: "DIRECTOR & RESTORATIVE DENTIST (FULL-TIME ON-SITE)",
            title: "Dr. Shikha Goel — Director & Restorative Dentist (Full-Time On-Site)",
            qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
            registration: "A-15208",
            expertiseTitle: "Preventive & Biomimetic Care",
            expertise:
              "With 16+ years of experience in South Delhi, Dr. Shikha Goel leads routine and preventive Swiss EMS GBT sessions—protecting natural tooth enamel, ceramic veneers, CEREC crowns, and dental implants through minimally invasive biofilm management. She is also a GBT trainer for training new dentists on this tech.",
            profileHref: "/about/team#dr-shikha-goel",
            profileLabel: "Know more about Dr. Shikha Goel",
          },
          {
            initials: "AS",
            name: "Dr. Ambika Sharma",
            imageAlt: "Dr. Ambika Sharma Consultant Periodontist and Gum Specialist at Goel Dental Malviya Nagar",
            badge: "CONSULTANT PERIODONTIST & GUM SPECIALIST",
            title: "Dr. Ambika Sharma — Consultant Periodontist & Gum Specialist",
            qualifications: "BDS, MDS (Periodontology)",
            registration: "HN-1338-A (State Dental Council)",
            expertiseTitle: "Complex Gum & Periodontal Care",
            expertise:
              "For patients presenting with excessive bleeding gums, deep periodontal pockets, bone loss, or mobile teeth, Dr. Ambika Sharma is available for tackling complex gum issues.",
            profileHref: "/about/team#dr-ambika-sharma",
            profileLabel: "Know more about Dr. Ambika Sharma",
          },
        ],
      },
      results: {
        eyebrow: "BEFORE & AFTER EMS GBT GALLERY + PATIENT REVIEW",
        heading: "Real Swiss EMS GBT Transformations at Goel Dental",
        intro:
          "Drag the slider to compare stubborn tea, coffee, and biofilm buildup cleared in a single 45-minute Swiss EMS GBT session without scratching enamel (shared with written patient consent):",
        sliders: [
          {
            id: "gd-gbt01",
            title: "Case ID #GD-GBT01: Heavy Tobacco, Tea & Coffee Stain Removal",
            system: "Swiss EMS Airflow® + Perioflow® + Smart Piezon®",
            shadeOrResult: "1 Visit (~45 Mins) • Zero Sensitivity",
            summary:
              "Purple biofilm disclosing guided warm-water 14µm erythritol air polishing along gumlines, front teeth, and lower lingual tartar.",
            beforeImage: "/images/clinic/ba-cleaning-before.webp",
            afterImage: "/images/clinic/ba-cleaning-after.webp",
            beforeLabel: "BEFORE EMS GBT",
            afterLabel: "AFTER EMS GBT",
            altBefore:
              "Before and after Swiss EMS GBT removing stubborn tobacco and coffee stains at Goel Dental Delhi",
            altAfter:
              "Before and after warm-water EMS GBT deep plaque and tartar removal in South Delhi",
          },
        ],
        reviews: [
          {
            quote:
              "Clean clinic, clear written fees before starting, and genuinely gentle care. My EMS Airflow cleaning removed stubborn coffee stains without any sensitivity.",
            cite: "— Ananya Verma, Saket, New Delhi (★★★★★ Verified Google Review from 719+ Clinic Reviews)",
          },
        ],
      },
      faqs: {
        eyebrow: "6 DENTIST-REVIEWED FAQS",
        heading: "Swiss EMS GBT Airflow Teeth Cleaning FAQs in Delhi",
        items: [
          {
            question: "1. How much does Swiss EMS GBT teeth cleaning cost in South Delhi?",
            answer:
              "At Goel Dental in Malviya Nagar, an individual Swiss EMS Guided Biofilm Therapy (GBT) session costs ₹8,000 (including full-mouth Airflow® + Piezon® scaling, with your ₹500 consultation fee waived). We also offer a Duo Package for 2 people at ₹14,000 total (₹7,000/person) and a Family/Group Package for 3 or more people at ₹6,500 per person.",
          },
          {
            question: "2. Is EMS GBT painful for people with sensitive teeth?",
            answer:
              "No—EMS GBT is specifically engineered for sensitivity-free comfort. Unlike traditional scalers that spray cold water and vibrate metal tips against exposed tooth necks, the Swiss EMS Airflow® system uses warm water and ultra-fine 14-micron erythritol powder, making it gentle even on highly sensitive teeth and gums.",
          },
          {
            question: "3. Can EMS GBT remove stubborn tobacco, cigarette, and gutka stains?",
            answer:
              "Yes—EMS GBT is far more effective and gentler than routine polishing for dark tobacco, nicotine, tea, and coffee stains. The warm-water erythritol spray lifts heavy surface stains cleanly without the harsh scratching caused by coarse polishing pastes.",
          },
          {
            question: "4. Is EMS GBT safe if I have dental implants, porcelain veneers, crowns, or braces?",
            answer:
              "Yes—it is the internationally recommended maintenance protocol for dental implants, E.max porcelain veneers, ceramic crowns, and orthodontic braces. Because erythritol powder is softer than enamel and ceramic, it removes plaque around implant collars and brackets without scratching surfaces.",
          },
          {
            question: "5. How often should I get EMS GBT teeth cleaning done?",
            answer:
              "For most adults and children, once every 6 to 12 months keeps biofilm, tartar, and surface stains under control. Patients with dental implants, fixed braces, or a history of gum disease benefit from a session every 6 months.",
          },
          {
            question: "6. Is EMS GBT safe during pregnancy and for children?",
            answer:
              "Yes—EMS GBT is non-invasive, uses biocompatible water and erythritol powder without radiation or harsh chemicals, and is safe for pregnant women (helping prevent pregnancy gingivitis) as well as children.",
          },
        ],
      },
      related: {
        eyebrow: "EXPLORE RELATED PREVENTIVE & GUM HEALTH OPTIONS",
        heading: "Related Preventive & Whitening Care at Goel Dental",
        links: [
          {
            badge: "COMPARE ROUTINE SCALING (₹1,800)",
            label: "Teeth Cleaning (Scaling & Polishing) in Malviya Nagar",
            href: "/treatments/teeth-cleaning-scaling",
          },
          {
            badge: "BRIGHTEN ENAMEL SHADE",
            label: "Professional Teeth Whitening (Pola, Dash & Philips Zoom!)",
            href: "/treatments/teeth-whitening",
          },
          {
            badge: "PROTECT ENAMEL FROM GRINDING",
            label: "In-House Custom Night Guard (Erkoform 3D Motion)",
            href: "/treatments/night-guard",
          },
        ],
      },
      finalCta: {
        heading: "Experience warm-water, sensitivity-free Swiss EMS GBT teeth cleaning in South Delhi.",
        bookLabel: "Book EMS GBT Session",
        note: "Swiss EMS GBT Airflow Session",
      },
    },
  },

  "microscopic-root-canal": {
    metaTitle: "Microscopic Root Canal Treatment in South Delhi | Goel Dental",
    metaDescription:
      "Save complex, calcified & failed root canal teeth with 25× Labomed Microscopy, Dentsply X-Smart Pro+ & EndoVac by Dr. Shikha Goel (MDS) in South Delhi.",
    spec: {
      slug: "microscopic-root-canal",
      schema: {
        name: "Microscopic Root Canal Treatment (25x Magnification)",
        description:
          "25x Labomed ceiling-mounted microscopic root canal treatment, Re-RCT retreatment, calcified canal management, and EndoVac disinfection in Malviya Nagar, South Delhi.",
        procedureType: "Microscopic Endodontics",
        performers: [{ name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" }],
      },
      hero: {
        parentCrumb: { label: "Advanced Dentistry", href: "/advanced-dentistry" },
        breadcrumbLabel: "Microscopic Root Canal",
        eyebrow: "25× LABOMED MICROSCOPE · ENDOVAC® · 99%+ PRECISION",
        h1: "Microscopic Root Canal Treatment in Malviya Nagar, South Delhi",
        lead: [
          "Save painful, calcified, or previously failed root canal teeth with ",
          { strong: "25× magnified endodontics" },
          " by ",
          { strong: "Dr. Shikha Goel (MDS Conservative Dentistry & Endodontics)" },
          ". Combining our ceiling-mounted ",
          { strong: "Labomed Microscope" },
          " with ",
          { strong: "Dentsply X-Smart® Pro+, SmartLite® Pro EndoActivator, and EndoVac®" },
          ", we achieve ",
          { strong: "99%+ clinical precision" },
          " at ",
          { strong: "₹8,000 – ₹12,000" },
          ".",
        ],
        heroImage: "/images/clinic/microscope.webp",
        heroAlt:
          "Dr. Shikha Goel operating Labomed 25x dental microscope for root canal treatment in South Delhi",
        heroBadge: "25× Labomed Microscope · ₹8,000 – ₹12,000",
        cta: {
          bookLabel: "Book Microscopic RCT",
          bookEvent: "book_microscopic_rct",
          category: "microscopic_rct",
          concern: "Tooth Pain",
          note: "Microscopic Root Canal Consultation (25× Magnification)",
          whatsappText:
            "Hi Goel Dental, I would like to book a Microscopic Root Canal consultation with Dr. Shikha Goel in Malviya Nagar.",
        },
      },
      quickAnswer: {
        eyebrow: "QUICK ANSWER · FOR GOOGLE AI OVERVIEWS & PATIENTS",
        question: "What is microscopic root canal treatment, and how much does it cost in Delhi?",
        answer: [
          "Microscopic root canal treatment uses ",
          { strong: "25× magnification and 50,000-lux illumination" },
          " to locate hidden accessory canals, remove infections, and prevent repeat failures. At Goel Dental in Malviya Nagar, South Delhi, 25× Microscopic RCT costs between ",
          { strong: "₹8,000 – ₹12,000" },
          ", completed in ",
          { strong: "1 to 2 visits" },
          ".",
        ],
      },
      signs: {
        eyebrow: "COMPLEX CASES WHERE 25× MICROSCOPY SAVES NATURAL TEETH",
        heading: "Why 25× Magnification Succeeds Where Naked-Eye Root Canals Fail",
        intro:
          "Standard root canals rely on unaided vision, risking missed anatomy and reinfection. Under 25× Labomed magnification, Dr. Shikha Goel resolves:",
        cards: [
          {
            num: "01",
            title: "Hidden Accessory Canals (MB2 & DB2)",
            detail:
              "Locates hairline extra canals in upper and lower molars that cause lingering pain if missed.",
          },
          {
            num: "02",
            title: "Calcified & Narrow Root Canals",
            detail:
              "Safely navigates age- or trauma-narrowed canals without perforating or weakening the tooth root.",
          },
          {
            num: "03",
            title: "Failed / Repeat Root Canals (Re-RCT)",
            detail:
              "Removes infected old gutta-percha fillings thoroughly and disinfects persistent root-tip cysts.",
          },
          {
            num: "04",
            title: "Broken File Retrieval & Micro-Crack Detection",
            detail:
              "Identifies hairline vertical root fractures early and retrieves separated instruments cleanly.",
          },
        ],
      },
      steps: {
        eyebrow: "7-STEP SEQUENTIAL ENDODONTIC TECHNOLOGY STACK",
        heading: "Our 7-Step Sequential Technology Stack for World-Class Root Canals",
        intro: "Every microscopic RCT at Goel Dental follows a strict, non-negotiable equipment sequence:",
        items: [
          {
            num: "01",
            title: "Rubber Dam Isolation",
            detail: "Seals the tooth completely from saliva bacteria throughout treatment.",
          },
          {
            num: "02",
            title: "Labomed 25× Ceiling Microscope (50,000 Lux)",
            detail: "Illuminates deep pulp chambers for conservative enamel access and hidden canal mapping.",
          },
          {
            num: "03",
            title: "Dentsply Sirona X-Smart® Pro+ & J. Morita Root ZX Mini",
            detail: "Pairs reciprocating NiTi shaping with live 0.1 mm apex tracking to prevent over-drilling.",
          },
          {
            num: "04",
            title: "Dentsply SmartLite® Pro EndoActivator",
            detail: "Uses multi-directional sonic energy to agitate irrigants deep inside lateral micro-canals.",
          },
          {
            num: "05",
            title: "EndoVac® Negative-Pressure Irrigation",
            detail:
              "Pulls disinfecting solution safely to the root tip and vacuums debris out—preventing post-op swelling.",
          },
          {
            num: "06",
            title: "SybronEndo Elements™ System B Warm Obturation",
            detail: "Seals 100% of main and side canals with thermo-plasticized gutta-percha, leaving zero bacterial voids.",
          },
          {
            num: "07",
            title: "Same-Day CEREC® E.max Crown Protection (Optional)",
            detail: [
              "Mills and bonds a permanent ceramic cap in 45 minutes in the same sitting—explore our ",
              { link: { label: "Same-Day CAD/CAM Crown Suite", href: "/advanced-dentistry/same-day-cad-cam-crown" } },
              ".",
            ],
          },
        ],
        figures: [
          {
            src: "/images/clinic/tour-operatories.webp",
            alt: "Dentsply Sirona X-Smart Pro Plus endomotor and apex locator for root canal shaping in Delhi",
            caption: [
              { strong: "Rubber Dam, X-Smart Pro+ & EndoActivator: " },
              "Live electronic apex tracking paired with sonic irrigant agitation reaches lateral micro-canals.",
            ],
          },
          {
            src: "/images/clinic/rct-model.webp",
            alt: "EndoVac negative pressure irrigation and Elements System B warm obturation at Goel Dental",
            caption: [
              { strong: "EndoVac® & Elements™ System B 3D Obturation: " },
              "Apical negative-pressure flushing and warm 3D gutta-percha compaction deliver hermetic root sealing.",
            ],
          },
        ],
      },
      pricing: {
        eyebrow: "NAKED-EYE RCT VS. 25× MICROSCOPIC RCT & 2026 FEES",
        heading: "Why 25× Microscopic Root Canal Outperforms Routine Naked-Eye RCT",
        intro:
          "See how high-magnification endodontic protocols compare with standard root canals, plus our transparent 2026 fees in Malviya Nagar.",
        tables: [
          {
            title: "Part 1: Clinical & Longevity Comparison",
            headers: ["Clinical Factor", "Routine Naked-Eye RCT", "Goel Dental 25× Microscopic RCT"],
            rows: [
              [
                { strong: "Visibility Inside Canals" },
                "Limited to naked eye / basic loupes; easily misses fine MB2/DB2 canals",
                [{ strong: "Labomed 25× Microscope (50,000 Lux)" }, " illuminates every canal & micro-crack"],
              ],
              [
                { strong: "Infection Control" },
                "Cotton roll isolation allows saliva bacteria to enter",
                [{ strong: "100% Rubber Dam isolation" }, " keeps canals sterile"],
              ],
              [
                { strong: "Shaping & Disinfection" },
                "Manual hand files + basic syringe rinse",
                { strong: "Dentsply X-Smart® Pro+ + SmartLite® Pro EndoActivator + EndoVac®" },
              ],
              [
                { strong: "Root Canal Seal" },
                "Cold gutta-percha cones (risk of microscopic gaps)",
                [{ strong: "SybronEndo Elements™ System B" }, " 3D warm seal"],
              ],
              [
                { strong: "Success Rate" },
                "~80–85% (higher risk of repeat infection)",
                { strong: "99%+ long-term clinical success" },
              ],
            ],
          },
          {
            title: "Part 2: Transparent 2026 Microscopic Endodontic Fees",
            headers: ["Microscopic Procedure Tier", "Typical Clinical Indication", "2026 Fee (INR)"],
            rows: [
              [
                { strong: "Primary Microscopic Root Canal (Front, Premolar or 4-Canal Molar)" },
                "Curved roots, extra MB2/DB2 molar canals, or deep nerve preservation under 25× zoom",
                "₹8,000 – ₹10,000",
              ],
              [
                { strong: "Complex Repeat Root Canal (Re-RCT) / Calcified Canals / Broken File Retrieval" },
                "Previously failed root canals, persistent root-tip infection, blocked canals, or separated file removal",
                "₹10,000 – ₹12,000",
              ],
            ],
          },
        ],
        banner: {
          eyebrow: "SECOND OPINION BEFORE EXTRACTION",
          heading: "Told Your Tooth Needs Extraction After a Failed Root Canal?",
          copy: "Get a 25× microscopic second opinion from Dr. Shikha Goel (MDS Endodontics) before pulling a natural tooth that can still be saved.",
          bookLabel: "Book Microscopic RCT Consult",
          note: "25× Microscopic Endodontic Second Opinion",
          whatsappText:
            "Hi Goel Dental, I would like a 25× Microscopic RCT second opinion with Dr. Shikha Goel.",
        },
      },
      specialists: {
        eyebrow: "LEAD ENDODONTIST CARD",
        heading: "Meet Your Microscopic Endodontist in Malviya Nagar",
        cards: [
          {
            initials: "SG",
            name: "Dr. Shikha Goel",
            image: "/images/clinic/dr-shikha-portrait.webp",
            imageAlt: "Dr. Shikha Goel MDS Endodontist and microscopic root canal specialist in South Delhi",
            badge: "DIRECTOR & ENDODONTIC SPECIALIST (FULL-TIME ON-SITE)",
            title: "Dr. Shikha Goel — Director & Endodontic Specialist (Full-Time On-Site)",
            qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
            registration: "A-15208",
            expertiseTitle: "Micro-Endodontic Expertise",
            expertise:
              "With 16+ years of specialist pulp experience in South Delhi, Dr. Shikha Goel personally performs every microscopic root canal using our Labomed 25× ceiling-mounted microscope, Dentsply X-Smart® Pro+, and EndoVac® system—rescuing calcified, curved, and previously failed teeth with minimal enamel cutting.",
            profileHref: "/about/team#dr-shikha-goel",
            profileLabel: "Know more about Dr. Shikha Goel",
          },
        ],
      },
      results: {
        eyebrow: "EQUIPMENT SHOWCASE & PATIENT REVIEW",
        heading: "Real Microscopic Root Canal Results at Goel Dental",
        showcase: {
          src: "/images/clinic/microscope.webp",
          alt: "Post-treatment digital X-ray of 4-canal microscopic root canal seal at Goel Dental Delhi",
          caption: [
            { strong: "Labomed 25× Microscope + Digital RVG Documentation: " },
            "Post-treatment digital radiographs verify dense, complete 3D canal sealing across intricate multi-canal molars (shared with patient consent).",
          ],
        },
        reviews: [
          {
            quote:
              "I visited Dr Shikha Goel due to severe tooth pain. She explained the cause in detail, completed my root canal comfortably, and delivered my permanent crown in one hour—saving me an extra visit.",
            cite: "— Rekha Uniyal, South Delhi (★★★★★ Verified Google Review from 719+ Clinic Reviews)",
          },
        ],
      },
      faqs: {
        eyebrow: "6 DENTIST-REVIEWED FAQS",
        heading: "Microscopic Root Canal FAQs in South Delhi",
        items: [
          {
            question: "1. What is microscope-assisted root canal treatment?",
            answer:
              "It uses a 25× surgical dental microscope with 50,000-lux illumination to spot tiny hidden canals (like MB2) and hairline root cracks that naked-eye dentistry misses.",
          },
          {
            question: "2. How much does a microscopic root canal cost in South Delhi?",
            answer:
              "At Goel Dental in Malviya Nagar, primary Microscopic RCT costs ₹8,000 – ₹10,000, and complex Repeat RCT (Re-RCT), calcified canal salvage, or broken file retrieval costs ₹10,000 – ₹12,000.",
          },
          {
            question: "3. Why does 25× magnification prevent root canal failure?",
            answer:
              "Most failed root canals happen when narrow extra canals or infected tissue tags are left behind. Magnification plus sonic EndoActivator and EndoVac flushing cleans the entire canal network thoroughly.",
          },
          {
            question: "4. How many sittings does a microscopic root canal take?",
            answer:
              "Most cases finish in 1 to 2 visits (45–60 minutes each)—and you can get a permanent CEREC E.max crown in the very same visit.",
          },
          {
            question: "5. Is microscopic root canal treatment painful?",
            answer:
              "No. Digital RVG imaging, gentle local anesthesia, and live electronic apex tracking prevent over-instrumentation and keep the procedure comfortable.",
          },
          {
            question: "6. Do I need a crown after a microscopic root canal?",
            answer:
              "Yes—back molars and heavily decayed teeth need a protective crown afterward to prevent chewing fractures. Explore our Same-Day CEREC Crown suite to protect your tooth in 1 sitting.",
          },
        ],
      },
      related: {
        eyebrow: "EXPLORE RELATED ENDODONTIC & SAME-DAY CROWN CARE",
        heading: "Related Endodontic & Ceramic Crown Services",
        links: [
          {
            badge: "COMPLETE RCT + CROWN IN 1 VISIT",
            label: "Single Sitting Root Canal Treatment (45–60 Mins)",
            href: "/advanced-dentistry/single-sitting-root-canal",
          },
          {
            badge: "COMPARE ALL ROOT CANAL TIERS",
            label: "Routine Root Canal Treatment in Malviya Nagar",
            href: "/treatments/root-canal-treatment",
          },
          {
            badge: "SAME-DAY CERAMIC PROTECTION",
            label: "Same-Day CAD/CAM Ceramic / Zirconia Crown",
            href: "/advanced-dentistry/same-day-cad-cam-crown",
          },
        ],
      },
      finalCta: {
        heading: "Save your natural tooth with 25× microscopic precision at Goel Dental.",
        bookLabel: "Book Microscopic RCT",
        note: "Microscopic Root Canal Treatment (25× Magnification)",
      },
    },
  },

  "single-sitting-root-canal": {
    metaTitle: "Single Sitting Root Canal Cost in Delhi (45 Mins) | Goel Dental",
    metaDescription:
      "Complete your root canal in 1 visit (45–60 mins) with MDS Endodontist Dr. Shikha Goel in Malviya Nagar, South Delhi. Painless rotary RCT at ₹4,500–₹8,500.",
    spec: {
      slug: "single-sitting-root-canal",
      schema: {
        name: "Single Sitting Root Canal Treatment",
        description:
          "Single-visit 45 to 60 minute rotary NiTi and EndoVac root canal treatment by MDS Endodontist Dr. Shikha Goel in Malviya Nagar, South Delhi.",
        procedureType: "Endodontic Root Canal Therapy",
        performers: [{ name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" }],
      },
      hero: {
        parentCrumb: { label: "Advanced Dentistry", href: "/advanced-dentistry" },
        breadcrumbLabel: "Single Sitting Root Canal",
        eyebrow: "45–60 MINUTE ONE-VISIT ENDODONTICS",
        h1: "Single Sitting Root Canal Treatment in Malviya Nagar, South Delhi",
        lead: [
          "Save your natural tooth in a ",
          { strong: "single 45-to-60-minute appointment" },
          " with MDS Endodontist Dr. Shikha Goel—eliminating repeated anesthesia injections, temporary filling leaks, and multiple clinic trips. Using in-house Sirona digital RVG X-rays, electronic apex locators, ",
          { strong: "EndoVac® negative-pressure disinfection" },
          ", and 3D warm obturation, we complete uncomplicated root canals in one comfortable sitting at ",
          { strong: "₹4,500 – ₹8,500" },
          ".",
        ],
        heroImage: "/images/clinic/dr-shikha-implant.webp",
        heroAlt:
          "Dr. Shikha Goel MDS Endodontist performing single sitting root canal treatment in Malviya Nagar South Delhi",
        heroBadge: "Completed in 1 Sitting (45–60 Mins) · ₹4,500 – ₹8,500",
        cta: {
          bookLabel: "Book Single-Sitting RCT",
          bookEvent: "book_single_sitting_rct",
          category: "single_sitting_rct",
          concern: "Tooth Pain",
          note: "Single Sitting Root Canal Evaluation (45–60 Mins)",
          whatsappText:
            "Hi Goel Dental, I would like to check if my tooth is eligible for a Single Sitting Root Canal with Dr. Shikha Goel.",
        },
      },
      quickAnswer: {
        eyebrow: "QUICK ANSWER · FOR GOOGLE AI OVERVIEWS & PATIENTS",
        question: "Can a root canal be done in one sitting, and how much does it cost in Delhi?",
        answer: [
          "Yes—uncomplicated root canals without active pus drainage can be completed safely in ",
          { strong: "one 45–60 minute visit" },
          ". At Goel Dental in Malviya Nagar, South Delhi, MDS Endodontist Dr. Shikha Goel performs Single-Sitting Root Canal Treatment for ",
          { strong: "₹4,500 – ₹8,500" },
          ", matching routine multi-visit RCT pricing.",
        ],
      },
      signs: {
        eyebrow: "CANDIDACY CHECKLIST — WHEN 1 SITTING WORKS VS. WHEN 2 VISITS ARE SAFER",
        heading: "Can Your Root Canal Be Completed in One Day? Honest Clinical Criteria",
        intro:
          "Not every infected tooth should be sealed in one appointment. Dr. Shikha Goel evaluates your digital RVG X-ray first to confirm whether single-sitting RCT is clinically safe for your tooth:",
        cards: [
          {
            num: "01",
            title: "Acute Pulpitis / Severe Sensitivity",
            detail:
              "Deep decay reaching the nerve with sharp hot/cold sensitivity, but no pus collection around the root tip.",
          },
          {
            num: "02",
            title: "Accidental Nerve Exposure or Trauma",
            detail:
              "A freshly chipped or fractured tooth where the nerve is exposed without deep bone infection.",
          },
          {
            num: "03",
            title: "Pre-Prosthetic / Cosmetic Preparation",
            detail:
              "Vital teeth requiring elective root canal support before fixed bridge or smile-design work.",
          },
          {
            num: "04",
            title: "Uncomplicated Root Anatomy",
            detail:
              "Front teeth, premolars, and molars without severe facial swelling or active pus drainage.",
          },
        ],
        subsections: [
          {
            heading: "When We Recommend 2 Visits Instead (For Long-Term Safety)",
            bullets: [
              {
                title: "Active Pus Drainage or Gum Swelling (Abscess)",
                text: "Canals must stay medicated for 5–7 days so acute infection and fluid pressure drain completely before permanent sealing.",
              },
              {
                title: "Previously Failed Root Canal (Re-RCT) or Calcified Canals",
                text: [
                  "Complex retreatment cases require extended disinfection and ",
                  { link: { label: "25× Microscopic Root Canal Care", href: "/advanced-dentistry/microscopic-root-canal" } },
                  ".",
                ],
              },
            ],
          },
        ],
        figure: {
          src: "/images/clinic/tour-opg.webp",
          alt: "Digital RVG X-ray showing eligible tooth for single sitting root canal at Goel Dental Delhi",
          caption: [
            { strong: "Instant Digital X-Ray Triage: " },
            "Same-day Sirona RVG imaging verifies clean root tips and uncomplicated canal paths before recommending 1-sitting completion.",
          ],
        },
      },
      steps: {
        eyebrow: "THE 45–60 MINUTE SINGLE-VISIT WORKFLOW",
        heading: "How We Complete Your Entire Root Canal in 45–60 Minutes",
        intro:
          "Single-visit endodontics does not rush any clinical step—modern rotary and negative-pressure technology simply replaces slow manual filing:",
        items: [
          {
            num: "01",
            title: "Instant Digital RVG / 3D CBCT Mapping (5 Mins)",
            detail: "Low-radiation Sirona RVG imaging maps root length and confirms zero periapical pus before starting.",
          },
          {
            num: "02",
            title: "Targeted Anesthesia & Rubber Dam Isolation (5 Mins)",
            detail: "Painless local numbing paired with a sterile Rubber Dam keeps saliva bacteria completely out of the tooth.",
          },
          {
            num: "03",
            title: "Rotary NiTi Shaping & Live Apex Tracking (15–20 Mins)",
            detail: "Flexible Dentsply X-Smart® rotary files guided by a J. Morita electronic apex locator clean the entire canal smoothly in one session.",
          },
          {
            num: "04",
            title: "EndoVac® Negative-Pressure & Laser Disinfection (10 Mins)",
            detail: "Vacuum-assisted irrigation flushes bacteria out of the root tip safely without pushing fluid into surrounding bone.",
          },
          {
            num: "05",
            title: "3D Warm Gutta-Percha Seal & Core Restoration (10–15 Mins)",
            detail: "SybronEndo Elements™ System B seals the canals three-dimensionally in a single step, followed by a high-strength core filling.",
          },
        ],
        figures: [
          {
            src: "/images/clinic/rct-model.webp",
            alt: "Dentsply X-Smart rotary endodontics and EndoVac disinfection for 45-minute single visit RCT",
            caption: [
              { strong: "Rotary NiTi, EndoVac® & System-B Warm Sealing: " },
              "Completes shaping, deep negative-pressure disinfection, and 3D warm obturation in one sterile session.",
            ],
          },
        ],
      },
      pricing: {
        eyebrow: "SINGLE-SITTING RCT VS. TRADITIONAL MULTI-VISIT RCT + 2026 FEES",
        heading: "Single-Sitting RCT vs. Traditional 3-Visit Root Canal",
        intro:
          "Zero extra 'fast-track' surcharge—our single-sitting root canal fee stays priced at par with routine multi-visit endodontist care.",
        tables: [
          {
            title: "Part 1: 1-Visit vs. Multi-Visit Clinical Comparison",
            headers: ["Comparison Factor", "Single-Sitting RCT (Goel Dental)", "Traditional Multi-Visit RCT"],
            rows: [
              [{ strong: "Total Appointments" }, { strong: "1 Visit (45–60 minutes)" }, "3 to 4 visits spread over 10–14 days"],
              [{ strong: "Anesthesia Injections" }, { strong: "1 numbing session" }, "Repeated numbing at multiple visits"],
              [
                { strong: "Re-Infection Risk Between Visits" },
                [{ strong: "Zero —" }, " sealed permanently the same day"],
                "Risk of temporary filling leakage between sittings",
              ],
              [
                { strong: "Post-Procedure Comfort" },
                "Equivalent clinical healing & comfort",
                "Mild soreness possible across multiple appointments",
              ],
              [
                { strong: "Treatment Cost in South Delhi" },
                { strong: "₹4,500 – ₹8,500 (No extra surcharge)" },
                "₹3,500 – ₹6,500",
              ],
            ],
          },
          {
            title: "Part 2: Transparent 2026 Single-Sitting Endodontic Fees",
            subtitle: "(Zero extra fast-track markup—priced at par with standard endodontist RCT.)",
            headers: ["Tooth Category", "Included Protocol", "2026 Fee (INR)"],
            rows: [
              [
                { strong: "Single-Sitting Root Canal (Front Tooth / Premolar)" },
                "Digital RVG, Rubber Dam, Rotary NiTi, EndoVac® & 3D Warm Obturation",
                "₹4,500 – ₹6,500",
              ],
              [
                { strong: "Single-Sitting Root Canal (Back Molar)" },
                "3–4 canal rotary instrumentation, electronic apex tracking & System-B 3D seal",
                "₹6,500 – ₹8,500",
              ],
            ],
          },
        ],
        banner: {
          eyebrow: "TRAVELING OR SHORT ON TIME?",
          heading: "Short on Time or Traveling Through South Delhi?",
          copy: "Get an instant X-ray eligibility check with Dr. Shikha Goel (MDS Endodontics) to see if your tooth qualifies for 1-sitting completion today.",
          bookLabel: "Book Single-Sitting RCT",
          note: "Same-Day Eligibility Check for Single Sitting RCT",
          whatsappText:
            "Hi Goel Dental, I'm short on time / traveling and want to check if I qualify for Single-Sitting RCT.",
        },
      },
      specialists: {
        eyebrow: "LEAD ENDODONTIST CARD",
        heading: "Meet Your Single-Sitting Root Canal Specialist in South Delhi",
        cards: [
          {
            initials: "SG",
            name: "Dr. Shikha Goel",
            image: "/images/clinic/dr-shikha-portrait.webp",
            imageAlt: "Dr. Shikha Goel MDS Conservative Dentistry and Endodontics specialist in South Delhi",
            badge: "DIRECTOR & SENIOR ENDODONTIST (FULL-TIME ON-SITE)",
            title: "Dr. Shikha Goel — Director & Senior Endodontist (Full-Time On-Site)",
            qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
            registration: "A-15208",
            expertiseTitle: "Clinical Expertise",
            expertise:
              "With 16+ years of specialist endodontic experience in South Delhi, Dr. Shikha Goel personally performs single-sitting root canals using rotary NiTi instrumentation, EndoVac® negative-pressure irrigation, and System-B 3D warm obturation—giving busy professionals, families, and travelers predictable, single-visit tooth preservation.",
            profileHref: "/about/team#dr-shikha-goel",
            profileLabel: "Know more about Dr. Shikha Goel",
          },
        ],
      },
      results: {
        eyebrow: "TECHNOLOGY SHOWCASE & PATIENT REVIEW",
        heading: "Advanced Equipment & Patient Feedback in Malviya Nagar",
        showcase: {
          src: "/images/clinic/tour-digital-zone.webp",
          alt: "In-house digital RVG and 3D CBCT diagnostics for same-day root canal at Goel Dental South Delhi",
          caption: [
            { strong: "Complete Endodontic Technology Stack: " },
            "Sirona RVG & 3D CBCT diagnostics, Dentsply X-Smart Pro+, Ultrasonic Irrigation, EndoVac®, J. Morita Apex Locator, Dental Microscope, and Elements™ System-B warm obturation under one roof.",
          ],
        },
        reviews: [
          {
            quote:
              "Smooth, well-explained treatment by Dr. Shikha Goel. Everything was completed cleanly without repeated visits or discomfort.",
            cite: "— Verified Patient, South Delhi (★★★★★ Verified Google Review from 719+ Clinic Listings)",
          },
        ],
      },
      faqs: {
        eyebrow: "6 DENTIST-REVIEWED FAQS",
        heading: "Single-Sitting Root Canal FAQs in Delhi",
        items: [
          {
            question: "1. Can a root canal really be done in one sitting?",
            answer:
              "Yes. When a tooth has deep decay or nerve sensitivity without pus collection or facial swelling, an MDS Endodontist can clean, disinfect, and seal the canals completely in one 45–60 minute visit.",
          },
          {
            question: "2. How much does a single-sitting root canal cost in Delhi?",
            answer:
              "At Goel Dental in Malviya Nagar, single-sitting RCT costs ₹4,500 to ₹6,500 for front/premolars and ₹6,500 to ₹8,500 for back molars—the exact same fee as a standard multi-visit root canal, with no extra single-visit surcharge.",
          },
          {
            question: "3. How long does a single-sitting RCT appointment take?",
            answer:
              "Most single-sitting root canals take 45 to 60 minutes from digital X-ray diagnosis to final 3D warm canal sealing, thanks to rotary NiTi files and electronic apex measurement.",
          },
          {
            question: "4. Is single-sitting root canal more painful than a 2-visit root canal?",
            answer:
              "No. Because the procedure is performed under targeted local anesthesia with gentle rotary instruments, comfort during and after treatment matches multi-visit RCT, with mild bite tenderness settling in 2–3 days.",
          },
          {
            question: "5. When is a single-sitting root canal NOT recommended?",
            answer:
              "If your tooth has active pus discharge, gum swelling, or a previously failed root canal requiring retreatment, we complete the care over 2 visits so intracanal medication clears the infection fully first.",
          },
          {
            question: "6. What happens after my single-sitting root canal is finished?",
            answer:
              "Once your canal is sealed, back teeth and heavily decayed teeth need a protective crown to prevent chewing fractures—which can also be completed in a single visit using our in-house CEREC CAD/CAM unit.",
          },
        ],
      },
      related: {
        eyebrow: "EXPLORE MORE ENDODONTIC & SAME-DAY CARE",
        heading: "Related Endodontic & Same-Day Crown Treatments",
        links: [
          {
            badge: "COMPLEX & CALCIFIED CANALS (25×)",
            label: "Microscopic Root Canal Treatment",
            href: "/advanced-dentistry/microscopic-root-canal",
          },
          {
            badge: "FULL ENDODONTIC GUIDE",
            label: "Routine Root Canal Treatment in Malviya Nagar",
            href: "/treatments/root-canal-treatment",
          },
          {
            badge: "CROWN IN THE SAME VISIT",
            label: "Same-Day CAD/CAM Ceramic / Zirconia Crown",
            href: "/advanced-dentistry/same-day-cad-cam-crown",
          },
          {
            badge: "GENTLE NERVE CARE FOR KIDS",
            label: "Kids Root Canal Treatment (Pulpotomy & Pulpectomy)",
            href: "/treatments/kids-root-canal-treatment",
          },
        ],
      },
      finalCta: {
        heading:
          "Save your natural tooth with painless single sitting root canal treatment in just one 45–60-minute visit at Goel Dental.",
        bookLabel: "Book Single-Sitting RCT",
        note: "Single Sitting Root Canal Treatment",
      },
    },
  },

  "microscopic-tooth-fillings": {
    metaTitle: "Microscopic Tooth Fillings in South Delhi | Goel Dental",
    metaDescription:
      "Save healthy enamel and prevent root canals with 25× Labomed microscope-assisted composite fillings by Dr. Shikha Goel in Malviya Nagar, South Delhi.",
    spec: {
      slug: "microscopic-tooth-fillings",
      schema: {
        name: "Microscopic Tooth Fillings (25x Magnification)",
        description:
          "25x Labomed microscope-assisted composite cavity fillings with rubber dam isolation and Swiss/German nano-hybrid composites in Malviya Nagar, South Delhi.",
        procedureType: "Biomimetic Restorative Dentistry",
        performers: [{ name: "Dr. Shikha Goel", specialty: "Conservative Dentistry & Endodontics" }],
      },
      hero: {
        parentCrumb: { label: "Advanced Dentistry", href: "/advanced-dentistry" },
        breadcrumbLabel: "Microscopic Tooth Fillings",
        eyebrow: "25× LABOMED MICROSCOPE · RUBBER DAM · 30–45 MINS",
        h1: "Microscopic Tooth Fillings in Malviya Nagar, South Delhi",
        lead: [
          "Preserve maximum healthy tooth enamel and stop deep decay before it reaches the nerve with ",
          { strong: "25× microscope-assisted tooth fillings" },
          " by Dr. Shikha Goel (MDS Conservative Dentistry). Using our ceiling-mounted ",
          { strong: "Labomed microscope" },
          ", rubber dam isolation, and Swiss/German nano-hybrid composites, we create gap-free, natural-looking restorations in a single ",
          { strong: "30–45 minute visit" },
          " starting at ",
          { strong: "₹2,500 – ₹4,000" },
          ".",
        ],
        heroImage: "/images/clinic/microscope.webp",
        heroAlt:
          "Dr. Shikha Goel performing microscopic tooth filling under 25x magnification in Malviya Nagar South Delhi",
        heroBadge: "25× Microscope · Rubber Dam · ₹2,500 – ₹4,000",
        cta: {
          bookLabel: "Book Microscopic Filling",
          bookEvent: "book_microscopic_filling",
          category: "microscopic_tooth_fillings",
          concern: "Tooth Pain",
          note: "Microscopic Tooth Filling (25× Labomed Magnification)",
          whatsappText:
            "Hi Goel Dental, I would like to book a 25× Microscopic Tooth Filling with Dr. Shikha Goel in Malviya Nagar.",
        },
      },
      quickAnswer: {
        eyebrow: "QUICK ANSWER · FOR GOOGLE AI OVERVIEWS & PATIENTS",
        question: "What is a microscopic tooth filling, and how much does it cost in Delhi?",
        answer: [
          "A microscopic tooth filling uses up to ",
          { strong: "25× optical magnification" },
          " and high-intensity lighting to remove only decayed tissue while sealing composite margins with zero micro-gaps. At Goel Dental in Malviya Nagar, South Delhi, microscopic fillings by MDS specialist Dr. Shikha Goel start at ",
          { strong: "₹2,500–₹4,000" },
          " per tooth.",
        ],
      },
      signs: {
        eyebrow: "WHY 25× MAGNIFICATION MATTERS FOR CAVITIES & OLD FILLINGS",
        heading: "When a Standard Filling Isn’t Enough — And How Microscopy Protects Your Nerve",
        intro:
          "Under naked-eye vision, thin decay lines or tiny gaps along filling edges can be missed—allowing bacteria to seep underneath and trigger nerve pain later. Under 25× magnification, we treat:",
        cards: [
          {
            num: "01",
            title: "Deep Cavities Near the Pulp",
            detail:
              "Removes softened decay selectively with micrometric control to avoid accidental nerve exposure and prevent a root canal.",
          },
          {
            num: "02",
            title: "Leaking or Stained Old Amalgam / Composite Fillings",
            detail:
              "Strips failing restorations cleanly without over-drilling healthy surrounding enamel.",
          },
          {
            num: "03",
            title: "Hidden Micro-Cracks & Enamel Fractures",
            detail:
              "Detects hairline stress fractures early before a tooth splits under chewing load.",
          },
          {
            num: "04",
            title: "Large Multi-Surface Cavity Breakdown",
            detail: [
              "If decay covers more than half the biting surface, we recommend custom-milled ",
              { link: { label: "Ceramic Dental Inlays & Onlays", href: "/treatments/inlays-and-onlays" } },
              " for superior cusp strength.",
            ],
          },
        ],
      },
      steps: {
        eyebrow: "4-STEP MICROSCOPIC RESTORATION PROTOCOL",
        heading: "How We Perform Microscopic Tooth Fillings in One Visit",
        intro: "Every microscopic restoration pairs magnified visualization with moisture-free bonding:",
        items: [
          {
            num: "01",
            title: "25× Optical Decay Mapping & Digital RVG",
            detail:
              "Low-radiation Sirona RVG X-rays and 50,000-lux microscope lighting distinguish infected dentin from sound tooth structure.",
          },
          {
            num: "02",
            title: "Rubber Dam Moisture Isolation",
            detail:
              "A sterile rubber dam isolates the tooth from saliva and breath humidity—critical for 100% bond strength.",
          },
          {
            num: "03",
            title: "Minimally Invasive Cavity Preparation",
            detail: "Fine micro-burs remove only diseased tissue, preserving natural tooth walls.",
          },
          {
            num: "04",
            title: "Incremental Nano-Hybrid Layering & Bite Polish",
            detail:
              "Tooth-colored composite is bonded in thin layers, light-cured for zero shrinkage gaps, and micro-polished to match natural enamel gloss.",
          },
        ],
        figures: [
          {
            src: "/images/clinic/tour-operatories.webp",
            alt: "Rubber dam isolation and layered composite bonding during microscopic tooth filling at Goel Dental Delhi",
            caption: [
              { strong: "Rubber Dam Isolation + Layered Nano-Hybrid Composite: " },
              "Eliminates moisture contamination for seamless margin adaptation and minimal post-filling sensitivity.",
            ],
          },
        ],
      },
      pricing: {
        eyebrow: "MICROSCOPIC VS. CONVENTIONAL FILLING & 2026 FEES",
        heading: "Microscopic Tooth Filling vs. Routine Dental Filling",
        intro: [
          "Compare magnification precision and moisture control—and view transparent 2026 microscopic filling fees. (For routine shallow cavities, explore our standard ",
          { link: { label: "Tooth-Colored Fillings", href: "/treatments/tooth-colored-fillings" } },
          " starting at ₹1,200–₹1,500.)",
        ],
        tables: [
          {
            title: "Part 1: Clinical Accuracy & Longevity Comparison",
            headers: ["Clinical Factor", "Microscopic Tooth Filling (25×)", "Routine Naked-Eye Dental Filling"],
            rows: [
              [
                { strong: "Decay Removal Accuracy" },
                "25× Labomed magnification preserves healthy enamel",
                "Naked-eye drilling risks leaving hidden decay or cutting too deep",
              ],
              [
                { strong: "Moisture & Contamination Control" },
                "100% Rubber Dam isolation prevents saliva weakening the bond",
                "Cotton-roll isolation can allow moisture seepage",
              ],
              [
                { strong: "Margin Seal & Longevity" },
                "Gap-free, micro-polished edges resist secondary cavities, staining & sensitivity",
                "Higher risk of microscopic marginal staining over time",
              ],
            ],
          },
          {
            title: "Part 2: 2026 Microscopic Filling Fees",
            headers: ["Microscopic Restoration Tier", "Ideal Indication", "2026 Fee (INR)"],
            rows: [
              [
                { strong: "Single-Surface Microscopic Composite Filling" },
                "Early fissure cavities, cracked small fillings, and enamel margin repair under 25× zoom",
                "₹2,500 – ₹3,000",
              ],
              [
                { strong: "Multi-Surface / Deep Pulp-Capping Microscopic Filling" },
                "Deep cavities near the nerve requiring selective decay removal & bioactive pulp protection",
                "₹3,000 – ₹4,000",
              ],
            ],
          },
        ],
        banner: {
          eyebrow: "SENSITIVE TOOTH OR CRACKED OLD FILLING?",
          heading: "Save Your Tooth Nerve Before Decay Spreads Deeper",
          copy: "Have Dr. Shikha Goel examine your tooth under 25× magnification before decay reaches the nerve.",
          bookLabel: "Book Microscopic Filling",
          note: "25× Microscopic Tooth Filling Consultation",
          whatsappText:
            "Hi Goel Dental, I have a sensitive tooth / cracked old filling and want a 25× Microscopic evaluation.",
        },
      },
      specialists: {
        eyebrow: "LEAD SPECIALIST CARD",
        heading: "Meet Your Conservative Dentistry Specialist in South Delhi",
        cards: [
          {
            initials: "SG",
            name: "Dr. Shikha Goel",
            image: "/images/clinic/dr-shikha-portrait.webp",
            imageAlt: "Dr. Shikha Goel MDS Conservative Dentistry specialist in Malviya Nagar South Delhi",
            badge: "DIRECTOR & CONSERVATIVE DENTISTRY SPECIALIST (FULL-TIME ON-SITE)",
            title: "Dr. Shikha Goel — Director & Conservative Dentistry Specialist (Full-Time On-Site)",
            qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
            registration: "A-15208",
            expertiseTitle: "Clinical Expertise",
            expertise:
              "With 16+ years of specialized restorative and pulp-saving experience in Malviya Nagar, Dr. Shikha Goel uses 25× Labomed microscopy and biomimetic bonding protocols to rebuild decayed teeth conservatively—helping patients avoid unnecessary root canals or full crowns.",
            profileHref: "/about/team#dr-shikha-goel",
            profileLabel: "View Dr. Shikha Goel’s Full Profile & Credentials",
          },
        ],
      },
      results: {
        eyebrow: "VISUAL RESULT & PATIENT FEEDBACK",
        heading: "Seamless, Invisible Tooth Restorations in Malviya Nagar",
        showcase: {
          src: "/images/clinic/dr-shikha-implant.webp",
          alt: "Before and after microscopic tooth-colored filling with invisible enamel margins at Goel Dental South Delhi",
          caption: [
            { strong: "Zero-Gap Biomimetic Enamel Restoration: " },
            "Dark, leaking old molar fillings are replaced under 25× magnification with anatomically sculpted composite that blends seamlessly into natural tooth walls (shared with written patient consent).",
          ],
        },
        reviews: [
          {
            quote:
              "Dr. Shikha Goel took the time to explain everything clearly and restored my tooth gently with zero sensitivity afterward.",
            cite: "— Verified Patient, South Delhi (★★★★★ Verified Google Review from 719+ Clinic Listings)",
          },
        ],
      },
      faqs: {
        eyebrow: "5 DENTIST-REVIEWED FAQS",
        heading: "Microscopic Tooth Filling FAQs in Delhi",
        items: [
          {
            question: "1. How is a microscopic tooth filling different from a regular filling?",
            answer:
              "A microscopic filling is performed under up to 25× magnification with high-intensity illumination and rubber dam isolation—allowing the dentist to remove only decayed tissue and seal margins without microscopic bacterial gaps.",
          },
          {
            question: "2. How much does a microscopic tooth filling cost in South Delhi?",
            answer:
              "At Goel Dental in Malviya Nagar, microscopic composite fillings cost ₹2,500 to ₹4,000 per tooth depending on cavity depth and surfaces involved.",
          },
          {
            question: "3. Can a microscopic filling prevent a root canal?",
            answer:
              "Yes. In deep cavities close to the nerve, 25× magnification allows precise decay removal and protective pulp capping without accidentally exposing the nerve—often saving the tooth from needing a root canal.",
          },
          {
            question: "4. Will I feel sensitivity after a microscopic composite filling?",
            answer:
              "Because rubber dam isolation and incremental layering eliminate moisture contamination and micro-leakage, post-filling cold or biting sensitivity is significantly lower than with conventional fillings.",
          },
          {
            question: "5. When should I choose an inlay or onlay instead of a filling?",
            answer:
              "When more than half of a back tooth’s biting surface is missing or cracked, a custom-milled ceramic inlay or onlay provides stronger cusp reinforcement than a direct composite filling.",
          },
        ],
      },
      related: {
        eyebrow: "EXPLORE RELATED TOOTH-SAVING & RESTORATIVE CARE",
        heading: "Related Tooth-Saving Treatments at Goel Dental",
        links: [
          {
            badge: "LARGE CAVITY STRENGTH",
            label: "Custom Ceramic Dental Inlays & Onlays",
            href: "/treatments/inlays-and-onlays",
          },
          {
            badge: "STANDARD CAVITIES & CHIPS",
            label: "Tooth-Colored Composite Fillings",
            href: "/treatments/tooth-colored-fillings",
          },
          {
            badge: "IF DECAY REACHES THE NERVE",
            label: "Microscopic Root Canal Treatment",
            href: "/advanced-dentistry/microscopic-root-canal",
          },
          {
            badge: "1-VISIT NERVE & CROWN CARE",
            label: "Single Sitting Root Canal Treatment",
            href: "/advanced-dentistry/single-sitting-root-canal",
          },
        ],
      },
      finalCta: {
        heading: "Protect your natural enamel with 25× microscopic precision at Goel Dental.",
        bookLabel: "Book Microscopic Filling",
        note: "Microscopic Tooth Filling Consultation",
      },
    },
  },
};

