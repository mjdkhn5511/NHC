import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { AppointmentCardForm } from "./AppointmentCardForm";

export interface QuickConsultationFormProps {
  relatedType?: "home" | "doctor" | "treatment" | "hospital" | "general";
  pageContextName?: string;
  customDefaultMessage?: string;
  formTitle?: string;
  formSubtitle?: string;
  onSuccess?: (ticketId: string) => void;
  className?: string;
}

function getContextMessage(relatedType: string, pageContextName: string | undefined, lang: string): string {
  const name = pageContextName || "";
  if (relatedType === "doctor" && name) {
    return lang === "ar"
      ? `طلب استشارة مع ${name}`
      : lang === "fr"
      ? `Demande de consultation avec ${name}`
      : lang === "ru"
      ? `Запрос на консультацию с врачом ${name}`
      : `Appointment request with ${name}`;
  }
  if (relatedType === "treatment" && name) {
    return `Appointment request for ${name}`;
  }
  if (relatedType === "hospital" && name) {
    return `Appointment request at ${name}`;
  }
  return "General medical consultation request";
}

export const QuickConsultationForm: React.FC<QuickConsultationFormProps> = ({
  relatedType = "home",
  pageContextName,
  customDefaultMessage,
  formTitle,
  formSubtitle,
  onSuccess,
  className = "",
}) => {
  const { currentLang } = useLanguage();

  const treatmentCategory =
    relatedType === "doctor"
      ? `Doctor: ${pageContextName || "Specialist"}`
      : relatedType === "treatment"
      ? `Treatment: ${pageContextName || "General"}`
      : relatedType === "hospital"
      ? `Hospital: ${pageContextName || "Network Hospital"}`
      : "General Medical Travel Inquiry";

  const defaultMsg = customDefaultMessage || getContextMessage(relatedType, pageContextName, currentLang);

  return (
    <AppointmentCardForm
      treatmentContext={treatmentCategory}
      defaultMessage={defaultMsg}
      formTitle={formTitle}
      formSubtitle={formSubtitle}
      onSuccess={onSuccess}
      className={className}
    />
  );
};
