import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  variant?: "dark" | "light";
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, variant = "dark" }) => {
  const { t, localizeUrl, isRTL } = useLanguage();
  const isLight = variant === "light";

  return (
    <nav aria-label="Breadcrumb" className={`py-3 text-xs md:text-sm ${isLight ? "text-slate-600" : "text-slate-300"} w-full max-w-full overflow-hidden`}>
      <ol className="flex items-center flex-wrap gap-1.5 min-w-0">
        <li className="shrink-0">
          <Link
            to={localizeUrl("/")}
            className={`flex items-center gap-1 transition-colors font-medium ${isLight ? "text-slate-600 hover:text-teal-700" : "text-slate-300 hover:text-teal-300"}`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>{t("common.home", "Home")}</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <li className="shrink-0">
                <ChevronRight className={`w-3.5 h-3.5 ${isLight ? "text-slate-500" : "text-slate-400"} ${isRTL ? "rotate-180" : ""}`} aria-hidden="true" />
              </li>
              <li className="min-w-0 max-w-full">
                {isLast || !item.href ? (
                  <span className={`font-semibold break-words ${isLight ? "text-slate-900" : "text-white"}`} aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={localizeUrl(item.href)}
                    className={`transition-colors font-medium break-words ${isLight ? "text-slate-600 hover:text-teal-700" : "text-slate-300 hover:text-teal-300"}`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};
