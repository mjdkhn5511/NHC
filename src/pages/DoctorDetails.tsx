import React from "react";
import { useParams, Link } from "react-router-dom";
import { 
  Building, 
  Award, 
  Briefcase, 
  ArrowLeft, 
  MessageSquare, 
  Calendar, 
  ShieldCheck,
  HelpCircle
} from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { Breadcrumb } from "../components/Breadcrumb";
import { QuickConsultationForm } from "../components/QuickConsultationForm";
import { getDoctorBySlug, doctorsData, type DoctorHighlight, type DoctorFAQ } from "../data/doctorsData";
import { getWhatsAppUrl } from "../config/siteConfig";
import { useLanguage } from "../context/LanguageContext";
import {
  getLocalizedDoctor,
  getBilingualDoctorName,
  getBilingualHospitalName,
  getLocalizedDoctorSeoMeta
} from "../utils/localizedData";
import { buildPhysicianSchema } from "../utils/schemaHelpers";

interface DoctorDetailsProps {
  onOpenConsultation: (doctorName?: string) => void;
}

export const DoctorDetails: React.FC<DoctorDetailsProps> = ({ onOpenConsultation }) => {
  const { currentLang, t, localizeUrl, isRTL } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const doctor = getDoctorBySlug(slug || "");

  if (!doctor) {
    return (
      <div className="py-24 text-center max-w-xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-slate-900">
          {currentLang === "ar" ? "لم يتم العثور على ملف الطبيب" : currentLang === "fr" ? "Profil de médecin introuvable" : currentLang === "ru" ? "Профиль врача не найден" : "Doctor Profile Not Found"}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {currentLang === "ar" ? "تعذر العثور على بيانات هذا الطبيب." : currentLang === "fr" ? "Le dossier médical demandé est introuvable." : currentLang === "ru" ? "Запрошенная запись о враче не найдена." : "The requested doctor record could not be found."}
        </p>
        <Link
          to={localizeUrl("/doctors")}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs"
        >
          <ArrowLeft className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
          {t("doctorsPage.badge", "Doctor Directory")}
        </Link>
      </div>
    );
  }

  const localizedDoctor = getLocalizedDoctor(doctor, currentLang);
  const otherDoctors = doctorsData.filter((d) => d.id !== doctor.id).slice(0, 3);

  const hospShort = doctor.hospitalName.split("–")[0].trim();

  const doctorCustomTitles: Record<string, string> = {
    "dr-ashok-rajgopal": "Dr. Ashok Rajgopal OPD Fees (2026) | Medanta Appointment",
    "dr-naresh-trehan": "Dr. Naresh Trehan OPD Fees (2026) | Medanta Appointment",
    "dr-ashok-seth": "Dr. Ashok Seth OPD Fees (2026) | Fortis Escorts Booking",
    "dr-arvinder-soin": "Dr. Arvinder Soin OPD Fees (2026) | Medanta Liver",
    "dr-subhash-gupta": "Dr. Subhash Gupta OPD Fees (2026) | Max Saket Booking",
    "dr-aditya-gupta": "Dr. Aditya Gupta OPD Fees (2026) | Artemis Neuro Booking",
    "dr-rana-patir": "Dr. Rana Patir: Spine & Neuro Appointment | Fortis FMRI",
    "dr-anant-kumar": "Dr. Anant Kumar: Kidney Transplant & Max Hospital Saket",
    "dr-rajesh-ahlawat": "Dr. Rajesh Ahlawat: Kidney & Urology | Medanta Gurugram",
    "dr-vinod-raina": "Dr. Vinod Raina: Oncology & Cancer OPD | Fortis FMRI",
    "dr-ashok-vaid": "Dr. Ashok Vaid: Cancer Care & Medanta Gurugram OPD",
    "dr-harit-chaturvedi": "Dr. Harit Chaturvedi: Cancer Surgery | Max Saket Delhi",
    "dr-sks-marya": "Dr. S. K. S. Marya: Knee & Hip Joint | Max Hospital Saket",
    "dr-subhash-jangid": "Dr. Subhash Jangid: Knee Replacement | Fortis FMRI OPD",
    "dr-gaurav-kharya": "Dr. Gaurav Kharya: Bone Marrow Transplant | Apollo Delhi",
    "dr-dharma-choudhary": "Dr. Dharma Choudhary: BMT & Stem Cell | BLK-Max Delhi"
  };

  const doctorCustomDescriptions: Record<string, string> = {
    "dr-ashok-rajgopal": "Dr. Ashok Rajgopal consultation fee at Medanta Gurugram (₹2,000–₹3,000 / $25–$40). Knee replacement cost ($3k–$4.2k) & priority WhatsApp booking.",
    "dr-naresh-trehan": "Dr. Naresh Trehan consultation fee at Medanta Gurugram (₹2,500–₹3,500 / $30–$45). Bypass (CABG) cost ($4.2k–$6.8k) & priority WhatsApp booking.",
    "dr-ashok-seth": "Dr. Ashok Seth consultation fee at Fortis Escorts Delhi (₹2,500–₹3,500 / $30–$45). Angioplasty, TAVR costs & priority WhatsApp appointment.",
    "dr-subhash-gupta": "Dr. Subhash Gupta consultation fee at Max Saket Delhi (₹2,000–₹3,000 / $25–$40). Living donor liver transplant cost & WhatsApp appointment.",
    "dr-aditya-gupta": "Dr. Aditya Gupta consultation fee at Artemis Gurugram (₹2,000–₹3,000 / $25–$40). CyberKnife, DBS & brain tumor opinion via WhatsApp.",
    "dr-arvinder-soin": "Dr. Arvinder Singh Soin (Medanta Gurugram) liver transplant specialist: est. OPD fee ₹2,000–₹3,000 ($25–$40), LDLT costs & WhatsApp booking."
  };

  const defaultTitle = `${doctor.name}: Appointment, OPD Fees & ${hospShort}`.length <= 58
    ? `${doctor.name}: Appointment, OPD Fees & ${hospShort}`
    : `${doctor.name} Appointment & Fees | ${hospShort}`.slice(0, 58);

  let seoTitle = doctorCustomTitles[doctor.slug] || defaultTitle;
  let seoDesc = doctorCustomDescriptions[doctor.slug] || `Book direct consultation with ${doctor.name} at ${hospShort}. Check OPD fees, surgery cost estimates, verified reviews & free medical opinion via Nadwa.`;

  const localizedDoctorSeo = currentLang !== "en"
    ? getLocalizedDoctorSeoMeta(doctor, currentLang, localizedDoctor.designation, localizedDoctor.specialty)
    : null;

  if (localizedDoctorSeo) {
    seoTitle = localizedDoctorSeo.title;
    seoDesc = localizedDoctorSeo.description;
  }

  const displayDoctorHeading = getBilingualDoctorName(doctor.name, currentLang);
  const displayHospitalHeading = getBilingualHospitalName(doctor.hospitalName, currentLang);

  const localizedCanonicalUrl = currentLang === "en"
    ? `https://www.nadwahealthcare.com/doctors/${doctor.slug}`
    : `https://www.nadwahealthcare.com/${currentLang}/doctors/${doctor.slug}`;

  const doctorSchema = buildPhysicianSchema({
    name: doctor.name,
    jobTitle: localizedDoctor.designation,
    medicalSpecialty: localizedDoctor.specialty,
    description: seoDesc,
    url: localizedCanonicalUrl,
    image: doctor.image,
    hospitalName: doctor.hospitalName,
    hospitalSlug: doctor.hospitalSlug,
    city: doctor.city,
    awards: doctor.awardsAndAchievements,
    faqs: localizedDoctor.faqs,
  });

  return (
    <div className="bg-white min-h-screen w-full max-w-full min-w-0">
      <SEOHead
        title={seoTitle}
        exactTitle={currentLang === "en" && Boolean(doctorCustomTitles[doctor.slug])}
        description={seoDesc}
        canonicalUrl={localizedCanonicalUrl}
        schemaData={doctorSchema}
        ogImage={doctor.image.startsWith("http") ? doctor.image : `https://www.nadwahealthcare.com${doctor.image}`}
      />

      {/* Header Banner */}
      <section className="bg-[#08221E] text-white py-10 lg:py-14 bg-dark-dots border-b border-teal-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: t("nav.doctors", "Doctors"), href: "/doctors" },
              { label: displayDoctorHeading }
            ]}
          />

          <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="min-w-0 flex-1">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-700 hover:bg-teal-800 text-white inline-block mb-2">
                {localizedDoctor.specialty}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight break-words">
                {displayDoctorHeading}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-teal-300 font-medium">
                {localizedDoctor.designation}
              </p>
              <p className="mt-1 text-xs text-slate-300 flex items-center gap-2">
                <Building className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{displayHospitalHeading} ({localizedDoctor.city})</span>
              </p>
              {localizedDoctorSeo && (
                <p className="mt-3 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-3xl">
                  {localizedDoctorSeo.openingSummary}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenConsultation(`Consultation with ${doctor.name}`)}
                className="px-6 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-teal-700/25 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{t("doctorDetails.consultDoctor", "Consult Specialist")}</span>
              </button>

              <a
                href={getWhatsAppUrl(`Hello NHC, I would like to consult ${doctor.name} regarding my medical condition.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                {t("footer.whatsappDesk", "WhatsApp Desk")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Body */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left 2 Cols: Doctor Details */}
            <div className="lg:col-span-2 space-y-10">
              {/* Doctor Summary Card */}
              <div className="flex flex-col sm:flex-row gap-6 p-6 rounded-3xl bg-slate-50 border border-slate-200">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  width={160}
                  height={160}
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  style={{ aspectRatio: "1 / 1" }}
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl object-cover object-top border-2 border-white shadow-md shrink-0 mx-auto sm:mx-0 aspect-square"
                />
                <div className="space-y-3 flex-1 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 bg-teal-100/70 px-3 py-1 rounded-full">
                      <Briefcase className="w-3.5 h-3.5" />
                      {localizedDoctor.experienceFormatted}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {t("common.renownedLeader", "Verified Specialist")}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider block">
                      {currentLang === "ar" ? "المؤهلات العلمية" : currentLang === "fr" ? "Diplômes et titres" : currentLang === "ru" ? "Образование и квалификация" : "Academic Credentials"}
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                      {doctor.qualifications}
                    </p>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider block">
                      {t("doctorDetails.hospitalAffiliation", "Hospital Affiliation")}
                    </span>
                    <Link
                      to={localizeUrl(`/hospitals/${doctor.hospitalSlug}`)}
                      className="text-xs sm:text-sm font-semibold text-teal-700 hover:underline"
                    >
                      {displayHospitalHeading} →
                    </Link>
                  </div>

                  {doctor.opdFeeInr && doctor.opdFeeUsd && (
                    <div className="mt-2 p-3.5 rounded-2xl bg-teal-50/80 border border-teal-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-start">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800 block">
                          {currentLang === "ar" ? "رسوم الاستشارة التقديرية (OPD)" : currentLang === "fr" ? "Tarif de consultation indicatif (OPD)" : currentLang === "ru" ? "Ориентировочная стоимость консультации" : "OPD Consultation Fee (Est.)"}
                        </span>
                        <div className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                          {doctor.opdFeeInr}{" "}
                          <span className="text-xs font-semibold text-teal-800">({doctor.opdFeeUsd})</span>
                        </div>
                        {doctor.consultationSummary && (
                          <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                            {doctor.consultationSummary}
                          </p>
                        )}
                      </div>
                      <a
                        href={getWhatsAppUrl(`Hello NHC, I would like to confirm OPD fees and book an appointment with ${doctor.name} at ${hospShort}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs whitespace-nowrap inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                        <span>{currentLang === "ar" ? "تأكيد الرسوم والحجز" : currentLang === "fr" ? "Confirmer & Réserver" : currentLang === "ru" ? "Уточнить и записаться" : "Confirm Fee & Book"}</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Key Clinical Highlights (Cards 01, 02, 03 matching reference) */}
              {localizedDoctor.highlights && localizedDoctor.highlights.length > 0 && (
                <div className="content-auto">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {localizedDoctor.highlights.map((item: DoctorHighlight, idx: number) => (
                      <div
                        key={idx}
                        className="relative p-5 rounded-2xl border border-slate-200/90 bg-white hover:border-teal-500/60 transition-all shadow-xs flex flex-col justify-between group"
                      >
                        <div className="flex items-center justify-end mb-3">
                          <span className="text-xs font-black text-teal-900 bg-teal-50 border border-teal-200/80 px-2.5 py-0.5 rounded-full tracking-wider">
                            {item.number}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Biography */}
              <div className="content-auto">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-4">
                  {t("doctorDetails.overviewTitle", "Professional Background & Bio")}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {localizedDoctor.bio}
                </p>
              </div>

              {/* Specialization and Expertise */}
              <div className="content-auto">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
                  {currentLang === "ar"
                    ? "التخصص والخبرة السريرية"
                    : currentLang === "fr"
                    ? "Spécialisation et expertise clinique"
                    : currentLang === "ru"
                    ? "Специализация и клинический опыт"
                    : "Specialization And Expertise"}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {doctor.expertise.map((exp, i) => (
                    <div
                      key={i}
                      className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all border ${
                        i === 0
                          ? "bg-teal-700 text-white border-teal-700 shadow-sm"
                          : "bg-white text-slate-800 border-slate-200 hover:border-teal-400 hover:bg-teal-50/30"
                      }`}
                    >
                      {exp}
                    </div>
                  ))}
                </div>
              </div>

              {/* Awards and Recognitions */}
              {doctor.awardsAndAchievements?.length > 0 && (
                <div className="content-auto">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-500" />
                    {t("doctorDetails.awardsTitle", "Honors, Awards & Key Achievements")}
                  </h3>
                  <ul className="space-y-2.5">
                    {doctor.awardsAndAchievements.map((award, i) => (
                      <li
                        key={i}
                        className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-200/60 flex items-start gap-3 text-xs sm:text-sm text-amber-950"
                      >
                        <span className="text-amber-500 font-bold">★</span>
                        <span>{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Professional Memberships */}
              {doctor.memberships?.length > 0 && (
                <div className="content-auto">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">
                    {t("doctorDetails.membershipsTitle", "Professional Societies & Fellowships")}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {doctor.memberships.map((mem, i) => (
                      <span
                        key={i}
                        className="px-3.5 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-slate-700 border border-slate-200"
                      >
                        {mem}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Doctor Specific FAQs */}
              {localizedDoctor.faqs && localizedDoctor.faqs.length > 0 && (
                <div className="content-auto pt-6 border-t border-slate-200">
                  <div className="flex items-center gap-2 mb-5">
                    <HelpCircle className="w-5 h-5 text-teal-600 shrink-0" />
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                      {currentLang === "ar"
                        ? `الأسئلة الشائعة حول الاستشارة والجراحة مع ${doctor.name}`
                        : currentLang === "fr"
                        ? `Questions fréquentes sur les consultations et chirurgies avec le ${doctor.name}`
                        : currentLang === "ru"
                        ? `Часто задаваемые вопросы о приеме и операциях у доктора ${doctor.name}`
                        : `Frequently Asked Questions: Consultation & Surgeries with ${doctor.name}`}
                    </h3>
                  </div>
                  <div className="space-y-3.5">
                    {localizedDoctor.faqs.map((faq: DoctorFAQ, i: number) => (
                      <div key={i} className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/90 shadow-2xs">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-2 flex items-start gap-2">
                          <span className="text-teal-700 font-extrabold shrink-0">Q{i + 1}.</span>
                          <span>{faq.question}</span>
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Sticky Consultation Box */}
            <div className="space-y-6">
              <div className="sticky top-24 space-y-4">
                <QuickConsultationForm
                  relatedType="doctor"
                  pageContextName={doctor.name}
                />

                <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm space-y-2.5 text-xs text-slate-700">
                  <div className="flex items-center justify-between">
                    <span>{t("doctorsPage.specialtyLabel", "Specialty:")}</span>
                    <strong className="text-slate-800">{localizedDoctor.specialty}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{t("doctorDetails.hospitalAffiliation", "Hospital:")}</span>
                    <strong className="text-slate-800">{doctor.hospitalName.split("–")[0]}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>{currentLang === "ar" ? "مدة المراجعة:" : currentLang === "fr" ? "Délai d'examen :" : currentLang === "ru" ? "Срок ответа :" : "Review Turnaround:"}</span>
                    <strong className="text-emerald-700 font-bold">
                      {currentLang === "ar" ? "24 - 48 ساعة" : currentLang === "fr" ? "24 - 48 Heures" : currentLang === "ru" ? "24 - 48 часов" : "24 - 48 Hours"}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Other Specialists */}
          <div className="mt-16 pt-12 border-t border-slate-200 content-auto">
            <h3 className="text-xl font-bold text-slate-900 mb-6">
              {t("doctorDetails.otherTitle", "Other Renowned Specialists in India")}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherDoctors.map((d) => {
                const locD = getLocalizedDoctor(d, currentLang);
                return (
                  <div key={d.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-teal-400 transition-colors">
                    <span className="text-[10px] font-bold text-teal-600 uppercase tracking-wider">{locD.specialty}</span>
                    <Link to={localizeUrl(`/doctors/${d.slug}`)} className="block text-sm font-bold text-slate-900 hover:text-teal-600 mt-1">
                      {d.name}
                    </Link>
                    <p className="text-xs text-slate-600 line-clamp-1 mt-1">{d.hospitalName}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};