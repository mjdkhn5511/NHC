import React from "react";
import { AppointmentCardForm } from "./AppointmentCardForm";

export interface EnquiryFormProps {
  preselectedTreatment?: string;
  onSuccessClose?: () => void;
  compact?: boolean;
  className?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  preselectedTreatment,
  onSuccessClose,
  className = "",
}) => {
  const treatmentTopic = preselectedTreatment || "General Medical Consultation";

  return (
    <AppointmentCardForm
      treatmentContext={treatmentTopic}
      defaultMessage={
        preselectedTreatment
          ? `Appointment inquiry regarding ${preselectedTreatment}`
          : "Appointment inquiry from website form"
      }
      onClose={onSuccessClose}
      className={className}
    />
  );
};
