import React, { useId, useState } from "react";
import { AlertCircle, CheckCircle2, MessageSquare, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { getWhatsAppUrl } from "../config/siteConfig";
import { submitPatientInquiry } from "../services/inquiryService";
import { trackWhatsAppClick } from "../utils/analytics";

export interface AppointmentCardFormProps {
  /** Silent context stored with lead in Supabase / WhatsApp handoff */
  treatmentContext?: string;
  /** Default note stored in lead message payload */
  defaultMessage?: string;
  /** Optional custom heading (defaults to "Book an Appointment Now") */
  formTitle?: string;
  /** Optional custom subtitle (defaults to "Consult Top Indian Specialists") */
  formSubtitle?: string;
  /** Optional callback after successful submission */
  onSuccess?: (ticketId: string) => void;
  /** Optional close button handler when rendered inside modal */
  onClose?: () => void;
  className?: string;
}

const POPULAR_COUNTRIES = [
  "United Arab Emirates",
  "Saudi Arabia",
  "Oman",
  "Kuwait",
  "Qatar",
  "Bahrain",
  "Uzbekistan",
  "Kazakhstan",
  "Russia",
  "Kenya",
  "Nigeria",
  "Tanzania",
  "Ethiopia",
  "Somalia",
  "Sudan",
  "Bangladesh",
  "Afghanistan",
  "Nepal",
  "United Kingdom",
  "United States",
  "Canada",
  "France",
  "Mauritius",
  "Ghana",
  "Uganda",
];

export const AppointmentCardForm: React.FC<AppointmentCardFormProps> = ({
  treatmentContext = "General Medical Consultation",
  defaultMessage = "",
  formTitle,
  formSubtitle,
  onSuccess,
  onClose,
  className = "",
}) => {
  const { currentLang, isRTL, t } = useLanguage();
  const countriesListId = useId();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{ ticketId: string } | null>(null);

  const headingText = formTitle || t("blogDetails.quickFormTitle", "Book an Appointment Now");
  const subheadingText = formSubtitle || t("blogDetails.quickFormSubtitle", "Consult Top Indian Specialists");

  const validate = (): string | null => {
    if (!fullName.trim() || fullName.trim().length < 2) {
      return currentLang === "ar"
        ? "يرجى إدخال اسمك الكامل"
        : currentLang === "fr"
        ? "Veuillez entrer votre nom complet"
        : currentLang === "ru"
        ? "Пожалуйста, введите ваше полное имя"
        : "Please enter your full name";
    }
    if (!phone.trim() || phone.trim().length < 5) {
      return currentLang === "ar"
        ? "يرجى إدخال رقم هاتف أو واتساب صحيح"
        : currentLang === "fr"
        ? "Veuillez entrer un numéro de téléphone ou WhatsApp valide"
        : currentLang === "ru"
        ? "Пожалуйста, укажите действующий номер телефона или WhatsApp"
        : "Please enter a valid Phone / WhatsApp number";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return currentLang === "ar"
        ? "يرجى إدخال بريد إلكتروني صحيح"
        : currentLang === "fr"
        ? "Veuillez entrer une adresse e-mail valide"
        : currentLang === "ru"
        ? "Пожалуйста, введите корректный адрес электронной почты"
        : "Please enter a valid email address";
    }
    if (!country.trim()) {
      return currentLang === "ar"
        ? "يرجى تحديد دولتك"
        : currentLang === "fr"
        ? "Veuillez indiquer votre pays"
        : currentLang === "ru"
        ? "Пожалуйста, укажите вашу страну"
        : "Please enter your country";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const validationError = validate();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const res = await submitPatientInquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        callingCode: "",
        phone: phone.trim(),
        country: country.trim(),
        treatment: treatmentContext,
        preferredCity: "Delhi NCR (Any Premier Hospital)",
        message: defaultMessage || `Appointment request (${treatmentContext})`,
      });

      if (res.success) {
        setSuccessData({ ticketId: res.ticketId });
        if (onSuccess) onSuccess(res.ticketId);
      } else {
        setErrorMessage(res.error || "Unable to submit right now. Please contact us on WhatsApp.");
      }
    } catch {
      setErrorMessage("Network error. Please try again or reach us directly on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppFollowUp = () => {
    trackWhatsAppClick(typeof window !== "undefined" ? window.location.pathname : "/");
    const msg =
      currentLang === "ar"
        ? `مرحباً ندوة للرعاية الصحية، تم إرسال طلب الاستشارة رقم ${successData?.ticketId || ""}.\nالاسم: ${fullName}\nالهاتف: ${phone}\nالبريد الإلكتروني: ${email}\nالدولة: ${country}\nالموضوع: ${treatmentContext}`
        : currentLang === "fr"
        ? `Bonjour Nadwa Healthcare, voici ma demande ${successData?.ticketId || ""}.\nNom : ${fullName}\nTéléphone : ${phone}\nE-mail : ${email}\nPays : ${country}\nSujet : ${treatmentContext}`
        : currentLang === "ru"
        ? `Здравствуйте, Nadwa Healthcare! Номер заявки: ${successData?.ticketId || ""}.\nИмя: ${fullName}\nТелефон: ${phone}\nEmail: ${email}\nСтрана: ${country}\nЗапрос: ${treatmentContext}`
        : `Hello Nadwa Healthcare, I submitted appointment request #${successData?.ticketId || ""}.\nName: ${fullName}\nPhone/WhatsApp: ${phone}\nEmail: ${email}\nCountry: ${country}\nTopic: ${treatmentContext}`;

    window.open(getWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const resetForm = () => {
    setSuccessData(null);
    setFullName("");
    setPhone("");
    setEmail("");
    setCountry("");
    setErrorMessage(null);
  };

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className={`relative bg-[#ebf9f6] rounded-3xl p-6 sm:p-7 border border-[#bae8dc] shadow-[0_8px_28px_-6px_rgba(13,148,136,0.14)] ${className}`}
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment form"
          className={`absolute top-4 ${isRTL ? "left-4" : "right-4"} p-1.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-teal-100/70 transition-colors cursor-pointer`}
        >
          <X className="w-5 h-5" />
        </button>
      )}

      <div className="text-center mb-5 px-2">
        <h3 className="font-extrabold text-xl sm:text-[22px] text-[#055245] tracking-tight leading-snug">
          {headingText}
        </h3>
        <p className="font-bold text-sm sm:text-[15px] text-slate-900 mt-1">
          {subheadingText}
        </p>
      </div>

      {successData ? (
        <div className="bg-white rounded-2xl p-5 border border-emerald-200 text-center space-y-3 shadow-xs">
          <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
          <h4 className="font-bold text-slate-900 text-base">
            {t("blogDetails.formSuccessTitle", "Inquiry Received Successfully!")}
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t("blogDetails.formSuccessDesc", "Our senior international coordinator will contact you shortly via WhatsApp or Email.")}
          </p>
          <div className="py-2 px-3 rounded-xl bg-[#ebf9f6] border border-[#bae8dc] text-xs font-extrabold text-[#055245] tracking-wider inline-block">
            Ref: {successData.ticketId}
          </div>

          <div className="pt-2 space-y-2">
            <button
              type="button"
              onClick={handleWhatsAppFollowUp}
              className="w-full py-3 px-4 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white font-bold text-sm shadow-md shadow-emerald-900/15 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>
                {currentLang === "ar"
                  ? "تواصل الآن عبر واتساب"
                  : currentLang === "fr"
                  ? "Contacter sur WhatsApp"
                  : currentLang === "ru"
                  ? "Быстрая связь в WhatsApp"
                  : "Fast-Track on WhatsApp"}
              </span>
            </button>
            <div className="flex items-center justify-center gap-4 pt-1">
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-slate-600 hover:text-[#055245] underline cursor-pointer"
              >
                {currentLang === "ar"
                  ? "إرسال طلب آخر"
                  : currentLang === "fr"
                  ? "Nouvelle demande"
                  : currentLang === "ru"
                  ? "Отправить еще раз"
                  : "Submit another"}
              </button>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline cursor-pointer"
                >
                  {currentLang === "ar" ? "إغلاق" : currentLang === "fr" ? "Fermer" : currentLang === "ru" ? "Закрыть" : "Done"}
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <input
            type="text"
            name="website_nhc_hp"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          {errorMessage && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <input
            type="text"
            name="fullName"
            autoComplete="name"
            required
            aria-label={t("blogDetails.namePlaceholder", "Enter Full Name")}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder={t("blogDetails.namePlaceholder", "Enter Full Name")}
            className="w-full px-4 py-3 text-sm bg-white border border-slate-300/90 rounded-xl text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700 transition-all"
          />

          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            aria-label={t("blogDetails.phonePlaceholder", "Enter Phone / WhatsApp")}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder={t("blogDetails.phonePlaceholder", "Enter Phone / WhatsApp")}
            className="w-full px-4 py-3 text-sm bg-white border border-slate-300/90 rounded-xl text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700 transition-all"
          />

          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            aria-label={t("blogDetails.emailPlaceholder", "Enter Email Address")}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder={t("blogDetails.emailPlaceholder", "Enter Email Address")}
            className="w-full px-4 py-3 text-sm bg-white border border-slate-300/90 rounded-xl text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700 transition-all"
          />

          <input
            type="text"
            name="country"
            autoComplete="country-name"
            list={countriesListId}
            required
            aria-label={t("blogDetails.countryPlaceholder", "Enter Your Country")}
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder={t("blogDetails.countryPlaceholder", "Enter Your Country")}
            className="w-full px-4 py-3 text-sm bg-white border border-slate-300/90 rounded-xl text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700 transition-all"
          />
          <datalist id={countriesListId}>
            {POPULAR_COUNTRIES.map((cty) => (
              <option key={cty} value={cty} />
            ))}
          </datalist>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-1 py-3.5 px-5 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white font-extrabold text-sm sm:text-[15px] shadow-md shadow-emerald-900/20 transition-all active:scale-[0.98] disabled:opacity-70 cursor-pointer"
          >
            {isSubmitting
              ? currentLang === "ar"
                ? "جاري الإرسال..."
                : currentLang === "fr"
                ? "Envoi en cours..."
                : currentLang === "ru"
                ? "Отправка..."
                : "Submitting..."
              : t("blogDetails.bookBtn", "Book Your Appointment")}
          </button>

          <div className="text-xs text-slate-700 text-center pt-1 font-medium">
            🔒 {t("blogDetails.formPrivacy", "100% Confidential • Free Doctor Opinion")}
          </div>
        </form>
      )}
    </div>
  );
};
