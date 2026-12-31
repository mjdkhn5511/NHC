import React from "react";
import { 
  HeartHandshake, 
  Hospital, 
  FileSpreadsheet, 
  FileCheck, 
  Compass, 
  Languages, 
  Users, 
  ShieldCheck 
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export const WhyChooseSection: React.FC<{ onConsult: () => void }> = ({ onConsult }) => {
  const { t } = useLanguage();

  const reasons = [
    {
      icon: HeartHandshake,
      title: t("whyChoose.r1Title", "Personalized Treatment Coordination")
    },
    {
      icon: Hospital,
      title: t("whyChoose.r2Title", "Premier Hospital & Doctor Selection")
    },
    {
      icon: FileSpreadsheet,
      title: t("whyChoose.r3Title", "Medical Report Coordination")
    },
    {
      icon: FileCheck,
      title: t("whyChoose.r4Title", "Transparent Treatment Estimates")
    },
    {
      icon: Compass,
      title: t("whyChoose.r5Title", "Travel & Accommodation Guidance")
    },
    {
      icon: ShieldCheck,
      title: t("whyChoose.r6Title", "Medical Visa Documentation Support")
    },
    {
      icon: Languages,
      title: t("whyChoose.r7Title", "Language & Translation Assistance")
    },
    {
      icon: Users,
      title: t("whyChoose.r8Title", "End-to-End Bedside Accompaniment")
    }
  ];

  return (
    <section className="py-8 sm:py-10 bg-slate-50/70 relative overflow-hidden bg-medical-dots content-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-100 text-teal-800 mb-2 border border-teal-200">
            {t("whyChoose.badge", "Why Choose Us")}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t("whyChoose.title", "Why Choose")}{" "}
            <span className="text-teal-700">{t("whyChoose.titleHighlight", "NadwaHealthcare")}</span>?
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {t("whyChoose.subtitle", "We provide structured, compassionate, and ethically grounded medical travel assistance. We bridge international patients with India's premier clinicians while ensuring transparent support at every milestone.")}
          </p>
        </div>

        {/* Compact 8-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {reasons.map((r, index) => {
            const Icon = r.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 hover:border-teal-400 shadow-sm hover:shadow-md hover:shadow-teal-900/5 transition-all duration-200 flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-teal-50 text-teal-800 border border-teal-200/80 group-hover:bg-teal-700 group-hover:text-white transition-all duration-200 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-800 transition-colors leading-snug">
                  {r.title}
                </h3>
              </div>
            );
          })}
        </div>

        {/* CTA Just Below the Cards */}
        <div className="mt-6 text-center">
          <button
            onClick={onConsult}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-sm sm:text-base tracking-wide shadow-lg shadow-teal-700/25 hover:shadow-teal-700/40 transition-all duration-200 transform hover:-translate-y-0.5"
          >
            <span>{t("whyChoose.ctaButton", "Get Free Assistance from NHC")}</span>
            <HeartHandshake className="w-5 h-5" />
          </button>
        </div>

        {/* Ethical Transparency Box */}
        <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-white border border-teal-100 shadow-sm max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold text-slate-900">
              {t("whyChoose.pledgeTitle", "Our Ethical Patient Pledge")}
            </h4>
            <p className="text-xs text-slate-700 max-w-xl">
              {t("whyChoose.pledgeDesc", "NHC adheres to responsible medical travel ethics: we never promise guaranteed clinical outcomes, guaranteed visas, or unrealistic fee reductions. All clinical choices remain strictly between you and your licensed surgeon.")}
            </p>
          </div>
          <button
            onClick={onConsult}
            className="px-5 py-2.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs shadow-md shadow-teal-700/20 shrink-0 transition-colors cursor-pointer"
          >
            {t("whyChoose.speakAdvisor", "Speak with an Advisor")}
          </button>
        </div>
      </div>
    </section>
  );
};
