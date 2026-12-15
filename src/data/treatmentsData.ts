export interface TreatmentStep {
  step: number;
  title: string;
  description: string;
}

export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface TreatmentCostRow {
  procedure: string;
  indiaCostUsd: string;
  usEuropeCostUsd: string;
  savings: string;
}

export interface TreatmentItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  badge: string;
  image: string;
  overview: string;
  overviewParagraphs?: string[];
  conditionsTreated: string[];
  treatmentOptions: string[];
  costComparison?: TreatmentCostRow[];
  treatmentPathway: TreatmentStep[];
  whyIndia: string[];
  recommendedStay: string;
  recoveryTimeline: string;
  hospitalIds: string[];
  doctorIds: string[];
  faqs: TreatmentFAQ[];
}

export const treatmentsData: TreatmentItem[] = [
  {
    id: "cardiology",
    slug: "cardiology",
    title: "Cardiology and Heart Surgery",
    shortDesc: "Comprehensive cardiac care including minimally invasive bypass (CABG), valve replacement, pediatric cardiac surgery, and TAVR.",
    badge: "High Demand",
    image: "/images/cardiology-heart.webp",
    overview: "India's premier cardiac centers are globally acclaimed for executing complex open-heart procedures, robotic-assisted revascularizations, and transcatheter structural heart interventions. NadwaHealthcare assists international patients in consulting with leading cardiothoracic teams equipped with modern hybrid operating suites.",
    overviewParagraphs: [
      "Delhi NCR is home to India's highest-volume JCI and NABH accredited heart institutes—including Fortis Escorts Heart Institute, Medanta – The Medicity, Indraprastha Apollo Hospitals, and Max Super Speciality Hospital Saket. Together, senior cardiothoracic surgical chairs perform tens of thousands of beating-heart coronary bypass grafts (CABG), minimally invasive valve repairs, pediatric congenital heart closures, and complex chronic total occlusion (CTO) angioplasties every year.",
      "Hybrid cardiac operating theaters integrate 3D transesophageal echocardiography, robotic da Vinci Xi arms, intravascular ultrasound (IVUS), and ECMO mechanical circulatory support. International travelers from the Middle East, CIS countries, Africa, and Europe receive transparent package estimates upfront with zero waiting periods and 100% free Medical Visa Invitation Letters (VIL)."
    ],
    costComparison: [
      { procedure: "Coronary Artery Bypass Surgery (Beating-Heart CABG)", indiaCostUsd: "$4,500 – $6,500", usEuropeCostUsd: "$70,000 – $120,000", savings: "88%" },
      { procedure: "Minimally Invasive Heart Valve Replacement (AVR / MVR)", indiaCostUsd: "$5,500 – $7,800", usEuropeCostUsd: "$85,000 – $135,000", savings: "90%" },
      { procedure: "Transcatheter Aortic Valve Replacement (TAVR / TAVI)", indiaCostUsd: "$24,000 – $32,000", usEuropeCostUsd: "$140,000 – $185,000", savings: "80%" },
      { procedure: "Complex Coronary Angioplasty (DES Drug-Eluting Stents)", indiaCostUsd: "$3,200 – $4,800", usEuropeCostUsd: "$35,000 – $55,000", savings: "88%" },
      { procedure: "Pediatric Congenital Heart Surgery (ASD / VSD / TOF)", indiaCostUsd: "$4,200 – $6,800", usEuropeCostUsd: "$65,000 – $110,000", savings: "90%" }
    ],
    conditionsTreated: [
      "Coronary Artery Disease (CAD)",
      "Valvular Heart Disorders (Aortic/Mitral Stenosis)",
      "Congenital Heart Defects (ASD, VSD, Tetralogy of Fallot)",
      "Heart Failure & Cardiomyopathy",
      "Cardiac Arrhythmias & Electrophysiological Disorders",
      "Thoracic & Abdominal Aortic Aneurysms"
    ],
    treatmentOptions: [
      "Coronary Artery Bypass Grafting (Beating-Heart & Robotic CABG)",
      "Transcatheter Aortic Valve Replacement (TAVR / TAVI)",
      "Minimally Invasive Valve Repair & Replacement",
      "Pediatric Cardiac Surgery & Septal Defect Closures",
      "Pacemaker, CRT-D & ICD Implantations",
      "Coronary Angioplasty & Complex Stenting"
    ],
    treatmentPathway: [
      { step: 1, title: "Report Review & Virtual Panel", description: "Submission of angiography, echocardiograms, and cardiology history for assessment by multi-disciplinary heart teams." },
      { step: 2, title: "Pre-Travel Clearance & Plan", description: "Issuing formal opinion, provisional length of stay, and visa medical invitation from the hospital." },
      { step: 3, title: "Admission & In-Person Diagnostics", description: "Arrival in Delhi NCR, in-depth cardiac cath lab or echo re-evaluation, and anesthetic clearance." },
      { step: 4, title: "Procedure & ICU Care", description: "Execution of surgical intervention followed by dedicated cardiothoracic critical care monitoring." },
      { step: 5, title: "Cardiac Rehab & Fit-to-Fly", description: "Early mobilization, medication stabilization, and formal fit-to-fly clearance certificate before departure." }
    ],
    whyIndia: [
      "Extensive clinical experience in high-volume cardiac surgery centers",
      "Advanced hybrid cardiac cath labs and robotic Da Vinci systems",
      "Availability of internationally trained cardiothoracic surgeons",
      "Substantial cost advantage compared to Western and Gulf countries"
    ],
    recommendedStay: "10 to 16 Days depending on surgical complexity",
    recoveryTimeline: "Initial recovery 2-3 weeks; full sternal healing 8-12 weeks",
    hospitalIds: ["apollo-delhi", "fortis-escorts", "medanta-gurugram", "max-saket"],
    doctorIds: ["dr-ashok-seth", "dr-naresh-trehan", "dr-yk-mishra", "dr-balram-airan"],
    faqs: [
      {
        question: "How long before traveling should I send my cardiac angiography films?",
        answer: "We recommend sending DICOM files or video CDs of your coronary angiogram along with current echo reports at least 5-7 days before your anticipated travel so senior surgeons can provide a verified preliminary opinion."
      },
      {
        question: "When is a patient safe to fly after open heart surgery?",
        answer: "Typically, cardiologists issue fit-to-fly clearance between 10 to 14 days post-procedure, provided chest X-rays, blood parameters, and cardiac output remain completely stable."
      },
      {
        question: "Are minimally invasive keyhole bypass (MIDCAB) and beating-heart CABG available?",
        answer: "Yes. Senior cardiac surgeons routinely perform off-pump beating-heart CABG and robotic/mini-thoracotomy bypass surgery, reducing blood transfusion needs and hospital stay."
      },
      {
        question: "What does a typical cardiac surgery package in Delhi NCR cover?",
        answer: "Institutional packages normally cover room and ICU charges for standard stay days, surgeon and anesthesia fees, bypass consumables or heart valve prostheses (mechanical or bioprosthetic), routine labs, and inpatient nursing."
      }
    ]
  },
  {
    id: "cancer-treatment",
    slug: "cancer-treatment",
    title: "Oncology and Cancer Treatment",
    shortDesc: "Integrated multi-disciplinary oncology featuring precision radiation (CyberKnife, Proton Beam), immunotherapy, targeted therapies, and surgical resections.",
    badge: "Specialized Care",
    image: "/images/oncology-cancer.webp",
    overview: "Modern cancer therapy demands a comprehensive Tumor Board approach. India's designated comprehensive cancer centers combine surgical oncology, medical oncology, precision radiotherapy, and hematology under one roof to customize protocols according to tumor genomic profiling.",
    overviewParagraphs: [
      "Accredited cancer institutes in Delhi NCR follow evidence-based NCCN and ESMO clinical guidelines overseen by multidisciplinary Tumor Boards comprising surgical oncologists, radiation oncologists, medical oncologists, hemato-oncologists, and molecular pathologists. Facilities utilize fourth-generation da Vinci Xi robotics for organ-sparing cancer resections, sub-millimeter CyberKnife VSI, TrueBeam STx, Halcyon, and Varian Edge linear accelerators.",
      "Patients also access advanced systemic targeted therapy, checkpoint-inhibitor immunotherapy, HIPEC for peritoneal malignancies, and HEPA-filtered autologous or allogeneic bone marrow transplantation (BMT). Nadwa Healthcare arranges multi-center Tumor Board second opinions within 24–48 hours along with free Visa Invitation Letters."
    ],
    costComparison: [
      { procedure: "Robotic Cancer Surgery (Prostate / Colon / Gynecological)", indiaCostUsd: "$6,500 – $9,500", usEuropeCostUsd: "$48,000 – $85,000", savings: "86%" },
      { procedure: "Precision IMRT / IGRT Radiation Course (25–30 Fractions)", indiaCostUsd: "$3,200 – $4,800", usEuropeCostUsd: "$28,000 – $50,000", savings: "88%" },
      { procedure: "CyberKnife VSI / SBRT Radiosurgery (1–5 Fractions)", indiaCostUsd: "$5,500 – $7,500", usEuropeCostUsd: "$45,000 – $75,000", savings: "88%" },
      { procedure: "Autologous Bone Marrow Transplant (BMT)", indiaCostUsd: "$14,000 – $19,000", usEuropeCostUsd: "$150,000 – $250,000", savings: "90%" },
      { procedure: "Allogeneic Matched Sibling Bone Marrow Transplant", indiaCostUsd: "$22,000 – $30,000", usEuropeCostUsd: "$250,000 – $450,000", savings: "91%" }
    ],
    conditionsTreated: [
      "Gastrointestinal & Colorectal Cancers",
      "Breast & Gynecological Cancers",
      "Head, Neck & Thyroid Malignancies",
      "Lung & Thoracic Cancers",
      "Urological & Prostate Cancers",
      "Hematological Malignancies (Leukemia, Lymphoma, Multiple Myeloma)"
    ],
    treatmentOptions: [
      "Precision Radiation Therapy (Proton Beam, CyberKnife, TrueBeam STx)",
      "Organ-Preserving Robotic Surgical Oncology",
      "Systemic Chemotherapy & Targeted Molecular Therapy",
      "Checkpoint Inhibitor Immunotherapy",
      "Hyperthermic Intraperitoneal Chemotherapy (HIPEC)",
      "Autologous & Allogeneic Bone Marrow Transplants"
    ],
    treatmentPathway: [
      { step: 1, title: "Histopathology & PET-CT Review", description: "Sharing biopsy blocks, IHC markers, and PET-CT imaging for cross-examination by dedicated oncologists." },
      { step: 2, title: "Tumor Board Staging Review", description: "Multi-disciplinary tumor board defines line-of-treatment (surgery vs neoadjuvant therapy)." },
      { step: 3, title: "Hospital Workup & Staging", description: "Repeat molecular marker testing if necessary, staging validation, and port placement." },
      { step: 4, title: "Therapy / Surgical Resection", description: "Commencement of targeted radiotherapy, chemotherapy cycles, or robotic-assisted resection." },
      { step: 5, title: "Maintenance Protocol & Monitoring", description: "Guidance on subsequent cycles, transferrable therapy notes for home physicians, and follow-up." }
    ],
    whyIndia: [
      "Equipped with world-class Proton Beam Therapy and sub-millimeter CyberKnife technology",
      "Multidisciplinary tumor boards following NCCN and ESMO international clinical protocols",
      "Access to latest targeted molecular cancer pharmaceuticals at standardized pricing",
      "Dedicated international oncology wards with infection-controlled nursing"
    ],
    recommendedStay: "2 to 3 weeks for surgical oncology; 4-8 weeks for multicycle radiation protocols",
    recoveryTimeline: "Varies based on stage and modality",
    hospitalIds: ["sanar-gurugram", "medanta-gurugram", "apollo-delhi", "max-saket", "fortis-fmri"],
    doctorIds: ["dr-vinod-raina", "dr-ashok-vaid", "dr-harit-chaturvedi", "dr-gaurav-kharya"],
    faqs: [
      {
        question: "Can I bring my biopsy glass slides or tissue blocks to India?",
        answer: "Yes, bringing paraffin-embedded tissue blocks or glass slides is strongly recommended so Indian pathology reference labs can perform secondary verification and specialized IHC/genetic testing."
      },
      {
        question: "Can chemotherapy be continued in my home country after surgery in India?",
        answer: "Yes, our partner oncologists provide structured chemotherapy transfer protocols with drug formulas and scheduling that your local doctor can administer seamlessly."
      },
      {
        question: "How quickly can cancer treatment start after landing in Delhi NCR?",
        answer: "Because diagnostic labs, PET-CT suites, and multidisciplinary Tumor Boards operate under one roof, staging validation finishes in 2–4 days and surgery or therapy starts immediately."
      },
      {
        question: "Do partner hospitals provide PET-CT, IHC, and NGS genomic profiling onsite?",
        answer: "Yes. Flagship cancer institutes offer digital PET-CT, immunohistochemistry panels, BRCA/EGFR/ALK genomic profiling, and liquid biopsies onsite."
      }
    ]
  },
  {
    id: "orthopedics",
    slug: "orthopedics",
    title: "Orthopedics and Joint Replacement",
    shortDesc: "Robotic total knee and hip replacements, complex revision arthroplasties, arthroscopic sports medicine, and spinal stabilization.",
    badge: "Rapid Recovery",
    image: "/images/orthopedics-joint.webp",
    overview: "Orthopedic excellence centers in Delhi NCR—led by internationally acclaimed stalwarts such as Dr. Ashok Rajgopal (Group Chairman at Medanta – The Medicity with over 39,000 knee replacements)—utilize AI-navigated robotic arms (Mako, Rosa) and patient-specific instrumentation for joint replacements, ensuring microscopic millimeter accuracy, reduced tissue trauma, faster ambulation, and longer implant longevity.",
    overviewParagraphs: [
      "Robotic-assisted joint arthroplasty at Medanta, Indraprastha Apollo, Fortis FMRI, and Manipal Hospital Dwarka utilizes pre-operative 3D CT bone mapping to balance soft-tissue ligaments and position cobalt-chromium or ceramic implants to sub-millimeter tolerances. Minimally invasive direct anterior hip approaches and muscle-sparing knee incisions minimize blood loss and shorten hospital stays.",
      "Patients from Africa, the Middle East, Russia, and Central Asia walk with physiotherapist support within 24 hours of joint replacement, train on stairs by Day 4, and receive US-FDA approved prosthetics from Stryker, Zimmer Biomet, DePuy Synthes, and Smith & Nephew with up to 87% savings compared to US or European hospitals."
    ],
    costComparison: [
      { procedure: "Robotic Unilateral Knee Replacement (Single Knee)", indiaCostUsd: "$4,200 – $5,500", usEuropeCostUsd: "$35,000 – $50,000", savings: "87%" },
      { procedure: "Bilateral Total Knee Replacement (Both Knees)", indiaCostUsd: "$6,800 – $8,800", usEuropeCostUsd: "$65,000 – $88,000", savings: "88%" },
      { procedure: "Total Hip Replacement (Ceramic-on-Polyethylene)", indiaCostUsd: "$4,600 – $6,200", usEuropeCostUsd: "$42,000 – $58,000", savings: "88%" },
      { procedure: "Complex Revision Knee / Hip Arthroplasty", indiaCostUsd: "$6,500 – $9,500", usEuropeCostUsd: "$55,000 – $85,000", savings: "87%" },
      { procedure: "Arthroscopic ACL / Rotator Cuff Reconstruction", indiaCostUsd: "$2,200 – $3,400", usEuropeCostUsd: "$18,000 – $26,000", savings: "85%" }
    ],
    conditionsTreated: [
      "Severe Osteoarthritis of the Knee & Hip",
      "Avascular Necrosis (AVN) of the Femoral Head",
      "Failed Previous Joint Replacements Requiring Revision",
      "Ligamentous Knee Injuries (ACL, PCL, Meniscal Tears)",
      "Rotator Cuff Tears & Shoulder Instability",
      "Spinal Spondylolisthesis & Herniated Lumbar Discs"
    ],
    treatmentOptions: [
      "Robotic-Arm Assisted Total Knee Arthroplasty (TKA)",
      "Minimally Invasive Total Hip Replacement (Direct Anterior Approach)",
      "Bilateral Simultaneous Knee Replacement",
      "Complex Revision Hip & Knee Joint Surgery",
      "Shoulder Resurfacing & Reverse Shoulder Replacement",
      "Arthroscopic Cartilage Repair & Ligament Reconstruction"
    ],
    treatmentPathway: [
      { step: 1, title: "Weight-bearing X-Rays & MRI Review", description: "Orthopedic evaluation of alignment angles, bone stock, and joint space narrowing." },
      { step: 2, title: "Implant Selection & Planning", description: "Discussion of FDA-approved implant options (ceramic, oxinium, high-flex) and surgical plan." },
      { step: 3, title: "Computerized CT Navigation & Surgery", description: "Pre-operative 3D modeling and robotic-assisted surgical joint replacement." },
      { step: 4, title: "Same-Day / Next-Day Mobilization", description: "Supervised physiotherapy and weight-bearing exercises in the hospital ward." },
      { step: 5, title: "Independent Walking & Travel Clearance", description: "Stair-climbing training, stitch removal, and certified fitness-to-fly documentation." }
    ],
    whyIndia: [
      "Sub-millimeter robotic precision yielding quicker recovery and less post-op discomfort",
      "US FDA and CE certified imported hip and knee prosthetics from leading manufacturers",
      "Dedicated inpatient physiotherapy and rehabilitation departments",
      "High patient satisfaction across international orthopedic recipients"
    ],
    recommendedStay: "10 to 14 Days (Bilateral may require 14-18 days)",
    recoveryTimeline: "Assisted walking on Day 1; independent mobility by Week 3-4",
    hospitalIds: ["medanta-gurugram", "apollo-delhi", "fortis-fmri", "manipal-delhi"],
    doctorIds: ["dr-ashok-rajgopal", "dr-sks-marya", "dr-subhash-jangid", "dr-ips-oberoi"],
    faqs: [
      {
        question: "Can both knees be replaced at the same time?",
        answer: "Simultaneous bilateral knee replacement can be safely performed for eligible patients with satisfactory cardiac and pulmonary reserve, saving time and recovery duration."
      },
      {
        question: "What brand of implants are utilized?",
        answer: "Hospitals utilize internationally accredited, FDA-approved implants such as Stryker, Zimmer Biomet, DePuy Synthes, and Smith & Nephew."
      },
      {
        question: "How soon after knee or hip replacement do patients start walking?",
        answer: "Physiotherapists assist patients to stand and walk with a walker within 12 to 24 hours after surgery, progressing to independent stair climbing by Day 4."
      },
      {
        question: "How long do modern robotic joint implants typically last?",
        answer: "High-flexion cobalt-chromium and Delta ceramic joint prostheses aligned with robotic precision routinely last 20 to 25+ years."
      }
    ]
  },
  {
    id: "neurosurgery",
    slug: "neurosurgery",
    title: "Neurosurgery and Spine Surgery",
    shortDesc: "Microscopic brain tumor excision, endoscopic skull-base surgery, minimally invasive spine surgery (MISS), and deep brain stimulation.",
    badge: "Advanced Tech",
    image: "/images/neuro-spine.webp",
    overview: "Neurosurgical units in India combine intraoperative MRI (iMRI), neuronavigation suites, and high-resolution neuro-endoscopes to treat cranial pathologies and complex spinal compressions with utmost neural preservation.",
    overviewParagraphs: [
      "Flagship brain and spine institutes across Delhi NCR—including Fortis Memorial Research Institute, Medanta – The Medicity, Indraprastha Apollo, Max Saket, and Sanar International Hospitals—house modular Brain Suites integrated with 3-Tesla intraoperative MRI, Brainlab/StealthStation optical navigation, O-arm 3D spinal imaging, and real-time intraoperative neurophysiological monitoring (IONM).",
      "International patients benefit from endoscopic endonasal pituitary resections (zero external facial incisions), tubular microdiscectomy for slip disc relief, awake craniotomy for eloquent-cortex brain tumors, endovascular aneurysm coiling, and Deep Brain Stimulation (DBS) for Parkinson's disease—all at 78% to 90% cost savings compared to US and European hospitals."
    ],
    costComparison: [
      { procedure: "Minimally Invasive Microdiscectomy (Slip Disc / Sciatica)", indiaCostUsd: "$3,400 – $4,800", usEuropeCostUsd: "$28,000 – $42,000", savings: "87%" },
      { procedure: "Spinal Fusion & Instrumentation (TLIF / ACDF)", indiaCostUsd: "$5,200 – $7,500", usEuropeCostUsd: "$55,000 – $82,000", savings: "89%" },
      { procedure: "Craniotomy for Brain Tumor Resection (with Navigation)", indiaCostUsd: "$5,800 – $8,800", usEuropeCostUsd: "$75,000 – $115,000", savings: "90%" },
      { procedure: "Endoscopic Endonasal Pituitary Tumor Removal", indiaCostUsd: "$5,500 – $7,800", usEuropeCostUsd: "$60,000 – $95,000", savings: "90%" },
      { procedure: "Deep Brain Stimulation (DBS) with Neurostimulator", indiaCostUsd: "$20,000 – $26,500", usEuropeCostUsd: "$95,000 – $145,000", savings: "79%" }
    ],
    conditionsTreated: [
      "Brain Tumors (Gliomas, Meningiomas, Pituitary Adenomas)",
      "Cerebral Aneurysms & Arteriovenous Malformations (AVMs)",
      "Lumbar & Cervical Disc Herniations & Spinal Stenosis",
      "Hydrocephalus & Arachnoid Cysts",
      "Trigeminal Neuralgia & Hemifacial Spasm",
      "Pediatric Craniosynostosis & Spinal Dysraphism"
    ],
    treatmentOptions: [
      "Awake Craniotomy with Intraoperative Neuro-Monitoring",
      "Minimally Invasive Spine Surgery (Keyhole Discectomy & Decompression)",
      "Endoscopic Endonasal Pituitary Tumor Removal",
      "Deep Brain Stimulation (DBS) for Movement Disorders",
      "Endovascular Coiling & Flow Diverter Placement for Aneurysms",
      "Complex Multi-level Spinal Fusion & Deformity Correction"
    ],
    treatmentPathway: [
      { step: 1, title: "MRI Brain/Spine DICOM Assessment", description: "Review of high-resolution contrast neuro-imaging by senior neurosurgeons." },
      { step: 2, title: "Surgical Strategy & Risk Mapping", description: "Formulation of neuro-navigation parameters and neurological prognosis." },
      { step: 3, title: "Admission & Pre-Operative Mapping", description: "3D tractography, neurological baseline exam, and pre-anesthetic optimization." },
      { step: 4, title: "Microsurgical Intervention", description: "Precision resection utilizing intraoperative neuromonitoring (IONM)." },
      { step: 5, title: "Neuro-Rehab & Air Travel Clearance", description: "Inpatient neurological rehab, wound assessment, and cabin pressure safety clearance." }
    ],
    whyIndia: [
      "Equipped with 3T Intraoperative MRI and stereotactic neuronavigation suites",
      "Expertise in awake craniotomies to protect speech and motor faculties",
      "Extensive experience in minimally invasive keyhole spinal decompression",
      "Internationally recognized neuro-anesthesia and neuro-critical care units"
    ],
    recommendedStay: "12 to 20 Days depending on cranial or spinal condition",
    recoveryTimeline: "Initial recovery in 2-4 weeks; full recovery 6-12 weeks",
    hospitalIds: ["sanar-gurugram", "medanta-gurugram", "apollo-delhi", "max-saket", "fortis-fmri"],
    doctorIds: ["dr-rana-patir", "dr-sandeep-vaishya", "dr-aditya-gupta"],
    faqs: [
      {
        question: "How long after brain surgery can I fly back home?",
        answer: "Due to cabin pressure and intracranial air resorption, patients are usually evaluated between 14 to 21 days post-craniotomy with a follow-up CT scan before travel clearance is approved."
      },
      {
        question: "When can patients walk after minimally invasive spine or slip disc surgery?",
        answer: "Most patients stand and walk with mild support within 12 to 24 hours after microdiscectomy or endoscopic spinal decompression and discharge in 2 to 4 days."
      },
      {
        question: "What neurosurgical imaging files are required for a pre-travel opinion?",
        answer: "Please share contrast Brain or Spine MRI DICOM files (or clear film series) and neurology exam notes so senior neurosurgeons can verify operability and surgical approach before you travel."
      },
      {
        question: "How does intraoperative neuromonitoring (IONM) improve safety?",
        answer: "IONM continuously tracks motor and sensory nerve pathways throughout tumor excision or spinal instrumentation, alerting the surgeon immediately to protect speech, movement, and limb nerves."
      }
    ]
  },
  {
    id: "neurology",
    slug: "neurology",
    title: "Neurology",
    shortDesc: "Specialized clinical diagnosis and management for stroke, epilepsy, Parkinson's disease, neuromuscular conditions, and multiple sclerosis.",
    badge: "Medical Management",
    image: "/images/neurology-brain.webp",
    overview: "Neurology centers provide cutting-edge diagnostic electrophysiology, 24-hour video EEG telemetry, genetic testing, and individualized neurological rehabilitation programs for chronic and progressive nervous system disorders.",
    overviewParagraphs: [
      "Accredited neurology institutes across Delhi NCR coordinate 24/7 stroke thrombectomy units, long-term Video-EEG epilepsy monitoring suites, autonomic and EMG/NCV electrophysiology labs, immunomodulatory infusion centers, and inpatient robotic neuro-rehabilitation gyms under unified supervision.",
      "Patients from the Middle East, Central Asia, and Africa seek Delhi NCR neurologists for accurate second opinions on refractory epilepsy, Parkinson's medication optimization, post-stroke functional recovery, multiple sclerosis biologic protocols, and myasthenia gravis plasmapheresis—paired with export-stamped chronic medication plans for seamless continuation at home."
    ],
    costComparison: [
      { procedure: "Comprehensive Neuro Diagnostic Workup (3T MRI + EEG + EMG)", indiaCostUsd: "$450 – $850", usEuropeCostUsd: "$4,800 – $8,000", savings: "89%" },
      { procedure: "Intensive Post-Stroke Neuro-Rehabilitation (Per Week)", indiaCostUsd: "$1,200 – $1,850", usEuropeCostUsd: "$9,500 – $15,500", savings: "87%" },
      { procedure: "Plasmapheresis Autoimmune Therapy (5-Session Cycle)", indiaCostUsd: "$2,800 – $4,200", usEuropeCostUsd: "$24,000 – $38,000", savings: "88%" },
      { procedure: "24–48 Hour Video-EEG Epilepsy Telemetry Monitoring", indiaCostUsd: "$600 – $950", usEuropeCostUsd: "$5,500 – $9,000", savings: "89%" }
    ],
    conditionsTreated: [
      "Refractory Epilepsy & Seizure Syndromes",
      "Parkinson’s Disease & Atypical Parkinsonism",
      "Acute & Chronic Stroke Management",
      "Multiple Sclerosis (MS) & Neuromyelitis Optica",
      "Myasthenia Gravis & Peripheral Neuropathies",
      "Dementia & Memory Disorders"
    ],
    treatmentOptions: [
      "Long-term Video EEG Monitoring & Epilepsy Workup",
      "Specialized Botulinum Toxin Injection for Dystonia & Spasticity",
      "Immunomodulatory Therapy & Plasmapheresis",
      "Comprehensive Neuro-Rehabilitation (Physical, Speech, Occupational)",
      "Neurogenetic Testing & Precision Medical Management",
      "Programming and optimization for Deep Brain Stimulators"
    ],
    treatmentPathway: [
      { step: 1, title: "Clinical History & Video Evaluation", description: "Sharing comprehensive symptom logs, previous EEGs, and medication lists." },
      { step: 2, title: "Comprehensive Diagnostic Battery", description: "High-resolution 3T MRI, electrophysiology, and metabolic/autoimmune panels." },
      { step: 3, title: "Tailored Protocol Optimization", description: "Regimen adjustment, drug titration, or targeted interventional therapies." },
      { step: 4, title: "Functional Therapy Program", description: "Intensive multidisciplinary neuro-rehabilitation sessions." },
      { step: 5, title: "Long-term Monitoring Plan", description: "Provision of long-term prescription protocol and remote teleconsultation schedule." }
    ],
    whyIndia: [
      "Advanced neurodiagnostic facilities including video EEG and autonomic testing labs",
      "Dedicated stroke units and specialized neurological rehabilitation facilities",
      "Multidisciplinary team approach involving neurologists, neuropsychologists, and physiatrists",
      "Affordable access to specialized immunotherapies and biologics"
    ],
    recommendedStay: "7 to 14 Days for evaluation and protocol stabilization",
    recoveryTimeline: "Progressive monitoring through regular follow-up consultations",
    hospitalIds: ["sanar-gurugram", "medanta-gurugram", "apollo-delhi", "max-saket"],
    doctorIds: ["dr-rana-patir"],
    faqs: [
      {
        question: "Can I get long-term neurological medications to take home?",
        answer: "Yes, hospitals provide authorized export prescriptions and stamped customs letters allowing you to legally carry up to 3 to 6 months of verified medication."
      },
      {
        question: "How long does post-stroke inpatient neuro-rehabilitation take in India?",
        answer: "Most stroke survivors benefit from a focused 2 to 4 week intensive rehabilitation program combining physiotherapy, occupational training, swallow/speech therapy, and robotic gait exercises."
      },
      {
        question: "How quickly can MRI, EEG, and nerve conduction (NCV/EMG) tests be completed?",
        answer: "International patients normally complete their full neuro-diagnostic battery within 48 to 72 hours of arriving at a Delhi NCR hospital."
      },
      {
        question: "Are ongoing video follow-ups offered after returning to my country?",
        answer: "Yes. Nadwa Healthcare facilitates remote teleconsultations with your treating neurologist for medication adjustments and progressive rehab reviews."
      }
    ]
  },
  {
    id: "kidney-urology",
    slug: "kidney-urology",
    title: "Kidney and Urology",
    shortDesc: "Endourology, laser prostate vaporization, renal transplantation assistance, laparoscopic nephrectomy, and stone management.",
    badge: "Renal Care",
    image: "/images/kidney-urology.webp",
    overview: "India's nephrology and urology centers offer world-class hemodialysis, HoLEP laser prostate surgery, robotic renal surgeries, and legally compliant kidney transplantation for eligible international patients with related donors.",
    overviewParagraphs: [
      "Renowned urology and renal transplant chairs across Delhi NCR—at Indraprastha Apollo, Medanta – The Medicity, Max Saket, Fortis FMRI, and Sanar International Hospitals—perform scarless laser stone dusting (RIRS), 100W Holmium/Thulium Laser Enucleation of the Prostate (HoLEP/ThuLEP), da Vinci Xi robotic partial nephrectomy, and ABO-compatible or ABO-incompatible living-related kidney transplantation.",
      "High-flux hemodialysis units, HLA cross-matching immunogenetics labs, and strictly regulated Authorization Committee legal support ensure safe renal replacement pathways for overseas patients from Iraq, Oman, UAE, Yemen, Central Asia, and East/West Africa."
    ],
    costComparison: [
      { procedure: "Laser Kidney Stone Removal (RIRS / Mini-PCNL)", indiaCostUsd: "$1,800 – $2,900", usEuropeCostUsd: "$14,000 – $22,000", savings: "86%" },
      { procedure: "HoLEP / ThuLEP Laser Prostate Enucleation", indiaCostUsd: "$2,800 – $3,900", usEuropeCostUsd: "$20,000 – $32,000", savings: "86%" },
      { procedure: "Robotic Partial Nephrectomy (Kidney Tumor)", indiaCostUsd: "$6,500 – $8,500", usEuropeCostUsd: "$48,000 – $68,000", savings: "86%" },
      { procedure: "Living-Related Kidney Transplant Package", indiaCostUsd: "$13,500 – $17,500", usEuropeCostUsd: "$180,000 – $320,000", savings: "92%" },
      { procedure: "High-Flux Hemodialysis Session", indiaCostUsd: "$45 – $65", usEuropeCostUsd: "$400 – $700", savings: "89%" }
    ],
    conditionsTreated: [
      "End-Stage Renal Disease (ESRD) & Chronic Kidney Disease",
      "Benign Prostatic Hyperplasia (BPH / Enlarged Prostate)",
      "Complex Kidney, Ureteral & Bladder Calculi (Stones)",
      "Renal Cell Carcinoma & Bladder Malignancies",
      "Urethral Strictures & Pelvi-Ureteric Junction (PUJ) Obstruction",
      "Female Urinary Incontinence & Pelvic Floor Disorders"
    ],
    treatmentOptions: [
      "Robotic-Assisted Partial & Radical Nephrectomy",
      "Holmium Laser Enucleation of the Prostate (HoLEP / ThuLEP)",
      "Retrograde Intrarenal Surgery (RIRS) & Flexible Ureteroscopy",
      "Living-Related Kidney Transplantation (Subject to strict legal approval)",
      "High-Flux Hemodialysis & Peritoneal Dialysis Training",
      "Reconstructive Urethroplasty & Pyeloplasty"
    ],
    treatmentPathway: [
      { step: 1, title: "Renal Panel & Sonography Review", description: "Assessing creatinine clearance, eGFR, urine protein, and radiological films." },
      { step: 2, title: "Legal & Clinical Guidance", description: "For transplant candidates, comprehensive documentation of immediate family relationship is verified in accordance with Indian legal regulations (THOA Act)." },
      { step: 3, title: "Admission & Advanced Workup", description: "Cross-match testing, DTPA renal scans, or endoscopic planning." },
      { step: 4, title: "Intervention / Surgical Procedure", description: "Laser vaporization, stone clearance, or donor-recipient laparoscopic surgery." },
      { step: 5, title: "Immunosuppression & Discharge", description: "Post-op creatinine monitoring, immunosuppressant titration, and clearance." }
    ],
    whyIndia: [
      "Pioneering centers in laparoscopic donor nephrectomy ensuring minimal donor discomfort",
      "Advanced 100W Holmium and Thulium fiber laser systems for bloodless stone and prostate care",
      "Transparent adherence to legal transplantation frameworks for authorized related donors",
      "Extensive pediatric urology and reconstructive expertise"
    ],
    recommendedStay: "7 to 10 Days for urological procedures; 4 to 6 weeks for organ transplant candidates",
    recoveryTimeline: "3 to 5 days for laser urology; 4 to 8 weeks for complex renal surgery",
    hospitalIds: ["sanar-gurugram", "apollo-delhi", "medanta-gurugram", "fortis-fmri", "max-saket"],
    doctorIds: ["dr-rajesh-ahlawat", "dr-anant-kumar", "dr-dinesh-khullar", "dr-sanjay-gogoi"],
    faqs: [
      {
        question: "Can an international patient receive a kidney transplant in India?",
        answer: "Yes, under the Indian Transplantation of Human Organs Act (THOA), international patients may undergo kidney transplantation ONLY with a direct living related donor (parent, spouse, child, or sibling). Commercial organ donation or non-related donor transplants are strictly prohibited by law."
      },
      {
        question: "How long should a patient stay for RIRS laser kidney stone surgery or HoLEP prostate care?",
        answer: "Most patients complete pre-op ultrasound, laser surgery (1–2 days hospital stay), and post-procedure checkup within 5 to 7 days in Delhi NCR before returning home."
      },
      {
        question: "Is laparoscopic donor nephrectomy safe for the kidney donor?",
        answer: "Yes. Keyhole laparoscopic or robotic donor kidney retrieval causes minimal discomfort and allows healthy related donors to discharge within 3 to 4 days."
      },
      {
        question: "Are blood tests and HLA tissue cross-matching performed onsite?",
        answer: "Yes. Accredited partner hospital transplant immunology labs perform CDC crossmatch, HLA typing, and donor CT renal angiography rapidly onsite."
      }
    ]
  },
  {
    id: "liver-gastroenterology",
    slug: "liver-gastroenterology",
    title: "Liver and Gastroenterology",
    shortDesc: "Advanced therapeutic endoscopy, ERCP, management of liver cirrhosis, inflammatory bowel disease (IBD), and pancreatic disorders.",
    badge: "GI Excellence",
    image: "/images/liver-gastroenterology.webp",
    overview: "Comprehensive hepatology and gastroenterology institutes offer 24/7 GI bleed management, SpyGlass cholangioscopy, endoscopic ultrasound (EUS), and intensive care management for decompensated liver cirrhosis.",
    overviewParagraphs: [
      "Premier digestive sciences departments across Delhi NCR treat complex biliary obstructions, pancreatic cysts, inflammatory bowel disease (ulcerative colitis and Crohn's), achalasia cardia (via third-space POEM), chronic viral hepatitis B/C, and portal hypertension using high-definition endoscopy, SpyGlass DS II direct cholangioscopy, and Endoscopic Ultrasound (EUS).",
      "For patients requiring surgical intervention—such as gallbladder stone cholecystectomy, complex bile duct stricture reconstruction, Whipple pancreatoduodenectomy, or bariatric metabolic surgery—hepatobiliary surgeons perform minimally invasive laparoscopic and da Vinci robotic operations with minimal hospital stays."
    ],
    costComparison: [
      { procedure: "Diagnostic Upper GI Endoscopy & Colonoscopy (Sedated)", indiaCostUsd: "$280 – $480", usEuropeCostUsd: "$2,800 – $4,800", savings: "89%" },
      { procedure: "Therapeutic ERCP with Bile Duct Stone Removal / Stenting", indiaCostUsd: "$1,600 – $2,600", usEuropeCostUsd: "$14,000 – $22,000", savings: "87%" },
      { procedure: "Endoscopic Ultrasound (EUS) with FNA Biopsy", indiaCostUsd: "$650 – $950", usEuropeCostUsd: "$5,500 – $9,000", savings: "88%" },
      { procedure: "TIPS Procedure for Portal Hypertension", indiaCostUsd: "$4,500 – $6,500", usEuropeCostUsd: "$38,000 – $55,000", savings: "88%" },
      { procedure: "Laparoscopic Cholecystectomy (Gallbladder Surgery)", indiaCostUsd: "$1,800 – $2,700", usEuropeCostUsd: "$14,000 – $22,000", savings: "87%" }
    ],
    conditionsTreated: [
      "Liver Cirrhosis & Portal Hypertension",
      "Chronic Hepatitis B and C Infections",
      "Acute & Chronic Pancreatitis",
      "Ulcerative Colitis & Crohn’s Disease",
      "Biliary Strictures & Choledocholithiasis (Common Bile Duct Stones)",
      "Gastrointestinal Bleeding & Esophageal Varices"
    ],
    treatmentOptions: [
      "Therapeutic Endoscopic Retrograde Cholangiopancreatography (ERCP)",
      "SpyGlass Direct Visualization Cholangioscopy",
      "Endoscopic Ultrasound (EUS) Guided Fine Needle Biopsy & Drainage",
      "Transjugular Intrahepatic Portosystemic Shunt (TIPS)",
      "Endoscopic Mucosal Resection (EMR) for early GI lesions",
      "Comprehensive Medical Cirrhosis Reversal & Stabilization Protocol"
    ],
    treatmentPathway: [
      { step: 1, title: "Liver Panel & Scan Review", description: "Review of Fibroscan, liver function tests, viral markers, and contrast CT/MRI abdomen." },
      { step: 2, title: "Diagnostic Strategy", description: "Hepatologist formulates endoscopy or interventional radiology roadmap." },
      { step: 3, title: "Advanced Endoscopic Intervention", description: "Execution of therapeutic ERCP or stenting under monitored anesthesia care." },
      { step: 4, title: "Stabilization & Medication Review", description: "Nutritional optimization, ascites management, and liver parenchymal support." },
      { step: 5, title: "Discharge & Travel Clearance", description: "Dietary plan, travel clearance certificate, and post-travel digital consultations." }
    ],
    whyIndia: [
      "Dedicated Institute of Liver & Biliary Sciences and specialized quaternary liver institutes",
      "Third-space endoscopy and SpyGlass technologies readily available",
      "Internationally recognized hepatologists with decades of global clinical leadership",
      "Affordable specialized biologics and nutritional therapeutic protocols"
    ],
    recommendedStay: "7 to 12 Days for diagnostic and endoscopic management",
    recoveryTimeline: "Quick recovery within 2-5 days for endoscopic procedures",
    hospitalIds: ["sanar-gurugram", "medanta-gurugram", "apollo-delhi", "max-saket", "fortis-fmri"],
    doctorIds: ["dr-randhir-sud", "dr-subhash-gupta", "dr-arvinder-soin"],
    faqs: [
      {
        question: "Is therapeutic ERCP an inpatient or outpatient procedure?",
        answer: "While ERCP is minimally invasive without surgical incisions, international patients are typically observed overnight in the hospital to ensure zero post-procedure pancreatitis or bile leak."
      },
      {
        question: "Are endoscopy and colonoscopy performed under anesthesia sedation in India?",
        answer: "Yes. Painless monitored anesthesia care overseen by board-certified anesthesiologists is standard practice across all Delhi NCR partner hospitals."
      },
      {
        question: "Can hepatitis B/C, fatty liver, and compensated cirrhosis be managed without transplant?",
        answer: "Yes. Hepatologists optimize antiviral therapy, FibroScan elastography staging, variceal screening, and metabolic nutrition plans—reserving liver transplantation strictly for decompensated liver failure."
      },
      {
        question: "How fast are endoscopy and CT/MRI abdomen diagnostics scheduled upon arrival?",
        answer: "International desk scheduling typically completes blood work, triphasic CT/MRCP, and endoscopic evaluation within 24 to 48 hours of landing."
      }
    ]
  },
  {
    id: "liver-transplant",
    slug: "liver-transplant",
    title: "Liver Transplant",
    shortDesc: "World's highest-volume living-donor liver transplantation (LDLT) programs for adult and pediatric liver failure with dedicated ICU care.",
    badge: "World Leader",
    image: "/images/liver-transplant.webp",
    overview: "India is globally recognized as the foremost destination for Living Donor Liver Transplantation (LDLT). Top centers in Delhi NCR have performed thousands of successful liver transplants with success rates comparable to premier Western institutions.",
    overviewParagraphs: [
      "Delhi NCR anchors the world's highest-volume living-donor liver transplant (LDLT) centers—including Medanta – The Medicity (led by Dr. Arvinder Soin), Max Super Speciality Hospital Saket (led by Dr. Subhash Gupta), Indraprastha Apollo Hospitals, and Sanar International Hospitals—achieving recipient survival benchmarks exceeding 90–95% and meticulous donor safety.",
      "Dedicated HEPA-filtered liver transplant modular operating suites and cleanroom ICUs manage adult right-lobe LDLT, pediatric left-lateral segment transplants for biliary atresia, ABO-incompatible protocols (desensitization), and paired donor exchanges—at roughly 90% cost savings compared to US transplant centers, alongside comprehensive MOFA/embassy legal documentation guidance."
    ],
    costComparison: [
      { procedure: "Complete Adult Living Donor Liver Transplant (LDLT)", indiaCostUsd: "$28,000 – $36,000", usEuropeCostUsd: "$350,000 – $550,000", savings: "92%" },
      { procedure: "Pediatric Living Donor Liver Transplant", indiaCostUsd: "$24,000 – $32,000", usEuropeCostUsd: "$300,000 – $480,000", savings: "92%" },
      { procedure: "ABO-Incompatible Liver Transplant (with Desensitization)", indiaCostUsd: "$34,000 – $44,000", usEuropeCostUsd: "$400,000 – $600,000", savings: "91%" },
      { procedure: "Pre-Transplant Donor & Recipient Evaluation Package", indiaCostUsd: "$2,200 – $3,000", usEuropeCostUsd: "$22,000 – $35,000", savings: "90%" }
    ],
    conditionsTreated: [
      "End-Stage Liver Disease (Decompensated Cirrhosis)",
      "Hepatocellular Carcinoma (HCC) within Transplant Criteria",
      "Acute Liver Failure",
      "Biliary Atresia in Pediatric Patients",
      "Cryptogenic & Alcoholic Cirrhosis",
      "Metabolic Liver Diseases (Wilson's Disease, Glycogen Storage Diseases)"
    ],
    treatmentOptions: [
      "Living Donor Liver Transplantation (Right Lobe / Left Lobe Graft)",
      "Pediatric Living Donor Liver Transplantation",
      "ABO-Incompatible (Blood-Group Mismatch) Liver Transplantation",
      "Dual-Lobe Liver Transplantation for Complex Recipients",
      "Monitored Donor Safety Protocol with Minimally Invasive Donor Hepatectomy"
    ],
    treatmentPathway: [
      { step: 1, title: "Recipient & Donor Assessment", description: "Review of MELD score, CT volumetry, and blood grouping of both patient and living related donor." },
      { step: 2, title: "Pre-Travel Legal Documentation Guidance", description: "Assisting family in preparing certified relationship documents (embassy attestation, family tree)." },
      { step: 3, title: "In-Hospital Triple Phase Evaluation", description: "Multi-organ fitness workup of donor to ensure 100% donor safety." },
      { step: 4, title: "State Authorization Committee Clearance", description: "Formal interview and approval by the Government-constituted Transplant Authorization Committee." },
      { step: 5, title: "Transplant & Post-Op Isolation", description: "Simultaneous dual-team donor and recipient surgery, followed by HEPA-filtered cleanroom recovery." }
    ],
    whyIndia: [
      "World-record volume in Living Donor Liver Transplants with exceptional clinical outcomes",
      "Uncompromising donor safety protocol with zero compromise on donor health",
      "State-of-the-art liver transplant ICUs with dedicated HEPA laminar airflow filtration",
      "Significantly more accessible treatment package compared to Europe or the USA"
    ],
    recommendedStay: "6 to 8 Weeks for recipient; 3 to 4 weeks for living donor",
    recoveryTimeline: "Donor recovers in 3-4 weeks (liver regenerates in 6-8 weeks); recipient recovers in 8-12 weeks",
    hospitalIds: ["sanar-gurugram", "medanta-gurugram", "apollo-delhi", "max-saket"],
    doctorIds: ["dr-arvinder-soin", "dr-subhash-gupta"],
    faqs: [
      {
        question: "Who can be a liver donor for an international patient in India?",
        answer: "Under the legal framework of India's THOA Act, a liver donor must be a healthy, adult close relative (spouse, parent, adult child, or sibling) between 18 and 50 years of age with compatible anatomy, matching or compatible blood group, and healthy liver parenchyma."
      },
      {
        question: "Does the donor's liver regenerate after donation?",
        answer: "Yes, the human liver has remarkable regenerative capacity. Within 6 to 8 weeks after surgery, the remaining portion of the donor's liver regenerates back to nearly its original functional volume."
      },
      {
        question: "What documents must foreign families prepare before traveling for liver transplant?",
        answer: "Families need valid passports, M-Visa / MED-X visas, and government birth/marriage/family-tree relationship certificates attested by their Foreign Ministry and Indian Embassy for Authorization Committee review."
      },
      {
        question: "What if the patient and family donor have different blood groups?",
        answer: "Leading Delhi NCR liver centers successfully perform ABO-incompatible transplants using pre-operative plasmapheresis and immunoadsorption protocols, or arrange legal paired-donor swaps."
      }
    ]
  },
  {
    id: "ivf-fertility",
    slug: "ivf-fertility",
    title: "IVF and Fertility Treatment",
    shortDesc: "Advanced reproductive technology (ART), ICSI, pre-implantation genetic diagnosis (PGD/PGS), and personalized fertility solutions.",
    badge: "Reproductive Care",
    image: "/images/ivf-fertility.webp",
    overview: "India's fertility clinics adhere to international embryology standards with Class 10,000 clean air labs, laser-assisted hatching, and comprehensive reproductive counseling for couples seeking to build their family.",
    overviewParagraphs: [
      "Hospital-integrated reproductive medicine departments at Indraprastha Apollo, Fortis Memorial Research Institute, and Max Saket combine HEPA-filtered Class 10,000 clean-air IVF laboratories, time-lapse EmbryoScope incubators, piezoelectric ICSI micromanipulators, and next-generation sequencing (PGT-A / PGT-M) embryo screening.",
      "Foreign couples receive completely confidential, personalized fertility protocols under India's Assisted Reproductive Technology (ART) guidelines—with synchronized pre-travel ovarian stimulation options and 75% to 82% cost savings compared to US, UK, or European clinics."
    ],
    costComparison: [
      { procedure: "Complete IVF + ICSI Cycle (Including Monitoring & Medications)", indiaCostUsd: "$3,400 – $4,800", usEuropeCostUsd: "$18,000 – $26,000", savings: "81%" },
      { procedure: "Frozen Embryo Transfer (FET) Cycle", indiaCostUsd: "$1,100 – $1,600", usEuropeCostUsd: "$4,500 – $7,500", savings: "77%" },
      { procedure: "Micro-TESE / TESA + ICSI Male Factor Cycle", indiaCostUsd: "$4,200 – $5,600", usEuropeCostUsd: "$22,000 – $30,000", savings: "81%" },
      { procedure: "PGT-A Genetic Screening Package (Up to 6 Embryos)", indiaCostUsd: "$1,600 – $2,400", usEuropeCostUsd: "$6,500 – $10,000", savings: "76%" }
    ],
    conditionsTreated: [
      "Unexplained Infertility & Advanced Maternal Age",
      "Tubal Factor Obstruction or Pelvic Adhesions",
      "Severe Male Factor Infertility (Azoospermia, Oligospermia)",
      "Recurrent Implantation Failure & Recurrent Miscarriages",
      "Polycystic Ovarian Syndrome (PCOS) & Endometriosis",
      "Genetic Carrier Screening Requirements"
    ],
    treatmentOptions: [
      "In Vitro Fertilization (IVF) & Intracytoplasmic Sperm Injection (ICSI)",
      "Pre-Implantation Genetic Testing for Aneuploidies (PGT-A / PGT-M)",
      "Laser-Assisted Embryo Hatching",
      "Testicular Sperm Aspiration / Extraction (TESA / Micro-TESE)",
      "Blastocyst Culture & Vitrification Cryopreservation",
      "Hysteroscopic Correction of Uterine Septum or Polyps"
    ],
    treatmentPathway: [
      { step: 1, title: "Hormonal & Semen Profile Review", description: "Review of AMH levels, Day 2-3 FSH/LH, antral follicle count, and semen analysis." },
      { step: 2, title: "Synchronized Stimulation Schedule", description: "Pre-arrival stimulation protocol to minimize required stay in India." },
      { step: 3, title: "Follicular Monitoring & Oocyte Retrieval", description: "Ultrasound-guided egg retrieval under mild sedation and ICSI fertilization." },
      { step: 4, title: "Embryo Culture & Genetic Testing", description: "Culturing to Day 5 blastocyst stage and PGT biopsy if indicated." },
      { step: 5, title: "Embryo Transfer & Pregnancy Test", description: "Painless ultrasound-guided embryo transfer and post-transfer hormonal support." }
    ],
    whyIndia: [
      "High clinical pregnancy benchmarks through advanced embryology laboratories",
      "Use of benchtop incubators and time-lapse embryo imaging systems",
      "Comprehensive genetic testing to identify chromosomal abnormalities before transfer",
      "Compassionate, respectful, and transparent international patient support"
    ],
    recommendedStay: "18 to 22 Days for full cycle; or 10 days if initial stimulation done at home",
    recoveryTimeline: "Normal daily activities can be resumed immediately after embryo transfer",
    hospitalIds: ["apollo-delhi", "fortis-fmri", "max-saket"],
    doctorIds: ["dr-abha-majumdar", "dr-kaberi-banerjee"],
    faqs: [
      {
        question: "Can I start the hormone injections in my home country before traveling?",
        answer: "Yes, our partner fertility specialists can provide a remote ovarian stimulation protocol with your local gynecologist, allowing you to arrive in India just 2-3 days before the scheduled egg retrieval."
      },
      {
        question: "What documents are required for international married couples undergoing IVF in India?",
        answer: "Married couples must bring valid passports, Indian Medical Visas, and an official Marriage Certificate translated into English."
      },
      {
        question: "Is it safe to fly home soon after embryo transfer?",
        answer: "Yes. Clinical studies confirm commercial air travel does not reduce implantation rates; most couples rest 24–48 hours after embryo transfer before flying home."
      },
      {
        question: "Do partner clinics offer male-factor infertility procedures like Micro-TESE?",
        answer: "Yes. Senior andrologists and embryologists perform painless TESA and Micro-TESE sperm retrieval coordinated synchronously with ICSI fertilization."
      }
    ]
  },
  {
    id: "cosmetic-surgery",
    slug: "cosmetic-surgery",
    title: "Cosmetic and Plastic Surgery",
    shortDesc: "Aesthetic and reconstructive procedures including rhinoplasty, liposuction, mommy makeovers, facial contouring, and burn reconstruction.",
    badge: "Aesthetic Care",
    image: "/images/cosmetic-surgery.webp",
    overview: "Board-certified plastic surgeons in India combine art and surgical precision to deliver natural, harmonious aesthetic outcomes in internationally accredited hospital environments equipped for total patient safety.",
    overviewParagraphs: [
      "Reconstructive and aesthetic surgery divisions inside Indraprastha Apollo, Max Saket, Medanta – The Medicity, and Artemis Hospital perform complex body contouring, VASER 360 liposculpture, ultrasonic preservation septorhinoplasty, deep-plane facial rejuvenation, authentic Mentor/Motiva breast surgery, and post-burn reconstructive microsurgery.",
      "Operating strictly within JCI/NABH accredited hospitals guarantees dedicated board-certified anesthesiologists, sterile modular theaters, and full critical care backup—while private VIP inpatient wings and local serviced-suite concierge care deliver complete comfort and discretion at 70% to 85% savings."
    ],
    costComparison: [
      { procedure: "Open / Ultrasonic Septorhinoplasty (Nose Surgery)", indiaCostUsd: "$2,200 – $3,600", usEuropeCostUsd: "$10,000 – $16,500", savings: "78%" },
      { procedure: "VASER 360 Liposuction & Body Sculpting", indiaCostUsd: "$2,600 – $4,000", usEuropeCostUsd: "$12,000 – $18,500", savings: "78%" },
      { procedure: "Full Abdominoplasty (Tummy Tuck + Muscle Repair)", indiaCostUsd: "$3,200 – $4,800", usEuropeCostUsd: "$14,000 – $22,000", savings: "78%" },
      { procedure: "Breast Augmentation / Reduction (FDA Implants)", indiaCostUsd: "$3,000 – $4,500", usEuropeCostUsd: "$11,000 – $18,000", savings: "74%" },
      { procedure: "Sapphire FUE Hair Transplant (3,500–4,500 Grafts)", indiaCostUsd: "$1,300 – $2,100", usEuropeCostUsd: "$8,500 – $15,000", savings: "85%" }
    ],
    conditionsTreated: [
      "Facial Aging & Sagging Skin",
      "Nasal Asymmetry & Breathing Difficulties (Septorhinoplasty)",
      "Stubborn Body Fat Deposits Resistant to Exercise",
      "Post-Bariatric or Post-Pregnancy Abdominal Skin Laxity",
      "Breast Asymmetry, Micromastia, or Gigantomastia",
      "Post-Traumatic Scars & Burn Deformities"
    ],
    treatmentOptions: [
      "High-Definition VASER Liposuction & Body Contouring",
      "Tummy Tuck (Abdominoplasty) with Diastasis Recti Repair",
      "Open & Preservation Rhinoplasty",
      "Breast Augmentation (Implants / Fat Transfer) & Breast Reduction",
      "Full Facial Rejuvenation (Deep Plane Facelift, Blepharoplasty, Neck Lift)",
      "Hair Restoration & Direct FUE Hair Transplantation"
    ],
    treatmentPathway: [
      { step: 1, title: "Aesthetic Photos & Goal Clarification", description: "Sharing multi-angle photographs and discussing achievable expectations." },
      { step: 2, title: "Surgeon Consultation & Simulation", description: "Virtual meeting with board-certified plastic surgeon to agree on surgical approach." },
      { step: 3, title: "Pre-Operative Clearance & Surgery", description: "Comprehensive lab workup, surgical markings, and procedure in sterile hospital OT." },
      { step: 4, title: "Recovery & Compression Garments", description: "Inpatient observation, lymphatic drainage therapy, and compression fitting." },
      { step: 5, title: "Final Review & Fit-to-Fly", description: "Suture removal, post-op photography, and clearance for flight travel." }
    ],
    whyIndia: [
      "Surgeries performed inside full-service accredited hospitals with ICU backup, not standalone strip-mall clinics",
      "Board-certified plastic surgeons with international training and aesthetic fellowships",
      "Use of authentic FDA-approved cohesive gel breast implants (Mentor, Motiva)",
      "Significant privacy and discreet recuperation options"
    ],
    recommendedStay: "8 to 14 Days depending on procedures involved",
    recoveryTimeline: "Initial recovery in 1-2 weeks; full refinement over 3-6 months",
    hospitalIds: ["apollo-delhi", "max-saket", "medanta-gurugram", "artemis-gurugram"],
    doctorIds: ["dr-sunil-choudhary", "dr-lokesh-kumar"],
    faqs: [
      {
        question: "Why should cosmetic surgery be performed in a hospital rather than a clinic?",
        answer: "Performing cosmetic surgery in a multispecialty hospital guarantees immediate access to board-certified anesthesiologists, advanced monitoring, and emergency ICU facilities, maximizing patient safety."
      },
      {
        question: "How long do I need to stay in Delhi NCR after rhinoplasty or liposuction?",
        answer: "Allow 7 to 9 days after rhinoplasty for splint and stitch removal, and 10 to 14 days after tummy tuck or multi-area VASER liposuction."
      },
      {
        question: "Can I discuss my aesthetic goals with the plastic surgeon before flying?",
        answer: "Yes. You can share standard photographs securely so Nadwa Healthcare can arrange a pre-travel video evaluation and transparent surgical estimate."
      },
      {
        question: "Are authentic FDA-approved Mentor or Motiva implants used?",
        answer: "Yes. Accredited hospitals use original sealed cohesive silicone implants with serial passport cards and manufacturer warranties."
      }
    ]
  },
  {
    id: "general-surgery",
    slug: "general-surgery",
    title: "General and Laparoscopic Surgery",
    shortDesc: "Minimally invasive laparoscopic and robotic abdominal surgeries for hernias, gallstones, appendicitis, and bariatric weight loss.",
    badge: "Keyhole Surgery",
    image: "/images/general-laparoscopic-surgery.webp",
    overview: "Advanced laparoscopic and robotic surgical divisions excel in performing complex abdominal wall reconstructions, single-incision laparoscopic surgeries (SILS), and metabolic bariatric interventions with minimal scarring.",
    overviewParagraphs: [
      "Minimal-access surgical teams at Medanta – The Medicity, Indraprastha Apollo, Max Saket, and Manipal Hospital Dwarka utilize 4K ultra-high-definition laparoscopic suites and da Vinci Xi robotic consoles to resolve gallbladder stones, complex incisional hernias, chronic hiatal reflux, and severe obesity through tiny 5–10 mm keyhole ports.",
      "Shorter operating times, tension-free US-FDA approved 3D composite meshes, and fast-track post-operative analgesia enable international patients to walk within 6 hours, discharge within 24–48 hours for routine keyhole cases, and save up to 86% compared to US or European hospitals."
    ],
    costComparison: [
      { procedure: "Laparoscopic Inguinal / Umbilical Hernia Repair (with Mesh)", indiaCostUsd: "$1,900 – $2,700", usEuropeCostUsd: "$12,500 – $19,000", savings: "85%" },
      { procedure: "Laparoscopic Cholecystectomy (Gallbladder Stones)", indiaCostUsd: "$1,800 – $2,600", usEuropeCostUsd: "$13,000 – $20,000", savings: "86%" },
      { procedure: "Robotic Complex Ventral / Incisional Hernia Repair", indiaCostUsd: "$3,200 – $4,800", usEuropeCostUsd: "$24,000 – $36,000", savings: "86%" },
      { procedure: "Laparoscopic Sleeve Gastrectomy / Gastric Bypass", indiaCostUsd: "$4,800 – $6,500", usEuropeCostUsd: "$22,000 – $34,000", savings: "79%" }
    ],
    conditionsTreated: [
      "Symptomatic Gallstones & Cholecystitis",
      "Inguinal, Umbilical, Incisional & Ventral Hernias",
      "Morbid Obesity & Metabolic Syndrome (Type 2 Diabetes)",
      "Appendicitis & Peritoneal Pathologies",
      "Gastroesophageal Reflux Disease (GERD & Hiatal Hernia)",
      "Benign Thyroid Nodules & Soft Tissue Lipomas"
    ],
    treatmentOptions: [
      "Laparoscopic Cholecystectomy (Gallbladder Removal)",
      "Robotic TEP & TAPP Inguinal Hernia Repair with 3D Mesh",
      "Bariatric Surgery (Laparoscopic Sleeve Gastrectomy & Gastric Bypass)",
      "Laparoscopic Nissen Fundoplication for Severe Acid Reflux",
      "Single-Port Laparoscopic Appendectomy",
      "Robotic Abdominal Wall Reconstruction (eTEP / TAR)"
    ],
    treatmentPathway: [
      { step: 1, title: "Ultrasound & Clinical Summary", description: "Review of abdominal ultrasound, endoscopy notes, and metabolic profile." },
      { step: 2, title: "Surgical Plan & Estimate", description: "Provision of transparent package estimates covering hospital stay and surgeon fees." },
      { step: 3, title: "Laparoscopic / Robotic Procedure", description: "Keyhole surgery with minimal tissue disruption and minimal blood loss." },
      { step: 4, title: "Early Ambulation & Oral Feeding", description: "Most patients walk within 6 hours and resume liquids on the same evening." },
      { step: 5, title: "Discharge & Travel Clearance", description: "Dressings checked, stitchless wound care, and fit-to-fly certificate." }
    ],
    whyIndia: [
      "Extensive adoption of 4K ultra-high-definition laparoscopic stacks and Da Vinci surgical robots",
      "High volume of complex recurrent hernia repairs utilizing advanced synthetic and biological meshes",
      "Short hospital stays reducing overall medical travel expenses",
      "Dedicated bariatric nutritionists and follow-up coordinators"
    ],
    recommendedStay: "5 to 8 Days for routine laparoscopic surgeries; 8 to 10 days for bariatric procedures",
    recoveryTimeline: "Desk work possible within 7-10 days; heavy lifting restricted for 4 weeks",
    hospitalIds: ["medanta-gurugram", "apollo-delhi", "max-saket", "manipal-delhi"],
    doctorIds: ["dr-pradeep-chowbey"],
    faqs: [
      {
        question: "How small are the incisions in laparoscopic hernia or gallbladder surgery?",
        answer: "Laparoscopic incisions are typically between 5mm to 10mm (less than half an inch), resulting in minimal discomfort, virtually invisible scars, and rapid healing."
      },
      {
        question: "How soon after keyhole gallbladder or hernia surgery can I fly home?",
        answer: "Most patients feel comfortable traveling 5 to 7 days after routine laparoscopic cholecystectomy or inguinal hernia repair."
      },
      {
        question: "Are imported surgical meshes and bariatric staplers used?",
        answer: "Yes. Partner hospitals use authentic Ethicon (Johnson & Johnson), Medtronic, and Bard meshes and automated staplers with barcoded trace labels."
      },
      {
        question: "How long do bariatric surgery patients stay in hospital and Delhi NCR?",
        answer: "Hospital stay after laparoscopic sleeve gastrectomy or gastric bypass is 2–3 days, with a recommended total stay of 8–10 days for leak check, nutrition review, and flight clearance."
      }
    ]
  },
  {
    id: "dental-treatment",
    slug: "dental-treatment",
    title: "Dental Treatment and Maxillofacial Surgery",
    shortDesc: "Full-mouth dental rehabilitation, All-on-4 / All-on-6 dental implants, smile design, and orthognathic corrective jaw surgery.",
    badge: "Smile Care",
    image: "/images/dental-treatment.webp",
    overview: "Equipped with in-house CAD/CAM milling, 3D Cone Beam Computed Tomography (CBCT), and certified implantology systems (Nobel Biocare, Straumann), premier dental hospitals deliver same-day teeth and smile transformations.",
    overviewParagraphs: [
      "Accredited dental and maxillofacial surgery departments across Delhi NCR combine painless sedation dentistry, digital 3D intraoral optical scanners, CBCT jawbone mapping, and automated German CAD/CAM zirconia milling under strict hospital sterilization protocols.",
      "International travelers restore single missing teeth, complete All-on-4 / All-on-6 arches, severe jawbone deficiencies (via zygomatic or basal implants), and multilayered porcelain smile makeovers within a single 7 to 10 day trip—at 75% to 87% lower cost than dental clinics in Europe, the UK, USA, or the Gulf."
    ],
    costComparison: [
      { procedure: "Single Dental Implant (Straumann / Nobel Biocare) + Crown", indiaCostUsd: "$480 – $780", usEuropeCostUsd: "$2,800 – $4,800", savings: "83%" },
      { procedure: "All-on-4 Full Mouth Fixed Implants (Per Arch)", indiaCostUsd: "$3,800 – $5,600", usEuropeCostUsd: "$18,000 – $28,000", savings: "80%" },
      { procedure: "All-on-6 Zirconia Full Arch Rehabilitation (Per Arch)", indiaCostUsd: "$4,800 – $6,900", usEuropeCostUsd: "$24,000 – $36,000", savings: "80%" },
      { procedure: "Multilayer German Zirconia Crown / E-max Veneer (Per Tooth)", indiaCostUsd: "$150 – $260", usEuropeCostUsd: "$1,200 – $2,000", savings: "87%" }
    ],
    conditionsTreated: [
      "Complete or Severe Tooth Loss (Edentulism)",
      "Severe Periodontitis & Bone Resorption",
      "Skeletal Jaw Discrepancies (Prognathism, Retrognathism)",
      "Severely Discolored, Misaligned, or Fractured Teeth",
      "Impacted Wisdom Teeth & Maxillofacial Pathologies",
      "Temporomandibular Joint (TMJ) Pain Syndromes"
    ],
    treatmentOptions: [
      "All-on-4 & All-on-6 Immediate Loading Dental Implants",
      "Basal & Zygomatic Implants for Severe Bone Deficiency",
      "CAD/CAM Digital Smile Design with Porcelain Zirconia Veneers",
      "Full Mouth Digital Rehabilitation with Crowns & Bridges",
      "Orthognathic Corrective Jaw Surgery (Bimaxillary Osteotomy)",
      "Painless Laser Root Canal Treatment (Single-Sitting RCT)"
    ],
    treatmentPathway: [
      { step: 1, title: "Panoramic OPG / CBCT Scan Review", description: "Evaluation of bone height, density, and nerve canals via digital dental imaging." },
      { step: 2, title: "Virtual Smile & Implant Simulation", description: "3D treatment plan shared with exact timeline and prosthetic material choices." },
      { step: 3, title: "Surgical Phase & Temporary Fixed Bridge", description: "Painless implant placement under sedation with immediate provisional loading." },
      { step: 4, title: "Digital Impression & Lab Milling", description: "Precision CAD/CAM milling of permanent zirconia crowns." },
      { step: 5, title: "Final Delivery & Occlusal Verification", description: "Permanent fixation of prosthetic teeth, bite adjustment, and travel release." }
    ],
    whyIndia: [
      "Use of internationally renowned Swiss and Swedish implant systems (Straumann, Nobel Biocare)",
      "Equipped with modern 3D CBCT digital diagnostics and laser dentistry",
      "Cost savings of 60% to 75% compared to Western Europe, the US, and Australia",
      "Convenient combination of clinical excellence and cultural hospitality"
    ],
    recommendedStay: "7 to 10 Days for immediate loading implants or cosmetic smile makeovers",
    recoveryTimeline: "Normal diet resumes within a few days; implant osseointegration matures over 3-6 months",
    hospitalIds: ["apollo-delhi", "medanta-gurugram", "max-saket"],
    doctorIds: ["dr-anurag-ahuja"],
    faqs: [
      {
        question: "Can dental implants be placed if I have bone loss in my jaw?",
        answer: "Yes, modern techniques such as bone grafting, sinus lifts, and advanced zygomatic or basal implants allow secure tooth restoration even in cases of severe jaw bone atrophy."
      },
      {
        question: "How long do zirconia veneers or All-on-4 dental implants take in Delhi NCR?",
        answer: "Smile makeovers with zirconia crowns or veneers and immediate-loading All-on-4 protocols are typically completed in one 7 to 10 day visit."
      },
      {
        question: "Do partner clinics provide warranty documentation for Straumann and Nobel Biocare implants?",
        answer: "Yes. Patients receive sealed implant stickers, batch passports, and international manufacturer warranty documentation."
      },
      {
        question: "Can I send a panoramic dental X-ray (OPG) for a quote before booking flights?",
        answer: "Yes. Sharing your OPG X-ray lets prosthodontists map implant count, bone density, and total USD pricing before travel."
      }
    ]
  },
  {
    id: "bone-marrow-transplant",
    slug: "bone-marrow-transplant",
    title: "Bone Marrow Transplant (BMT)",
    shortDesc: "Autologous, matched sibling allogeneic, and haploidentical stem cell transplants in HEPA-filtered isolation units across Delhi NCR.",
    badge: "HEPA Isolation Units",
    image: "/images/bone-marrow-guide.webp",
    overview: "India's accredited Bone Marrow Transplant (BMT) and cellular therapy centers in Delhi NCR perform thousands of adult and pediatric stem cell transplants annually inside positive-pressure HEPA-filtered isolation suites, achieving international remission and engraftment rates at 80%–88% cost savings compared to the US and Europe.",
    overviewParagraphs: [
      "Led by internationally acclaimed transplant directors including Dr. Dharma Choudhary (Medanta – The Medicity) and Dr. Gaurav Kharya (Indraprastha Apollo Hospitals), dedicated BMT units at Medanta, Apollo Delhi, Fortis Memorial Research Institute (FMRI), Max Saket, and Sanar International Hospitals specialize in Autologous BMT, Matched Sibling Donor (MSD) Allogeneic BMT, Haploidentical (half-matched parent/child) transplants using post-transplant cyclophosphamide (PTCy), and Matched Unrelated Donor (MUD) protocols.",
      "International patients from Iraq, Yemen, UAE, Oman, Uzbekistan, Kazakhstan, and Africa receive high-resolution HLA tissue typing, rapid 24-hour multi-hospital BMT board reviews, and complimentary Hospital Medical Visa Invitation Letters (VIL) for both the patient and related donor within 24–48 hours."
    ],
    costComparison: [
      { procedure: "Autologous Bone Marrow Transplant (Package)", indiaCostUsd: "$15,000 – $18,000", usEuropeCostUsd: "$140,000 – $220,000", savings: "89%" },
      { procedure: "Allogeneic Matched Sibling Donor (MSD) BMT", indiaCostUsd: "$22,000 – $30,000", usEuropeCostUsd: "$260,000 – $400,000", savings: "90%" },
      { procedure: "Haploidentical (Half-Matched Family) BMT", indiaCostUsd: "$32,000 – $45,000", usEuropeCostUsd: "$340,000 – $520,000", savings: "90%" },
      { procedure: "Matched Unrelated Donor (MUD) BMT", indiaCostUsd: "$35,000 – $48,000", usEuropeCostUsd: "$420,000 – $700,000", savings: "91%" },
      { procedure: "High-Resolution HLA Typing & Pre-BMT Workup", indiaCostUsd: "$450 – $850", usEuropeCostUsd: "$4,000 – $7,000", savings: "88%" }
    ],
    conditionsTreated: [
      "Acute Myeloid & Lymphoblastic Leukemia (AML, ALL)",
      "Relapsed Hodgkin & Non-Hodgkin Lymphoma",
      "Multiple Myeloma & Amyloidosis",
      "Beta-Thalassemia Major & Sickle Cell Disease",
      "Severe Aplastic Anemia & Myelodysplastic Syndrome (MDS)",
      "Primary Immunodeficiency Syndromes (SCID) & Metabolic Disorders"
    ],
    treatmentOptions: [
      "Autologous Peripheral Blood Stem Cell Transplant (PBSC)",
      "Matched Sibling Donor (10/10 HLA) Allogeneic Transplant",
      "Haploidentical (50% Half-Matched) Family BMT with PTCy",
      "Matched Unrelated Donor (MUD) Stem Cell Transplant",
      "Positive-Pressure HEPA-Filtered Isolation Nursing Suites",
      "Post-Transplant Chimerism, CMV & GVHD Prophylaxis"
    ],
    treatmentPathway: [
      { step: 1, title: "High-Resolution HLA Typing & Case Review", description: "Sharing CBC, bone marrow biopsy, flow cytometry, and family HLA typing reports for 24-hour specialist evaluation." },
      { step: 2, title: "Medical & Donor Visa Invitation (VIL)", description: "Issuance of official Hospital VIL for patient and stem cell donor plus MED / MED-X embassy documentation." },
      { step: 3, title: "Pre-BMT Conditioning & Stem Cell Harvest", description: "Cardiac/pulmonary clearance, Hickman central line insertion, conditioning chemotherapy, and apheresis collection." },
      { step: 4, title: "HEPA Isolation & Stem Cell Infusion (Day 0)", description: "IV stem cell infusion inside sterile positive-pressure suite with daily blood counts until engraftment (14–28 days)." },
      { step: 5, title: "Outpatient Recovery & Travel Clearance", description: "Weeks 5–8 monitoring near the hospital for chimerism, infection screening, and fit-to-fly certification." }
    ],
    whyIndia: [
      "Over 5,000 successful pediatric and adult BMTs across Delhi NCR centers with global survival benchmarks",
      "Pioneering Haploidentical BMT protocols allowing nearly every patient to use a half-matched parent, child, or sibling donor",
      "Dedicated positive-pressure HEPA-filtered isolation wards with strict bacterial/fungal surveillance",
      "Transparent all-inclusive USD BMT packages saving 80%–90% vs US, Europe, or GCC private care"
    ],
    recommendedStay: "6 to 8 Weeks in India (3–4 weeks inpatient isolation + 3–4 weeks outpatient follow-up)",
    recoveryTimeline: "Neutrophil engraftment in 14–28 days; full immune reconstitution in 3–6 months",
    hospitalIds: ["medanta-gurugram", "apollo-delhi", "fortis-fmri", "max-saket", "sanar-gurugram"],
    doctorIds: ["dr-dharma-choudhary", "dr-gaurav-kharya", "dr-vinod-raina", "dr-ashok-vaid"],
    faqs: [
      {
        question: "How much does a Bone Marrow Transplant cost in India in USD?",
        answer: "An Autologous Bone Marrow Transplant typically costs $15,000–$18,000, a Matched Sibling Allogeneic BMT costs $22,000–$30,000, and a Haploidentical (half-matched family) BMT ranges from $32,000 to $45,000 in Delhi NCR including 30–45 days of HEPA-isolated hospital care."
      },
      {
        question: "What if we do not have a 100% matched sibling donor?",
        answer: "Delhi NCR centers specialize in Haploidentical (50% half-matched) Bone Marrow Transplants using a parent, child, or half-matched sibling with advanced PTCy protocols, achieving strong engraftment outcomes without waiting months for an international registry donor."
      },
      {
        question: "How long do international BMT patients need to stay in Delhi NCR?",
        answer: "Plan for 6 to 8 weeks total in Delhi NCR: roughly 1 week for pre-BMT evaluation and donor harvesting, 3 to 4 weeks inside the sterile HEPA-filtered isolation ward until engraftment, and 2 to 3 weeks in nearby outpatient housing for post-discharge blood monitoring."
      },
      {
        question: "What visa does the patient and stem cell donor need to travel to India?",
        answer: "The patient travels on an Indian Medical Visa (MED) and the related stem cell donor/caregiver travels on a Medical Attendant Visa (MED-X). Nadwa Healthcare arranges official Hospital Visa Invitation Letters (VIL) for both within 24–48 hours free of charge."
      },
      {
        question: "What are the BMT success rates in India for thalassemia, aplastic anemia, and leukemia?",
        answer: "At top JCI/NABH-accredited Delhi NCR centers, matched sibling BMT achieves 85%–92% cure rates for pediatric thalassemia major, 80%–90% for severe aplastic anemia, and 65%–82% long-term remission for acute leukemia treated in remission."
      }
    ]
  }
];

export const getTreatmentBySlug = (slug: string): TreatmentItem | undefined => {
  return treatmentsData.find((t) => t.slug === slug);
};
