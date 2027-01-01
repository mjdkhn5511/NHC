import React from "react";
import { Link } from "react-router-dom";
import { Award, Building } from "lucide-react";
import type { DoctorItem } from "../data/doctorsData";
import { useLanguage } from "../context/LanguageContext";
import { getLocalizedDoctor, getLocalizedHospitalName } from "../utils/localizedData";
import { Image } from "./Image";

interface DoctorCardProps {
  doctor: DoctorItem;
  onRequestConsultation: (doctorName: string) => void;
  priority?: boolean;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onRequestConsultation, priority = false }) => {
  const { currentLang, t, localizeUrl } = useLanguage();
  const localizedDoctor = getLocalizedDoctor(doctor, currentLang);
  const hospitalLabel = getLocalizedHospitalName(doctor.hospitalName, currentLang);

  return (
    <article className="group h-full bg-white rounded-2xl border border-slate-200/90 hover:border-teal-400/70 shadow-sm hover:shadow-lg hover:shadow-teal-900/5 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Doctor Photo with Single Specialty Badge */}
      <div className="relative h-60 w-full overflow-hidden bg-slate-100 aspect-[5/6]">
        <Image
          src={doctor.image}
          alt={doctor.name}
          width={400}
          height={480}
          priority={priority}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 aspect-[5/6]"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-teal-700 text-white shadow-sm line-clamp-1 max-w-[calc(100%-1.5rem)]">
          {localizedDoctor.specialty}
        </span>
      </div>

      {/* Compact Doctor Info */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <Link to={localizeUrl(`/doctors/${doctor.slug}`)}>
            <h3 className="text-base font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-1">
              {doctor.name}
            </h3>
          </Link>

          <p className="text-xs text-slate-500 line-clamp-1">
            {doctor.qualifications}
          </p>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-800 pt-0.5">
            <Award className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            <span className="truncate">{localizedDoctor.experienceFormatted}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-medium text-teal-800">
            <Building className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            <span className="truncate">{hospitalLabel}, {localizedDoctor.city}</span>
          </div>
        </div>

        {/* Action Row: Read more.. & Book */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2.5">
          <Link
            to={localizeUrl(`/doctors/${doctor.slug}`)}
            className="flex-1 text-center py-2.5 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
          >
            {t("common.readMore", "Read more..")}
          </Link>
          <button
            type="button"
            onClick={() => onRequestConsultation(doctor.name)}
            className="flex-1 text-center py-2.5 px-3 rounded-xl bg-white border border-teal-700 hover:bg-teal-50 text-teal-800 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            {t("common.book", "Book")}
          </button>
        </div>
      </div>
    </article>
  );
};
