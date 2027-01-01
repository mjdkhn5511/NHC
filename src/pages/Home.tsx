import React, { useState, useEffect, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SEOHead } from "../components/SEOHead";
import { HeroSection } from "../components/HeroSection";
import { WhyChooseSection } from "../components/WhyChooseSection";
import { TreatmentCard } from "../components/TreatmentCard";
import { HospitalCard } from "../components/HospitalCard";
import { DoctorCard } from "../components/DoctorCard";
import { DeferredSection } from "../components/DeferredSection";
import { treatmentsData } from "../data/treatmentsData";
import { hospitalsData } from "../data/hospitalsData";
import { doctorsData } from "../data/doctorsData";
import { servicesJourneyData } from "../data/servicesData";
import { patientStoriesData } from "../data/patientStoriesData";
import { useLanguage } from "../context/LanguageContext";
import { getLocalizedServiceStep, getLocalizedPatientStory, getLocalizedHospitalName, SPECIALTY_TRANSLATIONS } from "../utils/localizedData";

// Lazy-load below-the-fold heavy sections to minimize initial mobile JS execution and FCP/LCP
const MedicalVisaSection = lazy(() => import("../components/MedicalVisaSection").then(m => ({ default: m.MedicalVisaSection })));
const HomeBlogsSpotlight = lazy(() => import("../components/HomeBlogsSpotlight").then(m => ({ default: m.HomeBlogsSpotlight })));
const HomeSeoOverview = lazy(() => import("../components/HomeSeoOverview").then(m => ({ default: m.HomeSeoOverview })));
const EnquiryForm = lazy(() => import("../components/EnquiryForm").then(m => ({ default: m.EnquiryForm })));
const FAQAccordion = lazy(() => import("../components/FAQAccordion").then(m => ({ default: m.FAQAccordion })));

