import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { homeBlogsSummary } from "../data/homeBlogsSummary";
import { Image } from "./Image";
import { useLanguage } from "../context/LanguageContext";

interface HomeBlogsSpotlightProps {
  onOpenConsultation: (topic: string) => void;
}

export const HomeBlogsSpotlight: React.FC<HomeBlogsSpotlightProps> = ({ onOpenConsultation }) => {
  const { t, localizeUrl, isRTL } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-100 content-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 mb-2 border border-teal-200">
              <BookOpen className="w-3.5 h-3.5 text-teal-700" />
              <span>{t("homeBlogs.badge", "International Medical Travel Guides")}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("homeBlogs.title", "Latest Clinical &")}{" "}
              <span className="text-teal-700">{t("homeBlogs.titleHighlight", "Treatment Cost Guides")}</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-xl">
              {t("homeBlogs.desc", "Expert-reviewed surgery costs, recovery protocols, and medical visa guidance for patients from UAE, Saudi Arabia, Oman, Uzbekistan, and worldwide.")}
            </p>
          </div>
          <Link
            to={localizeUrl("/blog")}
            className="inline-flex items-center gap-1 text-sm font-bold text-teal-700 hover:text-teal-800 transition-colors"
          >
            <span>{t("homeBlogs.viewAll", "Explore All 12 Medical Guides")}</span>
            <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {homeBlogsSummary.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-xl hover:border-teal-400 transition-all duration-300 flex flex-col overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100 aspect-[16/9]">
                <Image
                  src={blog.coverImage}
                  alt={blog.h1Title}
                  width={600}
                  height={338}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 aspect-[16/9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-teal-700 text-white shadow-xs">
                    {blog.category}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 text-white text-[11px] font-medium">
                  {blog.readingTime} • {blog.publishDate}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-2 leading-snug">
                    <Link to={localizeUrl(`/blog/${blog.slug}`)}>
                      {blog.h1Title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-700 line-clamp-2 leading-relaxed">
                    {blog.summary}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={localizeUrl(`/blog/${blog.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-800"
                  >
                    <span>{t("homeBlogs.readGuide", "Read Guide")}</span>
                    <ArrowRight className={`w-3.5 h-3.5 group-hover:translate-x-1 transition-transform ${isRTL ? "rotate-180" : ""}`} />
                  </Link>
                  <button
                    onClick={() => onOpenConsultation(blog.h1Title)}
                    className="text-[11px] font-bold text-slate-700 hover:text-teal-800 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-full cursor-pointer transition-colors"
                  >
                    {t("homeBlogs.costQuote", "Cost Quote")}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeBlogsSpotlight;
