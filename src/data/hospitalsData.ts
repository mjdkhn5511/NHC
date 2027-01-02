export interface HospitalFAQ {
  question: string;
  answer: string;
}

export interface HospitalItem {
  id: string;
  slug: string;
  name: string;
  city: "New Delhi" | "Gurugram" | "Noida" | "Faridabad";
  locationDetail: string;
  hospitalType: "Quaternary Care Multi-Speciality" | "Super-Speciality Cardiac Institute" | "Multi-Speciality Research Hospital";
  bedCapacity: string;
  accreditation: string[];
  image: string;
  shortDesc: string;
  fullOverview: string;
  overviewParagraphs?: string[];
  specialties: string[];
  internationalFacilities: string[];
  keyHighlights: string[];
  distanceFromAirport: string;
  featured: boolean;
  faqs?: HospitalFAQ[];
}

export const hospitalsData: HospitalItem[] = [
  {
    id: "sanar-gurugram",
    slug: "sanar-international-hospital",
    name: "Sanar International Hospitals",
    city: "Gurugram",
    locationDetail: "Golf Course Road, Sector 53, Gurugram, Delhi NCR 122002",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "130+ Beds (35 ICU Beds)",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/sanar-international-hospital.webp",
    shortDesc: "A premier quaternary care super-speciality hospital on Golf Course Road, Gurugram, specialized in complex liver and kidney transplants, bone marrow transplants, neurosciences, and advanced oncology.",
    fullOverview: "Sanar International Hospitals is an advanced quaternary care hospital situated at Golf Course Road, Gurugram (Delhi NCR). Founded by prominent healthcare leadership with a vision to deliver personalized, world-class medical treatments, Sanar brings together elite clinicians, cutting-edge surgical infrastructure, laminar airflow modular operating suites, and a dedicated Bone Marrow Transplant unit. The hospital is globally favored by international patients from the Middle East (UAE, Saudi Arabia, Oman), CIS nations (Uzbekistan, Kazakhstan), and Africa for high-complexity organ transplants, neuro-spine surgeries, and targeted cancer treatments with dedicated concierge care.",
    overviewParagraphs: [
      "Accredited by NABH and NABL for patient safety and diagnostic laboratory accuracy, Sanar International Hospitals features specialized Centers of Excellence in Hepato-Biliary Sciences & Liver Transplantation, Renal Sciences & Kidney Transplantation, Bone Marrow Transplantation (BMT), Oncology, Neurosciences, Cardiac Surgery, and Robotic Orthopedics.",
      "For overseas visitors arriving through Indira Gandhi International Airport (DEL)—located approximately 18 km (20–25 minutes) away via NH-48 and Golf Course Road—Sanar provides a streamlined International Patient Desk handling priority diagnostics, Arabic/Russian/French/Uzbek medical interpreters, halal and regional nutrition, airport ambulance or executive pickup, and 24–48 hour Medical Visa Invitation Letters (VIL) coordinated free through Nadwa Healthcare."
    ],
    faqs: [
      {
        question: "How far is Sanar International Hospitals from Delhi International Airport (DEL)?",
        answer: "Sanar International Hospitals on Golf Course Road, Sector 53, Gurugram is approximately 18 km (20 to 25 minutes) from Indira Gandhi International Airport (DEL) via expressway."
      },
      {
        question: "What are the flagship Centers of Excellence at Sanar International Hospitals?",
        answer: "Key Centers of Excellence include Living Donor Liver & Kidney Transplants, Bone Marrow & Stem Cell Transplants (BMT), Comprehensive Oncology, Neurosurgery & Spine Surgery, Cardiology, and Robotic Joint Replacement."
      },
      {
        question: "What international patient desk facilities and language interpreters are available?",
        answer: "Sanar offers a dedicated International Patient Lounge, native-speaking Arabic, Russian, French, and Uzbek coordinators, Halal meal customization, airport transfers, and lodging assistance nearby."
      },
      {
        question: "How can international patients book a free consultation or get a visa invitation letter for Sanar?",
        answer: "Submit your passport copy and medical reports via Nadwa Healthcare to receive a free consultant evaluation, itemized package estimate, and official hospital Visa Invitation Letter (VIL) within 24–48 hours."
      }
    ],
    specialties: [
      "Liver Transplant and Hepatobiliary Surgery",
      "Kidney and Urology (Renal Transplants)",
      "Bone Marrow Transplant and Hemato-Oncology",
      "Oncology and Cancer Institute",
      "Neurosurgery and Spine Surgery",
      "Cardiology and Heart Surgery",
      "Orthopedics and Robotic Joint Replacement",
      "Gastroenterology and GI Surgery"
    ],
    internationalFacilities: [
      "Dedicated International Patient Care Lounge & Executive Desk",
      "Multilingual Interpreters (Arabic, Russian, French, Uzbek)",
      "Free Indian Medical Visa Invitation Letter & FRRO Assistance",
      "Complimentary Airport Transfers (Indira Gandhi International Airport)",
      "Tailored International Dietary Services (Halal & Continental)",
      "Concierge Assistance for Patient & Attendant Lodging on Golf Course Road"
    ],
    keyHighlights: [
      "State-of-the-art Quaternary Center with dedicated Bone Marrow and Organ Transplant ICUs",
      "Ultra-modern modular operation theaters with laminar airflow and infection control",
      "Strategically situated on Golf Course Road, Gurugram — approx. 20 mins from Delhi International Airport",
      "Renowned for high success rates in adult and pediatric liver and kidney transplantations",
      "End-to-end transparent package pricing for international medical travelers"
    ],
    distanceFromAirport: "Approx. 18 km from Indira Gandhi International Airport (DEL) (approx. 20-25 mins via expressway)",
    featured: true
  },
  {
    id: "medanta-gurugram",
    slug: "medanta-the-medicity",
    name: "Medanta – The Medicity",
    city: "Gurugram",
    locationDetail: "Sector 38, Gurugram, Delhi NCR",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "1,250+ Beds",
    accreditation: ["JCI Accredited", "NABH Certified", "NABL Accredited Labs"],
    image: "/images/hospitals/medanta-the-medicity.webp",
    shortDesc: "One of India's largest multi-super specialty institutes founded by renowned cardiac surgeon Dr. Naresh Trehan, housing world-class institutes for heart, liver transplant, neurosciences, and robotic oncology.",
    fullOverview: "Medanta – The Medicity is a sprawling 43-acre medical campus in Gurugram, Delhi NCR. The institute brings together high-end healthcare infrastructure, robotic surgical consoles, CyberKnife radiosurgery, and leading medical minds under one roof. Designed to serve international patients seamlessly, Medanta has dedicated lounges, international food courts, and multilingual coordinators.",
    overviewParagraphs: [
      "Accredited by Joint Commission International (JCI), NABH, and NABL, Medanta houses over 1,250 beds, 300+ critical care ICU beds, and 45+ modular operating theaters across flagship Centers of Excellence—including the Heart Institute (headed by Dr. Naresh Trehan), the Institute of Liver Transplantation & Regenerative Medicine (headed by Dr. Arvinder Soin), the Musculoskeletal & Robotic Joint Institute (headed by Dr. Ashok Rajgopal), Cancer Institute, Neurosciences, and Kidney & Urology.",
      "Located just 18 km (approx. 20–25 minutes) from Indira Gandhi International Airport (DEL) off NH-48 in Sector 38, Gurugram, Medanta's International Patient Lounge provides expedited OPD scheduling, onsite foreign currency exchange, Halal and international dietary kitchens, prayer halls, SIM card support, and Arabic, Russian, and French interpreters—with 100% free coordination and Visa Invitation Letters through Nadwa Healthcare."
    ],
    faqs: [
      {
        question: "What international accreditations does Medanta – The Medicity hold?",
        answer: "Medanta – The Medicity holds prestigious JCI (Joint Commission International) accreditation alongside NABH hospital accreditation and NABL laboratory certification."
      },
      {
        question: "How far is Medanta Gurugram from Indira Gandhi International Airport (DEL)?",
        answer: "Medanta Sector 38, Gurugram is roughly 18 km from Delhi International Airport (DEL), usually a 20 to 25 minute drive via the Delhi-Gurugram Expressway."
      },
      {
        question: "Which flagship specialties and senior doctors is Medanta most famous for?",
        answer: "Medanta is globally recognized for Beating-Heart & Robotic Cardiac Surgery (Dr. Naresh Trehan), Living Donor Liver Transplants (Dr. Arvinder Soin), Robotic Knee Replacement (Dr. Ashok Rajgopal), Urology & Kidney Transplant (Dr. Rajesh Ahlawat), and CyberKnife Cancer Care (Dr. Ashok Vaid)."
      },
      {
        question: "What facilities does Medanta's International Patient Desk provide?",
        answer: "International guests receive private executive check-in, Arabic/Russian/French medical translators, onsite currency exchange, customized Halal/continental diets, and nearby guest-house assistance."
      }
    ],
    specialties: [
      "Cardiology and Heart Surgery",
      "Liver Transplant and Hepatobiliary Surgery",
      "Neurosurgery and Spine Surgery",
      "Oncology and Cancer Institute",
      "Orthopedics and Robotic Joint Replacement",
      "Kidney and Urology"
    ],
    internationalFacilities: [
      "Dedicated International Patient Lounge with Private Check-in",
      "On-site Currency Exchange & International SIM Cards",
      "Multilingual Translators (Arabic, French, Russian)",
      "Dietary Kitchens with Halal & International Menus",
      "Airport Transfer Coordination Desk",
      "Private VIP Suite Rooms for Patient & Family"
    ],
    keyHighlights: [
      "Home to the world-renowned Liver Transplant Institute headed by Dr. Arvinder Soin",
      "Pioneered robotic beating-heart cardiac surgeries in Delhi NCR",
      "Equipped with Brain Suite, CyberKnife VSI, and Da Vinci Xi Robotic Systems",
      "Direct highway connectivity to Indira Gandhi International Airport (approx. 20-25 mins)"
    ],
    distanceFromAirport: "Approx. 18 km from Indira Gandhi International Airport (DEL)",
    featured: true
  },
  {
    id: "apollo-delhi",
    slug: "indraprastha-apollo-hospitals",
    name: "Indraprastha Apollo Hospitals",
    city: "New Delhi",
    locationDetail: "Sarita Vihar, Delhi Mathura Road, New Delhi",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "710+ Beds",
    accreditation: ["JCI Accredited (First in India, 2005)", "NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/indraprastha-apollo-hospitals.webp",
    shortDesc: "The flagship institution of Apollo Hospitals Group and the first hospital in India to receive prestigious Joint Commission International (JCI) accreditation.",
    fullOverview: "Indraprastha Apollo Hospitals in New Delhi is a pioneer of modern healthcare in India. Spanning over 15 acres, it provides comprehensive tertiary and quaternary care across more than 50 specialties. Apollo is internationally celebrated for historic achievements in pediatric liver transplantation, multi-organ transplants, and complex structural heart interventions.",
    overviewParagraphs: [
      "As the first hospital in India to earn Joint Commission International (JCI) accreditation in 2005—alongside continuous NABH and NABL certifications—Indraprastha Apollo Hospitals operates 710+ beds, da Vinci Xi robotic surgical suites, TrueBeam STx radiation oncology, 64-slice PET-CT imaging, and dedicated pediatric and neonatal intensive care units (PICU/NICU) at Sarita Vihar, South Delhi.",
      "Positioned approximately 22 km (35–45 minutes) from Indira Gandhi International Airport (DEL) with Metro connectivity, Apollo's expansive International Patient Wing supports embassy liaison, medical visa extension (FRRO) paperwork, multi-faith prayer rooms, Halal and regional meal planning, and native interpreters in Arabic, French, and Russian—coordinated at zero markup through Nadwa Healthcare."
    ],
    faqs: [
      {
        question: "Was Indraprastha Apollo Hospitals the first JCI-accredited hospital in India?",
        answer: "Yes. Indraprastha Apollo Hospitals, New Delhi was India's first hospital to achieve JCI accreditation in 2005 and maintains continuous JCI, NABH, and NABL accreditations."
      },
      {
        question: "How far is Indraprastha Apollo Hospitals from IGI Airport New Delhi (DEL)?",
        answer: "Located at Sarita Vihar on Delhi Mathura Road, it is approximately 22 km from Indira Gandhi International Airport (DEL) and close to Jasola District Centre hotels and guest apartments."
      },
      {
        question: "What major procedures do international patients choose Indraprastha Apollo for?",
        answer: "Overseas patients frequently visit Apollo Delhi for pediatric & adult Liver Transplants, Bone Marrow Transplants (including sickle cell and thalassemia), Pediatric & Adult Cardiac Surgery, Robotic Oncology, Joint Replacement, and Neurosurgery."
      },
      {
        question: "Does Apollo Delhi provide visa extension and multilingual concierge support?",
        answer: "Yes. Its International Patient Services wing offers FRRO visa extension assistance, embassy coordination, multi-faith prayer rooms, Halal catering, and Arabic/French/Russian interpreters."
      }
    ],
    specialties: [
      "Organ Transplants (Liver, Kidney, Bone Marrow)",
      "Cardiology & Cardiothoracic Surgery",
      "Oncology & Proton Therapy Coordination",
      "Neurosurgery & Spine Center",
      "Orthopedics & Joint Replacement",
      "Cosmetic & Plastic Surgery",
      "Pediatrics & Pediatric Cardiac Surgery"
    ],
    internationalFacilities: [
      "Expansive Apollo International Patient Services Wing",
      "Dedicated Guest Relations & Embassy Liaison Desk",
      "Prayer Rooms for Multi-faith International Guests",
      "Specialized Medical Visa Extension Support Desk",
      "Complimentary Wi-Fi & International TV Channels",
      "Customized Dietary Meal Planning"
    ],
    keyHighlights: [
      "First hospital in India to achieve JCI accreditation (continuously re-accredited)",
      "Over 35,000 successful organ transplants completed across the Apollo network",
      "Dedicated specialized Pediatric Intensive Care (PICU) and Neonatal ICU (NICU)",
      "Centrally situated near South Delhi medical hubs and Jasola District Centre"
    ],
    distanceFromAirport: "Approx. 22 km from Indira Gandhi International Airport (DEL)",
    featured: true
  },
  {
    id: "fortis-fmri",
    slug: "fortis-memorial-research-institute",
    name: "Fortis Memorial Research Institute (FMRI)",
    city: "Gurugram",
    locationDetail: "Sector 44, Opposite HUDA City Centre, Gurugram, Delhi NCR",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "1,000 Beds Potential (300+ Operational)",
    accreditation: ["JCI Accredited", "NABH Certified", "NABL Certified"],
    image: "/images/hospitals/fortis-memorial-research-institute.webp",
    shortDesc: "Recognized as 'The Next Generation Hospital', FMRI is an elite multi-super-speciality destination with advanced stem cell, neurosciences, and robotic cancer programs.",
    fullOverview: "Fortis Memorial Research Institute (FMRI) in Gurugram is an internationally acclaimed quaternary healthcare destination. With an open, light-filled architectural design, FMRI integrates world-renowned clinicians, comprehensive robotic surgical technology, and exceptional international patient concierge services.",
    overviewParagraphs: [
      "Holding JCI, NABH, and NABL accreditations, FMRI Sector 44 (opposite Millennium City Centre, Gurugram) serves as Fortis Healthcare's flagship quaternary campus—equipped with two modular iMRI Brain Suites, biplane neuro-vascular cath labs, Bone Marrow Transplant & Cellular Therapy (CAR-T) units, robotic orthopedic suites, Elekta Versa HD radiation oncology, and dedicated Pediatric Hematology wards.",
      "Situated just 16 km (approx. 20 minutes) from Indira Gandhi International Airport (DEL), FMRI offers international guests an executive International Patient Lounge, personal patient buddies throughout admission, multilingual Arabic/Russian/French interpreters, and walkable proximity to hotels and serviced residences—with free second opinions and Visa Invitation Letters arranged by Nadwa Healthcare."
    ],
    faqs: [
      {
        question: "Where is Fortis Memorial Research Institute (FMRI) located and how far is IGI Airport?",
        answer: "FMRI is located in Sector 44, Gurugram (Opposite HUDA / Millennium City Centre), approximately 16 km (20 minutes drive) from Indira Gandhi International Airport (DEL)."
      },
      {
        question: "What accreditations and high-tech surgical infrastructure does FMRI have?",
        answer: "FMRI is accredited by JCI, NABH, and NABL and houses two modular Brain Suites, biplane interventional cath labs, Mako/robotic orthopedic systems, and advanced Bone Marrow Transplant cleanrooms."
      },
      {
        question: "Which Centers of Excellence attract international patients to FMRI?",
        answer: "Top Centers of Excellence include Neurosurgery & Complex Spine Surgery, Hematology & Medical Oncology, Stem Cell / BMT & CAR-T Therapy, Robotic Joint Replacement, Cardiac Sciences, and Reproductive Medicine (IVF)."
      },
      {
        question: "How does Nadwa Healthcare coordinate treatment and visas at Fortis FMRI?",
        answer: "Nadwa Healthcare obtains free specialist opinions and itemized hospital quotes within 24 hours, issues official hospital Visa Invitation Letters (VIL), and arranges airport pickup and interpreters at zero agency fees."
      }
    ],
    specialties: [
      "Robotic Oncology & Hematology",
      "Neurosciences & Complex Spine Surgery",
      "Robotic Joint Replacement & Sports Injuries",
      "Cardiac Sciences & Vascular Interventions",
      "Renal Sciences & Urology",
      "IVF and Reproductive Medicine"
    ],
    internationalFacilities: [
      "Executive International Patient Lounge with Refreshments",
      "Dedicated Personal Patient Buddy throughout Hospitalization",
      "Seamless Medical Opinion & Teleconsultation Suites",
      "Arrangement for Long-stay Serviced Apartments Nearby",
      "Language Support in Arabic, Russian, and French"
    ],
    keyHighlights: [
      "Equipped with Two Modular Brain Suites and Biplane Cath Labs",
      "Renowned Bone Marrow Transplant and CAR-T Cell Therapy Unit",
      "Conveniently positioned adjacent to luxury hotels and shopping amenities in Gurugram"
    ],
    distanceFromAirport: "Approx. 16 km from Indira Gandhi International Airport (DEL)",
    featured: true
  },
  {
    id: "max-saket",
    slug: "max-super-speciality-hospital-saket",
    name: "Max Super Speciality Hospital, Saket",
    city: "New Delhi",
    locationDetail: "1, 2, Press Enclave Road, Saket, New Delhi",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "530+ Beds",
    accreditation: ["JCI Accredited", "NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/max-super-speciality.webp",
    shortDesc: "A premier healthcare destination in South Delhi, recognized for excellence in neurosciences, cardiac care, oncology, bariatric surgery, and metabolic medicine.",
    fullOverview: "Max Super Speciality Hospital in Saket is one of North India’s leading medical institutions. With state-of-the-art diagnostic facilities including 3.0 Tesla digital broadband MRI, 256-slice Brilliance iCT scanner, and TrueBeam STx radiosurgery, Max Saket delivers compassionate clinical care.",
    overviewParagraphs: [
      "Accredited by JCI, NABH, and NABL, Max Super Speciality Hospital Saket spans 530+ beds in South Delhi and houses specialized Institutes of Cancer Care, Cardiac Sciences, Liver Transplantation, Neurosciences, and Metabolic/Bariatric Surgery—equipped with Novalis Tx, TrueBeam STx radiosurgery, and da Vinci surgical robots.",
      "Situated 14 km (approx. 25 minutes) from Indira Gandhi International Airport (DEL), Max Saket provides a dedicated International Patient Lounge, priority OPD slots, foreign exchange assistance, international meal customization, and multilingual coordinators through Nadwa Healthcare."
    ],
    faqs: [
      {
        question: "How far is Max Super Speciality Hospital Saket from Delhi Airport (DEL)?",
        answer: "Max Hospital Saket on Press Enclave Road, South Delhi is approximately 14 km (around 25–30 minutes) from Indira Gandhi International Airport (DEL)."
      },
      {
        question: "What accreditations and cancer/liver expertise does Max Saket offer?",
        answer: "Max Saket is JCI, NABH, and NABL accredited and features one of Asia's highest-volume Liver Transplant programs alongside Novalis Tx and TrueBeam STx oncology."
      }
    ],
    specialties: [
      "Cardiac Sciences & Electrophysiology",
      "Cancer Care (Max Institute of Cancer Care)",
      "Neurosciences (Brain & Spine)",
      "Bariatric & Metabolic Laparoscopic Surgery",
      "Orthopedics & Joint Reconstruction",
      "Aesthetic & Reconstructive Surgery"
    ],
    internationalFacilities: [
      "Dedicated International Patient Desk and Waiting Room",
      "Priority OPD appointments and diagnostic queue management",
      "Foreign currency exchange and telecommunication support",
      "Tailored international culinary choices during room stay"
    ],
    keyHighlights: [
      "First facility in India with Novalis Tx and TrueBeam STx linear accelerators",
      "High volume of complex international keyhole bariatric and thoracic cases",
      "Centrally located in South Delhi near historical and retail landmarks"
    ],
    distanceFromAirport: "Approx. 14 km from Indira Gandhi International Airport (DEL)",
    featured: true
  },
  {
    id: "artemis-gurugram",
    slug: "artemis-hospital-gurugram",
    name: "Artemis Hospital",
    city: "Gurugram",
    locationDetail: "Sector 51, Gurugram, Delhi NCR",
    hospitalType: "Multi-Speciality Research Hospital",
    bedCapacity: "400+ Beds",
    accreditation: ["JCI Accredited", "NABH Certified"],
    image: "/images/hospitals/artemis-hospital.webp",
    shortDesc: "The first JCI and NABH accredited hospital in Gurugram, noted for patient safety standards, cardiac electrophysiology, and pediatric oncology.",
    fullOverview: "Established in 2007, Artemis Hospital is a modern multi-specialty institution built to international design benchmarks. It offers top-tier clinicians, paperless electronic medical systems, and comprehensive international patient packages.",
    overviewParagraphs: [
      "As Gurugram's first JCI and NABH accredited hospital, Artemis Hospital in Sector 51 operates 400+ beds supported by 3-Tesla MRI, 64-slice Dual Source CT, Masimo patient monitoring, and dedicated Heart, Cancer, Neurosciences, and Joint Replacement Centers of Excellence.",
      "Located 20 km (approx. 25–30 minutes) from IGI Airport (DEL) near quiet serviced apartment neighborhoods in Gurugram, Artemis supports international patients with dedicated translators, Halal and African dietary kitchens, and fast-track visa invitation coordination."
    ],
    faqs: [
      {
        question: "Is Artemis Hospital Gurugram JCI accredited?",
        answer: "Yes. Artemis Hospital was the first hospital in Gurugram to receive Joint Commission International (JCI) accreditation in addition to NABH certification."
      },
      {
        question: "How far is Artemis Hospital from IGI Airport (DEL)?",
        answer: "Artemis Hospital, Sector 51, Gurugram is approximately 20 km (25–30 minutes) from Indira Gandhi International Airport (DEL)."
      }
    ],
    specialties: [
      "Cardiology & Interventional Radiology",
      "Surgical, Medical & Radiation Oncology",
      "Orthopedics & Sports Medicine",
      "Plastic, Aesthetic & Reconstructive Surgery",
      "Nephrology & Urology"
    ],
    internationalFacilities: [
      "International Patient Lounge with Business Center",
      "Complimentary Local SIM card and Travel Sim Guidance",
      "Dedicated International Patient Coordinator",
      "Special dietary menu preparation for Middle Eastern and African cuisines"
    ],
    keyHighlights: [
      "First hospital in Gurugram to achieve prestigious JCI accreditation",
      "Equipped with 3T MRI, 64-slice Dual Source CT, and high-end cath labs",
      "Proximity to peaceful residential serviced apartments in Gurugram"
    ],
    distanceFromAirport: "Approx. 20 km from Indira Gandhi International Airport (DEL)",
    featured: false
  },
  {
    id: "manipal-delhi",
    slug: "manipal-hospital-dwarka",
    name: "Manipal Hospital Dwarka",
    city: "New Delhi",
    locationDetail: "Sector 6, Dwarka, New Delhi",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "380 Beds",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/manipal-hospital-dwarka.webp",
    shortDesc: "A contemporary quaternary care super-specialty hospital located just 10 minutes from Delhi International Airport, offering seamless transit care.",
    fullOverview: "Manipal Hospital Dwarka brings decades of Manipal Healthcare Group heritage to Delhi NCR. Featuring cutting-edge digital integration, automated pneumatic tube systems, and specialized ICUs, it represents an ideal option for international travelers wanting quick airport access.",
    overviewParagraphs: [
      "Accredited by NABH and NABL, Manipal Hospital Dwarka in Sector 6, Dwarka (New Delhi) spans 380 quaternary beds equipped with 128-slice CT angiography, 3-Tesla MRI, robotic-assisted orthopedic and oncology surgical suites, dedicated neonatal/pediatric ICUs, and paperless electronic medical records.",
      "Surgical and medical teams at Manipal Hospital Dwarka follow multidisciplinary Tumor Board and Evidence-Based Heart Team protocols, routinely treating overseas patients requiring robotic joint replacement, minimally invasive valve or bypass cardiac surgery, laparoscopic hernia and gallbladder procedures, oncology care, and dialysis or kidney interventions.",
      "Positioned roughly 9 km (just 10 to 15 minutes transit) from Indira Gandhi International Airport (DEL) via the Dwarka Expressway and Airport Metro corridor, Manipal Hospital Dwarka offers unrivaled convenience for elderly or wheelchair-assisted patients arriving on international flights. Its International Patient Helpdesk coordinates expedited diagnostics, official Medical Visa Invitation Letters (VIL) within 24–48 hours, complimentary airport transfers, and Arabic, Russian, and French interpreters via Nadwa Healthcare at zero agency markup."
    ],
    faqs: [
      {
        question: "How close is Manipal Hospital Dwarka to Indira Gandhi International Airport (DEL)?",
        answer: "Manipal Hospital Dwarka in Sector 6, Dwarka is the closest premier multi-specialty quaternary hospital to IGI Airport—only around 9 km (10 to 15 minutes drive)."
      },
      {
        question: "What accreditations does Manipal Hospital Dwarka hold?",
        answer: "Manipal Hospital Dwarka is accredited by NABH (National Accreditation Board for Hospitals & Healthcare Providers) and NABL for diagnostic laboratory quality."
      },
      {
        question: "Which Centers of Excellence are available at Manipal Hospital Dwarka?",
        answer: "Core Centers of Excellence include Organ-Specific Oncology & Cancer Care, Cardiac Sciences & Vascular Surgery, Renal Sciences & Dialysis, Robotic Orthopedics & Joint Replacement, and Gastroenterology."
      },
      {
        question: "Does Manipal Hospital Dwarka provide dedicated support for international patients?",
        answer: "Yes. Through Nadwa Healthcare and Manipal's International Helpdesk, overseas visitors receive complimentary airport pickup, fast-track OPD slots, multilingual translators, and transparent USD package quotes."
      }
    ],
    specialties: [
      "Cancer Care & Organ Specific Tumor Boards",
      "Cardiac Sciences & Vascular Surgery",
      "Renal Sciences & Dialysis",
      "Orthopedics & Joint Replacements",
      "Gastroenterology & Hepatobiliary Sciences"
    ],
    internationalFacilities: [
      "Instant Airport Proximity (10 minutes transit time)",
      "Dedicated International Helpdesk & Pre-Admission Lounge",
      "Fast-track diagnostic investigations and consultations",
      "Multilingual translation support"
    ],
    keyHighlights: [
      "Closest premier multi-specialty hospital to Indira Gandhi International Airport",
      "State-of-the-art robotic surgery programs and advanced 128-slice CT scans",
      "Zero-traffic access via Delhi Airport Metro and expressways"
    ],
    distanceFromAirport: "Approx. 9 km from Indira Gandhi International Airport (DEL) (10 mins)",
    featured: false
  },
  {
    id: "fortis-escorts",
    slug: "fortis-escorts-heart-institute",
    name: "Fortis Escorts Heart Institute (FEHI)",
    city: "New Delhi",
    locationDetail: "Okhla Road, New Delhi",
    hospitalType: "Super-Speciality Cardiac Institute",
    bedCapacity: "310+ Beds",
    accreditation: ["JCI Accredited", "NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/fortis-escorts-heart-institute.webp",
    shortDesc: "One of the world's most acclaimed dedicated heart institutes, renowned for pioneering adult and pediatric cardiac surgery and TAVR procedures.",
    fullOverview: "Fortis Escorts Heart Institute (FEHI) in New Delhi has set global benchmarks in cardiac care for over three decades. Headed by legendary interventional cardiologist Dr. Ashok Seth, FEHI has conducted tens of thousands of complex angiographies, angioplasties, and bypass surgeries.",
    overviewParagraphs: [
      "Accredited by JCI, NABH, and NABL, Fortis Escorts Heart Institute on Okhla Road, New Delhi features 310+ specialized cardiac beds, digital flat-panel hybrid cath labs, adult and pediatric CTVS operating theaters, ventricular assist device (LVAD) suites, and pioneering Transcatheter Aortic Valve Replacement (TAVR) capabilities.",
      "Roughly 21 km (30–40 minutes) from Indira Gandhi International Airport (DEL), FEHI provides an International Cardiac Emergency Desk, physician-to-physician angiography evaluation within 24 hours, Arab and African patient accommodation liaison, and Visa Invitation Letters via Nadwa Healthcare."
    ],
    faqs: [
      {
        question: "What makes Fortis Escorts Heart Institute famous worldwide?",
        answer: "FEHI is JCI and NABH accredited and globally renowned for complex coronary angioplasties, beating-heart bypass (CABG), pediatric congenital heart repair, and TAVR valve replacement."
      },
      {
        question: "How far is Fortis Escorts Heart Institute from Delhi Airport?",
        answer: "FEHI on Okhla Road, South Delhi is approximately 21 km from Indira Gandhi International Airport (DEL)."
      }
    ],
    specialties: [
      "Interventional Cardiology & Complex Stenting",
      "Adult Cardiothoracic & Vascular Surgery (CTVS)",
      "Pediatric Cardiology & Congenital Heart Surgery",
      "Heart Failure, LVAD & Heart Transplant Evaluation",
      "Electrophysiology & Arrhythmia Management"
    ],
    internationalFacilities: [
      "Dedicated Escorts International Heart Clinic",
      "Direct Physician-to-Physician Medical Report Review",
      "Round-the-clock International Cardiac Emergency Desk",
      "Customized Arab and African patient accommodation assistance"
    ],
    keyHighlights: [
      "Global pioneer in Transcatheter Aortic Valve Replacement (TAVR)",
      "Internationally recognized faculty with hundreds of published surgical papers",
      "Ranked among Asia’s leading single-specialty cardiovascular hospitals"
    ],
    distanceFromAirport: "Approx. 21 km from Indira Gandhi International Airport (DEL)",
    featured: false
  },
  {
    id: "jaypee-noida",
    slug: "jaypee-hospital-noida",
    name: "Jaypee Hospital",
    city: "Noida",
    locationDetail: "Sector 128, Noida-Greater Noida Expressway, Noida, Delhi NCR",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "504 Beds (Planned 1200)",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/jaypee-hospital.webp",
    shortDesc: "A sprawling 25-acre green medical campus on the Noida Expressway, known for solid organ transplantation, advanced robotic surgery, and affordable care.",
    fullOverview: "Jaypee Hospital is Noida’s flagship healthcare destination. Designed with environmental sustainability and spacious healing spaces, it provides high-quality organ transplant programs and cancer surgeries with competitive, transparent pricing.",
    overviewParagraphs: [
      "NABH and NABL accredited, Jaypee Hospital spans a peaceful 25-acre campus along Sector 128 Noida-Greater Noida Expressway with 504 beds, modular laminar-airflow operating suites, advanced cardiac cath labs, and solid organ transplant units.",
      "Located approximately 35 km from IGI Airport (DEL) via the DND/Expressway corridor, Jaypee offers onsite international patient guest rooms, FRRO visa support, and Arabic/Russian interpreters."
    ],
    faqs: [
      {
        question: "What treatments is Jaypee Hospital Noida known for?",
        answer: "Jaypee Hospital is widely chosen for solid organ transplants (liver and kidney), robotic oncology, cardiac sciences, and orthopedic joint replacements."
      }
    ],
    specialties: [
      "Liver & Kidney Transplantation",
      "Cardiac Sciences & Vascular Surgery",
      "Institute of Oncology & Bone Marrow Transplant",
      "Orthopedics & Spine Surgery",
      "Neurosciences & Stroke Management"
    ],
    internationalFacilities: [
      "International Patient Guest House on Campus",
      "Dedicated Airport Pickup and Drop Shuttles",
      "Language Interpreters for Arabic and Russian",
      "Hassle-free FRRO Registration Assistance"
    ],
    keyHighlights: [
      "25-acre pollution-free green campus conducive to peaceful recovery",
      "Highly affordable treatment packages for solid organ transplantations",
      "Seamless expressway access connecting Delhi, Noida, and Greater Noida"
    ],
    distanceFromAirport: "Approx. 35 km from Indira Gandhi International Airport (DEL)",
    featured: false
  },
  {
    id: "amrita-faridabad",
    slug: "amrita-hospital-faridabad",
    name: "Amrita Hospital",
    city: "Faridabad",
    locationDetail: "Sector 88, Faridabad, Delhi NCR",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "2,600 Beds (Planned 2600, operational 500+)",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/amrita-hospital.webp",
    shortDesc: "India’s largest private super-specialty hospital, featuring 81 specialties, a robotic laboratory, and 64 state-of-the-art modular operating rooms.",
    fullOverview: "Inaugurated in Faridabad (Delhi NCR), Amrita Hospital is a monumental healthcare endeavor spanning 130 acres. It features 64 modular operation theatres, smart digital patient monitoring, and an entire wing dedicated to maternal and child super-specialties.",
    overviewParagraphs: [
      "Accredited by NABH and NABL, Amrita Hospital in Sector 88, Faridabad features 64 modular operating rooms, robotic simulation laboratories, pediatric cardiac surgery suites, and 81 medical specialties across a vast green healing campus.",
      "Situated approx. 40 km from Indira Gandhi International Airport (DEL), Amrita offers a dedicated full-floor International Patient Wing, onsite campus guest housing, multi-cuisine dining, and Visa Invitation Letter coordination."
    ],
    faqs: [
      {
        question: "Where is Amrita Hospital located in Delhi NCR?",
        answer: "Amrita Hospital is situated in Sector 88, Faridabad (Delhi NCR), approximately 40 km from Indira Gandhi International Airport (DEL)."
      }
    ],
    specialties: [
      "Mother & Child Super Specialities",
      "Pediatric Cardiac Surgery & Cardiology",
      "Neurosciences & Complex Spine Surgery",
      "Robotic Oncology & Surgical Resection",
      "Gastroenterology & Solid Organ Transplants"
    ],
    internationalFacilities: [
      "Full-Floor International Patient Complex",
      "Guest Housing & Hotel Accommodation inside the Campus",
      "Multi-Cuisine Food Courts and Dietary Services",
      "Dedicated Concierge and Visa Liaison"
    ],
    keyHighlights: [
      "Massive infrastructure with cutting-edge medical simulation centers",
      "Unmatched focus on pediatric high-risk surgeries and congenital anomalies",
      "Expansive healing environment designed with highest hygiene and green standards"
    ],
    distanceFromAirport: "Approx. 40 km from Indira Gandhi International Airport (DEL)",
    featured: false
  },
  {
    id: "apollo-gurugram",
    slug: "apollo-hospital-gurugram",
    name: "Apollo Hospital, Gurugram",
    city: "Gurugram",
    locationDetail: "Sector 82 / Gurugram, Delhi NCR",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "250+ Beds (Critical Care ICUs)",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/apollo-hospital-gurugram.webp",
    shortDesc: "A modern Apollo Hospitals center in Gurugram offering multi-specialty tertiary and quaternary care with dedicated international patient coordination.",
    fullOverview: "Apollo Hospital, Gurugram brings the trusted clinical protocols of the Apollo Hospitals Group to the fast-growing Gurugram corridor in Delhi NCR. Equipped with modular operation theatres, advanced diagnostic imaging, and critical care units, the hospital serves both domestic and international patients seeking cardiac, orthopedic, oncology, neurology, and minimally invasive surgical care.",
    overviewParagraphs: [
      "Supported by Apollo's multidisciplinary clinical standards, Apollo Hospital Gurugram delivers integrated inpatient and outpatient care across cardiology, orthopedics, neurosciences, gastroenterology, urology, and women's health.",
      "Accessible from Indira Gandhi International Airport (DEL) via NH-48, international visitors receive dedicated coordination for Medical Visa Invitation Letters (VIL), airport transfers, language interpretation, and transparent cost estimates via Nadwa Healthcare."
    ],
    faqs: [
      {
        question: "How far is Apollo Hospital Gurugram from Delhi Airport (DEL)?",
        answer: "Apollo Hospital Gurugram is accessible from Indira Gandhi International Airport (DEL) via NH-48 in approximately 35–45 minutes depending on traffic."
      },
      {
        question: "Can international patients request a Medical Visa Invitation Letter for Apollo Gurugram?",
        answer: "Yes. Share your passport copy and medical reports through Nadwa Healthcare to receive a free doctor evaluation and official hospital Visa Invitation Letter (VIL) within 24–48 hours."
      }
    ],
    specialties: [
      "Cardiology and Interventional Heart Care",
      "Orthopedics and Joint Replacement",
      "Neurology and Spine Care",
      "Gastroenterology and Minimal Access Surgery",
      "Kidney Care and Urology"
    ],
    internationalFacilities: [
      "Dedicated International Patient Helpdesk",
      "Visa Invitation Letter (VIL) & FRRO Coordination",
      "Arabic, Russian & French Language Support",
      "Airport Pickup & Nearby Lodging Assistance"
    ],
    keyHighlights: [
      "Backed by the Apollo Hospitals clinical network",
      "Modern modular operating theatres and critical care units",
      "Transparent package estimates for overseas patients"
    ],
    distanceFromAirport: "Approx. 28 km from Indira Gandhi International Airport (DEL)",
    featured: false
  },
  {
    id: "blk-max-delhi",
    slug: "blk-max-super-speciality-hospital",
    name: "BLK-Max Super Speciality Hospital",
    city: "New Delhi",
    locationDetail: "Pusa Road, Rajendra Place, New Delhi 110005",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "650+ Beds (125+ Critical Care Beds)",
    accreditation: ["JCI Accredited", "NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/blk-max-super-speciality-hospital.webp",
    shortDesc: "One of Delhi's largest JCI and NABH accredited quaternary care hospitals, internationally renowned for Bone Marrow Transplants, Oncology, Liver & Kidney Transplants, and Cardiac Sciences.",
    fullOverview: "BLK-Max Super Speciality Hospital on Pusa Road, Central New Delhi, is a flagship 650-bed quaternary care institution operated by Max Healthcare. Spread across 5 acres with 17 modular operation theatres and one of India's largest dedicated Bone Marrow Transplant (BMT) units, BLK-Max attracts thousands of international patients annually from the Middle East, CIS, and Africa.",
    overviewParagraphs: [
      "Accredited by JCI, NABH, and NABL, BLK-Max houses high-volume Centers of Excellence in Cancer Care, Bone Marrow & Stem Cell Transplantation, Liver & Kidney Transplants, Cardiac Sciences, Neurosciences, and Robotic Joint Replacement.",
      "Located approximately 16 km (30–35 minutes) from Indira Gandhi International Airport (DEL), the hospital provides a full-service International Patient Lounge, native Arabic/Russian/French interpreters, halal meal options, and rapid Visa Invitation Letter processing."
    ],
    faqs: [
      {
        question: "What is BLK-Max Super Speciality Hospital best known for?",
        answer: "BLK-Max is widely known for Bone Marrow Transplants (BMT), Comprehensive Oncology, Living Donor Liver & Kidney Transplants, Cardiac Bypass & Valve Surgery, and Robotic Orthopedics."
      },
      {
        question: "How far is BLK-Max Hospital from Indira Gandhi International Airport (DEL)?",
        answer: "BLK-Max on Pusa Road, New Delhi is approximately 16 km (30 to 35 minutes) from Delhi International Airport (DEL)."
      }
    ],
    specialties: [
      "Bone Marrow Transplant (BMT) and Hematology",
      "Oncology and Cancer Centre (CyberKnife & Radiation)",
      "Liver and Kidney Transplantation",
      "Cardiology and Cardiothoracic Surgery",
      "Orthopedics and Robotic Joint Replacement",
      "Neurosurgery and Spine Surgery"
    ],
    internationalFacilities: [
      "Dedicated International Patient Lounge & Case Managers",
      "Multilingual Interpreters (Arabic, Russian, French, Uzbek)",
      "24–48 Hour Free Visa Invitation Letter (VIL) Support",
      "Halal & Regional Dietary Customization"
    ],
    keyHighlights: [
      "JCI & NABH accredited 650-bed Central Delhi flagship hospital",
      "One of India's largest HEPA-filtered Bone Marrow Transplant units",
      "17 state-of-the-art modular operating theatres"
    ],
    distanceFromAirport: "Approx. 16 km from Indira Gandhi International Airport (DEL)",
    featured: true
  },
  {
    id: "fortis-shalimar-bagh",
    slug: "fortis-hospital-shalimar-bagh",
    name: "Fortis Hospital, Shalimar Bagh",
    city: "New Delhi",
    locationDetail: "A-Block, Shalimar Bagh, New Delhi 110088",
    hospitalType: "Multi-Speciality Research Hospital",
    bedCapacity: "260+ Beds",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/fortis-hospital-shalimar-bagh.webp",
    shortDesc: "A leading NABH-accredited multi-specialty hospital in North Delhi known for oncology, cardiac sciences, kidney transplants, and neurosciences.",
    fullOverview: "Fortis Hospital, Shalimar Bagh is a well-established multi-specialty tertiary care hospital serving North Delhi and international patients seeking high-quality cancer treatment, cardiac surgery, renal transplantation, and minimally invasive orthopedic procedures under Fortis Healthcare protocols.",
    overviewParagraphs: [
      "Accredited by NABH and NABL, the hospital features dedicated ICUs, advanced radiation oncology infrastructure, dialysis units, and laparoscopic surgical suites staffed by experienced specialists.",
      "Located around 25 km from Indira Gandhi International Airport (DEL), international patients receive complete travel coordination including Visa Invitation Letters, interpreter assistance, and transparent treatment packages via Nadwa Healthcare."
    ],
    faqs: [
      {
        question: "Which specialties are strongest at Fortis Hospital Shalimar Bagh?",
        answer: "Fortis Shalimar Bagh is well regarded for Medical & Surgical Oncology, Cardiac Sciences, Urology & Kidney Transplants, Neurosciences, and Orthopedics."
      }
    ],
    specialties: [
      "Oncology and Radiation Therapy",
      "Cardiology and Interventional Procedures",
      "Kidney Transplant and Urology",
      "Orthopedics and Spine Care",
      "Neurology and Neurosurgery"
    ],
    internationalFacilities: [
      "Dedicated International Patient Coordinator",
      "Visa Invitation Letter (VIL) & FRRO Guidance",
      "Interpreter Services (Arabic, Russian, French)",
      "Airport Transfer & Accommodation Assistance"
    ],
    keyHighlights: [
      "Part of the nationally recognized Fortis Healthcare network",
      "Strong oncology and renal transplant programs",
      "NABH accredited safety and infection-control standards"
    ],
    distanceFromAirport: "Approx. 25 km from Indira Gandhi International Airport (DEL)",
    featured: false
  },
  {
    id: "fortis-escorts-faridabad",
    slug: "fortis-escorts-hospital-faridabad",
    name: "Fortis Escorts Hospital, Faridabad",
    city: "Faridabad",
    locationDetail: "Neelam Bata Road, NIT, Faridabad, Delhi NCR 121001",
    hospitalType: "Multi-Speciality Research Hospital",
    bedCapacity: "210+ Beds",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/fortis-escorts-hospital-faridabad.webp",
    shortDesc: "A premier NABH-accredited multi-specialty hospital in Faridabad offering advanced cardiac care, orthopedics, oncology, and kidney transplantation.",
    fullOverview: "Fortis Escorts Hospital, Faridabad is one of the oldest and most respected multi-specialty tertiary care hospitals in the Faridabad region of Delhi NCR. Offering affordable yet internationally benchmarked medical care, the hospital is a trusted destination for cardiac interventions, joint replacements, cancer treatment, and renal care.",
    overviewParagraphs: [
      "Backed by Fortis Escorts clinical heritage and NABH/NABL accreditation, the facility provides 24/7 emergency cardiac care, catheterization labs, modern ICUs, and multidisciplinary tumor boards.",
      "Accessible from Indira Gandhi International Airport (DEL) via the Delhi–Faridabad corridor, overseas patients receive streamlined Visa Invitation Letters and dedicated case coordination through Nadwa Healthcare."
    ],
    faqs: [
      {
        question: "Is Fortis Escorts Faridabad suitable for cardiac and orthopedic surgery?",
        answer: "Yes. It is widely known in Faridabad and Delhi NCR for cardiology, interventional procedures, joint replacement, oncology, and renal sciences."
      }
    ],
    specialties: [
      "Cardiology and Cardiothoracic Care",
      "Orthopedics and Joint Replacement",
      "Medical and Surgical Oncology",
      "Nephrology and Urology",
      "Gastroenterology and General Surgery"
    ],
    internationalFacilities: [
      "International Patient Support Desk",
      "Medical Visa Invitation Letter (VIL) Assistance",
      "Language Interpretation Support",
      "Affordable Nearby Guest House & Hotel Options"
    ],
    keyHighlights: [
      "Long-standing Fortis Escorts clinical legacy in Faridabad",
      "Cost-effective tertiary care packages for international patients",
      "Comprehensive cardiac catheterization and ICU infrastructure"
    ],
    distanceFromAirport: "Approx. 35 km from Indira Gandhi International Airport (DEL)",
    featured: false
  },
  {
    id: "marengo-asia-gurugram",
    slug: "marengo-asia-hospital-gurugram",
    name: "Marengo Asia Hospitals, Gurugram",
    city: "Gurugram",
    locationDetail: "Golf Course Extension Road, Sector 56, Gurugram, Delhi NCR 122011",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "250+ Beds",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/marengo-asia-hospital-gurugram.webp",
    shortDesc: "A modern quaternary care hospital in Sector 56, Gurugram delivering advanced cardiac, orthopedic, oncology, neuro, and organ transplant care.",
    fullOverview: "Marengo Asia Hospitals, Gurugram (formerly W Pratiksha Hospital) is a contemporary quaternary care institution located on Golf Course Extension Road in Sector 56, Gurugram. It combines modern smart-hospital architecture with high-precision surgical care across cardiology, orthopedics, oncology, neurosciences, gastroenterology, and transplants.",
    overviewParagraphs: [
      "Accredited by NABH and NABL, Marengo Asia Gurugram emphasizes patient-first clinical pathways, minimally invasive surgeries, laminar airflow modular operating suites, and multidisciplinary care boards.",
      "Located approx. 21 km (25–30 minutes) from Indira Gandhi International Airport (DEL), the hospital provides a dedicated International Patient Desk with multilingual coordinators, airport pickups, and rapid Visa Invitation Letter issuance."
    ],
    faqs: [
      {
        question: "How far is Marengo Asia Hospitals Gurugram from Delhi Airport (DEL)?",
        answer: "Marengo Asia Hospitals in Sector 56, Gurugram is approximately 21 km (25–30 minutes) from Indira Gandhi International Airport (DEL)."
      }
    ],
    specialties: [
      "Cardiology and Cardiac Surgery",
      "Orthopedics and Robotic Joint Replacement",
      "Oncology and Cancer Surgery",
      "Neurology and Spine Surgery",
      "Gastroenterology and Liver Care"
    ],
    internationalFacilities: [
      "Dedicated International Patient Desk",
      "Arabic, Russian, French & Uzbek Coordinators",
      "Free Medical Visa Invitation Letter (VIL) Support",
      "Airport Pickup & Nearby Serviced Apartments"
    ],
    keyHighlights: [
      "Prime Golf Course Extension Road location in Gurugram",
      "Modern smart-hospital infrastructure & modular OTs",
      "Strong focus on minimally invasive & robotic-assisted care"
    ],
    distanceFromAirport: "Approx. 21 km from Indira Gandhi International Airport (DEL)",
    featured: false
  },
  {
    id: "max-noida",
    slug: "max-super-speciality-hospital-noida",
    name: "Max Super Speciality Hospital, Noida",
    city: "Noida",
    locationDetail: "Sector 128, Noida, Delhi NCR 201304",
    hospitalType: "Quaternary Care Multi-Speciality",
    bedCapacity: "500+ Beds",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/max-super-speciality-hospital-noida.webp",
    shortDesc: "A leading multi-specialty quaternary care hospital in Noida delivering advanced oncology, cardiac sciences, liver & kidney transplants, and neurosciences.",
    fullOverview: "Max Super Speciality Hospital, Noida brings Max Healthcare's flagship quaternary clinical standards to Noida and East Delhi NCR. Equipped with advanced diagnostic imaging, robotic surgical systems, modular operating rooms, and specialized ICUs, the hospital serves international patients seeking high-precision cancer, cardiac, neuro, and organ transplant care.",
    overviewParagraphs: [
      "Accredited by NABH and NABL, the hospital features integrated Centers of Excellence across Oncology, Cardiac Sciences, Neurosciences, Renal Sciences, Gastroenterology, and Orthopedics.",
      "Accessible from Indira Gandhi International Airport (DEL) via the DND Flyway and Noida-Greater Noida Expressway, international visitors benefit from dedicated concierge care, Visa Invitation Letters, and multilingual interpreters."
    ],
    faqs: [
      {
        question: "What treatments are offered at Max Super Speciality Hospital Noida?",
        answer: "Key specialties include Oncology & Radiation, Cardiac Surgery & Interventional Cardiology, Liver & Kidney Transplants, Neurosurgery & Spine Surgery, and Robotic Joint Replacement."
      }
    ],
    specialties: [
      "Oncology and Cancer Care",
      "Cardiology and Cardiothoracic Surgery",
      "Liver and Kidney Transplants",
      "Neurosurgery and Spine Surgery",
      "Orthopedics and Joint Replacement"
    ],
    internationalFacilities: [
      "International Patient Concierge Desk",
      "Multilingual Interpreters (Arabic, Russian, French)",
      "Medical Visa Invitation Letter (VIL) Coordination",
      "Airport Transfers & Hotel Support in Noida"
    ],
    keyHighlights: [
      "Operated by Max Healthcare, one of India's top hospital networks",
      "Advanced robotic surgery and diagnostic imaging suites",
      "Seamless connectivity via Noida Expressway"
    ],
    distanceFromAirport: "Approx. 32 km from Indira Gandhi International Airport (DEL)",
    featured: false
  },
  {
    id: "silverstreak-gurugram",
    slug: "silverstreak-multispeciality-hospital",
    name: "Silverstreak Multispeciality Hospital",
    city: "Gurugram",
    locationDetail: "Sector 87, New Gurugram, Delhi NCR 122505",
    hospitalType: "Multi-Speciality Research Hospital",
    bedCapacity: "200+ Beds",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/silverstreak-multispeciality-hospital.webp",
    shortDesc: "A modern NABH-accredited multispeciality hospital in New Gurugram offering advanced orthopedic, cardiac, gastro, urology, and critical care services.",
    fullOverview: "Silverstreak Multispeciality Hospital in Sector 87, New Gurugram is a modern tertiary care hospital designed for accessible, transparent, and patient-focused medical treatment. With advanced diagnostic labs, modular operation theatres, and experienced surgical teams, the hospital serves both local and international patients looking for high-value care in Gurugram.",
    overviewParagraphs: [
      "The hospital offers specialized inpatient and surgical care across Orthopedics & Joint Replacement, Cardiology, Gastroenterology, Urology, General & Laparoscopic Surgery, and Critical Care.",
      "Overseas patients receive dedicated coordination for treatment estimates, Medical Visa Invitation Letters, and airport pickup through Nadwa Healthcare."
    ],
    faqs: [
      {
        question: "Where is Silverstreak Multispeciality Hospital located?",
        answer: "Silverstreak Multispeciality Hospital is located in Sector 87, New Gurugram (Delhi NCR), connected via NH-48 and Dwarka Expressway."
      }
    ],
    specialties: [
      "Orthopedics and Joint Replacement",
      "Cardiology and Internal Medicine",
      "General and Laparoscopic Surgery",
      "Urology and Kidney Care",
      "Gastroenterology and Hepatology"
    ],
    internationalFacilities: [
      "Dedicated International Patient Assistance",
      "Visa Invitation Letter (VIL) Coordination",
      "Transparent Institutional Cost Estimates",
      "Airport Transfer & Accommodation Guidance"
    ],
    keyHighlights: [
      "Modern hospital campus in Sector 87, New Gurugram",
      "Cost-effective multi-specialty surgical packages",
      "NABH certified quality and patient safety protocols"
    ],
    distanceFromAirport: "Approx. 29 km from Indira Gandhi International Airport (DEL)",
    featured: false
  },
  {
    id: "yatharth-noida",
    slug: "yatharth-super-speciality-hospital-noida",
    name: "Yatharth Super Speciality Hospital, Noida",
    city: "Noida",
    locationDetail: "Sector 110, Noida, Delhi NCR 201304",
    hospitalType: "Multi-Speciality Research Hospital",
    bedCapacity: "400+ Beds",
    accreditation: ["NABH Certified", "NABL Accredited"],
    image: "/images/hospitals/yatharth-super-speciality-hospital-noida.webp",
    shortDesc: "A leading 400-bed NABH-accredited super speciality hospital in Sector 110, Noida known for cardiac care, neurosciences, orthopedics, and affordable international packages.",
    fullOverview: "Yatharth Super Speciality Hospital in Sector 110, Noida is one of the prominent multi-specialty tertiary hospitals in Noida. With 400+ beds, modern ICUs, advanced cath labs, and experienced medical teams, Yatharth attracts international patients from CIS nations, Africa, and the Middle East seeking reliable, cost-effective medical and surgical care.",
    overviewParagraphs: [
      "Accredited by NABH and NABL, Yatharth Noida delivers comprehensive clinical care in Cardiology, Neurosurgery & Spine Surgery, Orthopedics, Oncology, Urology, Kidney Transplant, and Gastroenterology.",
      "Overseas patients benefit from a responsive International Patient Desk offering Visa Invitation Letters, interpreter coordination, airport pickups, and affordable recovery lodging nearby."
    ],
    faqs: [
      {
        question: "Why do international patients choose Yatharth Super Speciality Hospital Noida?",
        answer: "Yatharth offers NABH-accredited tertiary care, experienced specialists, modern ICUs, and highly competitive surgical package pricing compared to West and Gulf countries."
      }
    ],
    specialties: [
      "Cardiology and Cardiothoracic Surgery",
      "Neurosurgery and Spine Surgery",
      "Orthopedics and Joint Replacement",
      "Urology and Kidney Care",
      "Oncology and Minimal Access Surgery"
    ],
    internationalFacilities: [
      "Dedicated International Patient Desk",
      "Arabic, Russian & Uzbek Language Support",
      "Free Medical Visa Invitation Letter (VIL) Support",
      "Airport Pickup & Recovery Lodging Support"
    ],
    keyHighlights: [
      "400+ bed multi-specialty hospital in Sector 110, Noida",
      "Highly competitive packages for international patients",
      "Comprehensive critical care and surgical infrastructure"
    ],
    distanceFromAirport: "Approx. 34 km from Indira Gandhi International Airport (DEL)",
    featured: false
  }
];

export const getHospitalBySlug = (slug: string): HospitalItem | undefined => {
  return hospitalsData.find((h) => h.slug === slug);
};