interface HomeProps {
  onOpenConsultation: (preselectedTreatment?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenConsultation }) => {
  const { currentLang, t, localizeUrl, isRTL } = useLanguage();
  const [treatmentFilter, setTreatmentFilter] = useState<string>("all");
  const [carouselIndex, setCarouselIndex] = useState<number>(0);
  const [visibleCards, setVisibleCards] = useState<number>(3);
  const [isCarouselPaused, setIsCarouselPaused] = useState<boolean>(false);
  const [docCarouselIndex, setDocCarouselIndex] = useState<number>(0);
  const [visibleDoctorCards, setVisibleDoctorCards] = useState<number>(4);
  const [isDocCarouselPaused, setIsDocCarouselPaused] = useState<boolean>(false);

  const filteredTreatments = treatmentFilter === "all"
    ? treatmentsData
    : treatmentsData.filter((t) => t.id === treatmentFilter || t.badge.toLowerCase().includes(treatmentFilter));

  const maxCarouselIndex = Math.max(0, filteredTreatments.length - visibleCards);
  const safeCarouselIndex = Math.min(carouselIndex, maxCarouselIndex);
  const canSlideTreatments = filteredTreatments.length > visibleCards;

  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCards(3);
        setVisibleDoctorCards(4);
      } else if (window.innerWidth >= 768) {
        setVisibleCards(2);
        setVisibleDoctorCards(2);
      } else if (window.innerWidth >= 640) {
        setVisibleCards(1);
        setVisibleDoctorCards(2);
      } else {
        setVisibleCards(1);
        setVisibleDoctorCards(1);
      }
    };
    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);
    return () => window.removeEventListener("resize", updateVisibleCards);
  }, []);

  useEffect(() => {
    setCarouselIndex(0);
  }, [treatmentFilter]);

  useEffect(() => {
    if (!canSlideTreatments || isCarouselPaused) return;
    const timer = window.setInterval(() => {
      setCarouselIndex((prev) => (prev >= maxCarouselIndex ? 0 : prev + 1));
    }, 3500);
    return () => window.clearInterval(timer);
  }, [canSlideTreatments, isCarouselPaused, maxCarouselIndex]);

  const slideOffsetPercent = (safeCarouselIndex * 100) / visibleCards;

  const featuredHospitals = hospitalsData.filter((h) => h.featured).slice(0, 3);
  const featuredDoctors = [
    doctorsData.find((d) => d.id === "dr-naresh-trehan"),
    doctorsData.find((d) => d.id === "dr-ashok-rajgopal"),
    doctorsData.find((d) => d.id === "dr-arvinder-soin"),
    doctorsData.find((d) => d.id === "dr-subhash-gupta"),
    doctorsData.find((d) => d.id === "dr-ashok-seth"),
    doctorsData.find((d) => d.id === "dr-aditya-gupta"),
    doctorsData.find((d) => d.id === "dr-rana-patir"),
    doctorsData.find((d) => d.id === "dr-vinod-raina")
  ].filter(Boolean) as typeof doctorsData;

  const maxDocCarouselIndex = Math.max(0, featuredDoctors.length - visibleDoctorCards);
  const safeDocCarouselIndex = Math.min(docCarouselIndex, maxDocCarouselIndex);
  const canSlideDoctors = featuredDoctors.length > visibleDoctorCards;

  useEffect(() => {
    if (!canSlideDoctors || isDocCarouselPaused) return;
    const timer = window.setInterval(() => {
      setDocCarouselIndex((prev) => (prev >= maxDocCarouselIndex ? 0 : prev + 1));
    }, 3500);
    return () => window.clearInterval(timer);
  }, [canSlideDoctors, isDocCarouselPaused, maxDocCarouselIndex]);

  const docSlideOffsetPercent = (safeDocCarouselIndex * 100) / visibleDoctorCards;

  return (
    <main className="bg-white w-full max-w-full min-w-0">
      <SEOHead
        title="Nadwa Healthcare | Medical Tourism & Top Doctors in India"
        description="Connect with JCI & NABH accredited hospitals and top specialist doctors in Delhi NCR via Nadwa Healthcare. Free medical opinion & visa assistance."
        canonicalUrl={currentLang === "en" ? "https://www.nadwahealthcare.com/" : `https://www.nadwahealthcare.com/${currentLang}`}
      />

      {/* 1. Hero Section matching reference image layout */}
      <HeroSection onOpenConsultation={() => onOpenConsultation()} />

      {/* 1.5 Mobile-only Consultation Form directly below Hero */}
      <section className="lg:hidden py-8 px-4 sm:px-6 bg-gradient-to-b from-slate-50 to-teal-50/40 border-b border-slate-200/80">
        <div className="max-w-[360px] mx-auto">
          <div className="text-center mb-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {t("homeEnquiry.title", "Get Your Free")}{" "}
              <span className="text-teal-700">{t("homeEnquiry.titleHighlight", "Hospital & Treatment Estimate")}</span>
            </h2>
          </div>
          <DeferredSection minHeightClass="min-h-[430px]" rootMargin="150px 0px">
            <Suspense fallback={<div className="h-[430px] rounded-3xl bg-[#ebf9f6] border border-[#bae8dc] animate-pulse" />}>
              <EnquiryForm />
            </Suspense>
          </DeferredSection>
        </div>
      </section>

      {/* 3. Why Choose NadwaHealthcare Section */}
      <WhyChooseSection onConsult={() => onOpenConsultation()} />

      {/* 4. Treatments Showcase Grid (Reference Card Style) */}
      <section className="py-8 sm:py-12 bg-white relative content-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-center">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-700 mb-2 border border-teal-200">
                {t("homeTreatments.badge", "World-Class Clinical Specialties")}
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                {t("homeTreatments.title", "Explore Premier")}{" "}
                <span className="text-teal-700">{t("homeTreatments.titleHighlight", "Medical Treatments")}</span>
              </h2>
            </div>
          </div>

          {/* Treatment Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            <button
              onClick={() => setTreatmentFilter("all")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                treatmentFilter === "all"
                  ? "bg-[#08221E] text-teal-300 shadow-md"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              {t("homeTreatments.filterAll", "All Specialties")}
            </button>
            <button
              onClick={() => setTreatmentFilter("cardiology")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                treatmentFilter === "cardiology"
                  ? "bg-[#08221E] text-teal-300 shadow-md"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              {t("homeTreatments.filterCardio", "Cardiology & Heart")}
            </button>
            <button
              onClick={() => setTreatmentFilter("cancer-treatment")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                treatmentFilter === "cancer-treatment"
                  ? "bg-[#08221E] text-teal-300 shadow-md"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              {t("homeTreatments.filterCancer", "Cancer & Oncology")}
            </button>
            <button
              onClick={() => setTreatmentFilter("orthopedics")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                treatmentFilter === "orthopedics"
                  ? "bg-[#08221E] text-teal-300 shadow-md"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              {t("homeTreatments.filterOrtho", "Orthopedics & Joint")}
            </button>
            <button
              onClick={() => setTreatmentFilter("neurosurgery")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                treatmentFilter === "neurosurgery"
                  ? "bg-[#08221E] text-teal-300 shadow-md"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              {t("homeTreatments.filterNeuro", "Neuro & Spine")}
            </button>
            <button
              onClick={() => setTreatmentFilter("liver-transplant")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                treatmentFilter === "liver-transplant"
                  ? "bg-[#08221E] text-teal-300 shadow-md"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              {t("homeTreatments.filterLiver", "Liver & Gastro")}
            </button>
          </div>

          {/* Auto-Sliding Treatments Carousel */}
          <div
            className="relative"
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
            onFocus={() => setIsCarouselPaused(true)}
            onBlur={() => setIsCarouselPaused(false)}
            onTouchStart={() => setIsCarouselPaused(true)}
            onTouchEnd={() => setIsCarouselPaused(false)}
            aria-roledescription="carousel"
            aria-label={t("homeTreatments.titleHighlight", "Medical Treatments")}
          >
            <div className="overflow-hidden -mx-3 sm:-mx-4 py-2">
              <div
                className="flex items-stretch transition-transform duration-500 ease-out will-change-transform"
                style={{
                  transform: `translateX(${isRTL ? slideOffsetPercent : -slideOffsetPercent}%)`
                }}
              >
                {filteredTreatments.map((treatment) => (
                  <div
                    key={treatment.id}
                    className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-3 sm:px-4"
                  >
                    <TreatmentCard
                      treatment={treatment}
                      onConsult={(title) => onOpenConsultation(title)}
                      hideDescription
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Dots */}
            {canSlideTreatments && (
              <div className="mt-6 flex items-center justify-center">
                <div className="flex items-center gap-2" role="tablist" aria-label="Treatment carousel slides">
                  {Array.from({ length: maxCarouselIndex + 1 }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={safeCarouselIndex === idx}
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => setCarouselIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        safeCarouselIndex === idx
                          ? "w-7 bg-teal-700"
                          : "w-2.5 bg-slate-300 hover:bg-teal-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Centered CTA Just Below Cards */}
          <div className="mt-8 text-center">
            <Link
              to={localizeUrl("/treatments")}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-sm sm:text-base tracking-wide shadow-xl shadow-teal-700/25 hover:shadow-teal-700/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>{t("homeTreatments.exploreAllBtn", "Explore All 12 Medical Specialties")}</span>
              <ArrowRight className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* 4.5 Dedicated Free Medical Visa for India Section */}
      <DeferredSection minHeightClass="min-h-[380px]">
        <Suspense fallback={<div className="min-h-[380px] w-full bg-slate-50/40" />}>
          <MedicalVisaSection onOpenConsultation={() => onOpenConsultation("Medical Visa Assistance")} />
        </Suspense>
      </DeferredSection>

      {/* 5. Delhi NCR Hospital Directory Spotlight */}
      <section className="py-8 sm:py-12 bg-slate-50/70 border-y border-slate-200/80 content-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-8 gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-100 text-teal-800 mb-2 border border-teal-200">
                {t("homeHospitals.badge", "Accredited Hospital Network")}
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                {t("homeHospitals.title", "Premier Hospitals in")}{" "}
                <span className="text-teal-700">{t("homeHospitals.titleHighlight", "Delhi NCR")}</span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
                {t("homeHospitals.desc", "JCI and NABH accredited quaternary medical centers in New Delhi, Gurugram, Noida, and Faridabad with dedicated international lounges.")}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredHospitals.map((hospital) => (
              <HospitalCard
                key={hospital.id}
                hospital={hospital}
                onRequestAssistance={(name) => onOpenConsultation(`Assistance for ${name}`)}
              />
            ))}
          </div>

          {/* Centered CTAs Just Below Cards */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={localizeUrl("/hospitals")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-xl shadow-teal-700/25 hover:shadow-teal-700/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>{t("homeHospitals.exploreAllBtn", "Explore All Delhi NCR Hospitals")}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
            <Link
              to={localizeUrl("/blog/top-nabh-jci-accredited-hospitals-delhi-ncr")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-slate-50 hover:bg-teal-50 border border-slate-300 hover:border-teal-300 text-slate-800 hover:text-teal-900 font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              <span>Compare Top NABH & JCI Accredited Hospitals in Delhi NCR</span>
              <ArrowRight className={`w-4 h-4 text-teal-700 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Medical Specialists Spotlight */}
      <section className="py-8 sm:py-12 bg-white content-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-700 mb-2 border border-teal-200">
                {t("homeDoctors.badge", "Renowned Medical Leaders")}
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                {t("homeDoctors.title", "Consult with")}{" "}
                <span className="text-teal-700">{t("homeDoctors.titleHighlight", "Leading Specialists")}</span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-xl">
                {t("homeDoctors.desc", "Surgeons with international fellowships, national honors (Padma awards), and decades of clinical mastery.")}
              </p>
            </div>
          </div>

          {/* Auto-Sliding Doctors Carousel */}
          <div
            className="relative"
            onMouseEnter={() => setIsDocCarouselPaused(true)}
            onMouseLeave={() => setIsDocCarouselPaused(false)}
            onFocus={() => setIsDocCarouselPaused(true)}
            onBlur={() => setIsDocCarouselPaused(false)}
            onTouchStart={() => setIsDocCarouselPaused(true)}
            onTouchEnd={() => setIsDocCarouselPaused(false)}
            aria-roledescription="carousel"
            aria-label={t("homeDoctors.titleHighlight", "Leading Specialists")}
          >
            <div className="overflow-hidden -mx-2.5 sm:-mx-3 py-2">
              <div
                className="flex items-stretch transition-transform duration-500 ease-out will-change-transform"
                style={{
                  transform: `translateX(${isRTL ? docSlideOffsetPercent : -docSlideOffsetPercent}%)`
                }}
              >
                {featuredDoctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className="w-full sm:w-1/2 lg:w-1/4 shrink-0 px-2.5 sm:px-3"
                  >
                    <DoctorCard
                      doctor={doctor}
                      onRequestConsultation={(name) => onOpenConsultation(`Consultation with ${name}`)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {canSlideDoctors && (
              <div className="mt-5 flex items-center justify-center">
                <div className="flex items-center gap-2" role="tablist" aria-label="Doctor carousel slides">
                  {Array.from({ length: maxDocCarouselIndex + 1 }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={safeDocCarouselIndex === idx}
                      aria-label={`Go to doctor slide ${idx + 1}`}
                      onClick={() => setDocCarouselIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        safeDocCarouselIndex === idx
                          ? "w-7 bg-teal-700"
                          : "w-2.5 bg-slate-300 hover:bg-teal-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Centered CTA Just Below Cards */}
          <div className="mt-8 text-center">
            <Link
              to={localizeUrl("/doctors")}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-sm sm:text-base tracking-wide shadow-xl shadow-teal-700/25 hover:shadow-teal-700/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>{t("homeDoctors.consultAllBtn", "Consult Leading Specialist Doctors")}</span>
              <ArrowRight className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Patient Journey Timeline Preview */}
      <section className="py-8 sm:py-12 bg-[#08221E] text-white relative overflow-hidden bg-dark-dots content-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 mb-3">
              {t("homeJourney.badge", "11-Step Structured Framework")}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              {t("homeJourney.title", "Your Seamless")}{" "}
              <span className="text-teal-400">{t("homeJourney.titleHighlight", "Treatment Journey")}</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-300">
              {t("homeJourney.desc", "From your first diagnostic upload to post-discharge recovery at home, NHC coordinates every milestone.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesJourneyData.slice(0, 4).map((rawStep) => {
              const step = getLocalizedServiceStep(rawStep, currentLang);
              return (
                <div
                  key={step.step}
                  className="bg-[#0b2d26] border border-teal-800/80 rounded-3xl p-6 relative flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-2xl bg-teal-700 text-white font-black flex items-center justify-center text-sm mb-4">
                      0{step.step}
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{step.shortDesc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-teal-900 text-[10px] uppercase font-bold text-teal-400 tracking-wider">
                    {step.providerType}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to={localizeUrl("/services")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-lg shadow-teal-700/25 transition-all"
            >
              <span>{t("homeJourney.exploreAllBtn", "Explore the Complete 11-Step Process")}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Verified Patient Experience Cases */}
      <section className="py-8 sm:py-12 bg-white content-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-700 mb-2 border border-teal-200">
                {t("homeStories.badge", "Ethical & Verified Case Records")}
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                {t("homeStories.title", "International")}{" "}
                <span className="text-teal-700">{t("homeStories.titleHighlight", "Patient Experiences")}</span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-xl">
                {t("homeStories.desc", "Documented case summaries illustrating treatment pathways, duration of stay, and rehabilitation without exaggerated claims.")}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {patientStoriesData.slice(0, 2).map((rawStory) => {
              const story = getLocalizedPatientStory(rawStory, currentLang);
              const category = SPECIALTY_TRANSLATIONS[story.treatmentCategory]?.[currentLang] || story.treatmentCategory;
              return (
                <div
                  key={story.id}
                  className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/90 hover:border-teal-400 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                        <span>{story.countryFlag}</span>
                        <span>{story.country}</span>
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 bg-teal-100/60 px-2.5 py-0.5 rounded-full">
                        {category}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                      {story.summaryTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                      "{story.patientNarrative}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
                    <span className="font-semibold text-slate-800">
                      {t("patientStoriesPage.hospitalLabel", "Hospital:")} {getLocalizedHospitalName(story.hospitalName.split(",")[0], currentLang)}
                    </span>
                    <span className="text-teal-900 font-bold bg-teal-50 border border-teal-200/60 px-2 py-0.5 rounded">
                      {t("patientStoriesPage.stayLabel", "Stay:")} {story.lengthOfStay}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Centered CTA Just Below Cards */}
          <div className="mt-8 text-center">
            <Link
              to={localizeUrl("/patient-stories")}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-sm sm:text-base tracking-wide shadow-xl shadow-teal-700/25 hover:shadow-teal-700/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>{t("homeStories.viewAllBtn", "View All Patient Case Studies")}</span>
              <ArrowRight className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8.5 Medical Travel Guides & Blogs Spotlight */}
      <DeferredSection minHeightClass="min-h-[560px]">
        <Suspense fallback={<div className="min-h-[560px] w-full bg-white border-t border-slate-100" />}>
          <HomeBlogsSpotlight onOpenConsultation={onOpenConsultation} />
        </Suspense>
      </DeferredSection>

      {/* 8.8 Comprehensive Medical Tourism SEO Knowledge Base & FAQs */}
      <DeferredSection minHeightClass="min-h-[640px]">
        <Suspense fallback={<div className="min-h-[640px] w-full bg-slate-50/80 border-t border-slate-200" />}>
          <HomeSeoOverview />
        </Suspense>
      </DeferredSection>

      {/* 10. Frequently Asked Questions Preview */}
      <section className="py-8 sm:py-12 bg-white border-t border-slate-100 content-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-700 mb-2">
              {t("homeFaqs.badge", "Common Questions")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t("homeFaqs.title", "Frequently Asked")}{" "}
              <span className="text-teal-700">{t("homeFaqs.titleHighlight", "Questions")}</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              {t("homeFaqs.desc", "Clear, honest answers about medical travel, costs, and visa processes in India.")}
            </p>
          </div>

          <DeferredSection minHeightClass="min-h-[256px]">
            <Suspense fallback={<div className="h-64 rounded-2xl bg-slate-50 animate-pulse" />}>
              <FAQAccordion limit={5} showSearch={false} />
            </Suspense>
          </DeferredSection>

          <div className="mt-8 text-center">
            <Link
              to={localizeUrl("/faqs")}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-teal-700 hover:text-teal-800 transition-colors"
            >
              <span>{t("homeFaqs.viewAll", "View All Frequently Asked Questions")}</span>
              <ArrowUpRight className={`w-4 h-4 ${isRTL ? "rotate-90" : ""}`} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
