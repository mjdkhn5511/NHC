import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { doctorsData } from '../data/doctorsData.ts';
import { hospitalsData } from '../data/hospitalsData.ts';
import { treatmentsData } from '../data/treatmentsData.ts';
import { blogsData } from '../data/blogsData.ts';
import { servicesJourneyData, scopeBreakdown } from '../data/servicesData.ts';
import { patientStoriesData } from '../data/patientStoriesData.ts';
import { faqsData } from '../data/faqsData.ts';
import { HOME_SEO_OVERVIEW, TREATMENTS_SEO_OVERVIEW, SERVICES_SEO_GUIDE, HOSPITALS_SEO_GUIDE, DOCTORS_SEO_GUIDE, CONTACT_SEO_GUIDE, type SeoOverviewData } from '../data/seoContentData.ts';
import {
  getLocalizedTreatment,
  getLocalizedDoctor,
  getLocalizedHospital,
  getLocalizedHospitalName,
  getLocalizedServiceStep,
  getLocalizedPatientStory,
  getLocalizedFAQ,
  getBilingualDoctorName,
  getBilingualHospitalName,
  getLocalizedDoctorSeoMeta,
  getLocalizedHospitalSeoMeta
} from '../utils/localizedData.ts';
import { getLocalizedBlog } from '../utils/localizedBlogData.ts';
import { buildPhysicianSchema, getHospitalPostalMeta } from '../utils/schemaHelpers.ts';

interface PageMetadata {
  route: string; // e.g. "/doctors/dr-anant-kumar" or "/ar/hospitals"
  title: string;
  exactTitle?: boolean;
  description: string;
  canonicalUrl: string;
  ogImage?: string;
  ogType?: string;
  schema?: object;
  lang?: 'en' | 'ar' | 'fr' | 'ru';
  dir?: 'ltr' | 'rtl';
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderSeoGuideHtml(data: SeoOverviewData): string {
  return `
  <section class="py-12 bg-slate-50 border-t border-slate-200">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-6">
        <span class="px-3 py-1 rounded-full text-xs font-bold bg-teal-100 text-teal-800">${escapeHtml(data.badge)}</span>
        <h2 class="text-2xl font-extrabold text-slate-900 mt-3">${escapeHtml(data.h2Title)}</h2>
      </div>
      <div class="space-y-4 bg-white rounded-2xl p-6 border border-slate-200 text-sm text-slate-700 leading-relaxed">
        ${data.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
      </div>
      <div class="mt-8">
        <h3 class="text-xl font-bold text-slate-900 mb-4">${escapeHtml(data.faqsTitle)}</h3>
        <div class="space-y-3">
          ${data.faqs.map(f => `
            <article class="bg-white rounded-xl p-4 border border-slate-200">
              <h4 class="text-sm font-bold text-slate-900 mb-1">${escapeHtml(f.question)}</h4>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(f.answer)}</p>
            </article>
          `).join('')}
        </div>
      </div>
    </div>
  </section>`;
}

function getCriticalHomeHtml(lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';
  const badgeText = isAr ? 'رحلتك العلاجية بكل يسر وثقة' : isFr ? 'Votre parcours de soins, simplifié' : isRu ? 'Организация лечения в Индии — надежно и просто' : 'Your Healthcare Journey, Simplified';

  const h1Html = isAr
    ? `<span class="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500">العلاج الطبي المتقدم في الهند</span> للمرضى الدوليين`
    : isFr
    ? `Soins médicaux de pointe en <span class="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500">Inde</span> pour les patients internationaux`
    : isRu
    ? `Лечение мирового уровня в <span class="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500">Индии</span> для зарубежных пациентов`
    : `World-Class <span class="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-500">Medical Treatment in India</span> for International Patients`;

  const subText = isAr
    ? 'شريكك الموثوق لاختيار أفضل المستشفيات المعتمدة، والتنسيق مع كبار الجراحين في دلهي، بدون أي رسوم وساطة.'
    : isFr
    ? 'Votre partenaire de confiance pour la sélection hospitalière, la coordination avec les spécialistes et un accompagnement complet en Inde.'
    : isRu
    ? 'Ваш надежный партнер по выбору аккредитованных клиник JCI и ведущих профессоров Индии с полным визовым сопровождением.'
    : 'Your trusted partner to pick top hospitals, book leading doctors, and plan care in India. Get clear guidance for every step of your trip.';

  const cta1 = isAr ? 'احصل على استشارة مجانية' : isFr ? 'Consultation gratuite' : isRu ? 'Бесплатная консультация' : 'Get Free Consultation';
  const cta2 = isAr ? 'استعرض التخصصات' : isFr ? 'Explorer les soins' : isRu ? 'Направления лечения' : 'Explore Treatments';

  const badgeVil = isAr ? '⚡ خطاب دعوة المستشفى (VIL) في 24–48 ساعة' : isFr ? '⚡ Lettre officielle d\'invitation (VIL) en 24–48h' : isRu ? '⚡ Официальное приглашение клиники (VIL) за 24–48 ч' : '⚡ Fast 24–48h Hospital Invitation Letter (VIL)';
  const badgeZero = isAr ? '🛡️ بدون رسوم خدمة' : isFr ? '🛡️ Zéro frais de service' : isRu ? '🛡️ Без скрытых комиссий' : '🛡️ Zero Service Fee';

  const featSpecialtiesTitle = isAr ? 'التخصصات الطبية المميزة' : isFr ? 'Spécialités médicales de pointe' : isRu ? 'Ведущие медицинские направления' : 'Advanced Medical Specialties';
  const featSpecialtiesSubtitle = isAr ? 'نخبة من أكثر التدخلات الجراحية والعلاجية طلباً في مستشفيات دلهي إن سي آر' : isFr ? 'Les interventions et chirurgies les plus demandées à Delhi NCR' : isRu ? 'Наиболее востребованные хирургические и терапевтические направления' : 'Trusted surgeries and care across top hospitals in Delhi NCR';

  const featHospitalsTitle = isAr ? 'أشهر المستشفيات الشريكة في دلهي إن سي آر' : isFr ? 'Hôpitaux partenaires d\'excellence à Delhi NCR' : isRu ? 'Ведущие аккредитованные клиники Дели NCR' : 'Top Partner Hospitals in Delhi NCR';
  const featHospitalsSubtitle = isAr ? 'مستشفيات عالمية معتمدة من JCI وNABH مجهزة بأحدث تقنيات الروبوت دافنشي' : isFr ? 'Centres accrédités JCI & NABH dotés des technologies chirurgicales les plus modernes' : isRu ? 'Клиники с международной аккредитацией JCI и передовыми роботизированными системами' : 'JCI and NABH approved hospitals with modern robotic care suites';

  const featDoctorsTitle = isAr ? 'كبار الجراحين ورؤساء الأقسام الطبية' : isFr ? 'Chirurgiens et chefs de département de renommée mondiale' : isRu ? 'Ведущие профессора и главные хирурги' : 'Senior Surgeons & Department Chairs';
  const featDoctorsSubtitle = isAr ? 'أطباء معتمدون دولياً يتمتعون بخبرات تتجاوز 25 إلى 40 عاماً من النجاح السريري' : isFr ? 'Spécialistes de renommée internationale cumulant plus de 25 à 40 ans d\'expérience' : isRu ? 'Специалисты мирового уровня с клиническим стажем от 25 до 40 лет' : 'Top doctors with 25 to 40+ years of surgical experience';

  const journeyTitle = isAr ? 'رحلتك العلاجية خطوة بخطوة' : isFr ? 'Votre parcours de soins étape par étape' : isRu ? 'Этапы организации вашего лечения' : 'Your 4-Step Medical Travel Pathway';
  const journeySubtitle = isAr ? 'تنسيق مباشر وسلس من اللحظة الأولى وحتى تمام التعافي والعودة سالماً' : isFr ? 'Une prise en charge transparente dès l\'envoi de vos dossiers jusqu\'au retour chez vous' : isRu ? 'Полное сопровождение от первой консультации до реабилитации и возвращения домой' : 'Simple steps from your first report review to safe care and follow-up';

  const storiesTitle = isAr ? 'قصص وتجارب المرضى الدوليين' : isFr ? 'Témoignages de nos patients internationaux' : isRu ? 'Отзывы и истории наших пациентов' : 'Verified International Patient Journeys';
  const storiesSubtitle = isAr ? 'تجارب واقعية لمرضى استعادوا صحتهم بعد تلقي الرعاية في كبرى مستشفيات الهند' : isFr ? 'Des histoires réelles de patients ayant retrouvé la santé dans nos hôpitaux partenaires' : isRu ? 'Реальные истории пациентов, успешно прошедших лечение в ведущих клиниках Индии' : 'Real patient stories from top hospitals in Delhi NCR';

  const homeSeo = HOME_SEO_OVERVIEW[lang] || HOME_SEO_OVERVIEW.en;

  const featuredTreatments = treatmentsData.slice(0, 6);
  const featuredHospitals = hospitalsData.filter(h => h.featured).slice(0, 3);
  const featuredDoctors = [
    doctorsData.find(d => d.id === 'dr-naresh-trehan'),
    doctorsData.find(d => d.id === 'dr-ashok-rajgopal'),
    doctorsData.find(d => d.id === 'dr-arvinder-singh-soin'),
    doctorsData.find(d => d.id === 'dr-subhash-gupta')
  ].filter(Boolean) as typeof doctorsData;
  const journeySteps = servicesJourneyData.slice(0, 4);
  const patientStories = patientStoriesData.slice(0, 2);

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <!-- Top Micro Bar -->
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto w-full flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>

    <!-- Header Navigation -->
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between gap-2 sm:gap-4 h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <nav class="hidden lg:flex items-center gap-6 text-xs sm:text-sm text-slate-200">
            <a href="${prefix}/treatments" class="hover:text-teal-300 transition-colors">${isAr ? 'العلاجات' : isFr ? 'Soins' : isRu ? 'Лечение' : 'Treatments'}</a>
            <a href="${prefix}/hospitals" class="hover:text-teal-300 transition-colors">${isAr ? 'المستشفيات' : isFr ? 'Hôpitaux' : isRu ? 'Клиники' : 'Hospitals'}</a>
            <a href="${prefix}/doctors" class="hover:text-teal-300 transition-colors">${isAr ? 'الأطباء' : isFr ? 'Médecins' : isRu ? 'Врачи' : 'Doctors'}</a>
            <a href="${prefix}/services" class="hover:text-teal-300 transition-colors">${isAr ? 'الخدمات' : isFr ? 'Services' : isRu ? 'Услуги' : 'Services'}</a>
            <a href="${prefix}/blog" class="hover:text-teal-300 transition-colors">${isAr ? 'المدونة' : isFr ? 'Blog' : isRu ? 'Блог' : 'Blog'}</a>
          </nav>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/treatments" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>

    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <!-- 1. Hero Section -->
      <section class="relative overflow-hidden bg-white pt-8 pb-12 lg:pt-12 lg:pb-14 bg-medical-dots">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div class="lg:col-span-7 text-center lg:text-start">
              <div class="inline-flex items-center gap-2 px-4 py-1.5 min-h-[34px] rounded-full bg-teal-50 border border-teal-200/80 text-teal-900 text-xs sm:text-sm font-bold tracking-wide shadow-sm mb-6">
                <span class="w-5 h-5 rounded-full bg-teal-700 text-white flex items-center justify-center text-[10px]">✦</span>
                <span>${badgeText}</span>
              </div>
              <h1 class="text-3xl sm:text-5xl lg:text-5xl xl:text-[3.4rem] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                ${h1Html}
              </h1>
              <p class="mt-5 text-sm sm:text-lg text-slate-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                ${subText}
              </p>
              <div class="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <a href="${prefix}/treatments" class="w-full sm:w-auto min-h-[54px] inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-sm sm:text-base tracking-wide shadow-xl shadow-teal-600/25">
                  <span>${cta1}</span>
                </a>
                <a href="${prefix}/treatments" class="w-full sm:w-auto min-h-[54px] inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white border border-slate-300 text-slate-800 font-bold text-sm sm:text-base shadow-sm">
                  <span>${cta2}</span>
                </a>
              </div>
              <div class="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 text-xs sm:text-sm">
                <span class="inline-flex items-center gap-1.5 min-h-[34px] text-teal-900 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-300 font-bold shadow-xs">
                  <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>Serving International Patients Worldwide</span>
                </span>
                <span class="inline-flex items-center gap-1.5 min-h-[34px] text-teal-900 bg-teal-50 px-3 py-1.5 rounded-full border border-teal-200 font-bold shadow-xs">
                  ${badgeVil}
                </span>
                <span class="inline-flex items-center gap-1.5 min-h-[34px] text-slate-800 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-300 font-bold shadow-xs">
                  ${badgeZero}
                </span>
              </div>
            </div>
            <div class="hidden lg:block lg:col-span-5">
              <div class="max-w-[360px] mx-auto lg:ml-auto min-h-[430px] rounded-3xl bg-[#ebf9f6] border border-[#bae8dc] shadow-md p-6 flex flex-col justify-center">
                <div class="text-center mb-4">
                  <p class="font-extrabold text-xl text-[#055245]">${isAr ? 'احجز موعدك الآن' : isFr ? 'Prenez Rendez-vous' : isRu ? 'Запишитесь на приём' : 'Book an Appointment Now'}</p>
                  <p class="font-bold text-sm text-slate-900 mt-1">${isAr ? 'استشر كبار الأطباء في الهند' : isFr ? 'Consultez les meilleurs spécialistes' : isRu ? 'Консультация ведущих врачей Индии' : 'Consult Top Indian Specialists'}</p>
                </div>
                <div class="space-y-3">
                  <div class="h-11 rounded-xl bg-white border border-slate-200"></div>
                  <div class="h-11 rounded-xl bg-white border border-slate-200"></div>
                  <div class="h-11 rounded-xl bg-white border border-slate-200"></div>
                  <div class="h-11 rounded-xl bg-white border border-slate-200"></div>
                  <div class="h-12 rounded-xl bg-[#007a52]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 1.5 Trust & Benefits Band (Matches TrustFeatureBand height above Treatments) -->
      <section class="bg-[#08221E] py-14 lg:py-20 text-white relative overflow-hidden bg-dark-dots">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-2xl mx-auto mb-12">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/15 text-teal-300 border border-teal-500/30 mb-3">
              ${isAr ? 'تنسيق علاجي موثوق' : isFr ? 'Coordination Médicale Fiable' : isRu ? 'Надежная координация' : 'Trusted Patient Coordination'}
            </span>
            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              ${isAr ? 'نرافق رحلتك العلاجية بـ <span class="text-teal-400">رعاية وشفافية</span>' : isFr ? 'Guider votre parcours avec <span class="text-teal-400">Soin &amp; Transparence</span>' : isRu ? 'Сопровождаем ваше лечение с <span class="text-teal-400">заботой и прозрачностью</span>' : 'Guiding Your Health Journey with <span class="text-teal-400">Care &amp; Transparency</span>'}
            </h2>
            <p class="mt-3 text-xs sm:text-sm text-slate-300">
              ${isAr ? 'تسهل ندوة للرعاية الصحية خطوات العلاج بالخارج في تجربة منظمة ومريحة.' : isFr ? 'NadwaHealthcare simplifie chaque étape de vos soins à l\'étranger.' : isRu ? 'NadwaHealthcare организует лечение за рубежом четко и надежно.' : 'NadwaHealthcare simplifies medical travel steps into a clear, caring experience.'}
            </p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div class="bg-[#0c312b]/80 border border-teal-800/60 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5"><div class="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 shrink-0"></div><div class="min-w-0"><h3 class="text-xs sm:text-sm font-bold text-white leading-snug">Personalized Patient Assistance</h3><p class="text-[11px] text-slate-300 leading-snug mt-0.5 line-clamp-2">Dedicated multilingual coordinator supporting your entire medical trip.</p></div></div>
            <div class="bg-[#0c312b]/80 border border-teal-800/60 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5"><div class="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 shrink-0"></div><div class="min-w-0"><h3 class="text-xs sm:text-sm font-bold text-white leading-snug">Hospital &amp; Doctor Coordination</h3><p class="text-[11px] text-slate-300 leading-snug mt-0.5 line-clamp-2">Direct access to India's JCI and NABH approved medical centers.</p></div></div>
            <div class="bg-[#0c312b]/80 border border-teal-800/60 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5"><div class="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 shrink-0"></div><div class="min-w-0"><h3 class="text-xs sm:text-sm font-bold text-white leading-snug">Treatment Planning Support</h3><p class="text-[11px] text-slate-300 leading-snug mt-0.5 line-clamp-2">Fast multi-hospital doctor opinions and clear USD package estimates.</p></div></div>
            <div class="bg-[#0c312b]/80 border border-teal-800/60 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5"><div class="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 shrink-0"></div><div class="min-w-0"><h3 class="text-xs sm:text-sm font-bold text-white leading-snug">Free Medical Visa Assistance</h3><p class="text-[11px] text-slate-300 leading-snug mt-0.5 line-clamp-2">100% free official hospital Visa Invitation Letters (VIL) at zero charge.</p></div></div>
          </div>
        </div>
      </section>

      <!-- 2. Featured Treatments Showcase Grid -->
      <section class="py-16 lg:py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200/80 mb-3">
              ${isAr ? 'التخصصات الجراحية' : isFr ? 'Chirurgies Spécialisées' : isRu ? 'Специализированная хирургия' : 'Advanced Clinical Care'}
            </span>
            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              ${featSpecialtiesTitle}
            </h2>
            <p class="mt-3 text-sm sm:text-base text-slate-600">
              ${featSpecialtiesSubtitle}
            </p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            ${featuredTreatments.map((treat) => {
              const loc = getLocalizedTreatment(treat, lang);
              return `
                <article class="group bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden hover:border-teal-400/60 transition-all">
                  <div class="relative h-48 w-full overflow-hidden bg-slate-100 aspect-[16/10]">
                    <img
                      src="${treat.image}"
                      alt="${loc.title}"
                      width="400"
                      height="250"
                      loading="lazy"
                      decoding="async"
                      style="aspect-ratio: 16 / 10;"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 aspect-[16/10]"
                    />
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-[#08221E]/90 text-teal-300 border border-teal-500/30">
                      ${loc.badge}
                    </span>
                  </div>
                  <div class="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 class="text-lg font-bold text-slate-900 mb-2">
                        <a href="${prefix}/treatments/${treat.slug}" class="hover:text-teal-600 transition-colors">${loc.title}</a>
                      </h3>
                      <p class="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">
                        ${loc.shortDesc}
                      </p>
                    </div>
                    <div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span class="text-slate-700 font-medium">${isAr ? 'الإقامة المقترحة:' : isFr ? 'Séjour :' : isRu ? 'Пребывание:' : 'Stay:'} ${treat.recommendedStay}</span>
                      <a href="${prefix}/treatments/${treat.slug}" class="font-bold text-teal-700 hover:text-teal-800">
                        ${isAr ? 'التفاصيل ←' : isFr ? 'Détails →' : isRu ? 'Подробнее →' : 'View Details →'}
                      </a>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- 3. Partner Hospitals Showcase -->
      <section class="py-16 lg:py-24 bg-slate-50/60 border-y border-slate-200/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200/80 mb-3">
              ${isAr ? 'المستشفيات المعتمدة' : isFr ? 'Centres Agréés' : isRu ? 'Клиники JCI' : 'Accredited Healthcare Centers'}
            </span>
            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              ${featHospitalsTitle}
            </h2>
            <p class="mt-3 text-sm sm:text-base text-slate-600">
              ${featHospitalsSubtitle}
            </p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            ${featuredHospitals.map((hosp) => {
              const localizedHosp = getLocalizedHospital(hosp, lang);
              return `
                <article class="group bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden hover:border-teal-400/60 transition-all">
                  <div class="relative h-52 w-full overflow-hidden bg-slate-100 aspect-[16/9]">
                    <img
                      src="${hosp.image}"
                      alt="${hosp.name}"
                      width="600"
                      height="338"
                      loading="lazy"
                      decoding="async"
                      style="aspect-ratio: 16 / 9;"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 aspect-[16/9]"
                    />
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-[#08221E]/90 text-teal-300 border border-teal-500/30">
                      ${localizedHosp.city}
                    </span>
                  </div>
                  <div class="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 class="text-lg font-bold text-slate-900 mb-1">
                        <a href="${prefix}/hospitals/${hosp.slug}" class="hover:text-teal-600 transition-colors">${hosp.name}</a>
                      </h3>
                      <p class="text-xs font-semibold text-teal-700 mb-3">${hosp.bedCapacity} ${isAr ? 'سرير سريري' : isFr ? 'lits' : isRu ? 'коек' : 'Beds'} • ${hosp.accreditation.join(', ')}</p>
                      <p class="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">
                        ${localizedHosp.shortDesc}
                      </p>
                    </div>
                    <div class="pt-4 border-t border-slate-100">
                      <a href="${prefix}/hospitals/${hosp.slug}" class="font-bold text-teal-600 hover:text-teal-700 text-xs">
                        ${isAr ? 'عرض ملف المستشفى ←' : isFr ? 'Profil de l\'hôpital →' : isRu ? 'Профиль клиники →' : 'View Hospital Profile →'}
                      </a>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
          <div class="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="${prefix}/hospitals" class="px-8 py-3.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-md">
              ${isAr ? 'عرض جميع مستشفيات دلهي إن سي آر' : isFr ? 'Voir tous les hôpitaux de Delhi NCR' : isRu ? 'Все клиники Дели NCR' : 'Explore All Delhi NCR Hospitals'}
            </a>
            <a href="${prefix}/blog/top-nabh-jci-accredited-hospitals-delhi-ncr" class="px-6 py-3.5 rounded-full bg-white border border-slate-300 text-slate-800 hover:text-teal-700 font-bold text-xs sm:text-sm shadow-xs">
              Compare Top NABH & JCI Accredited Hospitals in Delhi NCR
            </a>
          </div>
        </div>
      </section>

      <!-- 4. Leading Specialist Doctors -->
      <section class="py-16 lg:py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200/80 mb-3">
              ${isAr ? 'نخبة الجراحين' : isFr ? 'Chirurgiens Experts' : isRu ? 'Ведущие хирурги' : 'Verified Medical Leadership'}
            </span>
            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              ${featDoctorsTitle}
            </h2>
            <p class="mt-3 text-sm sm:text-base text-slate-600">
              ${featDoctorsSubtitle}
            </p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            ${featuredDoctors.map((doc) => {
              const locDoc = getLocalizedDoctor(doc, lang);
              return `
                <article class="group bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden hover:border-teal-400/60 transition-all">
                  <div class="relative h-60 w-full overflow-hidden bg-slate-100 aspect-[5/6]">
                    <img
                      src="${doc.image}"
                      alt="${doc.name}"
                      width="400"
                      height="480"
                      loading="lazy"
                      decoding="async"
                      style="aspect-ratio: 5 / 6;"
                      class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 aspect-[5/6]"
                    />
                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                    <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-[#08221E]/90 text-teal-300 border border-teal-500/30">
                      ${locDoc.city}
                    </span>
                  </div>
                  <div class="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 class="text-lg font-bold text-slate-900 mb-1">
                        <a href="${prefix}/doctors/${doc.slug}" class="hover:text-teal-600 transition-colors">${doc.name}</a>
                      </h3>
                      <p class="text-xs font-semibold text-teal-700 mb-1">${locDoc.designation}</p>
                      <p class="text-xs text-slate-700 mb-3">${doc.hospitalName} • ${doc.experienceYears}+ ${isAr ? 'سنوات خبرة' : isFr ? 'ans d\'expérience' : isRu ? 'лет опыта' : 'Years Experience'}</p>
                      <p class="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">
                        ${doc.bio.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.')}
                      </p>
                    </div>
                    <div class="pt-4 border-t border-slate-100">
                      <a href="${prefix}/doctors/${doc.slug}" class="font-bold text-teal-600 hover:text-teal-700 text-xs">
                        ${isAr ? 'عرض الملف الطبي ←' : isFr ? 'Consulter le profil →' : isRu ? 'Профиль врача →' : 'View Doctor Profile →'}
                      </a>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- 5. 4-Step Patient Journey -->
      <section class="py-16 bg-slate-50 border-y border-slate-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto mb-12">
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              ${journeyTitle}
            </h2>
            <p class="mt-3 text-sm text-slate-600">
              ${journeySubtitle}
            </p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            ${journeySteps.map((s) => {
              const locStep = getLocalizedServiceStep(s, lang);
              return `
                <article class="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between">
                  <div>
                    <span class="w-8 h-8 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center text-xs mb-4">
                      ${s.step}
                    </span>
                    <h3 class="text-base font-bold text-slate-900 mb-2">${locStep.title}</h3>
                    <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">${locStep.shortDesc}</p>
                  </div>
                  <ul class="text-[11px] text-slate-700 space-y-1 list-disc list-inside">
                    ${locStep.detailedProcess.slice(0, 2).map(p => `<li>${p}</li>`).join('')}
                  </ul>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- 6. Patient Stories -->
      <section class="py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto mb-12">
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              ${storiesTitle}
            </h2>
            <p class="mt-3 text-sm text-slate-600">
              ${storiesSubtitle}
            </p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            ${patientStories.map((story) => {
              const locStory = getLocalizedPatientStory(story, lang);
              return `
                <article class="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-2xs flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-2 mb-3">
                      <span class="text-xl">${story.countryFlag}</span>
                      <span class="text-xs font-bold text-slate-700">${story.country}</span>
                      <span class="text-slate-300">•</span>
                      <span class="text-xs font-semibold text-teal-700">${story.treatmentCategory}</span>
                    </div>
                    <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-3">${locStory.summaryTitle}</h3>
                    <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">${locStory.patientNarrative}</p>
                  </div>
                  <div class="pt-4 border-t border-slate-200/80 text-xs text-slate-700 flex items-center justify-between">
                    <span>${story.hospitalName}</span>
                    <span class="font-bold text-teal-700">${story.lengthOfStay}</span>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- 7. Comprehensive Clinical SEO Overview & Knowledge Base -->
      <section class="py-16 lg:py-20 bg-slate-50/70 border-t border-slate-200">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto mb-12">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200/80 mb-3">
              ${homeSeo.badge}
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              ${homeSeo.h2Title}
            </h2>
          </div>
          <div class="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed mb-12">
            ${homeSeo.paragraphs.map(p => `<p class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">${p}</p>`).join('')}
            ${(homeSeo.highlights && homeSeo.highlights.length > 0) ? `
              <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
                ${homeSeo.highlightsTitle ? `<h3 class="text-base sm:text-lg font-bold text-slate-900 mb-3">${homeSeo.highlightsTitle}</h3>` : ''}
                <ul class="space-y-2 text-sm text-slate-700">
                  ${homeSeo.highlights.map(item => `<li>✓ ${item}</li>`).join('')}
                </ul>
              </div>` : ''}
          </div>

          <!-- SEO FAQs Section -->
          <div class="pt-10 border-t border-slate-200">
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 text-center mb-8">
              ${homeSeo.faqsTitle}
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${homeSeo.faqs.map(faq => `
                <article class="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <h4 class="text-sm sm:text-base font-bold text-slate-900 mb-2">${faq.question}</h4>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${faq.answer}</p>
                </article>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Semantic Footer -->
    <footer class="bg-[#051714] text-slate-300 py-12 border-t border-teal-950 w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs space-y-4">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/40 border border-teal-500/30 text-teal-300 text-xs font-semibold">
          <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Serving International Patients Worldwide</span>
        </div>
        <p class="font-semibold text-slate-200">Nadwa Healthcare (NHC) • Official International Patient Coordination Desk</p>
        <p class="text-slate-400"><a href="https://maps.google.com/?q=28.6139,77.2090" target="_blank" rel="noopener noreferrer" class="hover:text-teal-300 transition-colors">New Delhi, Delhi NCR, India</a> • 24/7 Helpline: +91 96485 78320 • info@nadwahealthcare.com</p>
        <p class="text-slate-400 text-[11px]">Independent medical tourism facilitation. Hospital opinions, visa invitation letters, and quotation services provided at zero service fees.</p>
      </div>
    </footer>
  </div>`;
}

function getCriticalBlogsHtml(lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';
  const breadcrumbHome = isAr ? 'الرئيسية' : isFr ? 'Accueil' : isRu ? 'Главная' : 'Home';
  const breadcrumbBlogs = isAr ? 'الأدلة الطبية والمقالات' : isFr ? 'Guides médicaux et articles' : isRu ? 'Медицинские гиды и статьи' : 'Medical Travel Guides & Blogs';
  const bBadge = isAr ? 'مركز المعرفة للمرضى الدوليين' : isFr ? 'Centre d\'information patients internationaux' : isRu ? 'Информационный центр для иностранных пациентов' : 'International Patient Knowledge Hub';
  const bTitle = isAr
    ? `أدلة العلاج، مقارنات التكلفة والسياحة الطبية في <span class="text-teal-400">الهند</span>`
    : isFr
    ? `Guides de soins, estimations des coûts et tourisme médical en <span class="text-teal-400">Inde</span>`
    : isRu
    ? `Медицинские гиды, сравнение стоимости и лечение в <span class="text-teal-400">Индии</span>`
    : `Treatment Guides, Cost Breakdowns & Medical Travel in <span class="text-teal-400">India</span>`;
  const bDesc = isAr
    ? 'أدلة إكلينيكية موثقة ومراجعة طبياً للمرضى القادمين من دول الخليج وروسيا وآسيا الوسطى إلى دلهي إن سي آر.'
    : isFr
    ? 'Guides cliniques revus médicalement pour les patients internationaux se rendant à Delhi NCR.'
    : isRu
    ? 'Клинические обзоры и проверенная медицинская информация для пациентов, приезжающих в Дели NCR.'
    : 'Researched and medically reviewed clinical guides for patients traveling from the UAE, Saudi Arabia, Oman, Qatar, Kuwait, Russia, Uzbekistan and worldwide to Delhi NCR.';

  const renderedCards = blogsData.map((blog, idx) => {
    const loc = getLocalizedBlog(blog, lang);
    return `
    <article class="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-teal-400 transition-all duration-300 flex flex-col overflow-hidden group">
      <div class="relative h-48 sm:h-52 overflow-hidden bg-slate-100 aspect-[16/9]">
        <img
          src="${blog.coverImage}"
          alt="${loc.h1Title}"
          width="600"
          height="338"
          loading="${idx < 3 ? 'eager' : 'lazy'}"
          ${idx < 3 ? 'fetchpriority="high"' : ''}
          decoding="${idx < 3 ? 'sync' : 'async'}"
          style="aspect-ratio: 16 / 9;"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 aspect-[16/9]"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        <div class="absolute top-3 inset-x-3 flex items-center justify-between">
          <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-teal-700 text-white shadow-sm">${loc.category}</span>
          <span class="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/60 text-white backdrop-blur-xs">${loc.badge}</span>
        </div>
        <div class="absolute bottom-3 left-3 flex items-center gap-2 text-white text-[11px] font-medium">
          <span>${loc.readingTime}</span>
          <span>•</span>
          <span>${blog.publishDate}</span>
        </div>
      </div>
      <div class="p-6 flex-1 flex flex-col justify-between text-start">
        <div>
          <div class="inline-block px-2.5 py-0.5 rounded-md bg-teal-50 text-teal-800 text-[10px] font-bold tracking-wide uppercase border border-teal-200/80 mb-2.5">
            ${blog.primaryKeyword}
          </div>
          <h2 class="text-base sm:text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-2 leading-snug">
            <a href="${prefix}/blog/${blog.slug}">${loc.h1Title}</a>
          </h2>
          <p class="mt-2.5 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
            ${blog.summary}
          </p>
        </div>
        <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <a href="${prefix}/blog/${blog.slug}" class="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-800 transition-colors">
            <span>${isAr ? 'قراءة الدليل' : isFr ? 'Lire le guide' : isRu ? 'Читать гид' : 'Read Full Clinical Guide'}</span>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </a>
          <a href="${prefix}/contact" class="text-[11px] font-bold text-slate-700 hover:text-teal-800 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-full cursor-pointer transition-colors">
            ${isAr ? 'طلب التكلفة' : isFr ? 'Estimation' : isRu ? 'Расчет стоимости' : 'Get Cost Quote'}
          </a>
        </div>
      </div>
    </article>`;
  }).join('');

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <!-- Top Micro Bar -->
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>

    <!-- Header Navigation -->
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/contact" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>

    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <div class="bg-white min-h-screen">
        <header class="bg-[#08221E] text-white py-12 lg:py-16 bg-dark-dots border-b border-teal-900/60 relative overflow-hidden">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-start">
            <nav aria-label="Breadcrumb" class="py-3 text-xs md:text-sm text-slate-300">
              <ol class="flex items-center flex-wrap gap-1.5">
                <li><a href="${prefix || '/'}" class="text-slate-300 hover:text-teal-300 font-medium">${breadcrumbHome}</a></li>
                <li><span class="text-slate-400">/</span></li>
                <li><span class="font-semibold text-white" aria-current="page">${breadcrumbBlogs}</span></li>
              </ol>
            </nav>
            <div class="mt-4">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 mb-3">
                ${bBadge}
              </span>
              <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                ${bTitle}
              </h1>
              <p class="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                ${bDesc}
              </p>
            </div>
          </div>
        </header>

        <section class="py-12 lg:py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              ${renderedCards}
            </div>
          </div>
        </section>
      </div>
    </main>

    <!-- Semantic Footer -->
    <footer class="bg-[#051714] text-slate-300 py-12 border-t border-teal-950 w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs space-y-4">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/40 border border-teal-500/30 text-teal-300 text-xs font-semibold">
          <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Serving International Patients Worldwide</span>
        </div>
        <p class="font-semibold text-slate-200">Nadwa Healthcare (NHC) • Official International Patient Coordination Desk</p>
        <p class="text-slate-400"><a href="https://maps.google.com/?q=28.6139,77.2090" target="_blank" rel="noopener noreferrer" class="hover:text-teal-300 transition-colors">New Delhi, Delhi NCR, India</a> • 24/7 Helpline: +91 96485 78320 • info@nadwahealthcare.com</p>
        <p class="text-slate-400 text-[11px]">Independent medical tourism facilitation. Hospital opinions, visa invitation letters, and quotation services provided at zero service fees.</p>
      </div>
    </footer>
  </div>`;
}

function getCriticalTreatmentsHtml(lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';

  const bLabel = isAr ? 'العلاجات' : isFr ? 'Soins' : isRu ? 'Лечение' : 'Treatments';
  const bBadge = isAr ? 'تخصصات طبية دقيقة' : isFr ? 'Spécialités médicales avancées' : isRu ? 'Передовые медицинские направления' : 'Specialized Medical Treatments';
  const bTitle = isAr
    ? `أحدث العلاجات والعمليات الجراحية المتقدمة في <span class="text-teal-400">الهند</span>`
    : isFr
    ? `Soins médicaux de pointe et chirurgies en <span class="text-teal-400">Inde</span>`
    : isRu
    ? `Передовые методы лечения и операции в <span class="text-teal-400">Индии</span>`
    : `Advanced Medical Treatments & Surgeries in <span class="text-teal-400">India</span>`;
  const bDesc = isAr
    ? 'استكشف التخصصات الدقيقة في الأورام وجراحة القلب والعظام وزراعة الأعضاء والمسالك البولية في مستشفيات دلهي إن سي آر.'
    : isFr
    ? 'Explorez les interventions spécialisées en oncologie, cardiologie, orthopédie, neurochirurgie et greffes dans les meilleurs hôpitaux de Delhi NCR.'
    : isRu
    ? 'Комплексные программы лечения в онкологии, кардиохирургии, ортопедии, нейрохирургии и трансплантологии в клиниках Дели NCR.'
    : 'Explore specialized quaternary procedures across oncology, cardiology, orthopedics, neurosurgery, organ transplants, and IVF at JCI-accredited Delhi NCR centers.';

  const treatmentsSeo = TREATMENTS_SEO_OVERVIEW[lang] || TREATMENTS_SEO_OVERVIEW.en;

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <!-- Top Micro Bar -->
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>

    <!-- Header Navigation -->
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <nav class="hidden md:flex items-center gap-6 text-xs sm:text-sm text-slate-200">
            <a href="${prefix}/treatments" class="text-teal-400 font-semibold">${bLabel}</a>
            <a href="${prefix}/hospitals" class="hover:text-teal-300 transition-colors">${isAr ? 'المستشفيات' : isFr ? 'Hôpitaux' : isRu ? 'Клиники' : 'Hospitals'}</a>
            <a href="${prefix}/doctors" class="hover:text-teal-300 transition-colors">${isAr ? 'الأطباء' : isFr ? 'Médecins' : isRu ? 'Врачи' : 'Doctors'}</a>
            <a href="${prefix}/services" class="hover:text-teal-300 transition-colors">${isAr ? 'الخدمات' : isFr ? 'Services' : isRu ? 'Услуги' : 'Services'}</a>
            <a href="${prefix}/blog" class="hover:text-teal-300 transition-colors">${isAr ? 'المدونة' : isFr ? 'Blog' : isRu ? 'Блог' : 'Blog'}</a>
          </nav>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/contact" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>

    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <!-- Header Banner -->
      <section class="bg-[#08221E] text-white py-12 lg:py-16 bg-dark-dots border-b border-teal-900/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-xs text-teal-400/80 mb-3 flex items-center gap-2">
            <a href="${prefix || '/'}" class="hover:underline">${isAr ? 'الرئيسية' : isFr ? 'Accueil' : isRu ? 'Главная' : 'Home'}</a>
            <span>/</span>
            <span class="text-white font-semibold">${bLabel}</span>
          </div>
          <div class="max-w-3xl">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 mb-3">
              ${bBadge}
            </span>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              ${bTitle}
            </h1>
            <p class="mt-3 text-xs sm:text-base text-slate-300 leading-relaxed">
              ${bDesc}
            </p>
          </div>
        </div>
      </section>

      <!-- All 12 Clinical Treatments Grid -->
      <section class="py-12 lg:py-16 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            ${treatmentsData.map((treat) => {
              const loc = getLocalizedTreatment(treat, lang);
              return `
                <article class="group bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden hover:border-teal-400/60 transition-all">
                  <div class="relative h-48 w-full overflow-hidden bg-slate-100 aspect-[16/10]">
                    <img
                      src="${treat.image}"
                      alt="${loc.title}"
                      width="400"
                      height="250"
                      loading="lazy"
                      decoding="async"
                      style="aspect-ratio: 16 / 10;"
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 aspect-[16/10]"
                    />
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-[#08221E]/90 text-teal-300 border border-teal-500/30">
                      ${loc.badge}
                    </span>
                  </div>
                  <div class="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 class="text-lg font-bold text-slate-900 mb-2">
                        <a href="${prefix}/treatments/${treat.slug}" class="hover:text-teal-600 transition-colors">${loc.title}</a>
                      </h2>
                      <p class="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">
                        ${loc.shortDesc}
                      </p>
                      <div class="text-xs text-slate-700 mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <strong class="text-slate-800">${isAr ? 'الإقامة المقترحة:' : isFr ? 'Séjour :' : isRu ? 'Пребывание:' : 'Recommended Stay:'}</strong> ${treat.recommendedStay}
                      </div>
                    </div>
                    <div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span class="text-teal-700 font-semibold">${isAr ? 'مستشفيات JCI معتمدة' : isFr ? 'Hôpitaux JCI' : isRu ? 'Клиники JCI' : 'JCI Accredited'}</span>
                      <a href="${prefix}/treatments/${treat.slug}" class="font-bold text-teal-600 hover:text-teal-700">
                        ${isAr ? 'عرض التفاصيل ←' : isFr ? 'Voir les détails →' : isRu ? 'Подробнее →' : 'View Procedure →'}
                      </a>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- Treatments Clinical SEO Overview Section -->
      <section class="py-16 lg:py-20 bg-slate-50/70 border-t border-slate-200">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto mb-12">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200/80 mb-3">
              ${treatmentsSeo.badge}
            </span>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              ${treatmentsSeo.h2Title}
            </h2>
          </div>
          <div class="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed mb-16">
            ${treatmentsSeo.paragraphs.map(p => `<p class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">${p}</p>`).join('')}
          </div>

          <!-- Treatments FAQ Section -->
          <div class="pt-10 border-t border-slate-200">
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 text-center mb-8">
              ${treatmentsSeo.faqsTitle}
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${treatmentsSeo.faqs.map(faq => `
                <article class="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <h4 class="text-sm sm:text-base font-bold text-slate-900 mb-2">${faq.question}</h4>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${faq.answer}</p>
                </article>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Semantic Footer -->
    <footer class="bg-[#051714] text-slate-300 py-12 border-t border-teal-950 w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs space-y-4">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/40 border border-teal-500/30 text-teal-300 text-xs font-semibold">
          <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Serving International Patients Worldwide</span>
        </div>
        <p class="font-semibold text-slate-200">Nadwa Healthcare (NHC) • Official International Patient Coordination Desk</p>
        <p class="text-slate-400"><a href="https://maps.google.com/?q=28.6139,77.2090" target="_blank" rel="noopener noreferrer" class="hover:text-teal-300 transition-colors">New Delhi, Delhi NCR, India</a> • 24/7 Helpline: +91 96485 78320 • info@nadwahealthcare.com</p>
        <p class="text-slate-400 text-[11px]">Comprehensive clinical procedures across JCI/NABH hospitals with 100% free second opinions and visa assistance.</p>
      </div>
    </footer>
  </div>`;
}



function getCriticalAboutHtml(lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';

  const breadcrumbHome = isAr ? 'الرئيسية' : isFr ? 'Accueil' : isRu ? 'Главная' : 'Home';
  const breadcrumbAbout = isAr ? 'من نحن' : isFr ? 'À propos de nous' : isRu ? 'О нас' : 'About Us';
  const badgeText = isAr ? 'هدفنا والتزامنا تجاه المرضى' : isFr ? 'Notre mission et engagement patient' : isRu ? 'Наша миссия и забота о пациентах' : 'Our Purpose & Patient Commitment';
  const aboutTitle = isAr
    ? `عن <span class="text-teal-400">ندوة للرعاية الصحية (NHC)</span>`
    : isFr
    ? `À propos de <span class="text-teal-400">NadwaHealthcare (NHC)</span>`
    : isRu
    ? `О компании <span class="text-teal-400">NadwaHealthcare (NHC)</span>`
    : `About <span class="text-teal-400">NadwaHealthcare (NHC)</span>`;

  const aboutDesc = isAr
    ? 'تمكين المرضى الدوليين من الوصول الشفاف والمستقل للرعاية الصحية في دلهي إن سي آر والهند، مع مرافقة إنسانية متكاملة.'
    : isFr
    ? 'Faciliter l\'accès aux meilleurs hôpitaux de Delhi NCR avec une coordination médicale indépendante et un accompagnement éthique.'
    : isRu
    ? 'Организация лечения зарубежных пациентов в лучших аккредитованных клиниках Дели NCR с независимой координацией и заботой.'
    : 'Empowering international patients with transparent access, independent medical coordination, and compassionate bedside assistance across Delhi NCR and India.';

  const missionTitle = isAr ? 'رسالتنا' : isFr ? 'Notre Mission' : isRu ? 'Наша миссия' : 'Our Mission';
  const missionDesc = isAr
    ? 'تبسيط وتسهيل السفر الطبي للمرضى، وبناء جسر مباشر ومحايد بين المرضى حول العالم ونخبة الأطباء المعتمدين في الهند.'
    : isFr
    ? 'Simplifier le séjour médical international pour les patients nécessitant des soins complexes, avec transparence et bienveillance.'
    : isRu
    ? 'Сделать лечение в Индии доступным, понятным и комфортным, соединяя пациентов с ведущими профессорами и клиниками.'
    : 'To simplify and humanize international medical travel for patients facing complex health conditions. We provide direct, unbiased bridge-building between patients worldwide and India\'s premier accredited healthcare specialists.';

  const visionTitle = isAr ? 'رؤيتنا' : isFr ? 'Notre Vision' : isRu ? 'Наше видение' : 'Our Vision';
  const visionDesc = isAr
    ? 'أن نكون الشريك الأكثر موثوقية في توجيه وتنسيق الرعاية الصحية في الهند، بالمعايير الأخلاقية والشفافية التامة.'
    : isFr
    ? 'Être le partenaire de confiance numéro un pour l\'orientation médicale en Inde, reconnu pour son éthique et sa clarté.'
    : isRu
    ? 'Быть самым надежным партнером по медицинскому туризму в Индии с бескомпромиссными стандартами этики и открытости.'
    : 'To be the most trusted healthcare navigation partner in India, renowned for uncompromising ethical standards, clear pricing disclosure, multilingual empathy, and seamless coordination.';

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/treatments" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm hover:bg-teal-400 transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>
    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <div class="bg-white min-h-screen">
        <section class="bg-[#08221E] text-white py-12 lg:py-16 bg-dark-dots border-b border-teal-900/60">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" class="py-3 text-xs md:text-sm text-slate-300">
              <ol class="flex items-center flex-wrap gap-1.5">
                <li>
                  <a href="${prefix || '/'}" class="flex items-center gap-1 text-slate-300 hover:text-teal-300 font-medium">
                    <span>${breadcrumbHome}</span>
                  </a>
                </li>
                <li><span class="text-slate-400">/</span></li>
                <li><span class="font-semibold text-white" aria-current="page">${breadcrumbAbout}</span></li>
              </ol>
            </nav>
            <div class="mt-4 max-w-3xl">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 mb-3">
                ${badgeText}
              </span>
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                ${aboutTitle}
              </h1>
              <p class="mt-3 text-xs sm:text-base text-slate-300 leading-relaxed">
                ${aboutDesc}
              </p>
            </div>
          </div>
        </section>
        <section class="py-16 sm:py-20 bg-white content-auto">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div class="bg-teal-50/50 rounded-3xl p-8 border border-teal-200 space-y-4">
                <div class="w-12 h-12 rounded-2xl bg-teal-700 text-white flex items-center justify-center font-bold">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke-width="2"></circle><circle cx="12" cy="12" r="6" stroke-width="2"></circle><circle cx="12" cy="12" r="2" stroke-width="2"></circle></svg>
                </div>
                <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">${missionTitle}</h2>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${missionDesc}</p>
              </div>
              <div class="bg-slate-50 rounded-3xl p-8 border border-slate-200 space-y-4">
                <div class="w-12 h-12 rounded-2xl bg-[#08221E] text-teal-400 flex items-center justify-center font-bold">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3" stroke-width="2"></circle></svg>
                </div>
                <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">${visionTitle}</h2>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${visionDesc}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>`;
}

function getCriticalContactHtml(lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';

  const badgeText = isAr ? 'مكتب التنسيق الدولي 24/7' : isFr ? 'Desk International 24/7' : isRu ? 'Международный отдел 24/7' : '24/7 International Coordination Desk';
  const contactTitle = isAr
    ? `اتصل <span class="text-teal-400">بندوة للرعاية الصحية</span>`
    : isFr
    ? `Contactez <span class="text-teal-400">NadwaHealthcare</span>`
    : isRu
    ? `Контакты <span class="text-teal-400">NadwaHealthcare</span>`
    : `Contact <span class="text-teal-400">NadwaHealthcare</span>`;

  const contactDesc = isAr
    ? 'نساعد المرضى الدوليين الراغبين في العلاج في مستشفيات دلهي إن سي آر، الهند. تواصل معنا عبر واتساب أو البريد الإلكتروني.'
    : isFr
    ? 'Nous accompagnons les patients internationaux pour leurs soins à Delhi NCR, Inde. Contactez-nous par WhatsApp ou email.'
    : isRu
    ? 'Организуем лечение иностранных пациентов в лучших клиниках Дели NCR, Индия. Свяжитесь с нами через WhatsApp или email.'
    : 'We assist international patients seeking medical treatment across Delhi NCR, India. Reach us via WhatsApp, email, or by submitting your medical reports.';

  const mapHeading = isAr
    ? 'خريطة الموقع الجغرافي – ندوة للرعاية الصحية'
    : isFr
    ? 'Localisation géographique – Nadwa Healthcare'
    : isRu
    ? 'Географическое расположение – Nadwa Healthcare'
    : 'Office Location & Regional Map – New Delhi, Delhi NCR, India';

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <!-- Top Micro Bar -->
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>

    <!-- Header Navigation -->
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/contact" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>

    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <!-- Header Banner -->
      <header class="bg-[#08221E] text-white py-12 lg:py-16 bg-dark-dots border-b border-teal-900/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 mb-3">
              ${badgeText}
            </span>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              ${contactTitle}
            </h1>
            <p class="mt-3 text-xs sm:text-base text-slate-300 leading-relaxed">
              ${contactDesc}
            </p>
          </div>
        </div>
      </header>

      <!-- Main Contact & Map Section -->
      <section class="py-14 lg:py-20 bg-slate-50/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
              <h2 class="text-lg font-bold text-slate-900">Delhi NCR Central Coordination Office</h2>
              <p class="text-sm text-slate-600">
                <a href="https://maps.google.com/?q=28.6139,77.2090" target="_blank" rel="noopener noreferrer" class="hover:text-teal-700 underline transition-colors">
                  Level 4, Jasola District Centre, Shaheen Bagh, New Delhi, Delhi NCR, India. PIN 110025
                </a>
              </p>
              <div class="pt-2 space-y-2 text-xs sm:text-sm text-slate-600">
                <p><strong>24/7 Helpline:</strong> <a href="tel:+919648578320" class="text-teal-700 font-semibold">+91 96485 78320</a></p>
                <p><strong>Email:</strong> <a href="mailto:info@nadwahealthcare.com" class="text-teal-700 font-semibold">info@nadwahealthcare.com</a></p>
                <p><strong>Geo Coordinates:</strong> 28.6139° N, 77.2090° E</p>
              </div>
            </div>
            <div class="bg-emerald-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-emerald-800/20 space-y-3">
              <h2 class="text-lg font-bold">Fast-Track WhatsApp Desk</h2>
              <p class="text-xs sm:text-sm text-emerald-50">Chat directly with senior coordinators for urgent medical opinions, visa letters, and quotations.</p>
              <a href="https://wa.me/919648578320" target="_blank" rel="noopener noreferrer" class="inline-block py-3 px-5 rounded-xl bg-white text-emerald-900 font-extrabold text-xs sm:text-sm shadow-md">
                WhatsApp: +91 96485 78320
              </a>
            </div>
          </div>

          <!-- Google Maps Location Embed -->
          <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 class="text-lg font-bold text-slate-900">${mapHeading}</h3>
                <p class="text-xs text-slate-700">New Delhi, Delhi NCR, India • Coordinates: 28.6139° N, 77.2090° E</p>
              </div>
              <a href="https://maps.google.com/?q=28.6139,77.2090" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition-colors">
                Open in Google Maps
              </a>
            </div>
            <div class="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200">
              <iframe
                title="Nadwa Healthcare Office Location - New Delhi"
                src="https://maps.google.com/maps?q=28.6139,77.2090&z=14&output=embed"
                width="100%"
                height="100%"
                style="border:0;"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                class="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
      ${renderSeoGuideHtml(CONTACT_SEO_GUIDE[lang] || CONTACT_SEO_GUIDE.en)}
    </main>

    <!-- Semantic Footer -->
    <footer class="bg-[#051714] text-slate-300 py-12 border-t border-teal-950 w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs space-y-4">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/40 border border-teal-500/30 text-teal-300 text-xs font-semibold">
          <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Serving International Patients Worldwide</span>
        </div>
        <p class="font-semibold text-slate-200">Nadwa Healthcare (NHC) • Official International Patient Coordination Desk</p>
        <p class="text-slate-400"><a href="https://maps.google.com/?q=28.6139,77.2090" target="_blank" rel="noopener noreferrer" class="hover:text-teal-300 transition-colors">New Delhi, Delhi NCR, India</a> • 24/7 Helpline: +91 96485 78320 • info@nadwahealthcare.com</p>
        <p class="text-slate-400 text-[11px]">Independent medical tourism facilitation. Hospital opinions, visa invitation letters, and quotation services provided at zero service fees.</p>
      </div>
    </footer>
  </div>`;
}

function getCriticalMedicalDisclaimerHtml(lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';

  const breadcrumbHome = isAr ? 'الرئيسية' : isFr ? 'Accueil' : isRu ? 'Главная' : 'Home';
  const breadcrumbDisclaimer = isAr ? 'إخلاء المسؤولية الطبية' : isFr ? 'Avis de Non-Responsabilité' : isRu ? 'Отказ от ответственности' : 'Medical Disclaimer';
  const badgeText = isAr ? 'تنويه سريري وقانوني هام' : isFr ? 'Avis Clinique & Juridique Essentiel' : isRu ? 'Важное клиническое и правовое уведомление' : 'Essential Healthcare Notice';
  const headingText = isAr
    ? 'إخلاء المسؤولية الطبية والإشعار السريري'
    : isFr
    ? 'Avis de Non-Responsabilité Médicale & Notice Clinique'
    : isRu
    ? 'Медицинский Отказ от Ответственности'
    : 'Medical Disclaimer & Clinical Notice';

  const subtitleText = isAr
    ? 'يرجى قراءة هذا الإشعار بعناية قبل طلب خدمات التنسيق الطبي من خلال ندوة للرعاية الصحية.'
    : isFr
    ? 'Veuillez lire attentivement cette notice avant de solliciter des services de coordination par l\'intermédiaire de NadwaHealthcare.'
    : isRu
    ? 'Пожалуйста, внимательно ознакомьтесь с данным уведомлением перед обращением за услугами через NadwaHealthcare.'
    : 'Please read this notice carefully prior to seeking healthcare services through NadwaHealthcare.';

  const highlightTitle = isAr
    ? 'ندوة للرعاية الصحية ليست مزوداً طبياً مباشراً'
    : isFr
    ? 'NadwaHealthcare n\'est pas un établissement de soins'
    : isRu
    ? 'NadwaHealthcare не является медицинским учреждением'
    : 'NadwaHealthcare is Not a Medical Provider';

  const highlightText = isAr
    ? 'ندوة للرعاية الصحية (NHC) هي وكالة مستقلة لتنسيق سفر المرضى الدوليين وخدمات المساعدة الطبية في دلهي إن سي آر، الهند. ندوة للرعاية الصحية لا تمتلك أو تشغل أو تدير أي مستشفيات أو مراكز طبية، ولا توظف أطباء أو جراحين أو ممرضين بشكل مباشر.'
    : isFr
    ? 'NadwaHealthcare ("NHC") est une agence indépendante de facilitation de voyages médicaux et de conciergerie pour patients internationaux basée à Delhi NCR, Inde. NHC ne possède, n\'exploite ni ne gère aucun établissement médical et n\'emploie aucun médecin, chirurgien ou infirmier.'
    : isRu
    ? 'NadwaHealthcare («NHC») — независимое международное агентство по организации медицинского туризма и сопровождению пациентов в Дели NCR, Индия. NHC не владеет, не управляет медицинскими учреждениями и не имеет в штате практикующих врачей или медицинского персонала.'
    : 'NadwaHealthcare ("NHC") is an independent international patient facilitation agency and medical concierge service provider based in Delhi NCR, India. NHC does not own, operate, or control any medical facilities, nor does it employ doctors, surgeons, nurses, or medical practitioners.';

  const sec1Title = isAr
    ? '١. انتفاء العلاقة بين الطبيب والمريض مع الوكالة'
    : isFr
    ? '1. Absence de relation médecin-patient avec l\'agence'
    : isRu
    ? '1. Отсутствие отношений «врач-пациент» с компанией'
    : '1. No Doctor-Patient Relationship';

  const sec1P1 = isAr
    ? 'المعلومات والبيانات المتبادلة عبر هذا الموقع الإلكتروني أو البريد الإلكتروني أو الهاتف أو تطبيق واتساب لا تشكل مشورة طبية مباشرة أو تشخيصاً سريرياً أو توصية علاجية ملزمة، ولا تنشئ علاقة تعاقدية بين الطبيب والمريض بينك وبين ندوة للرعاية الصحية.'
    : isFr
    ? 'Les informations communiquées via ce site web, par e-mail, téléphone ou WhatsApp ne constituent en aucun cas un avis médical direct, un diagnostic ou une recommandation clinique, et n\'établissent aucune relation médecin-patient entre vous et NadwaHealthcare.'
    : isRu
    ? 'Информация, передаваемая через данный сайт, электронную почту, телефон или WhatsApp, не является прямой медицинской консультацией, постановкой диагноза или клиническим назначением и не устанавливает отношений «врач-пациент» между вами и NadwaHealthcare.'
    : 'Information communicated through this website, by email, phone, or WhatsApp does not constitute medical advice, diagnosis, or clinical recommendation, nor does it establish a doctor-patient relationship between you and NadwaHealthcare.';

  const sec1P2 = isAr
    ? 'الآراء الطبية التقديرية وتكلفة العلاج المقدمة عبر ندوة للرعاية الصحية هي آراء صادرة مباشرة عن أطباء وجراحين مرخصين ومستقلين يمارسون عملهم في المستشفيات الهندية المعتمدة دولياً. إن العلاقة الرسمية بين الطبيب والمريض تنشأ حصراً وبشكل مباشر بين المريض والطبيب المعالج المرخص في الهند.'
    : isFr
    ? 'Les avis médicaux préliminaires et les devis transmis par NHC sont émis directement par des médecins et chirurgiens agréés exerçant dans les hôpitaux partenaires accrédités en Inde. Toute relation médicale formelle s\'établit exclusivement entre le patient et le médecin traitant agréé en Inde.'
    : isRu
    ? 'Предварительные медицинские заключения и расчеты стоимости формируются непосредственно лицензированными врачами и хирургами аккредитованных индийских клиник. Официальные взаимоотношения «врач-пациент» возникают исключительно между пациентом и лечащим врачом в Индии.'
    : 'Preliminary medical opinions and treatment estimates provided through NHC are direct opinions rendered by third-party licensed doctors and surgeons practicing at accredited partner hospitals. Any formal doctor-patient relationship is established exclusively between the patient and the licensed treating physician in India.';

  const sec2Title = isAr
    ? '٢. عدم وجود ضمانات طبية أو نتائج مؤكدة'
    : isFr
    ? '2. Absence de garanties de résultats médicaux'
    : isRu
    ? '2. Отсутствие медицинских гарантий'
    : '2. No Medical Guarantees or Warranties';

  const sec2P1 = isAr
    ? 'الطب والجراحة ليسا من العلوم الدقيقة المطلقة. نظراً لاختلاف الاستجابة البيولوجية والمناعية لكل مريض وتطور الحالة الصحية ووجود أمراض مصاحبة، فإنه لا يمكن بأي حال من الأحوال ضمان نتائج طبية أو جراحية محددة أو الشفاء التام بنسبة 100%.'
    : isFr
    ? 'La médecine et la chirurgie ne sont pas des sciences exactes. En raison de la variabilité biologique individuelle, de l\'évolution des pathologies et des antécédents médicaux, aucun résultat clinique, succès chirurgical ou guérison ne peut être garanti.'
    : isRu
    ? 'Медицина и хирургия не являются точными науками. В силу индивидуальных биологических особенностей, течения заболеваний и иммунного ответа ни один клинический исход, результат операции или выздоровление не могут быть гарантированы.'
    : 'Medicine and surgery are not exact sciences. Due to variations in individual human biology, disease progression, immune responses, and pre-existing medical conditions, no medical outcome, surgical result, or cure can be guaranteed.';

  const sec2P2 = isAr
    ? 'ترفض ندوة للرعاية الصحية صراحة أي ادعاء بنسب نجاح مضمونة أو شفاء كامل دون مضاعفات. إن جميع التدخلات الجراحية والعلاجية تنطوي على مخاطر سريرية متأصلة يجب مناقشتها بدقة ومباشرة مع الجراح المعالج قبل اتخاذ أي قرار.'
    : isFr
    ? 'NadwaHealthcare réfute expressément toute allégation de taux de réussite garanti ou de guérison à 100%. Tout acte médical ou chirurgical comporte des risques inhérents qui doivent être discutés directement avec l\'équipe chirurgicale.'
    : isRu
    ? 'NadwaHealthcare категорически отвергает любые заявления о 100% гарантии успеха или отсутствии осложнений. Любое хирургическое вмешательство сопряжено с рисками, которые должны быть подробно обсуждены непосредственно с хирургом.'
    : 'NadwaHealthcare explicitly rejects any claim of guaranteed success rates, 100% cure, or complications-free treatments. All prospective surgical and medical interventions involve intrinsic clinical risks that should be thoroughly discussed directly with the operating surgeon.';

  const sec3Title = isAr
    ? '٣. وجوب الفحص السريري المباشر في المستشفى'
    : isFr
    ? '3. Nécessité d\'une consultation médicale directe sur place'
    : isRu
    ? '3. Необходимость очной консультации и диагностики'
    : '3. Requirement for Direct Medical Consultation';

  const sec3P1 = isAr
    ? 'التقييمات الطبية الأولية التي تُجرى عن بُعد استناداً إلى صور الأشعة أو ملفات DICOM أو تقارير الخزعة هي تقييمات استرشادية أولية. يتم تأكيد التشخيص النهائي والخطة الجراحية ومدى ملاءمة المريض للعملية فقط بعد الفحص السريري الحضوري والفحوصات المخبرية وتقييم التخدير داخل المستشفى في الهند.'
    : isFr
    ? 'Les évaluations effectuées à distance à partir d\'imageries médicales, de scanners ou de rapports de laboratoire sont préliminaires. Le diagnostic final, le protocole opératoire et l\'éligibilité chirurgicale ne sont validés qu\'après l\'examen clinique en présentiel et le bilan pré-opératoire à l\'hôpital en Inde.'
    : isRu
    ? 'Дистанционные оценки на основании выписок, МРТ, КТ и анализов являются предварительными. Окончательный клинический диагноз, план лечения и допуск к операции определяются только после очного осмотра и предоперационного обследования в клинике в Индии.'
    : 'Remote evaluations conducted using scans, digital DICOM files, or pathology reports are preliminary. The final diagnosis, surgical plan, and treatment suitability can only be confirmed after in-person clinical examination, secondary diagnostic validations, and anesthetic workups conducted at the hospital in India.';

  const sec4Title = isAr
    ? '٤. تنويه حالات الطوارئ الطبية الحادة'
    : isFr
    ? '4. Avertissement concernant les urgences vitales'
    : isRu
    ? '4. Предупреждение об экстренных состояниях'
    : '4. Emergency Healthcare Warning';

  const sec4P1 = isAr
    ? 'هذا الموقع وقنوات التواصل الخاصة بنا غير مخصصة للحالات الطارئة المهددة للحياة. إذا كنت أنت أو أحد أفراد عائلتك تعاني من ألم حاد في الصدر أو نزيف غير مسيطر عليه أو فقدان للوعي أو ضيق تنفس حاد في بلد إقامتك، يرجى التوجه فوراً إلى أقرب قسم طوارئ أو الاتصال بالإسعاف فوراً.'
    : isFr
    ? 'Ce site web et nos canaux d\'assistance ne sont pas destinés aux urgences médicales vitales immédiates. Si vous ou un proche présentez des douleurs thoraciques aiguës, une hémorragie sévère, une perte de connaissance ou une détresse respiratoire dans votre pays de résidence, contactez immédiatement les services d\'urgence locaux.'
    : isRu
    ? 'Данный сайт и каналы связи не предназначены для оказания экстренной медицинской помощи при жизнеугрожающих состояниях. При острой боли в груди, кровотечении, потере сознания или нарушении дыхания в вашей стране немедленно вызовите скорую медицинскую помощь.'
    : 'This website and our international intake channels are not designed for life-threatening acute medical emergencies. If you or a loved one is experiencing severe acute chest pain, uncontrolled hemorrhage, loss of consciousness, or sudden respiratory distress in your home country, please contact your local emergency services or nearest hospital emergency room immediately.';

  const footerNote = isAr
    ? 'لأي استفسار إضافي بخصوص سياستنا التشغيلية والتنظيمية، يرجى مراسلة قسم الشؤون القانونية على'
    : isFr
    ? 'Pour toute précision relative à nos mentions légales et opérationnelles, contactez notre département juridique à'
    : isRu
    ? 'По вопросам юридической и операционной структуры обращайтесь в юридический отдел:'
    : 'For further clarification on our operational structure, please write to our legal desk at';

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/contact" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>
    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <div class="bg-white min-h-screen">
        <header class="bg-[#08221E] text-white py-12 lg:py-16 bg-dark-dots border-b border-teal-900/60">
          <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" class="py-3 text-xs md:text-sm text-slate-300">
              <ol class="flex items-center flex-wrap gap-1.5">
                <li>
                  <a href="${prefix || '/'}" class="flex items-center gap-1 text-slate-300 hover:text-teal-300 font-medium">
                    <span>${breadcrumbHome}</span>
                  </a>
                </li>
                <li><span class="text-slate-400">/</span></li>
                <li><span class="font-semibold text-white" aria-current="page">${breadcrumbDisclaimer}</span></li>
              </ol>
            </nav>
            <div class="mt-4">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-3">
                ${badgeText}
              </span>
              <h1 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                ${headingText}
              </h1>
              <p class="mt-2 text-xs sm:text-sm text-slate-300">
                ${subtitleText}
              </p>
            </div>
          </div>
        </header>

        <article class="py-14 lg:py-20">
          <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-xs sm:text-sm text-slate-600 leading-relaxed text-start">
            <section class="p-6 rounded-3xl bg-amber-50 border-2 border-amber-300/80 shadow-sm space-y-3">
              <div class="flex items-center gap-2 text-amber-900 font-bold text-sm sm:text-base">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                <h2>${highlightTitle}</h2>
              </div>
              <p class="text-amber-950/90 leading-relaxed">
                ${highlightText}
              </p>
            </section>

            <section class="space-y-3">
              <h2 class="text-base sm:text-lg font-bold text-slate-900">
                ${sec1Title}
              </h2>
              <p>${sec1P1}</p>
              <p>${sec1P2}</p>
            </section>

            <section class="space-y-3">
              <h2 class="text-base sm:text-lg font-bold text-slate-900">
                ${sec2Title}
              </h2>
              <p>${sec2P1}</p>
              <p>${sec2P2}</p>
            </section>

            <section class="space-y-3">
              <h2 class="text-base sm:text-lg font-bold text-slate-900">
                ${sec3Title}
              </h2>
              <p>${sec3P1}</p>
            </section>

            <section class="space-y-3">
              <h2 class="text-base sm:text-lg font-bold text-slate-900">
                ${sec4Title}
              </h2>
              <p>${sec4P1}</p>
            </section>

            <footer class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
              ${footerNote} <a href="mailto:info@nadwahealthcare.com" class="text-teal-600 font-semibold underline">info@nadwahealthcare.com</a>.
            </footer>
          </div>
        </article>
      </div>
    </main>
  </div>`;
}

function getCriticalServicesHtml(lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';
  const breadcrumbHome = isAr ? 'الرئيسية' : isFr ? 'Accueil' : isRu ? 'Главная' : 'Home';
  const breadcrumbServices = isAr ? 'الخدمات' : isFr ? 'Services' : isRu ? 'Услуги' : 'Services';
  const badgeText = isAr ? 'خدمات المرضى الدوليين المتكاملة' : isFr ? 'Conciergerie Internationale de A à Z' : isRu ? 'Полное сопровождение пациентов' : 'End-to-End International Patient Concierge';
  const h1Title = isAr ? 'خدمات المرضى الدوليين <span class="text-teal-400">ومسار الرحلة العلاجية</span>' : isFr ? 'Services aux Patients Internationaux <span class="text-teal-400">&amp; Parcours</span>' : isRu ? 'Услуги для Иностранных Пациентов <span class="text-teal-400">в Индии</span>' : 'International Patient <span class="text-teal-400">Services &amp; Journey</span>';
  const leadDesc = isAr
    ? 'نوفر دعماً منظماً وشاملاً طوال رحلتكم العلاجية في الهند عبر 11 خطوة واضحة تبدأ بالرأي الطبي المجاني وخطاب التأشيرة خلال 24-48 ساعة.'
    : isFr
    ? 'Nous offrons un accompagnement structuré en 11 étapes pour votre parcours médical en Inde : avis médical gratuit, lettre visa VIL en 24-48h, accueil aéroport et suivi.'
    : isRu
    ? 'Мы обеспечиваем полное 11-этапное сопровождение лечения в Индии: бесплатное мнение врача, приглашение VIL за 24-48 часов, трансфер и переводчики.'
    : 'Structured, compassionate assistance throughout your medical travel to Delhi NCR, India—from free medical opinions and 24-48h Visa Invitation Letters (VIL) to airport transfers, Arabic/Russian/French interpreters, accommodation, and post-op follow-up.';
  const timelineHeading = isAr ? 'الخطوات الـ 11 لرحلتك العلاجية' : isFr ? 'Les 11 Étapes de Votre Parcours Médical' : isRu ? '11 Этапов Вашего Лечения в Индии' : 'The 11 Milestones of Your Care Journey';
  const seoGuide = SERVICES_SEO_GUIDE[lang] || SERVICES_SEO_GUIDE.en;

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <div class="relative z-50 bg-[#051714] text-slate-300 text-xs py-1.5 px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
        <div class="flex items-center gap-3">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">${deskTitle}</span>
          <a href="tel:+919648578320">${emergencyText}</a>
        </div>
      </div>
    </div>
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 sm:h-20">
        <a href="${prefix || '/'}" class="flex items-center gap-2">
          <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 font-black text-xs">NHC</span>
          <span class="text-base sm:text-xl font-black text-white">Nadwa <span class="text-teal-400">Healthcare</span></span>
        </a>
        <a href="${prefix}/contact" class="px-3.5 py-1.5 rounded-full bg-teal-700 text-white font-bold text-xs sm:text-sm">${ctaConsult}</a>
      </div>
    </header>
    <main id="main-content" tabindex="-1" class="flex-grow w-full min-w-0">
      <section class="bg-[#08221E] text-white py-12 lg:py-16 border-b border-teal-900/60">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" class="py-2 text-xs text-slate-300">
            <a href="${prefix || '/'}" class="text-slate-300 hover:text-teal-300">${breadcrumbHome}</a> / <span class="font-semibold text-white">${breadcrumbServices}</span>
          </nav>
          <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-teal-500/20 text-teal-300 mt-3 mb-3">${badgeText}</span>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">${h1Title}</h1>
          <p class="mt-3 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">${leadDesc}</p>
        </div>
      </section>
      <section class="py-12 bg-slate-50">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">${timelineHeading}</h2>
          <div class="space-y-4">
            ${servicesJourneyData.map((step) => {
              const locStep = getLocalizedServiceStep(step, lang);
              return `
              <article class="bg-white rounded-2xl p-6 border border-slate-200">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span class="text-xs font-bold uppercase text-teal-700">Step ${step.step} • ${escapeHtml(step.category)}</span>
                  <span class="text-xs font-semibold text-slate-600">${escapeHtml(step.providerType)}</span>
                </div>
                <h3 class="text-lg font-bold text-slate-900 mb-2">${escapeHtml(locStep.title)}</h3>
                <p class="text-sm text-slate-700 leading-relaxed mb-3">${escapeHtml(locStep.shortDesc)}</p>
                <ul class="space-y-1 text-xs sm:text-sm text-slate-600">
                  ${locStep.detailedProcess.map(p => `<li>• ${escapeHtml(p)}</li>`).join('')}
                </ul>
              </article>`;
            }).join('')}
          </div>
        </div>
      </section>
      <section class="py-12 bg-white border-t border-slate-200">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-teal-50/50 rounded-2xl p-6 border border-teal-200">
            <h2 class="text-lg font-bold text-slate-900 mb-3">Direct NHC Responsibilities (100% Free to Patients)</h2>
            <ul class="space-y-2 text-sm text-slate-700">
              ${scopeBreakdown.directNHC.map(item => `<li>✓ ${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
          <div class="bg-slate-50 rounded-2xl p-6 border border-slate-200">
            <h2 class="text-lg font-bold text-slate-900 mb-3">Hospital &amp; Partner Logistics (Paid Directly to Providers)</h2>
            <ul class="space-y-2 text-sm text-slate-600">
              ${scopeBreakdown.thirdPartyOrInstitutional.map(item => `<li>• ${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>
      ${renderSeoGuideHtml(seoGuide)}
    </main>
  </div>`;
}

function getDoctorsExtraHtml(lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const searchPlaceholder = isAr ? 'ابحث عن طبيب بالاسم أو التخصص...' : isFr ? 'Rechercher un médecin par nom ou spécialité...' : isRu ? 'Поиск врача по имени или специальности...' : 'Search doctor by name or specialty...';
  const specialtyLabel = isAr ? 'التخصص:' : isFr ? 'Spécialité :' : isRu ? 'Специальность:' : 'Specialty:';
  const cityLabel = isAr ? 'المدينة:' : isFr ? 'Ville :' : isRu ? 'Город:' : 'City:';
  const allLabel = isAr ? 'الكل' : isFr ? 'Tous' : isRu ? 'Все' : 'All';
  const showingText = isAr ? 'عرض' : isFr ? 'Affichage de' : isRu ? 'Показано' : 'Showing';
  const doctorsCountText = isAr ? 'طبيب أخصائي معتمد' : isFr ? 'médecins spécialistes vérifiés' : isRu ? 'сертифицированных врачей' : 'verified specialist doctors';
  const accreditedText = isAr ? 'أطباء معتمدون NABH / JCI' : isFr ? 'Corps médical accrédité NABH / JCI' : isRu ? 'Врачи клиник NABH / JCI' : 'NABH / JCI Hospital Faculty';

  const drAnantDesc = isAr
    ? 'أحد أبرز جراحي المسالك البولية وزراعة الكلى في الهند مع أكثر من 3500 عملية زراعة كلى ناجحة.'
    : isFr
    ? 'L\'un des urologues et chirurgiens de greffe rénale les plus renommés en Inde avec plus de 3500 greffes.'
    : isRu
    ? 'Ведущий уролог и трансплантолог Индии: более 3500 пересадок почек и роботических операций.'
    : 'One of India\'s foremost urologists and kidney transplant surgeons. Performed over 3,500 kidney transplants with international acclaim.';
  const viewDoc = isAr ? 'الملف الشخصي' : isFr ? 'Voir profil' : isRu ? 'Профиль врача' : 'View Profile';
  const reqCons = isAr ? 'استشارة فيديو' : isFr ? 'Téléconsultation' : isRu ? 'Видеоконсультация' : 'Video Consult';
  const bookVideoWhatsapp = isAr
    ? 'احجز استشارة فيديو / واتساب'
    : isFr
    ? 'Téléconsultation / WhatsApp'
    : isRu
    ? 'Видеоконсультация / WhatsApp'
    : 'Book Video Consultation / WhatsApp';

  return `
    <section class="py-8 bg-slate-50 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div class="relative w-full lg:w-96">
            <svg class="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" stroke-width="2"></circle><path stroke-width="2" d="m21 21-4.3-4.3"></path></svg>
            <input id="ssg-doctors-search" name="doctorSearch" type="text" placeholder="${searchPlaceholder}" class="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-300 text-xs sm:text-sm bg-white" readonly />
          </div>
          <div class="flex items-center gap-2 w-full lg:w-auto">
            <span class="text-xs font-bold text-slate-700 flex items-center gap-1 shrink-0">
              <svg class="w-3.5 h-3.5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"></path></svg>
              ${specialtyLabel}
            </span>
            <div class="w-full sm:w-auto px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 bg-white">${allLabel}</div>
          </div>
          <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <span class="text-xs font-bold text-slate-700 flex items-center gap-1 mr-1">
              <svg class="w-3.5 h-3.5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3" stroke-width="2"></circle></svg>
              ${cityLabel}
            </span>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#08221E] text-teal-300 shadow-sm">${allLabel}</span>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-700 border border-slate-200">New Delhi</span>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-700 border border-slate-200">Gurugram</span>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-700 border border-slate-200">Noida</span>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-700 border border-slate-200">Faridabad</span>
          </div>
        </div>
      </div>
    </section>
    <section class="py-8 lg:py-12 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-8">
          <p class="text-xs sm:text-sm text-slate-600">
            ${showingText} <strong class="text-slate-900">27</strong> ${doctorsCountText}
          </p>
          <div class="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path stroke-width="2" d="m9 12 2 2 4-4"></path></svg>
            <span>${accreditedText}</span>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <div class="group bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
            <div class="relative h-60 w-full overflow-hidden bg-slate-100 aspect-[5/6]">
              <img
                src="/images/doctors/dr-anant-kumar.webp"
                alt="Dr. Anant Kumar"
                width="400"
                height="480"
                loading="eager"
                decoding="sync"
                fetchpriority="high"
                class="w-full h-full object-cover object-top aspect-[5/6]"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div class="absolute top-3 left-3 flex items-center gap-2">
                <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-[#08221E]/90 text-teal-300 border border-teal-500/30">
                  New Delhi
                </span>
              </div>
              <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                <span class="flex items-center gap-1 font-medium text-slate-200 truncate">
                  Max Super Speciality Hospital, Saket
                </span>
                <span class="text-[11px] text-teal-200 bg-black/40 px-2 py-0.5 rounded font-bold shrink-0 ml-1">
                  36+ Yrs Exp
                </span>
              </div>
            </div>
            <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <a href="${prefix}/doctors/dr-anant-kumar">
                  <h3 class="text-base sm:text-lg font-bold text-slate-900 line-clamp-1">
                    Dr. Anant Kumar
                  </h3>
                </a>
                <p class="mt-1 text-xs text-teal-700 font-semibold line-clamp-1">
                  Chairman - Urology, Renal Transplant & Robotics
                </p>
                <p class="mt-3 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                  ${drAnantDesc}
                </p>
              </div>
              <div class="mt-5 pt-4 border-t border-slate-100 space-y-2">
                <div class="flex items-center gap-2">
                  <a href="${prefix}/doctors/dr-anant-kumar" class="flex-1 text-center py-2.5 px-3 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">
                    ${viewDoc}
                  </a>
                  <a href="${prefix}/doctors/dr-anant-kumar" class="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow-sm">
                    <span>${reqCons}</span>
                  </a>
                </div>
                <a href="https://wa.me/919648578320?text=${encodeURIComponent('Hello NHC, I would like to book a Video Consultation / check OPD fees with Dr. Anant Kumar (Max Super Speciality Hospital, Saket).')}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs">
                  <span>${bookVideoWhatsapp}</span>
                </a>
              </div>
            </div>
          </div>
          ${doctorsData.filter(d => d.slug !== 'dr-anant-kumar').slice(0, 8).map(doc => {
            const locD = getLocalizedDoctor(doc, lang);
            const waHref = `https://wa.me/919648578320?text=${encodeURIComponent(`Hello NHC, I would like to book a Video Consultation / check OPD fees with ${doc.name} (${doc.hospitalName}).`)}`;
            return `
            <article class="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm flex flex-col justify-between">
              <div>
                <span class="text-xs font-bold text-teal-700">${escapeHtml(locD.specialty)} • ${escapeHtml(doc.city)}</span>
                <h3 class="text-base font-bold text-slate-900 mt-1"><a href="${prefix}/doctors/${doc.slug}">${escapeHtml(doc.name)}</a></h3>
                <p class="text-xs text-slate-600 mt-1">${escapeHtml(locD.designation)} — ${escapeHtml(getLocalizedHospitalName(doc.hospitalName, lang))}</p>
                <p class="text-xs text-slate-600 mt-2 leading-relaxed">${escapeHtml(locD.bio)}</p>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs font-bold">
                <div class="flex items-center justify-between">
                  <span class="text-slate-700">${escapeHtml(locD.experienceFormatted)}</span>
                  <a href="${prefix}/doctors/${doc.slug}" class="text-teal-700 hover:underline">${viewDoc}</a>
                </div>
                <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold">
                  <span>${bookVideoWhatsapp}</span>
                </a>
              </div>
            </article>`;
          }).join('')}
        </div>
      </div>
    </section>
    ${renderSeoGuideHtml(DOCTORS_SEO_GUIDE[lang] || DOCTORS_SEO_GUIDE.en)}`;
}

function getHospitalsExtraHtml(lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const searchPlaceholder = isAr ? 'ابحث عن مستشفى بالاسم أو المدينة...' : isFr ? 'Rechercher un hôpital par nom ou ville...' : isRu ? 'Поиск клиники по названию или городу...' : 'Search hospital by name or city...';
  const cityLabel = isAr ? 'المدينة:' : isFr ? 'Ville :' : isRu ? 'Город:' : 'City:';
  const allLabel = isAr ? 'الكل' : isFr ? 'Tous' : isRu ? 'Все' : 'All';
  const showingText = isAr ? 'عرض' : isFr ? 'Affichage de' : isRu ? 'Показано' : 'Showing';
  const hospitalsCountText = isAr ? 'مستشفى معتمد شريك' : isFr ? 'hôpitaux partenaires accrédités' : isRu ? 'аккредитованных клиник-партнеров' : 'accredited partner hospitals';
  const accreditedText = isAr ? 'مستشفيات معتمدة JCI & NABH' : isFr ? 'Centres accrédités JCI & NABH' : isRu ? 'Клиники JCI и NABH' : 'JCI & NABH Accredited Centers';

  const sanarName = isAr ? 'مستشفيات سنار الدولية' : isFr ? 'Hôpitaux Internationaux Sanar' : isRu ? 'Международная клиника Санар' : 'Sanar International Hospitals';
  const sanarCity = isAr ? 'غوروغرام' : 'Gurugram';
  const featuredTag = isAr ? 'مركز متميز' : isFr ? 'Hub d\'excellence' : isRu ? 'Ведущий центр' : 'Featured Hub';
  const sanarBeds = isAr ? '+130 سرير (35 عناية مركزة)' : isFr ? '130+ lits (35 soins intensifs)' : isRu ? '130+ коек (35 реанимация)' : '130+ Beds (35 ICU Beds)';
  const sanarDist = isAr ? 'حوالي 18 كم من المطار' : isFr ? 'Env. 18 km aéroport' : isRu ? 'Прим. 18 км от аэропорта' : 'Approx. 18 km';
  const sanarDesc = isAr
    ? 'مستشفى رعاية رباعية متطور على طريق غولف كورس بغوروغرام، متخصص في زراعة الكبد والكلى ونخاع العظم والأورام.'
    : isFr
    ? 'Hôpital de soins quaternaires à Gurugram, spécialisé en greffes hépatiques et rénales, moëlle osseuse et neurochirurgie.'
    : isRu
    ? 'Ведущий центр четвертичного уровня: трансплантация органов, онкология, кардиохирургия и нейрохирургия.'
    : 'A premier quaternary care super-speciality hospital on Golf Course Road, Gurugram, specialized in complex liver and kidney transplants, bone marrow transplants, neurosciences, and advanced oncology.';
  const viewHosp = isAr ? 'عرض المستشفى' : isFr ? 'Voir l\'hôpital' : isRu ? 'О клинике' : 'View Hospital';
  const reqCare = isAr ? 'طلب رعاية' : isFr ? 'Demande de soins' : isRu ? 'Заявка' : 'Request Care';

  return `
    <section class="bg-teal-50 border-b border-teal-200/80 py-3.5 px-4 sm:px-6">
      <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
        <div class="flex items-center gap-2 text-teal-950 font-medium">
          <span>Comparing accreditations, ICU safety standards, and DEL airport distances across Delhi NCR?</span>
        </div>
        <a
          href="${prefix}/blog/top-nabh-jci-accredited-hospitals-delhi-ncr"
          class="inline-flex items-center gap-1.5 font-bold text-teal-700 hover:text-teal-900 underline underline-offset-4 shrink-0"
        >
          <span>Compare Top NABH & JCI Accredited Hospitals in Delhi NCR</span>
        </a>
      </div>
    </section>
    <section class="py-8 bg-slate-50 border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div class="relative w-full lg:w-96">
            <svg class="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" stroke-width="2"></circle><path stroke-width="2" d="m21 21-4.3-4.3"></path></svg>
            <input id="ssg-hospitals-search" name="hospitalSearch" type="text" placeholder="${searchPlaceholder}" class="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-300 text-xs sm:text-sm bg-white" readonly />
          </div>
          <div class="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <span class="text-xs font-bold text-slate-700 flex items-center gap-1 mr-1">
              <svg class="w-3.5 h-3.5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3" stroke-width="2"></circle></svg>
              ${cityLabel}
            </span>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#08221E] text-teal-300 shadow-sm">${allLabel}</span>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-700 border border-slate-200">New Delhi</span>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-700 border border-slate-200">Gurugram</span>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-700 border border-slate-200">Noida</span>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white text-slate-700 border border-slate-200">Faridabad</span>
          </div>
        </div>
      </div>
    </section>
    <section class="py-8 lg:py-12 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-8">
          <p class="text-xs sm:text-sm text-slate-600">
            ${showingText} <strong class="text-slate-900">10</strong> ${hospitalsCountText}
          </p>
          <div class="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path stroke-width="2" d="m9 12 2 2 4-4"></path></svg>
            <span>${accreditedText}</span>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <div class="group bg-white rounded-3xl border border-slate-200/90 shadow-sm flex flex-col overflow-hidden">
            <div class="relative h-52 w-full overflow-hidden bg-slate-100 aspect-[16/9]">
              <img
                src="/images/hospitals/sanar-international-hospital.webp"
                alt="${sanarName}"
                width="600"
                height="320"
                loading="eager"
                decoding="sync"
                fetchpriority="high"
                class="w-full h-full object-cover aspect-[16/9]"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div class="absolute top-3 left-3 flex items-center gap-2">
                <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-[#08221E]/90 text-teal-300 border border-teal-500/30">
                  ${sanarCity}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-700 hover:bg-teal-800 text-white">
                  ${featuredTag}
                </span>
              </div>
              <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                <span class="flex items-center gap-1 font-medium text-slate-200">
                  <svg class="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path></svg>
                  ${sanarBeds}
                </span>
                <span class="text-[11px] text-teal-200 bg-black/40 px-2 py-0.5 rounded">
                  ${sanarDist}
                </span>
              </div>
            </div>
            <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <div class="flex flex-wrap gap-1.5 mb-2.5">
                  <span class="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                    <svg class="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path stroke-width="2" d="m9 12 2 2 4-4"></path></svg>
                    NABH Certified
                  </span>
                  <span class="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                    <svg class="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path stroke-width="2" d="m9 12 2 2 4-4"></path></svg>
                    NABL Accredited
                  </span>
                </div>
                <a href="${prefix}/hospitals/sanar-international-hospital">
                  <h3 class="text-base sm:text-lg font-bold text-slate-900 line-clamp-1">
                    ${sanarName}
                  </h3>
                </a>
                <p class="mt-1 text-xs text-slate-700 flex items-center gap-1">
                  <svg class="w-3.5 h-3.5 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3" stroke-width="2"></circle></svg>
                  <span class="truncate">Golf Course Road, Sector 53, Gurugram</span>
                </p>
                <p class="mt-3 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                  ${sanarDesc}
                </p>
              </div>
              <div class="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                <a href="${prefix}/hospitals/sanar-international-hospital" class="flex-1 text-center py-2.5 px-3 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">
                  ${viewHosp}
                </a>
                <a href="${prefix}/hospitals/sanar-international-hospital" class="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-extrabold shadow-sm">
                  <span>${reqCare}</span>
                </a>
              </div>
            </div>
          </div>
          ${hospitalsData.filter(h => h.slug !== 'sanar-international-hospital').map(hosp => {
            const locH = getLocalizedHospital(hosp, lang);
            return `
            <article class="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm flex flex-col justify-between">
              <div>
                <span class="text-xs font-bold text-teal-700">${escapeHtml(locH.city)} • ${escapeHtml(hosp.accreditation.join(', '))}</span>
                <h3 class="text-base font-bold text-slate-900 mt-1"><a href="${prefix}/hospitals/${hosp.slug}">${escapeHtml(getLocalizedHospitalName(hosp.name, lang))}</a></h3>
                <p class="text-xs text-slate-600 mt-1">${escapeHtml(hosp.locationDetail)}</p>
                <p class="text-xs text-slate-600 mt-2 leading-relaxed">${escapeHtml(locH.shortDesc)}</p>
              </div>
              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                <span class="text-slate-700">${escapeHtml(locH.bedCapacity)} • ${escapeHtml(locH.distanceFromAirport)}</span>
                <a href="${prefix}/hospitals/${hosp.slug}" class="text-teal-700 hover:underline">${viewHosp}</a>
              </div>
            </article>`;
          }).join('')}
        </div>
      </div>
    </section>
    ${renderSeoGuideHtml(HOSPITALS_SEO_GUIDE[lang] || HOSPITALS_SEO_GUIDE.en)}`;
}

function getCriticalPageHeaderHtml(
  lang: 'en' | 'ar' | 'fr' | 'ru',
  breadcrumbLabel: string,
  badgeText: string,
  titleHtml: string,
  descText: string,
  extraContentHtml: string = ''
): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';
  const breadcrumbHome = isAr ? 'الرئيسية' : isFr ? 'Accueil' : isRu ? 'Главная' : 'Home';

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/treatments" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm hover:bg-teal-400 transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>
    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <div class="bg-white min-h-screen">
        <section class="bg-[#08221E] text-white py-12 lg:py-16 bg-dark-dots border-b border-teal-900/60">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" class="py-3 text-xs md:text-sm text-slate-300">
              <ol class="flex items-center flex-wrap gap-1.5">
                <li>
                  <a href="${prefix || '/'}" class="flex items-center gap-1 text-slate-300 hover:text-teal-300 font-medium">
                    <span>${breadcrumbHome}</span>
                  </a>
                </li>
                <li><span class="text-slate-400">/</span></li>
                <li><span class="font-semibold text-white" aria-current="page">${breadcrumbLabel}</span></li>
              </ol>
            </nav>
            <div class="mt-4 max-w-3xl">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30 mb-3">
                ${badgeText}
              </span>
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                ${titleHtml}
              </h1>
              <p class="mt-3 text-xs sm:text-base text-slate-300 leading-relaxed">
                ${descText}
              </p>
            </div>
          </div>
        </section>
        ${extraContentHtml}
      </div>
    </main>
  </div>`;
}

function getCriticalTreatmentDetailsHtml(treat: any, lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const loc = getLocalizedTreatment(treat, lang);
  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';
  const breadcrumbHome = isAr ? 'الرئيسية' : isFr ? 'Accueil' : isRu ? 'Главная' : 'Home';
  const breadcrumbTreatments = isAr ? 'العلاجات' : isFr ? 'Soins' : isRu ? 'Лечение' : 'Treatments';
  const inIndiaSuffix = isAr ? 'في الهند' : isFr ? 'en Inde' : isRu ? 'в Индии' : 'in India';
  const getEstimateText = isAr ? 'احصل على تقدير التكلفة' : isFr ? 'Estimation de coût' : isRu ? 'Расчет стоимости' : 'Get Treatment Estimate';
  const waDeskText = isAr ? 'مكتب واتساب' : isFr ? 'Bureau WhatsApp' : isRu ? 'WhatsApp отдел' : 'WhatsApp Desk';
  const recStayLabel = isAr ? 'الإقامة المقترحة:' : isFr ? 'Séjour recommandé :' : isRu ? 'Срок пребывания:' : 'Recommended Stay:';
  const recoveryLabel = isAr ? 'التعافي:' : isFr ? 'Récupération :' : isRu ? 'Восстановление:' : 'Recovery:';

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/treatments" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm hover:bg-teal-400 transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>
    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <div class="bg-white min-h-screen">
        <section class="bg-[#08221E] text-white py-12 lg:py-16 bg-dark-dots border-b border-teal-900/60">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" class="py-3 text-xs md:text-sm text-slate-300">
              <ol class="flex items-center flex-wrap gap-1.5">
                <li><a href="${prefix || '/'}" class="text-slate-300 hover:text-teal-300 font-medium">${breadcrumbHome}</a></li>
                <li><span class="text-slate-400">/</span></li>
                <li><a href="${prefix}/treatments" class="text-slate-300 hover:text-teal-300 font-medium">${breadcrumbTreatments}</a></li>
                <li><span class="text-slate-400">/</span></li>
                <li><span class="font-semibold text-white" aria-current="page">${loc.title}</span></li>
              </ol>
            </nav>
            <div class="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-teal-700 hover:bg-teal-800 text-white inline-block mb-2">
                  ${loc.badge}
                </span>
                <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  ${loc.title} ${inIndiaSuffix}
                </h1>
                <p class="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                  ${loc.shortDesc}
                </p>
              </div>
              <div class="flex flex-wrap items-center gap-3">
                <a href="${prefix}/treatments" class="px-6 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-teal-600/25">
                  ${getEstimateText}
                </a>
                <span class="px-5 py-3 rounded-full bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  <span>${waDeskText}</span>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section class="py-12 lg:py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div class="lg:col-span-2 space-y-12">
                <div class="rounded-3xl overflow-hidden border border-slate-200 shadow-md h-64 sm:h-80 relative aspect-[5/2]">
                  <img
                    src="${treat.image}"
                    alt="${loc.title}"
                    width="800"
                    height="320"
                    loading="eager"
                    fetchpriority="high"
                    decoding="sync"
                    class="w-full h-full object-cover aspect-[5/2]"
                  />
                  <div class="absolute bottom-4 left-4 right-4 bg-[#08221E]/90 p-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-white text-xs">
                    <span class="flex items-center gap-2 font-bold text-teal-300">
                      <span>${recStayLabel} ${escapeHtml(loc.recommendedStay)}</span>
                    </span>
                    <span class="text-slate-200">
                      ${recoveryLabel} ${escapeHtml(loc.recoveryTimeline || treat.recoveryTimeline)}
                    </span>
                  </div>
                </div>

                <div>
                  <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">${isAr ? 'نظرة سريرية عامة والتقنيات' : isFr ? 'Aperçu Clinique et Technologies' : isRu ? 'Клинический обзор и технологии' : 'Clinical Overview &amp; Technology'}</h2>
                  <p class="text-sm text-slate-700 leading-relaxed mb-3">${escapeHtml(loc.overview || treat.overview)}</p>
                  ${(treat.overviewParagraphs || []).map((p: string) => `<p class="text-sm text-slate-700 leading-relaxed mb-3">${escapeHtml(p)}</p>`).join('')}
                </div>

                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'الحالات التي يتم تقييمها وعلاجها' : isFr ? 'Pathologies Évaluées et Traitées' : isRu ? 'Заболевания, подлежащие лечению' : 'Conditions Evaluated &amp; Treated'}</h3>
                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                    ${(loc.conditionsTreated || treat.conditionsTreated || []).map((c: string) => `<li>✓ ${escapeHtml(c)}</li>`).join('')}
                  </ul>
                </div>

                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'الإجراءات والتدخلات الطبية المتقدمة' : isFr ? 'Procédures et Interventions Avancées' : isRu ? 'Передовые процедуры и операции' : 'Advanced Procedures &amp; Interventions'}</h3>
                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                    ${(loc.treatmentOptions || treat.treatmentOptions || []).map((opt: string) => `<li>• ${escapeHtml(opt)}</li>`).join('')}
                  </ul>
                </div>

                ${(treat.costComparison && treat.costComparison.length > 0) ? `
                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'مقارنة التكلفة التقديرية: الهند مقابل أمريكا وأوروبا' : isFr ? 'Comparatif des Coûts : Inde vs USA &amp; Europe' : isRu ? 'Сравнение стоимости: Индия, США и Европа' : 'Estimated Cost Comparison: India vs. US &amp; Europe'}</h3>
                  <div class="overflow-x-auto rounded-xl border border-slate-200">
                    <table class="w-full text-start border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr class="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                          <th class="py-2.5 px-3 text-start">Procedure</th>
                          <th class="py-2.5 px-3 text-start text-teal-800">India Cost (USD)</th>
                          <th class="py-2.5 px-3 text-start">US / Europe</th>
                          <th class="py-2.5 px-3 text-start text-emerald-700">Savings</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        ${treat.costComparison.map((row: any) => `
                          <tr>
                            <td class="py-2.5 px-3 font-semibold text-slate-900">${escapeHtml(row.procedure)}</td>
                            <td class="py-2.5 px-3 font-bold text-teal-700">${escapeHtml(row.indiaCostUsd)}</td>
                            <td class="py-2.5 px-3 text-slate-600">${escapeHtml(row.usEuropeCostUsd)}</td>
                            <td class="py-2.5 px-3 font-bold text-emerald-700">${escapeHtml(row.savings)}</td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>` : ''}

                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'مسار علاج المريض في الهند' : isFr ? 'Parcours de Soins du Patient en Inde' : isRu ? 'Этапы лечения пациента в Индии' : 'Patient Treatment Pathway in India'}</h3>
                  <div class="space-y-3">
                    ${(loc.treatmentPathway || treat.treatmentPathway || []).map((step: any) => `
                      <div class="p-4 rounded-xl bg-white border border-slate-200">
                        <h4 class="text-sm font-bold text-slate-900">0${step.step}. ${escapeHtml(step.title)}</h4>
                        <p class="text-xs sm:text-sm text-slate-600 mt-1">${escapeHtml(step.description)}</p>
                      </div>
                    `).join('')}
                  </div>
                </div>

                <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 class="text-base font-bold text-slate-900 mb-2">${isAr ? 'لماذا يختار المرضى الدوليون الهند' : isFr ? 'Pourquoi Choisir l\'Inde' : isRu ? 'Почему пациенты выбирают Индию' : `Why International Patients Choose India for ${escapeHtml(loc.title)}`}</h3>
                  <ul class="space-y-1.5 text-sm text-slate-700">
                    ${(loc.whyIndia || treat.whyIndia || []).map((r: string) => `<li>✓ ${escapeHtml(r)}</li>`).join('')}
                  </ul>
                </div>

                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'أفضل المستشفيات في دلهي إن سي آر' : isFr ? 'Hôpitaux Spécialisés à Delhi NCR' : isRu ? 'Ведущие клиники Дели NCR' : 'Specialized Hospital Centers in Delhi NCR'}</h3>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    ${hospitalsData.filter(h => (treat.hospitalIds || []).includes(h.id)).map(h => {
                      const locH = getLocalizedHospital(h, lang);
                      return `<a href="${prefix}/hospitals/${h.slug}" class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 block"><strong class="text-sm text-slate-900 block">${escapeHtml(getLocalizedHospitalName(h.name, lang))}</strong><span class="text-xs text-slate-600">${escapeHtml(locH.city)} • ${escapeHtml(locH.bedCapacity)}</span></a>`;
                    }).join('')}
                  </div>
                </div>

                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'كبار الأطباء والاستشاريين' : isFr ? 'Médecins Spécialistes et Chefs de Service' : isRu ? 'Ведущие врачи и заведующие отделениями' : 'Senior Consultants &amp; Department Leads'}</h3>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    ${doctorsData.filter(d => (treat.doctorIds || []).includes(d.id)).map(d => {
                      const locD = getLocalizedDoctor(d, lang);
                      return `<a href="${prefix}/doctors/${d.slug}" class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 block"><strong class="text-sm text-slate-900 block">${escapeHtml(d.name)}</strong><span class="text-xs text-slate-600">${escapeHtml(locD.experienceFormatted)} • ${escapeHtml(getLocalizedHospitalName(d.hospitalName, lang))}</span></a>`;
                    }).join('')}
                  </div>
                </div>

                ${(() => {
                  const relatedGuides = treat.slug === 'bone-marrow-transplant'
                    ? ['what-is-bone-marrow-types-diseases-care-guide', 'bone-marrow-transplant-cost-india-autologous-allogeneic', 'bone-marrow-transplant-success-rate-recovery-timeline-india', 'hla-matching-donor-medical-visa-rules-india-bmt', 'indian-medical-visa-guide-documents-invitation-letter']
                        .map((s) => blogsData.find((b) => b.slug === s))
                        .filter(Boolean)
                    : treat.slug === 'liver-transplant'
                    ? ['liver-transplant-cost-india-international-patients', 'living-donor-liver-transplant-rules-documents-india', 'liver-transplant-success-rate-recovery-timeline-india', 'liver-transplant-cost-in-india-complete-guide', 'indian-medical-visa-guide-documents-invitation-letter']
                        .map((s) => blogsData.find((b) => b.slug === s))
                        .filter(Boolean)
                    : blogsData.filter((b) => b.treatmentId === treat.slug || b.treatmentId === treat.id).slice(0, 4);
                  if (!relatedGuides.length) return '';
                  const sectionHeading = treat.slug === 'bone-marrow-transplant'
                    ? (isAr ? 'أدلة زراعة نخاع العظم ذات الصلة' : isFr ? 'Guides Connexes sur la Greffe de Moelle' : isRu ? 'Полезные гайды по трансплантации костного мозга' : 'Related BMT Guides &amp; Resources')
                    : treat.slug === 'liver-transplant'
                    ? (isAr ? 'أدلة زراعة الكبد ذات الصلة' : isFr ? 'Guides Connexes sur la Greffe du Foie' : isRu ? 'Полезные гайды по трансплантации печени' : 'Related Liver Transplant Guides &amp; Resources')
                    : (isAr ? 'أدلة علاجية ذات صلة' : isFr ? 'Guides Médicaux Connexes' : isRu ? 'Полезные руководства' : 'Related Treatment Guides');
                  return `
                  <div class="space-y-4">
                    <h3 class="text-lg font-bold text-slate-900">${sectionHeading}</h3>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      ${relatedGuides.map((g: any) => {
                        const lg = getLocalizedBlog(g, lang);
                        return `<a href="${prefix}/blog/${g.slug}" class="p-4 rounded-xl bg-slate-50 border border-slate-200 block"><span class="text-[10px] font-bold uppercase text-teal-700 block mb-1">${escapeHtml(lg.badge)}</span><strong class="text-sm text-slate-900 block">${escapeHtml(lg.h1Title)}</strong></a>`;
                      }).join('')}
                    </div>
                    <div class="p-5 rounded-2xl bg-[#08221E] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h4 class="text-sm font-extrabold">${escapeHtml(isAr ? 'هل تحتاج إلى تقييم طبي مجاني أو خطاب تأشيرة طبية؟' : isFr ? 'Besoin d\'un avis médical gratuit ou d\'une lettre de visa ?' : isRu ? 'Нужна бесплатная оценка лечения или визовое приглашение?' : `Need a Free ${loc.title} Cost Estimate &amp; Visa Letter?`)}</h4>
                        <p class="text-xs text-slate-200 mt-1">${escapeHtml(isAr ? 'أرسل تقاريرك الطبية عبر واتساب (+91 96485 78320) للرد خلال 24 ساعة.' : isFr ? 'Envoyez vos rapports médicaux sur WhatsApp (+91 96485 78320) sous 24h.' : isRu ? 'Отправьте выписки в WhatsApp (+91 96485 78320) — ответ за 24 часа.' : 'Send reports on WhatsApp (+91 96485 78320) for 24-hour specialist review & free Visa Invitation Letter.')}</p>
                      </div>
                      <a href="https://wa.me/919648578320" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shrink-0">WhatsApp Desk</a>
                    </div>
                  </div>`;
                })()}

                ${((loc.faqs || treat.faqs || []).length > 0) ? `
                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'الأسئلة الشائعة' : isFr ? 'Questions Fréquentes' : isRu ? 'Частые вопросы' : `Frequently Asked Questions on ${escapeHtml(loc.title)}`}</h3>
                  <div class="space-y-3">
                    ${(loc.faqs || treat.faqs || []).map((faq: any) => `
                      <div class="p-4 rounded-xl border border-slate-200 bg-white">
                        <h4 class="text-sm font-bold text-slate-900 mb-1">${escapeHtml(faq.question)}</h4>
                        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(faq.answer)}</p>
                      </div>
                    `).join('')}
                  </div>
                </div>` : ''}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>`;
}

function getCriticalDoctorDetailsHtml(doc: any, lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const loc = getLocalizedDoctor(doc, lang);
  const displayDoctorHeading = getBilingualDoctorName(doc.name, lang);
  const displayHospitalHeading = getBilingualHospitalName(doc.hospitalName, lang);
  const localizedDoctorSeo = lang !== 'en'
    ? getLocalizedDoctorSeoMeta(doc, lang, loc.designation, loc.specialty)
    : null;
  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';
  const breadcrumbHome = isAr ? 'الرئيسية' : isFr ? 'Accueil' : isRu ? 'Главная' : 'Home';
  const breadcrumbDoctors = isAr ? 'الأطباء' : isFr ? 'Médecins' : isRu ? 'Врачи' : 'Doctors';
  const consultButton = isAr ? 'استشر الأخصائي' : isFr ? 'Consulter le spécialiste' : isRu ? 'Консультация врача' : 'Consult Specialist';

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/doctors" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm hover:bg-teal-400 transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>
    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <div class="bg-white min-h-screen">
        <section class="bg-[#08221E] text-white py-12 lg:py-16 bg-dark-dots border-b border-teal-900/60">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" class="py-3 text-xs md:text-sm text-slate-300">
              <ol class="flex items-center flex-wrap gap-1.5">
                <li><a href="${prefix || '/'}" class="text-slate-300 hover:text-teal-300 font-medium">${breadcrumbHome}</a></li>
                <li><span class="text-slate-400">/</span></li>
                <li><a href="${prefix}/doctors" class="text-slate-300 hover:text-teal-300 font-medium">${breadcrumbDoctors}</a></li>
                <li><span class="text-slate-400">/</span></li>
                <li><span class="font-semibold text-white" aria-current="page">${escapeHtml(displayDoctorHeading)}</span></li>
              </ol>
            </nav>
            <div class="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-teal-700 hover:bg-teal-800 text-white inline-block mb-2">
                  ${loc.specialty}
                </span>
                <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  ${escapeHtml(displayDoctorHeading)}
                </h1>
                <p class="mt-2 text-xs sm:text-sm text-teal-300 font-medium">
                  ${loc.designation}
                </p>
                <p class="mt-1 text-xs text-slate-300 flex items-center gap-2">
                  <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path></svg>
                  <span>${escapeHtml(displayHospitalHeading)} (${loc.city})</span>
                </p>
                ${localizedDoctorSeo ? `<p class="mt-3 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-3xl">${escapeHtml(localizedDoctorSeo.openingSummary)}</p>` : ''}
              </div>
              <div class="flex flex-wrap items-center gap-3">
                <a href="${prefix}/doctors" class="px-6 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-teal-600/25">
                  ${consultButton}
                </a>
              </div>
            </div>
          </div>
        </section>
        <section class="py-12 lg:py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div class="lg:col-span-2 space-y-10">
                <div class="flex flex-col sm:flex-row gap-6 p-6 rounded-3xl bg-slate-50 border border-slate-200">
                  <img
                    src="${doc.image}"
                    alt="${doc.name}"
                    width="160"
                    height="160"
                    loading="eager"
                    fetchpriority="high"
                    decoding="sync"
                    style="aspect-ratio: 1 / 1;"
                    class="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl object-cover object-top border-2 border-white shadow-md shrink-0 mx-auto sm:mx-0 aspect-square"
                  />
                  <div class="space-y-3 flex-1 text-center sm:text-left">
                    <h2 class="text-xl sm:text-2xl font-bold text-slate-900">${escapeHtml(displayDoctorHeading)}</h2>
                    <p class="text-xs font-semibold text-teal-700">${loc.designation}</p>
                    <div class="text-xs text-slate-700">
                      <strong>${isAr ? 'المؤهلات:' : isFr ? 'Qualifications :' : isRu ? 'Квалификация:' : 'Qualifications:'}</strong> ${doc.qualifications}
                    </div>
                    <div class="text-xs text-slate-700">
                      <strong>${isAr ? 'المستشفى:' : isFr ? 'Hôpital :' : isRu ? 'Клиника:' : 'Hospital:'}</strong> ${escapeHtml(displayHospitalHeading)} (${loc.city})
                    </div>
                    ${doc.opdFeeInr && doc.opdFeeUsd ? `
                    <div class="mt-2 p-3.5 rounded-2xl bg-teal-50/80 border border-teal-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-start">
                      <div>
                        <span class="text-[11px] font-bold uppercase tracking-wider text-teal-800 block">
                          ${isAr ? 'رسوم الاستشارة التقديرية (OPD)' : isFr ? 'Tarif de consultation indicatif (OPD)' : isRu ? 'Ориентировочная стоимость консультации' : 'OPD Consultation Fee (Est.)'}
                        </span>
                        <div class="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                          ${escapeHtml(doc.opdFeeInr)} <span class="text-xs font-semibold text-teal-800">(${escapeHtml(doc.opdFeeUsd)})</span>
                        </div>
                        ${doc.consultationSummary ? `<p class="text-[11px] text-slate-600 mt-0.5 leading-snug">${escapeHtml(doc.consultationSummary)}</p>` : ''}
                      </div>
                      <a href="https://wa.me/919648578320?text=${encodeURIComponent(`Hello NHC, I would like to confirm OPD fees and book an appointment with ${doc.name} at ${doc.hospitalName.split('–')[0].trim()}.`)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs whitespace-nowrap inline-flex items-center justify-center shrink-0">
                        ${isAr ? 'تأكيد الرسوم والحجز' : isFr ? 'Confirmer & Réserver' : isRu ? 'Уточнить и записаться' : 'Confirm Fee & Book'}
                      </a>
                    </div>
                    ` : ''}
                  </div>
                </div>

                ${loc.highlights && loc.highlights.length > 0 ? `
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    ${loc.highlights.map((h: any) => `
                      <div class="relative p-5 rounded-2xl border border-slate-200/90 bg-white shadow-xs flex flex-col justify-between">
                        <div class="flex items-center justify-end mb-3">
                          <span class="text-xs font-black text-teal-900 bg-teal-50 border border-teal-200/80 px-2.5 py-0.5 rounded-full">${h.number}</span>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">${h.text}</p>
                      </div>
                    `).join('')}
                  </div>
                ` : ''}

                <div>
                  <h3 class="text-lg sm:text-xl font-bold text-slate-900 mb-3">${isAr ? 'نبذة عن الطبيب' : isFr ? 'Biographie' : isRu ? 'О враче' : 'Professional Background & Bio'}</h3>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${loc.bio}</p>
                </div>

                ${doc.expertise && doc.expertise.length > 0 ? `
                  <div>
                    <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'التخصص والخبرة السريرية' : isFr ? 'Spécialisations & Expertise' : isRu ? 'Специализация' : 'Specialization And Expertise'}</h3>
                    <div class="flex flex-wrap gap-2">
                      ${doc.expertise.map((exp: string, idx: number) => `
                        <span class="px-3.5 py-2 rounded-xl text-xs font-semibold ${idx === 0 ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700 border border-slate-200'}">${exp}</span>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                ${doc.awardsAndAchievements && doc.awardsAndAchievements.length > 0 ? `
                  <div>
                    <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'الجوائز والإنجازات' : isFr ? 'Prix et distinctions' : isRu ? 'Награды и достижения' : 'Honors & Key Achievements'}</h3>
                    <ul class="space-y-2">
                      ${doc.awardsAndAchievements.map((award: string) => `
                        <li class="p-3 rounded-xl bg-amber-50/50 border border-amber-200/60 text-xs text-amber-950 flex items-start gap-2">
                          <span class="text-amber-500 font-bold">★</span>
                          <span>${award}</span>
                        </li>
                      `).join('')}
                    </ul>
                  </div>
                ` : ''}

                ${loc.faqs && loc.faqs.length > 0 ? `
                  <div class="pt-6 border-t border-slate-200">
                    <h3 class="text-lg sm:text-xl font-bold text-slate-900 mb-4">${isAr ? `الأسئلة الشائعة حول الاستشارة والجراحة مع ${doc.name}` : isFr ? `Questions fréquentes avec le ${doc.name}` : isRu ? `Часто задаваемые вопросы: ${doc.name}` : `Frequently Asked Questions: ${doc.name}`}</h3>
                    <div class="space-y-3">
                      ${loc.faqs.map((faq: any, i: number) => `
                        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                          <h4 class="text-xs sm:text-sm font-bold text-slate-900 mb-1 flex items-start gap-2">
                            <span class="text-teal-700 font-extrabold">Q${i + 1}.</span>
                            <span>${faq.question}</span>
                          </h4>
                          <p class="text-xs text-slate-600 leading-relaxed pl-5">${faq.answer}</p>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>

              <!-- Right Column Consultation Info -->
              <div class="space-y-6">
                <div class="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
                  <h3 class="text-base font-bold text-slate-900">${isAr ? `استشارة مجانية مع ${doc.name}` : isFr ? `Consultation avec le ${doc.name}` : isRu ? `Консультация: ${doc.name}` : `Consult ${doc.name}`}</h3>
                  <p class="text-xs text-slate-600 leading-relaxed">
                    ${isAr
                      ? 'أرسل تقاريرك الطبية وفحوصات الأشعة للحصول على رأي طبي رسمي وتقدير تكلفة الجراحة من مستشفى ميدانتا مجاناً.'
                      : isFr
                      ? 'Partagez vos rapports médicaux et radios pour obtenir un avis chirurgical et une estimation officielle sans frais.'
                      : isRu
                      ? 'Отправьте медицинские выписки и снимки для получения официального второго мнения и расчета стоимости операции бесплатно.'
                      : 'Send your medical reports and imaging scans for an official hospital opinion and surgery cost estimate with zero service fees.'}
                  </p>
                  <div class="pt-2 text-xs space-y-1.5 border-t border-slate-200">
                    <div><strong>${isAr ? 'الهاتف والطوارئ 24/7:' : '24/7 International Desk:'}</strong> +91 96485 78320</div>
                    <div><strong>${isAr ? 'البريد الإلكتروني:' : 'Email:'}</strong> info@nadwahealthcare.com</div>
                    <div><strong>${isAr ? 'خطاب التأشيرة الطبية:' : 'Medical Visa Support:'}</strong> ${isAr ? 'مجاني خلال 24–48 ساعة' : '100% Free in 24–48h'}</div>
                  </div>
                  <div class="pt-2">
                    <a href="https://wa.me/919648578320" class="block w-full text-center py-2.5 px-4 rounded-xl bg-teal-700 text-white font-bold text-xs shadow-sm hover:bg-teal-700">
                      ${isAr ? 'تواصل عبر واتساب' : isFr ? 'Contacter via WhatsApp' : isRu ? 'Связаться в WhatsApp' : 'Contact via WhatsApp'}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>`;
}

function getCriticalHospitalDetailsHtml(hosp: any, lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const loc = getLocalizedHospital(hosp, lang);
  const localizedName = getBilingualHospitalName(hosp.name, lang);
  const localizedHospSeo = lang !== 'en'
    ? getLocalizedHospitalSeoMeta(hosp, lang, loc.city, loc.bedCapacity)
    : null;
  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';
  const breadcrumbHome = isAr ? 'الرئيسية' : isFr ? 'Accueil' : isRu ? 'Главная' : 'Home';
  const breadcrumbHospitals = isAr ? 'المستشفيات' : isFr ? 'Hôpitaux' : isRu ? 'Клиники' : 'Hospitals';
  const requestCare = isAr ? 'طلب المساعدة في المستشفى' : isFr ? "Demande d'assistance hospitalière" : isRu ? 'Запросить лечение в этой клинике' : 'Request Hospital Assistance';
  const waDeskText = isAr ? 'مكتب واتساب' : isFr ? 'Bureau WhatsApp' : isRu ? 'WhatsApp отдел' : 'WhatsApp Desk';
  const hubSuffix = isAr ? 'مركز' : isFr ? 'Pôle' : isRu ? 'Медицинский центр' : 'Hub';
  const capacityLabel = isAr ? 'سعة المستشفى:' : isFr ? 'Capacité :' : isRu ? 'Коечный фонд:' : 'Capacity:';

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/hospitals" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm hover:bg-teal-400 transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>
    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <div class="bg-white min-h-screen">
        <section class="bg-[#08221E] text-white py-10 lg:py-14 bg-dark-dots border-b border-teal-900/60">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" class="py-3 text-xs md:text-sm text-slate-300">
              <ol class="flex items-center flex-wrap gap-1.5">
                <li><a href="${prefix || '/'}" class="text-slate-300 hover:text-teal-300 font-medium">${breadcrumbHome}</a></li>
                <li><span class="text-slate-400">/</span></li>
                <li><a href="${prefix}/hospitals" class="text-slate-300 hover:text-teal-300 font-medium">${breadcrumbHospitals}</a></li>
                <li><span class="text-slate-400">/</span></li>
                <li><span class="font-semibold text-white" aria-current="page">${localizedName}</span></li>
              </ol>
            </nav>
            <div class="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-2">
                  <span class="px-3 py-1 rounded-full text-xs font-bold bg-teal-700 hover:bg-teal-800 text-white">
                    ${loc.city} ${hubSuffix}
                  </span>
                  <span class="text-xs text-teal-300 font-semibold bg-teal-900/60 px-3 py-1 rounded-full border border-teal-800">
                    ${hosp.hospitalType}
                  </span>
                </div>
                <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  ${localizedName}
                </h1>
                <p class="mt-2 text-xs sm:text-sm text-slate-300 flex items-center gap-2">
                  <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"></path></svg>
                  <span>${hosp.locationDetail}</span>
                </p>
                ${localizedHospSeo ? `<p class="mt-3 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-3xl">${escapeHtml(localizedHospSeo.openingSummary)}</p>` : ''}
              </div>
              <div class="flex flex-wrap items-center gap-3">
                <a href="${prefix}/hospitals" class="px-6 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-teal-600/25">
                  ${requestCare}
                </a>
                <span class="px-5 py-3 rounded-full bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  <span>${waDeskText}</span>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section class="py-12 lg:py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div class="lg:col-span-2 space-y-10">
                <div class="rounded-3xl overflow-hidden border border-slate-200 shadow-md h-72 sm:h-96 relative aspect-[16/9]">
                  <img
                    src="${hosp.image}"
                    alt="${localizedName}"
                    width="800"
                    height="450"
                    loading="eager"
                    fetchpriority="high"
                    decoding="sync"
                    class="w-full h-full object-cover aspect-[16/9]"
                  />
                  <div class="absolute bottom-4 left-4 right-4 bg-[#08221E]/90 p-3 rounded-2xl flex items-center justify-between text-white text-xs">
                    <span class="flex items-center gap-1.5 font-bold">
                      <span>${capacityLabel} ${escapeHtml(loc.bedCapacity)}</span>
                    </span>
                    <span class="flex items-center gap-1.5 text-teal-300">
                      <span>${escapeHtml(loc.distanceFromAirport)}</span>
                    </span>
                  </div>
                </div>

                <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
                  <h2 class="text-sm font-bold text-emerald-900 uppercase mb-2">${isAr ? 'معايير الجودة والاعتماد الدولي' : isFr ? 'Normes d\'Accréditation Vérifiées' : isRu ? 'Стандарты аккредитации и качества' : 'Verified Quality &amp; Accreditation Standards'}</h2>
                  <p class="text-xs sm:text-sm font-bold text-emerald-800 mb-2">${(hosp.accreditation || []).map((a: string) => `✓ ${escapeHtml(a)}`).join(' • ')}</p>
                  <p class="text-xs sm:text-sm text-emerald-900/80">${isAr ? 'تؤكد هذه الاعتمادات الالتزام الصارم بمعايير مكافحة العدوى وسلامة الجراحة.' : isFr ? 'Ces accréditations garantissent le strict respect des normes internationales de contrôle des infections et de sécurité chirurgicale.' : isRu ? 'Аккредитации подтверждают строгое соблюдение международных стандартов инфекционного контроля и хирургической безопасности.' : 'These accreditations signify rigorous adherence to international infection control, surgical safety benchmarks, and clinical governance.'}</p>
                </div>

                <div>
                  <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">${isAr ? 'نظرة عامة والتميز الطبي' : isFr ? 'Présentation Générale et Excellence Médicale' : isRu ? 'Обзор клиники и медицинское превосходство' : 'Hospital Overview &amp; Medical Excellence'}</h2>
                  <p class="text-sm text-slate-700 leading-relaxed mb-3">${escapeHtml(hosp.fullOverview || loc.shortDesc)}</p>
                  ${(hosp.overviewParagraphs || []).map((p: string) => `<p class="text-sm text-slate-700 leading-relaxed mb-3">${escapeHtml(p)}</p>`).join('')}
                </div>

                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'مراكز التميز السريري' : isFr ? 'Centres d\'Excellence Clinique' : isRu ? 'Ключевые клинические направления' : 'Centers of Clinical Excellence'}</h3>
                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                    ${(hosp.specialties || []).map((s: string) => `<li>✓ ${escapeHtml(s)}</li>`).join('')}
                  </ul>
                </div>

                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'مرافق خدمة المرضى الدوليين' : isFr ? 'Services Dédiés aux Patients Internationaux' : isRu ? 'Услуги международного отдела' : 'International Patient Desk Facilities'}</h3>
                  <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                    ${(hosp.internationalFacilities || []).map((f: string) => `<li>• ${escapeHtml(f)}</li>`).join('')}
                  </ul>
                </div>

                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'البنية التحتية والتقنيات الجراحية' : isFr ? 'Infrastructure et Points Forts Chirurgicaux' : isRu ? 'Инфраструктура и хирургические возможности' : 'Infrastructure, Airport Distance &amp; Highlights'}</h3>
                  <p class="text-sm text-slate-700 mb-2"><strong>IGI Airport Distance:</strong> ${escapeHtml(loc.distanceFromAirport)}</p>
                  <ul class="space-y-1.5 text-sm text-slate-700">
                    ${(hosp.keyHighlights || []).map((hl: string) => `<li>✦ ${escapeHtml(hl)}</li>`).join('')}
                  </ul>
                </div>

                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'كبار الأطباء في المستشفى' : isFr ? 'Spécialistes Principaux' : isRu ? 'Ведущие специалисты клиники' : `Key Specialists &amp; Department Chairs at ${escapeHtml(localizedName)}`}</h3>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    ${doctorsData.filter(d => d.hospitalSlug === hosp.slug || d.hospitalName.toLowerCase().includes(hosp.name.split('–')[0].trim().toLowerCase())).map(doc => {
                      const locD = getLocalizedDoctor(doc, lang);
                      return `<a href="${prefix}/doctors/${doc.slug}" class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 block"><strong class="text-sm text-slate-900 block">${escapeHtml(doc.name)}</strong><span class="text-xs text-slate-600">${escapeHtml(locD.designation)} • ${escapeHtml(locD.experienceFormatted)}</span></a>`;
                    }).join('')}
                  </div>
                </div>

                ${(hosp.faqs && hosp.faqs.length > 0) ? `
                <div>
                  <h3 class="text-lg font-bold text-slate-900 mb-3">${isAr ? 'الأسئلة الشائعة' : isFr ? 'Questions Fréquentes' : isRu ? 'Частые вопросы' : `Frequently Asked Questions: ${escapeHtml(localizedName)}`}</h3>
                  <div class="space-y-3">
                    ${hosp.faqs.map((faq: any) => `
                      <div class="p-4 rounded-xl border border-slate-200 bg-white">
                        <h4 class="text-sm font-bold text-slate-900 mb-1">${escapeHtml(faq.question)}</h4>
                        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(faq.answer)}</p>
                      </div>
                    `).join('')}
                  </div>
                </div>` : ''}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>`;
}

function renderBlogTextWithInternalLinks(text: string, prefix: string): string {
  const explicitLinks: string[] = [];
  const withPlaceholders = text.replace(/\[([^\]]+)\]\((\/[a-z0-9\-/]*)\)/gi, (_m, label, url) => {
    const idx = explicitLinks.length;
    const targetHref = url === '/' ? (prefix || '/') : `${prefix}${url}`;
    explicitLinks.push(`<a href="${targetHref}" class="text-teal-700 font-semibold hover:underline">${escapeHtml(label)}</a>`);
    return `@@EXPLICIT_LINK_${idx}@@`;
  });
  let safe = escapeHtml(withPlaceholders);
  safe = safe.replace(/Dr\.?\s+Ashok Rajgopal/g, `<a href="${prefix}/doctors/dr-ashok-rajgopal" class="text-teal-700 font-semibold hover:underline">Dr. Ashok Rajgopal</a>`);
  safe = safe.replace(/Dr\.?\s+Naresh Trehan/g, `<a href="${prefix}/doctors/dr-naresh-trehan" class="text-teal-700 font-semibold hover:underline">Dr. Naresh Trehan</a>`);
  safe = safe.replace(/Dr\.?\s+Ashok Seth/g, `<a href="${prefix}/doctors/dr-ashok-seth" class="text-teal-700 font-semibold hover:underline">Dr. Ashok Seth</a>`);
  safe = safe.replace(/Dr\.?\s+Gaurav Kharya/g, `<a href="${prefix}/doctors/dr-gaurav-kharya" class="text-teal-700 font-semibold hover:underline">Dr. Gaurav Kharya</a>`);
  safe = safe.replace(/Dr\.?\s+Dharma Choudhary/g, `<a href="${prefix}/doctors/dr-dharma-choudhary" class="text-teal-700 font-semibold hover:underline">Dr. Dharma Choudhary</a>`);
  safe = safe.replace(/Dr\.?\s+Vinod Raina/g, `<a href="${prefix}/doctors/dr-vinod-raina" class="text-teal-700 font-semibold hover:underline">Dr. Vinod Raina</a>`);
  safe = safe.replace(/Dr\.?\s+Arvinder(?:\s+Singh)?\s+Soin/g, (m) => `<a href="${prefix}/doctors/dr-arvinder-soin" class="text-teal-700 font-semibold hover:underline">${m}</a>`);
  safe = safe.replace(/Dr\.?\s+Subhash Gupta/g, `<a href="${prefix}/doctors/dr-subhash-gupta" class="text-teal-700 font-semibold hover:underline">Dr. Subhash Gupta</a>`);
  safe = safe.replace(/Medanta – The Medicity/g, `<a href="${prefix}/hospitals/medanta-the-medicity" class="text-teal-700 font-semibold hover:underline">Medanta – The Medicity</a>`);
  safe = safe.replace(/Indraprastha Apollo Hospitals?/g, (m) => `<a href="${prefix}/hospitals/indraprastha-apollo-hospitals" class="text-teal-700 font-semibold hover:underline">${m}</a>`);
  safe = safe.replace(/Manipal Hospital Dwarka/g, `<a href="${prefix}/hospitals/manipal-hospital-dwarka" class="text-teal-700 font-semibold hover:underline">Manipal Hospital Dwarka</a>`);
  safe = safe.replace(/Fortis Memorial Research Institute/g, `<a href="${prefix}/hospitals/fortis-memorial-research-institute" class="text-teal-700 font-semibold hover:underline">Fortis Memorial Research Institute</a>`);
  safe = safe.replace(/Max Super Speciality Hospital/g, `<a href="${prefix}/hospitals/max-super-speciality-hospital-saket" class="text-teal-700 font-semibold hover:underline">Max Super Speciality Hospital</a>`);
  safe = safe.replace(/Liver Transplant Cost for International Patients/g, `<a href="${prefix}/blog/liver-transplant-cost-india-international-patients" class="text-teal-700 font-semibold hover:underline">Liver Transplant Cost for International Patients</a>`);
  safe = safe.replace(/Living Donor Liver Transplant Rules &amp; Documents(?: in India)?/g, (m) => `<a href="${prefix}/blog/living-donor-liver-transplant-rules-documents-india" class="text-teal-700 font-semibold hover:underline">${m}</a>`);
  safe = safe.replace(/Liver Transplant Success Rate &amp; Recovery Timeline/g, `<a href="${prefix}/blog/liver-transplant-success-rate-recovery-timeline-india" class="text-teal-700 font-semibold hover:underline">Liver Transplant Success Rate &amp; Recovery Timeline</a>`);
  safe = safe.replace(/Liver Transplant Cost in India Complete Guide/g, `<a href="${prefix}/blog/liver-transplant-cost-in-india-complete-guide" class="text-teal-700 font-semibold hover:underline">Liver Transplant Cost in India Complete Guide</a>`);
  safe = safe.replace(/Liver Transplant in India/g, `<a href="${prefix}/treatments/liver-transplant" class="text-teal-700 font-semibold hover:underline">Liver Transplant in India</a>`);
  safe = safe.replace(/Bone Marrow Transplant Cost in India/g, `<a href="${prefix}/blog/bone-marrow-transplant-cost-india-autologous-allogeneic" class="text-teal-700 font-semibold hover:underline">Bone Marrow Transplant Cost in India</a>`);
  safe = safe.replace(/BMT Success Rate &amp; Recovery Timeline/g, `<a href="${prefix}/blog/bone-marrow-transplant-success-rate-recovery-timeline-india" class="text-teal-700 font-semibold hover:underline">BMT Success Rate &amp; Recovery Timeline</a>`);
  safe = safe.replace(/HLA Matching &amp; Donor Medical Visa Rules/g, `<a href="${prefix}/blog/hla-matching-donor-medical-visa-rules-india-bmt" class="text-teal-700 font-semibold hover:underline">HLA Matching &amp; Donor Medical Visa Rules</a>`);
  safe = safe.replace(/What is Bone Marrow(?:\s+guide)?/g, (m) => `<a href="${prefix}/blog/what-is-bone-marrow-types-diseases-care-guide" class="text-teal-700 font-semibold hover:underline">${m}</a>`);
  safe = safe.replace(/Bone Marrow Transplant in India/g, `<a href="${prefix}/treatments/bone-marrow-transplant" class="text-teal-700 font-semibold hover:underline">Bone Marrow Transplant in India</a>`);
  safe = safe.replace(/Indian Medical Visa guide/g, `<a href="${prefix}/blog/indian-medical-visa-guide-documents-invitation-letter" class="text-teal-700 font-semibold hover:underline">Indian Medical Visa guide</a>`);
  safe = safe.replace(/@@EXPLICIT_LINK_(\d+)@@/g, (_m, idxStr) => explicitLinks[Number(idxStr)] || '');
  return safe;
}

function getCriticalBlogDetailsHtml(blog: any, lang: 'en' | 'ar' | 'fr' | 'ru'): string {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const isRu = lang === 'ru';
  const prefix = isAr ? '/ar' : isFr ? '/fr' : isRu ? '/ru' : '';

  const loc = getLocalizedBlog(blog, lang);
  const deskTitle = isAr ? 'مكتب السياحة العلاجية' : isFr ? 'Bureau tourisme médical' : isRu ? 'Международный отдел' : 'Medical Tourism Desk';
  const emergencyText = isAr ? 'مكتب الطوارئ 24/7: <bdi dir="ltr">+91 96485 78320</bdi>' : isFr ? 'Urgences 24/7 : +91 96485 78320' : isRu ? 'Экстренно 24/7: +91 96485 78320' : 'Emergency 24/7: +91 96485 78320';
  const ctaConsult = isAr ? 'استشارة مجانية' : isFr ? 'Consultation' : isRu ? 'Консультация' : 'Get Free Consultation';
  const breadcrumbHome = isAr ? 'الرئيسية' : isFr ? 'Accueil' : isRu ? 'Главная' : 'Home';
  const breadcrumbBlog = isAr ? 'المدونة' : isFr ? 'Blog' : isRu ? 'Блог' : 'Blog';
  const publishedText = isAr ? 'تاريخ النشر' : isFr ? 'Publié le' : isRu ? 'Опубликовано' : 'Published';
  const faqTitle = isAr ? 'الأسئلة الشائعة' : isFr ? 'Foire Aux Questions (FAQ)' : isRu ? 'Часто задаваемые вопросы (FAQ)' : 'Frequently Asked Questions (FAQs)';
  const thHospital = isAr ? 'اسم المستشفى' : isFr ? 'Hôpital' : isRu ? 'Название клиники' : 'Hospital Name';
  const thLocation = isAr ? 'الموقع' : isFr ? 'Ville / Secteur' : isRu ? 'Расположение' : 'Location';
  const thAccreditations = isAr ? 'الاعتمادات الدولية' : isFr ? 'Accréditations' : isRu ? 'Аккредитация' : 'Accreditations';
  const thSpecialties = isAr ? 'التخصصات الرئيسية' : isFr ? 'Spécialités phares' : isRu ? 'Ключевые направления' : 'Flagship Specialties';
  const thDistance = isAr ? 'المسافة من مطار دلهي (DEL)' : isFr ? 'Distance aéroport DEL' : isRu ? 'От аэропорта Дели (DEL)' : 'Distance DEL Airport';
  const thProcedure = isAr ? 'الإجراء الطبي / العملية' : isFr ? 'Procédure médicale' : isRu ? 'Процедура / Операция' : 'Procedure';
  const thIndiaCost = isAr ? 'التكلفة في الهند (شاملة الباقة)' : isFr ? 'Coût en Inde (Forfait)' : isRu ? 'Стоимость в Индии (Пакет)' : 'India Cost (Package)';
  const thWesternCost = isAr ? 'التكلفة في أمريكا / بريطانيا' : isFr ? 'Coût USA / France / UK' : isRu ? 'Стоимость в США / Европе' : 'Western Benchmark';
  const thSavings = isAr ? 'نسبة التوفير' : isFr ? 'Économie' : isRu ? 'Экономия' : 'Savings';
  const visaTableTitle = isAr ? 'فئات التأشيرة الطبية الهندية (مقارنة)' : isFr ? 'Catégories de visa médical indien (Comparatif)' : isRu ? 'Категории индийских медицинских виз (Сравнение)' : 'Indian Medical Visa Categories (Comparison)';
  const visaTableBadge = isAr ? 'MED و MED-X' : isFr ? 'MED & MED-X' : isRu ? 'MED и MED-X' : 'MED & MED-X';
  const thVisaCategory = isAr ? 'فئة التأشيرة' : isFr ? 'Catégorie de visa' : isRu ? 'Тип визы' : 'Visa Category';
  const thBestFor = isAr ? 'الأفضل لـ' : isFr ? 'Idéal pour' : isRu ? 'Для каких целей' : 'Best For';
  const thValidity = isAr ? 'الصلاحية وعدد الدخول' : isFr ? 'Validité & Entrées' : isRu ? 'Срок действия и въезд' : 'Validity & Entries';
  const thProcessingTime = isAr ? 'مدة المعالجة' : isFr ? 'Délai de traitement' : isRu ? 'Срок оформления' : 'Processing Time';
  const isBmtIntroBlog = blog.slug === 'what-is-bone-marrow-types-diseases-care-guide';
  const bmtCostHref = `${prefix}/blog/bone-marrow-transplant-cost-india-autologous-allogeneic`;
  const renderBmtCalloutHtml = () => {
    const linkClass = 'font-semibold text-teal-800 hover:underline';
    const body = isAr
      ? `هل تحتاج إلى تقدير للتكلفة؟ قارن باقات زراعة النخاع الذاتية والمتطابقة في أفضل مستشفيات الهند عبر دليل <a href="${bmtCostHref}" class="${linkClass}">تكلفة زراعة نخاع العظم في الهند (2026)</a>.`
      : isFr
      ? `Besoin d&#39;une estimation ? Comparez les forfaits autologues et allogéniques dans les meilleurs hôpitaux indiens via notre guide <a href="${bmtCostHref}" class="${linkClass}">Coût de la Greffe de Moelle Osseuse en Inde (2026)</a>.`
      : isRu
      ? `Нужна точная смета? Сравните пакеты аутологичной и аллогенной ТКМ в ведущих клиниках Индии в нашем руководстве <a href="${bmtCostHref}" class="${linkClass}">Стоимость пересадки костного мозга в Индии (2026)</a>.`
      : `Need a cost estimate? Compare Autologous &amp; Allogeneic packages at top Indian hospitals in our <a href="${bmtCostHref}" class="${linkClass}">Bone Marrow Transplant Cost in India (2026)</a> guide.`;
    return `<aside class="my-6 p-4 sm:p-5 rounded-2xl bg-teal-50/70 border border-teal-200 text-slate-800 text-xs sm:text-sm leading-relaxed">${body}</aside>`;
  };

  return `
  <div class="min-h-screen flex flex-col bg-white w-full max-w-full overflow-x-hidden relative">
    <div class="relative z-50 bg-[#051714] text-slate-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-4 border-b border-teal-950/80 min-h-[38px] flex items-center">
      <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-x-2 gap-y-1">
        <div class="flex items-center gap-3 shrink-0">
          <span class="inline-flex items-center gap-1.5 text-teal-300 font-semibold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            ${deskTitle}
          </span>
          <span class="hidden md:inline text-slate-400">|</span>
          <a href="tel:+919648578320" class="hover:text-teal-300 transition-colors">${emergencyText}</a>
        </div>
      </div>
    </div>
    <header class="sticky top-0 z-40 bg-[#08221E] border-b border-teal-900/60 shadow-lg w-full max-w-full overflow-x-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 sm:h-20">
          <a href="${prefix || '/'}" class="flex items-center gap-2 sm:gap-2.5">
            <span class="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-black text-xs">NHC</span>
            <span class="text-base sm:text-xl font-black text-white tracking-tight">Nadwa <span class="text-teal-400">Healthcare</span></span>
          </a>
          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a href="${prefix}/contact" class="px-3.5 py-1.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors">
              ${ctaConsult}
            </a>
          </div>
        </div>
      </div>
    </header>
    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none w-full max-w-full min-w-0">
      <article class="bg-white min-h-screen">
        <header class="bg-slate-50/80 border-b border-slate-200/90 py-8 lg:py-10 text-start">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" class="py-2 text-xs md:text-sm text-slate-600">
              <ol class="flex items-center flex-wrap gap-1.5">
                <li><a href="${prefix || '/'}" class="text-slate-600 hover:text-teal-700 font-medium">${breadcrumbHome}</a></li>
                <li><span class="text-slate-500">/</span></li>
                <li><a href="${prefix}/blog" class="text-slate-600 hover:text-teal-700 font-medium">${breadcrumbBlog}</a></li>
                <li><span class="text-slate-500">/</span></li>
                <li><span class="font-semibold text-slate-900" aria-current="page">${escapeHtml(loc.badge || blog.badge)}</span></li>
              </ol>
            </nav>
            <div class="mt-4 max-w-4xl">
              <div class="flex flex-wrap items-center gap-2 mb-3">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-teal-100 text-teal-900 border border-teal-200">
                  ${escapeHtml(loc.category || blog.category)}
                </span>
                <span class="text-xs text-slate-700 font-medium">
                  ${loc.readingTime || blog.readingTime}
                </span>
              </div>
              <h1 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                ${escapeHtml(loc.h1Title)}
              </h1>
              <p class="mt-4 text-xs sm:text-base text-slate-600 leading-relaxed">
                ${escapeHtml(loc.summary || blog.summary)}
              </p>
              <div class="mt-4 text-xs text-slate-700">
                <span>${publishedText}: ${blog.publishDate}</span> • <span>${blog.author}</span>
              </div>
            </div>
          </div>
        </header>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div class="max-w-4xl">
            <div class="mb-8 rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-[16/9]">
              <img
                src="${blog.coverImage}"
                alt="${escapeHtml(loc.h1Title)}"
                width="1200"
                height="675"
                class="w-full h-full object-cover aspect-[16/9]"
                loading="eager"
              />
            </div>

            <!-- Blog Content Sections -->
            ${(loc.sections || blog.sections || []).map((sec: any, sIdx: number) => `
              <section class="mb-10 text-start">
                <h2 class="text-xl sm:text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                  ${escapeHtml(sec.h2)}
                </h2>
                ${(sec.paragraphs || []).map((p: string) => `
                  <p class="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                    ${renderBlogTextWithInternalLinks(p, prefix)}
                  </p>
                `).join('')}

                ${sec.hospitalTable && sec.hospitalTable.length > 0 ? `
                  <div class="my-6 overflow-hidden rounded-xl border border-slate-200">
                      <div class="w-full overflow-x-auto">
                      <table class="w-full text-start border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr class="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                          <th class="py-2.5 px-3 text-start">${thHospital}</th>
                          <th class="py-2.5 px-3 text-start">${thLocation}</th>
                          <th class="py-2.5 px-3 text-start">${thAccreditations}</th>
                          <th class="py-2.5 px-3 text-start">${thSpecialties}</th>
                          <th class="py-2.5 px-3 text-start text-teal-800">${thDistance}</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        ${sec.hospitalTable.map((hRow: any) => `
                          <tr>
                            <td class="py-2.5 px-3 font-bold text-slate-900">${escapeHtml(hRow.hospitalName)}</td>
                            <td class="py-2.5 px-3 text-slate-600">${escapeHtml(hRow.location)}</td>
                            <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded bg-teal-100 text-teal-900 font-bold text-[11px]">${escapeHtml(hRow.accreditations)}</span></td>
                            <td class="py-2.5 px-3 text-slate-700">${escapeHtml(hRow.specialties)}</td>
                            <td class="py-2.5 px-3 font-semibold text-teal-700">${escapeHtml(hRow.distanceAirport)}</td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                    </div>
                ` : ''}

                ${sec.costTable && sec.costTable.length > 0 ? `
                  <div class="my-6 overflow-hidden rounded-xl border border-slate-200">
                      <div class="w-full overflow-x-auto">
                      <table class="w-full text-start border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr class="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                          <th class="py-2.5 px-3 text-start">${thProcedure}</th>
                          <th class="py-2.5 px-3 text-start text-teal-800">${thIndiaCost}</th>
                          <th class="py-2.5 px-3 text-start text-slate-700 font-bold">${thWesternCost}</th>
                          <th class="py-2.5 px-3 text-start text-emerald-700">${thSavings}</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        ${sec.costTable.map((cRow: any) => `
                          <tr>
                            <td class="py-2.5 px-3 font-bold text-slate-900">${escapeHtml(cRow.procedure)}</td>
                            <td class="py-2.5 px-3 font-bold text-teal-700">${escapeHtml(cRow.indiaCostUsd)}</td>
                            <td class="py-2.5 px-3 text-slate-600 font-medium line-through">${escapeHtml(cRow.westernCostUsd)}</td>
                            <td class="py-2.5 px-3 text-emerald-700 font-bold">${escapeHtml(cRow.savingsPercentage)}</td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                    </div>
                ` : ''}

                ${sec.visaTable && sec.visaTable.length > 0 ? `
                  <div class="my-6 overflow-hidden rounded-xl border border-slate-200">
                    <div class="bg-[#08221E] text-white px-4 py-2.5 text-xs sm:text-sm font-bold flex items-center justify-between">
                      <span>${visaTableTitle}</span>
                      <span class="text-teal-400 text-xs font-semibold">${visaTableBadge}</span>
                    </div>
                    <div class="overflow-x-auto">
                      <table class="w-full text-start border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr class="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                            <th class="py-2.5 px-3 text-start">${thVisaCategory}</th>
                            <th class="py-2.5 px-3 text-start">${thBestFor}</th>
                            <th class="py-2.5 px-3 text-start">${thValidity}</th>
                            <th class="py-2.5 px-3 text-start text-teal-800">${thProcessingTime}</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                          ${sec.visaTable.map((vRow: any) => `
                            <tr>
                              <td class="py-2.5 px-3 font-bold text-slate-900">${escapeHtml(vRow.category)}</td>
                              <td class="py-2.5 px-3 text-slate-700">${escapeHtml(vRow.bestFor)}</td>
                              <td class="py-2.5 px-3 text-slate-600 font-medium">${escapeHtml(vRow.validity)}</td>
                              <td class="py-2.5 px-3 font-semibold text-teal-700">${escapeHtml(vRow.processingTime)}</td>
                            </tr>
                          `).join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ` : ''}

                ${sec.bulletPoints && sec.bulletPoints.length > 0 ? `
                  <ul class="mt-4 space-y-2">
                    ${sec.bulletPoints.map((bp: string) => `
                      <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <span class="text-teal-600 font-bold">•</span>
                        <span>${renderBlogTextWithInternalLinks(bp, prefix)}</span>
                      </li>
                    `).join('')}
                  </ul>
                ` : ''}

                ${sec.h3List && sec.h3List.length > 0 ? sec.h3List.map((h3: any) => `
                  <div class="mt-6 pl-4 border-l-2 border-teal-500 space-y-2">
                    <h3 class="text-base sm:text-lg font-bold text-slate-900">${escapeHtml(h3.h3)}</h3>
                    ${(h3.paragraphs || []).map((p: string) => `
                      <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${renderBlogTextWithInternalLinks(p, prefix)}</p>
                    `).join('')}
                  </div>
                `).join('') : ''}

                ${sec.callout ? `
                  <div class="mt-6 p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-xs sm:text-sm font-medium">
                    ${escapeHtml(sec.callout)}
                  </div>
                ` : ''}
              </section>
              ${isBmtIntroBlog && sIdx === 0 ? renderBmtCalloutHtml() : ''}
            `).join('')}

            ${(blog.treatmentId === 'bone-marrow-transplant' || blog.treatmentId === 'liver-transplant') ? (() => {
              const isLiver = blog.treatmentId === 'liver-transplant';
              const hubHref = isLiver ? `${prefix}/treatments/liver-transplant` : `${prefix}/treatments/bone-marrow-transplant`;
              const hubTitle = isLiver
                ? (isAr ? 'زراعة الكبد في الهند' : isFr ? 'Greffe de Foie en Inde' : isRu ? 'Трансплантация печени в Индии' : 'Liver Transplant in India')
                : (isAr ? 'زراعة نخاع العظم في الهند' : isFr ? 'Greffe de Moelle Osseuse en Inde' : isRu ? 'Трансплантация костного мозга в Индии' : 'Bone Marrow Transplant (BMT) in India');
              const boxHeading = isLiver
                ? (isAr ? 'أدلة زراعة الكبد ذات الصلة' : isFr ? 'Guides Connexes sur la Greffe du Foie' : isRu ? 'Связанные руководства по трансплантации печени' : 'Related Liver Transplant Guides &amp; Specialty Hub')
                : (isAr ? 'أدلة زراعة نخاع العظم ذات الصلة' : isFr ? 'Guides Connexes sur la Greffe de Moelle Osseuse' : isRu ? 'Связанные руководства по трансплантации костного мозга' : 'Related BMT Guides &amp; Specialty Hub');
              const ctaTitle = isLiver
                ? (isAr ? 'هل تحتاج لتقدير تكلفة زراعة الكبد أو خطاب التأشيرة الطبية؟' : isFr ? 'Besoin d\'un devis greffe du foie ou d\'une lettre VIL ?' : isRu ? 'Нужна смета на пересадку печени и приглашение для визы?' : 'Need a Written Liver Transplant Quote or Medical Visa Invitation Letter?')
                : (isAr ? 'هل تحتاج لتقدير تكلفة زراعة النخاع أو خطاب التأشيرة الطبية؟' : isFr ? 'Besoin d\'un devis BMT ou d\'une lettre de visa médical ?' : isRu ? 'Нужна смета на ТКМ и приглашение для медицинской визы?' : 'Need a Written BMT Cost Quote or Medical Visa Invitation Letter?');
              const ctaDesc = isLiver
                ? (isAr ? 'أرسل تقارير الكبد والأشعة MELD عبر واتساب (+91 96485 78320) لتقييم مجاني خلال 24 ساعة.' : isFr ? 'Envoyez vos bilans hépatiques et score MELD sur WhatsApp (+91 96485 78320) sous 24h.' : isRu ? 'Отправьте анализы печени и MELD в WhatsApp (+91 96485 78320) — ответ за 24 часа.' : 'Message our Liver Transplant desk on WhatsApp (+91 96485 78320) for 24-hour review and free Visa Letters.')
                : (isAr ? 'أرسل تقارير فحص الدم و HLA مباشرة عبر واتساب (+91 96485 78320) لتقييم مجاني خلال 24 ساعة.' : isFr ? 'Envoyez vos bilans et typage HLA sur WhatsApp (+91 96485 78320) sous 24h.' : isRu ? 'Отправьте выписки и HLA-тест в WhatsApp (+91 96485 78320) — ответ за 24 часа.' : 'Message our BMT coordination desk on WhatsApp (+91 96485 78320) for 24-hour review and free Visa Letters.');
              return `
              <section class="my-8 space-y-5 text-start">
                <div class="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 class="text-base sm:text-lg font-bold text-slate-900 mb-3">${boxHeading}</h3>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                    <a href="${hubHref}" class="p-3 rounded-xl bg-white border border-slate-200 font-semibold text-teal-800 block">${escapeHtml(hubTitle)} →</a>
                    ${blogsData.filter((b: any) => b.id !== blog.id && (b.treatmentId === blog.treatmentId || b.slug === 'indian-medical-visa-guide-documents-invitation-letter')).map((b: any) => {
                      const lb = getLocalizedBlog(b, lang);
                      return `<a href="${prefix}/blog/${b.slug}" class="p-3 rounded-xl bg-white border border-slate-200 font-semibold text-slate-800 block">${escapeHtml(lb.h1Title)} →</a>`;
                    }).join('')}
                  </div>
                </div>
                <div class="p-5 rounded-2xl bg-[#08221E] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 class="text-sm sm:text-base font-extrabold">${escapeHtml(ctaTitle)}</h4>
                    <p class="text-xs text-slate-200 mt-1">${escapeHtml(ctaDesc)}</p>
                  </div>
                  <a href="https://wa.me/919648578320" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shrink-0">WhatsApp Desk</a>
                </div>
              </section>`;
            })() : ''}

            <!-- FAQs Section -->
            ${(loc.faqs || blog.faqs || []).length > 0 ? `
              <section class="my-12 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 text-start">
                <h2 class="text-xl sm:text-2xl font-bold text-slate-900 mb-6">
                  ${faqTitle}
                </h2>
                <div class="space-y-6">
                  ${(loc.faqs || blog.faqs || []).map((f: any) => `
                    <div class="border-b border-slate-200/80 pb-4 last:border-0 last:pb-0">
                      <h3 class="text-sm sm:text-base font-bold text-slate-900 mb-1.5">
                        ${escapeHtml(f.question)}
                      </h3>
                      <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        ${escapeHtml(f.answer)}
                      </p>
                    </div>
                  `).join('')}
                </div>
              </section>
            ` : ''}

            ${isBmtIntroBlog ? renderBmtCalloutHtml() : ''}

            <!-- Consultation Banner -->
            <section class="my-10 p-6 sm:p-8 rounded-3xl bg-[#08221E] text-white text-center">
              <h2 class="text-xl sm:text-2xl font-black mb-3">
                ${isAr ? 'احصل على رأي طبي وتقدير تكلفة مجاناً' : isFr ? 'Obtenez un avis médical et un devis gratuits' : isRu ? 'Бесплатное медицинское заключение и расчет стоимости' : 'Get a Free Medical Opinion & Itemized Cost Estimate'}
              </h2>
              <p class="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto mb-6">
                ${isAr ? 'شارك تقاريرك الطبية مع فريقنا الطبي المعتمد في دلهي إن سي آر وتلقى خطة علاج تفصيلية وتأشيرة علاجية خلال 24-48 ساعة.' : isFr ? 'Envoyez vos rapports médicaux pour recevoir sous 24 à 48h les avis des chefs de service et une lettre d\'invitation visa.' : isRu ? 'Отправьте медицинские выписки для получения планов лечения от ведущих профессоров Дели и визового приглашения.' : 'Share your medical records with our medical board to receive treatment plans from 2-3 senior hospital chairs and official Visa Invitation Letters within 24-48 hours.'}
              </p>
              <div class="flex flex-wrap items-center justify-center gap-3">
                <a href="${prefix}/contact" class="px-8 py-3.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm shadow-lg shadow-teal-600/30">
                  ${ctaConsult}
                </a>
                <a href="https://wa.me/919648578320" class="px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm">
                  WhatsApp (+91 96485 78320)
                </a>
              </div>
            </section>
          </div>
        </div>
      </article>
    </main>
  </div>`;
}

function renderHtml(templateHtml: string, meta: PageMetadata): string {
  let html = templateHtml;

  // Language & Direction attributes
  const lang = meta.lang || (meta.route.startsWith('/ar') ? 'ar' : meta.route.startsWith('/fr') ? 'fr' : meta.route.startsWith('/ru') ? 'ru' : 'en');
  const dir = meta.dir || (lang === 'ar' ? 'rtl' : 'ltr');

  html = html.replace(/<html\b[^>]*>/i, `<html lang="${lang}" dir="${dir}">`);

  // 1. Replace Title (guaranteed <= 60 characters unless exactTitle is explicitly requested)
  let finalTitle = escapeHtml(meta.title);
  if (!meta.exactTitle && finalTitle.length > 60) {
    finalTitle = finalTitle.slice(0, 60).replace(/&[a-z0-9#]*$/i, '').trim();
  }
  html = html.replace(/<title>.*?<\/title>/is, `<title>${finalTitle}</title>`);

  // 2. Replace Meta Description
  html = html.replace(
    /<meta name="description" content=".*?" \/>/is,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );

  // 3. Replace Canonical
  html = html.replace(
    /<link rel="canonical" href=".*?" \/>/is,
    `<link rel="canonical" href="${meta.canonicalUrl}" />`
  );

  // 4. Replace OG Title and Twitter Title
  html = html.replace(
    /<meta property="og:title" content=".*?" \/>/is,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content=".*?" \/>/is,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
  );

  // 5. Replace OG Description and Twitter Description
  html = html.replace(
    /<meta property="og:description" content=".*?" \/>/is,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content=".*?" \/>/is,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
  );

  // 6. Replace OG URL & OG Type
  html = html.replace(
    /<meta property="og:url" content=".*?" \/>/is,
    `<meta property="og:url" content="${meta.canonicalUrl}" />`
  );
  if (meta.ogType) {
    html = html.replace(
      /<meta property="og:type" content=".*?" \/>/is,
      `<meta property="og:type" content="${meta.ogType}" />`
    );
  }

  // 7. Replace OG Image if provided
  if (meta.ogImage) {
    const fullOgImage = meta.ogImage.startsWith('http')
      ? meta.ogImage
      : `https://www.nadwahealthcare.com${meta.ogImage.startsWith('/') ? meta.ogImage : '/' + meta.ogImage}`;
    html = html.replace(
      /<meta property="og:image" content=".*?" \/>/is,
      `<meta property="og:image" content="${fullOgImage}" />`
    );
    html = html.replace(
      /<meta property="og:image:secure_url" content=".*?" \/>/is,
      `<meta property="og:image:secure_url" content="${fullOgImage}" />`
    );
    html = html.replace(
      /<meta name="twitter:image" content=".*?" \/>/is,
      `<meta name="twitter:image" content="${fullOgImage}" />`
    );
    const imgType = fullOgImage.endsWith('.webp') ? 'image/webp' : fullOgImage.endsWith('.png') ? 'image/png' : 'image/jpeg';
    html = html.replace(
      /<meta property="og:image:type" content=".*?" \/>/is,
      `<meta property="og:image:type" content="${imgType}" />`
    );
  }

  // 8. Inject International Hreflang Tags
  // Remove any static homepage hreflang tags from template to avoid duplicates
  html = html.replace(/<!-- Google Multilingual Hreflang Tags -->[\s\S]*?<link rel="alternate" hreflang="x-default"[^>]*\/?>\s*/gi, '');

  const cleanRoute = meta.route.replace(/^\/(ar|fr|ru)(\/|$)/, '/');
  const normalizedRoute = cleanRoute === '/' ? '' : cleanRoute;
  const domain = 'https://www.nadwahealthcare.com';

  const hreflangTags = [
    `<!-- Google Multilingual Hreflang Tags -->`,
    `<link rel="alternate" hreflang="en" href="${domain}${normalizedRoute || '/'}" />`,
    `<link rel="alternate" hreflang="ar" href="${domain}/ar${normalizedRoute}" />`,
    `<link rel="alternate" hreflang="fr" href="${domain}/fr${normalizedRoute}" />`,
    `<link rel="alternate" hreflang="ru" href="${domain}/ru${normalizedRoute}" />`,
    `<link rel="alternate" hreflang="x-default" href="${domain}${normalizedRoute || '/'}" />`
  ].join('\n    ');

  // 9. Inject Page-Specific Structured Data Schema (with matching id so SEOHead updates in-place without duplication)
  let schemaScript = '';
  if (meta.schema) {
    schemaScript = `\n    <script id="page-dynamic-schema" type="application/ld+json">${JSON.stringify(meta.schema)}</script>`;
  }

  html = html.replace('</head>', `    ${hreflangTags}${schemaScript}\n  </head>`);

  // 9.5 Load main stylesheet synchronously so initial paint matches final layout with zero CLS (0.00)
  html = html.replace(
    /<link\s+rel="stylesheet"([^>]*?)href="([^"]+\.css)"([^>]*?)>/gi,
    (_m, pre, href, post) => `<link rel="stylesheet"${pre}href="${href}"${post}>`
  );

  // 10. Inject critical initial HTML & Top-of-Head Preload (Instantly eliminates LCP delay, FCP white screen & CLS)
  const cleanRoutePrefix = meta.route.replace(/^\/(ar|fr|ru)(\/|$)/, '/');

  const injectEarlyPreload = (preloadTag: string) => {
    html = html.replace(
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
      `<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    ${preloadTag}`
    );
  };

  if (cleanRoutePrefix === '/') {
    const criticalHtml = getCriticalHomeHtml(lang as 'en' | 'ar' | 'fr' | 'ru');
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalHtml}</div>`);
  } else if (cleanRoutePrefix === '/about') {
    const criticalAboutHtml = getCriticalAboutHtml(lang as 'en' | 'ar' | 'fr' | 'ru');
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalAboutHtml}</div>`);
  } else if (cleanRoutePrefix === '/contact') {
    const criticalContactHtml = getCriticalContactHtml(lang as 'en' | 'ar' | 'fr' | 'ru');
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalContactHtml}</div>`);
  } else if (cleanRoutePrefix === '/services') {
    const criticalServicesHtml = getCriticalServicesHtml(lang as 'en' | 'ar' | 'fr' | 'ru');
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalServicesHtml}</div>`);
  } else if (cleanRoutePrefix === '/doctors') {
    const bLabel = lang === 'ar' ? 'الأطباء' : lang === 'fr' ? 'Médecins' : lang === 'ru' ? 'Врачи' : 'Doctors';
    const bBadge = lang === 'ar' ? 'نخبة من كبار الأطباء الجراحين' : lang === 'fr' ? 'Médecins experts vérifiés' : lang === 'ru' ? 'Ведущие врачи и профессора' : 'Verified Medical Leaders';
    const bTitle = lang === 'ar'
      ? `أفضل الأطباء والجراحين الاستشاريين في <span class="text-teal-400">الهند</span>`
      : lang === 'fr'
      ? `Meilleurs médecins spécialistes et chirurgiens en <span class="text-teal-400">Inde</span>`
      : lang === 'ru'
      ? `Ведущие врачи-специалисты и хирурги في <span class="text-teal-400">Индии</span>`
      : `Leading Medical Specialists in <span class="text-teal-400">India</span>`;
    const bDesc = lang === 'ar'
      ? 'تواصل مع كبار الجراحين ورؤساء الأقسام الطبية في أشهر مستشفيات دلهي إن سي آر، مع مراجعة السير المهنية وطلب استشارات موثقة.'
      : lang === 'fr'
      ? 'Consultez les meilleurs chirurgiens et chefs de département des hôpitaux accrédités de Delhi NCR.'
      : lang === 'ru'
      ? 'Консультации с ведущими хирургами и заведующими отделениями лучших клиник Дели NCR с подтвержденным клиническим опытом.'
      : 'Connect with senior clinicians, robotic surgeons, and department chairs practicing across premier Delhi NCR hospitals. Review verified clinical backgrounds and request direct consultation opinions.';
    injectEarlyPreload(`<link rel="preload" as="image" href="/images/doctors/dr-anant-kumar.webp" type="image/webp" fetchpriority="high" />`);
    const doctorsExtra = getDoctorsExtraHtml(lang as 'en' | 'ar' | 'fr' | 'ru');
    const criticalDoctorsHtml = getCriticalPageHeaderHtml(lang as 'en' | 'ar' | 'fr' | 'ru', bLabel, bBadge, bTitle, bDesc, doctorsExtra);
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalDoctorsHtml}</div>`);
  } else if (cleanRoutePrefix === '/hospitals') {
    const bLabel = lang === 'ar' ? 'المستشفيات' : lang === 'fr' ? 'Hôpitaux' : lang === 'ru' ? 'Клиники' : 'Hospitals';
    const bBadge = lang === 'ar' ? 'مستشفيات معتمدة دولياً' : lang === 'fr' ? 'Hôpitaux accrédités JCI & NABH' : lang === 'ru' ? 'Аккредитованные клиники JCI' : 'JCI & NABH Accredited Centers';
    const bTitle = lang === 'ar'
      ? `أفضل المستشفيات المعتمدة في <span class="text-teal-400">دلهي إن سي آر، الهند</span>`
      : lang === 'fr'
      ? `Meilleurs hôpitaux accrédités à <span class="text-teal-400">Delhi NCR, Inde</span>`
      : lang === 'ru'
      ? `Лучшие аккредитованные клиники в <span class="text-teal-400">Дели NCR, Индия</span>`
      : `Top Accredited Hospitals in <span class="text-teal-400">Delhi NCR, India</span>`;
    const bDesc = lang === 'ar'
      ? 'وصول مباشر لأكبر الصروح الطبية التخصصية المجهزة بأحدث تقنيات الجراحة الروبوتية والإشعاعية.'
      : lang === 'fr'
      ? 'Accès direct aux meilleurs centres de soins multispécialités équipés des dernières technologies robotiques.'
      : lang === 'ru'
      ? 'Прямой доступ к ведущим многопрофильным клиникам, оснащенным передовыми роботизированными технологиями.'
      : 'Direct access to premier multi-specialty quaternary care centers equipped with advanced robotic and surgical technologies.';
    injectEarlyPreload(`<link rel="preload" as="image" href="/images/hospitals/sanar-international-hospital.webp" type="image/webp" fetchpriority="high" />`);
    const hospitalsExtra = getHospitalsExtraHtml(lang as 'en' | 'ar' | 'fr' | 'ru');
    const criticalHospitalsHtml = getCriticalPageHeaderHtml(lang as 'en' | 'ar' | 'fr' | 'ru', bLabel, bBadge, bTitle, bDesc, hospitalsExtra);
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalHospitalsHtml}</div>`);
  } else if (cleanRoutePrefix === '/blog') {
    const criticalBlogsHtml = getCriticalBlogsHtml(lang as 'en' | 'ar' | 'fr' | 'ru');
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalBlogsHtml}</div>`);
  } else if (cleanRoutePrefix === '/treatments') {
    const criticalTreatmentsHtml = getCriticalTreatmentsHtml(lang as 'en' | 'ar' | 'fr' | 'ru');
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalTreatmentsHtml}</div>`);
  } else if (cleanRoutePrefix.startsWith('/treatments/')) {
    const slug = cleanRoutePrefix.replace('/treatments/', '');
    const treat = treatmentsData.find(t => t.slug === slug);
    if (treat) {
      injectEarlyPreload(`<link rel="preload" as="image" href="${treat.image}" type="image/webp" fetchpriority="high" />`);
      const criticalHtml = getCriticalTreatmentDetailsHtml(treat, lang as 'en' | 'ar' | 'fr' | 'ru');
      html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalHtml}</div>`);
    }
  } else if (cleanRoutePrefix.startsWith('/doctors/')) {
    const slug = cleanRoutePrefix.replace('/doctors/', '');
    const doc = doctorsData.find(d => d.slug === slug);
    if (doc) {
      injectEarlyPreload(`<link rel="preload" as="image" href="${doc.image}" type="image/webp" fetchpriority="high" />`);
      const criticalHtml = getCriticalDoctorDetailsHtml(doc, lang as 'en' | 'ar' | 'fr' | 'ru');
      html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalHtml}</div>`);
    }
  } else if (cleanRoutePrefix.startsWith('/hospitals/')) {
    const slug = cleanRoutePrefix.replace('/hospitals/', '');
    const hosp = hospitalsData.find(h => h.slug === slug);
    if (hosp) {
      injectEarlyPreload(`<link rel="preload" as="image" href="${hosp.image}" type="image/webp" fetchpriority="high" />`);
      const criticalHtml = getCriticalHospitalDetailsHtml(hosp, lang as 'en' | 'ar' | 'fr' | 'ru');
      html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalHtml}</div>`);
    }
  } else if (cleanRoutePrefix.startsWith('/blog/')) {
    const slug = cleanRoutePrefix.replace('/blog/', '');
    const blog = blogsData.find(b => b.slug === slug);
    if (blog) {
      injectEarlyPreload(`<link rel="preload" as="image" href="${blog.coverImage}" type="image/webp" fetchpriority="high" />`);
      const criticalHtml = getCriticalBlogDetailsHtml(blog, lang as 'en' | 'ar' | 'fr' | 'ru');
      html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalHtml}</div>`);
    }
  } else if (cleanRoutePrefix === '/medical-disclaimer') {
    const criticalHtml = getCriticalMedicalDisclaimerHtml(lang as 'en' | 'ar' | 'fr' | 'ru');
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${criticalHtml}</div>`);
  } else if (cleanRoutePrefix === '/faqs') {
    const l = lang as 'en' | 'ar' | 'fr' | 'ru';
    const bLabel = l === 'ar' ? 'الأسئلة الشائعة' : l === 'fr' ? 'FAQ' : l === 'ru' ? 'Вопросы' : 'FAQs';
    const bBadge = l === 'ar' ? 'دليل أسئلة المرضى' : l === 'fr' ? 'Base de Connaissances Patients' : l === 'ru' ? 'База знаний пациентов' : 'Patient Knowledgebase &amp; Guidance';
    const bTitle = l === 'ar' ? 'الأسئلة <span class="text-teal-400">الشائعة</span>' : l === 'fr' ? 'Questions <span class="text-teal-400">Fréquentes</span>' : l === 'ru' ? 'Частые <span class="text-teal-400">вопросы</span>' : 'Frequently Asked <span class="text-teal-400">Questions</span>';
    const bDesc = l === 'ar'
      ? 'إجابات طبية واضحة وشفافة حول السفر العلاجي إلى الهند، وتأشيرات العلاج، وتنسيق المستشفيات، وضمانات السلامة.'
      : l === 'fr'
      ? 'Réponses claires et médicalement responsables sur les soins en Inde, les visas médicaux et la coordination hospitalière.'
      : l === 'ru'
      ? 'Четкие ответы о медицинском туризме в Индию, оформлении виз, координации клиник и гарантиях безопасности.'
      : 'Transparent, medically responsible answers regarding medical travel to India, visa protocols, hospital coordination, and safety guarantees.';
    const extraFaqs = `<section class="py-12 bg-slate-50"><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">${faqsData.map((f) => {
      const lf = getLocalizedFAQ(f, l);
      return `<article class="bg-white rounded-2xl p-5 border border-slate-200"><h2 class="text-base font-bold text-slate-900 mb-1.5">${escapeHtml(lf.question)}</h2><p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(lf.answer)}</p></article>`;
    }).join('')}</div></section>`;
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${getCriticalPageHeaderHtml(l, bLabel, bBadge, bTitle, bDesc, extraFaqs)}</div>`);
  } else if (cleanRoutePrefix === '/patient-stories') {
    const l = lang as 'en' | 'ar' | 'fr' | 'ru';
    const bLabel = l === 'ar' ? 'قصص المرضى' : l === 'fr' ? 'Témoignages' : l === 'ru' ? 'Истории пациентов' : 'Patient Stories';
    const bBadge = l === 'ar' ? 'رحلات مرضى موثقة' : l === 'fr' ? 'Parcours Patients Documentés' : l === 'ru' ? 'Истории лечения' : 'Documented Patient Journeys';
    const bTitle = l === 'ar' ? 'قصص وتجارب <span class="text-teal-400">المرضى الدوليين</span>' : l === 'fr' ? 'Témoignages de <span class="text-teal-400">Patients Internationaux</span>' : l === 'ru' ? 'Истории <span class="text-teal-400">международных пациентов</span>' : 'International Patient <span class="text-teal-400">Case Studies</span>';
    const bDesc = l === 'ar'
      ? 'ملخصات واقعية وموثقة لرحلات مرضى دوليين تلقوا العلاج في كبرى المستشفيات المعتمدة في دلهي إن سي آر.'
      : l === 'fr'
      ? 'Récits factuels de patients internationaux soignés dans des hôpitaux accrédités de Delhi NCR via NadwaHealthcare.'
      : l === 'ru'
      ? 'Документированные истории иностранных пациентов, прошедших лечение в аккредитованных клиниках Дели NCR.'
      : 'Transparent, factual accounts of international patients treated at accredited Delhi NCR medical centers. We do not invent reviews or publish unverified testimonials.';
    const extraStories = `<section class="py-12 bg-slate-50"><div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">${patientStoriesData.map((s) => {
      const ls = getLocalizedPatientStory(s, l);
      return `<article class="bg-white rounded-2xl p-6 border border-slate-200 space-y-2"><span class="text-xs font-bold text-teal-700">${escapeHtml(ls.country)} • ${escapeHtml(ls.treatmentCategory)}</span><h2 class="text-base font-bold text-slate-900">${escapeHtml(ls.summaryTitle)}</h2><p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${escapeHtml(ls.patientNarrative)}</p><p class="text-xs text-slate-600"><strong>Hospital:</strong> ${escapeHtml(ls.hospitalName)} • <strong>Stay:</strong> ${escapeHtml(ls.lengthOfStay)}</p><p class="text-xs text-slate-600"><strong>Outcome:</strong> ${escapeHtml(ls.keyOutcomes)}</p></article>`;
    }).join('')}</div></section>`;
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${getCriticalPageHeaderHtml(l, bLabel, bBadge, bTitle, bDesc, extraStories)}</div>`);
  } else if (cleanRoutePrefix === '/privacy-policy') {
    const l = lang as 'en' | 'ar' | 'fr' | 'ru';
    const bLabel = l === 'ar' ? 'سياسة الخصوصية' : l === 'fr' ? 'Politique de Confidentialité' : l === 'ru' ? 'Политика конфиденциальности' : 'Privacy Policy';
    const bBadge = l === 'ar' ? 'التزام سرية بيانات المرضى' : l === 'fr' ? 'Confidentialité Médicale' : l === 'ru' ? 'Защита медицинских данных' : 'Patient Confidentiality Commitment';
    const bTitle = l === 'ar' ? 'سياسة الخصوصية وحماية <span class="text-teal-400">البيانات الطبية</span>' : l === 'fr' ? 'Politique de <span class="text-teal-400">Confidentialité</span>' : l === 'ru' ? 'Политика <span class="text-teal-400">конфиденциальности</span>' : 'Privacy Policy &amp; <span class="text-teal-400">Medical Data Protection</span>';
    const bDesc = 'NadwaHealthcare treats all diagnostic imaging, pathology notes, clinical summaries, and patient contact identifiers with strict confidentiality.';
    const extraPrivacy = `<section class="py-12 bg-white"><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-sm text-slate-700 leading-relaxed">
      <p>NadwaHealthcare ("NHC") treats all diagnostic imaging, pathology notes, clinical summaries, passport records for visa coordination, and patient contact identifiers with strict privacy and HIPAA/GDPR-aligned discretion.</p>
      <h2 class="text-lg font-bold text-slate-900">1. Information We Collect</h2>
      <p>When international patients or authorized caregivers submit consultation requests or WhatsApp inquiries, we may collect:</p>
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Personal Identifiers:</strong> Patient full legal name, date of birth, age, gender, nationality, country of residence, and passport copy solely when issuing official Hospital Medical Visa Invitation Letters.</li>
        <li><strong>Contact Details:</strong> WhatsApp number, telephone number, email address, and emergency family contact details.</li>
        <li><strong>Medical Diagnostic Records:</strong> Clinical history notes, pathology biopsy slides/reports, MRI/CT/PET scan DICOM imaging, blood panels, and operative summaries from your home physicians.</li>
        <li><strong>Travel &amp; Logistics Information:</strong> Flight itineraries, medical companion names, halal or dietary preferences, and wheelchair/ambulance requirements.</li>
      </ul>
      <h2 class="text-lg font-bold text-slate-900">2. How We Use Patient Information</h2>
      <p>Your clinical data is utilized strictly for medical coordination purposes:</p>
      <ul class="list-disc pl-5 space-y-1.5">
        <li>Transmitting diagnostic scans to accredited partner hospital tumor boards, department chairs, and senior specialists across Delhi NCR for expert medical opinions and transparent USD estimates.</li>
        <li>Coordinating official Hospital Medical Visa Invitation Letters (VIL) required by Indian embassies and the e-Medical Visa portal.</li>
        <li>Arranging complimentary DEL airport transfers, verified local guest accommodations, native-speaking interpreters, and ongoing hospital communication.</li>
      </ul>
      <h2 class="text-lg font-bold text-slate-900">3. Strict Privacy &amp; Non-Disclosure</h2>
      <p>We never sell, rent, or commercialize patient information. Clinical files are shared solely with accredited partner hospitals (Medanta, Apollo, Fortis, Max, Sanar, Manipal) evaluating your case, Indian diplomatic missions when required for visa endorsement, and essential verified transport/lodging operators.</p>
      <h2 class="text-lg font-bold text-slate-900">4. Data Security &amp; Patient Rights</h2>
      <p>All website transmissions use SSL/TLS encryption and restricted coordinator access. Patients retain full rights to request copies, corrections, or deletion of non-regulatory records by emailing info@nadwahealthcare.com.</p>
    </div></section>`;
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${getCriticalPageHeaderHtml(l, bLabel, bBadge, bTitle, bDesc, extraPrivacy)}</div>`);
  } else if (cleanRoutePrefix === '/terms-and-conditions') {
    const l = lang as 'en' | 'ar' | 'fr' | 'ru';
    const bLabel = l === 'ar' ? 'الشروط والأحكام' : l === 'fr' ? 'Conditions Générales' : l === 'ru' ? 'Условия и положения' : 'Terms and Conditions';
    const bBadge = l === 'ar' ? 'شروط الخدمة' : l === 'fr' ? 'Conditions de Service' : l === 'ru' ? 'Условия обслуживания' : 'Service Terms';
    const bTitle = l === 'ar' ? 'الشروط <span class="text-teal-400">والأحكام</span>' : l === 'fr' ? 'Conditions <span class="text-teal-400">Générales</span>' : l === 'ru' ? 'Условия <span class="text-teal-400">использования</span>' : 'Terms and <span class="text-teal-400">Conditions</span>';
    const bDesc = 'Terms and conditions governing medical tourism facilitation and patient coordination services provided by NadwaHealthcare (NHC).';
    const extraTerms = `<section class="py-12 bg-white"><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-sm text-slate-700 leading-relaxed">
      <p>By accessing our website or utilizing our medical travel coordination desk, you acknowledge and agree to the following service terms.</p>
      <h2 class="text-lg font-bold text-slate-900">1. Nature of Services</h2>
      <p>NadwaHealthcare ("NHC") is an international medical travel facilitator, liaison, and patient concierge coordinator operating in India. NHC is not a healthcare provider, hospital, clinic, or licensed physician. We do not diagnose, prescribe, or perform surgery. All clinical evaluations, surgeries, diagnostics, and prescriptions are administered solely by independent JCI/NABH accredited hospitals and licensed doctors in India.</p>
      <h2 class="text-lg font-bold text-slate-900">2. Estimates and Direct Hospital Payments</h2>
      <p>All treatment cost estimates are non-binding institutional approximations issued by partner hospitals from initial reports. Final billing may vary based on in-person clinical findings, selected implants or prosthetics, ICU duration, or co-existing conditions. Patients pay all medical fees directly to the hospital billing counter with zero NHC coordination surcharge.</p>
      <h2 class="text-lg font-bold text-slate-900">3. Travel &amp; Visa Disclaimers</h2>
      <p>NHC coordinates free official Hospital Medical Visa Invitation Letters (VIL). However, visa approval, duration, or rejection remains solely under the sovereign authority of the Government of India and Indian embassies.</p>
      <h2 class="text-lg font-bold text-slate-900">4. Limitation of Liability &amp; Governing Law</h2>
      <p>The clinical care agreement exists exclusively between the patient and the treating hospital/physician. These Terms and Conditions are governed by the laws of the Republic of India, with exclusive jurisdiction in the courts of New Delhi, India.</p>
    </div></section>`;
    html = html.replace(/<div id="root"[^>]*><\/div>/, `<div id="root">${getCriticalPageHeaderHtml(l, bLabel, bBadge, bTitle, bDesc, extraTerms)}</div>`);
  }

  // 11. Optimize <head> resource priority:
  // - Strip any eager <link rel="modulepreload"> tags
  // - Put Preflight margin reset (<style id="critical-css"> inside @layer base) + synchronous <link rel="stylesheet">
  //   at the very top of <head> right after viewport, ABOVE all <script> tags
  // - Place <script type="module"> right before </body> so CSS & hero HTML paint before JS fetches/executes
  html = html.replace(/<link\b[^>]*\brel="modulepreload"[^>]*>\s*/gi, '');
  html = html.replace(/<style\b[^>]*\bid="critical-css"[^>]*>[\s\S]*?<\/style>\s*/gi, '');

  const stylesheets: string[] = [];
  html = html.replace(/<link\b[^>]*\brel="stylesheet"[^>]*>\s*/gi, (match) => {
    stylesheets.push(match.trim());
    return '';
  });

  const moduleScripts: string[] = [];
  html = html.replace(/<script\b[^>]*\btype="module"[^>]*><\/script>\s*/gi, (match) => {
    moduleScripts.push(match.trim());
    return '';
  });

  const criticalCss = `<style id="critical-css">@layer base{*,::before,::after{box-sizing:border-box}html,body{margin:0;padding:0;background:#fff;color:#1e293b;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.5}h1,h2,h3,h4,h5,h6,p,ul,ol{margin:0;padding:0}#root{min-height:100vh;display:flex;flex-direction:column}}</style>`;
  const topCssBlock = [criticalCss, ...stylesheets].join('\n    ');
  html = html.replace(
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    `<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    ${topCssBlock}`
  );

  if (moduleScripts.length > 0) {
    html = html.replace('</body>', `    ${moduleScripts.join('\n    ')}\n  </body>`);
  }

  return html;
}

export function prerenderSSGPlugin(): Plugin {
  return {
    name: 'vite-plugin-prerender-ssg',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const indexPath = path.join(distDir, 'index.html');

      if (!fs.existsSync(indexPath)) {
        console.warn('[SSG] dist/index.html not found, skipping pre-rendering.');
        return;
      }

      let templateHtml = fs.readFileSync(indexPath, 'utf-8');

      const doctorCustomTitles: Record<string, string> = {
        'dr-ashok-rajgopal': 'Dr. Ashok Rajgopal OPD Fees (2026) | Medanta Appointment',
        'dr-naresh-trehan': 'Dr. Naresh Trehan OPD Fees (2026) | Medanta Appointment',
        'dr-ashok-seth': 'Dr. Ashok Seth OPD Fees (2026) | Fortis Escorts Booking',
        'dr-arvinder-soin': 'Dr. Arvinder Soin OPD Fees (2026) | Medanta Liver',
        'dr-subhash-gupta': 'Dr. Subhash Gupta OPD Fees (2026) | Max Saket Booking',
        'dr-aditya-gupta': 'Dr. Aditya Gupta OPD Fees (2026) | Artemis Neuro Booking',
        'dr-rana-patir': 'Dr. Rana Patir: Spine & Neuro Appointment | Fortis FMRI',
        'dr-anant-kumar': 'Dr. Anant Kumar: Kidney Transplant & Max Hospital Saket',
        'dr-rajesh-ahlawat': 'Dr. Rajesh Ahlawat: Kidney & Urology | Medanta Gurugram',
        'dr-vinod-raina': 'Dr. Vinod Raina: Oncology & Cancer OPD | Fortis FMRI',
        'dr-ashok-vaid': 'Dr. Ashok Vaid: Cancer Care & Medanta Gurugram OPD',
        'dr-harit-chaturvedi': 'Dr. Harit Chaturvedi: Cancer Surgery | Max Saket Delhi',
        'dr-sks-marya': 'Dr. S. K. S. Marya: Knee & Hip Joint | Max Hospital Saket',
        'dr-subhash-jangid': 'Dr. Subhash Jangid: Knee Replacement | Fortis FMRI OPD',
        'dr-gaurav-kharya': 'Dr. Gaurav Kharya: Bone Marrow Transplant | Apollo Delhi',
        'dr-dharma-choudhary': 'Dr. Dharma Choudhary: BMT & Stem Cell | BLK-Max Delhi'
      };

      const doctorCustomDescriptions: Record<string, string> = {
        'dr-ashok-rajgopal': 'Dr. Ashok Rajgopal consultation fee at Medanta Gurugram (₹2,000–₹3,000 / $25–$40). Knee replacement cost ($3k–$4.2k) & priority WhatsApp booking.',
        'dr-naresh-trehan': 'Dr. Naresh Trehan consultation fee at Medanta Gurugram (₹2,500–₹3,500 / $30–$45). Bypass (CABG) cost ($4.2k–$6.8k) & priority WhatsApp booking.',
        'dr-ashok-seth': 'Dr. Ashok Seth consultation fee at Fortis Escorts Delhi (₹2,500–₹3,500 / $30–$45). Angioplasty, TAVR costs & priority WhatsApp appointment.',
        'dr-subhash-gupta': 'Dr. Subhash Gupta consultation fee at Max Saket Delhi (₹2,000–₹3,000 / $25–$40). Living donor liver transplant cost & WhatsApp appointment.',
        'dr-aditya-gupta': 'Dr. Aditya Gupta consultation fee at Artemis Gurugram (₹2,000–₹3,000 / $25–$40). CyberKnife, DBS & brain tumor opinion via WhatsApp.',
        'dr-arvinder-soin': 'Dr. Arvinder Singh Soin (Medanta Gurugram) liver transplant specialist: est. OPD fee ₹2,000–₹3,000 ($25–$40), LDLT costs & WhatsApp booking.'
      };

      const pages: PageMetadata[] = [];

      // A. English Root Pages
      pages.push(
        {
          route: '/',
          title: 'Nadwa Healthcare | Medical Tourism and Doctors in India',
          description: 'Connect with JCI & NABH accredited hospitals and top specialist doctors in Delhi NCR via Nadwa Healthcare. Free medical opinion & visa assistance.',
          canonicalUrl: 'https://www.nadwahealthcare.com/',
          lang: 'en',
          dir: 'ltr'
        },
        {
          route: '/doctors',
          title: 'Top Indian Doctors for International Patients | Fees & Consultation',
          exactTitle: true,
          description: "Connect with India's leading doctors like Dr. Naresh Trehan, Dr. Ashok Rajgopal, Dr. Ashok Seth & Dr. Aditya Gupta. Book appointments & online opinions via WhatsApp.",
          canonicalUrl: 'https://www.nadwahealthcare.com/doctors'
        },
        {
          route: '/hospitals',
          title: 'Top JCI and NABH Hospitals in Delhi NCR | Nadwa',
          description: 'Discover premier multi-specialty hospitals in Delhi NCR including Medanta, Apollo, Fortis, and Max. Get zero-fee hospital coordination.',
          canonicalUrl: 'https://www.nadwahealthcare.com/hospitals'
        },
        {
          route: '/treatments',
          title: 'World-Class Medical Treatments in India | Nadwa Healthcare',
          description: 'Explore advanced treatments in India across cardiology, oncology, orthopedics, neurosurgery, and IVF at JCI-accredited hospitals.',
          canonicalUrl: 'https://www.nadwahealthcare.com/treatments'
        },
        {
          route: '/blog',
          title: 'Medical Tourism and Surgery Cost Guides | Nadwa',
          description: 'Explore 2026 medical travel guides for international patients. Compare heart, cancer, orthopedic & transplant costs in India with free visa support.',
          canonicalUrl: 'https://www.nadwahealthcare.com/blog'
        },
        {
          route: '/services',
          title: 'International Patient Services | Nadwa Healthcare',
          description: 'End-to-end medical tourism support: free hospital opinions, doctor video consults, official hospital visa invitation letters (VIL) in 24-48 hrs, airport transfers, and translation.',
          canonicalUrl: 'https://www.nadwahealthcare.com/services'
        },
        {
          route: '/patient-stories',
          title: 'International Patient Success Stories | Nadwa Healthcare',
          description: 'Read real medical journey stories and reviews from patients worldwide who received successful treatment across top Delhi NCR hospitals with Nadwa Healthcare.',
          canonicalUrl: 'https://www.nadwahealthcare.com/patient-stories'
        },
        {
          route: '/about',
          title: 'About Nadwa Healthcare | Medical Tourism Partner in India',
          description: 'Nadwa Healthcare empowers patients from the Middle East, CIS, Africa, and Western nations to access world-class quaternary hospitals in Delhi NCR with zero coordination fees.',
          canonicalUrl: 'https://www.nadwahealthcare.com/about'
        },
        {
          route: '/contact',
          title: 'Contact 24/7 International Patient Desk | Nadwa Healthcare',
          description: 'Reach Nadwa Healthcare 24/7 International Desk via WhatsApp (+91 96485 78320) or email info@nadwahealthcare.com for immediate medical opinion, cost estimate, and visa letter.',
          canonicalUrl: 'https://www.nadwahealthcare.com/contact'
        },
        {
          route: '/faqs',
          title: 'Medical Tourism in India FAQs | Nadwa Healthcare Answers',
          description: 'Clear answers to common questions about Indian medical visas, hospital admissions, treatment costs, and post-surgery travel clearances for foreign patients.',
          canonicalUrl: 'https://www.nadwahealthcare.com/faqs'
        },
        {
          route: '/privacy-policy',
          title: 'Privacy Policy | Nadwa Healthcare',
          description: 'Privacy Policy and health information confidentiality standards at Nadwa Healthcare.',
          canonicalUrl: 'https://www.nadwahealthcare.com/privacy-policy'
        },
        {
          route: '/terms-and-conditions',
          title: 'Terms and Conditions | Nadwa Healthcare',
          description: 'Terms of service and patient facilitation policies for Nadwa Healthcare medical tourism desk.',
          canonicalUrl: 'https://www.nadwahealthcare.com/terms-and-conditions'
        },
        {
          route: '/medical-disclaimer',
          title: 'Medical Disclaimer | Nadwa Healthcare',
          description: 'Medical and healthcare information disclaimer for Nadwa Healthcare international patient services.',
          canonicalUrl: 'https://www.nadwahealthcare.com/medical-disclaimer'
        }
      );

      // B. Arabic Dedicated Hub Pages (/ar)
      pages.push(
        {
          route: '/ar',
          title: 'العلاج الطبي في الهند للمرضى الدوليين | ندوة للرعاية',
          description: 'أفضل المستشفيات المعتمدة دولياً في الهند وكبار الأطباء الجراحين. مساعدة مجانية 100% في استخراج التأشيرة الطبية وخطاب الدعوة الرسمي (VIL) واستقبال المطار.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/hospitals',
          title: 'أفضل مستشفيات الهند المعتمدة JCI | ندوة للرعاية الصحية',
          description: 'تعرف على أفضل المستشفيات في دلهي وجوروجرام مثل ميدانتا، أبولو، ماكس، وفورتيس. تنسيق طبي مجاني ومباشر.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/hospitals',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/doctors',
          title: 'كبار الأطباء والجراحين في الهند | ندوة للرعاية الصحية',
          description: 'استشارات مع أشهر جراحي القلب، زراعة الكبد، جراحة العظام، وجراحة المخ والأعصاب في الهند. رأي طبي مجاني خلال 24 ساعة.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/doctors',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/treatments',
          title: 'العلاجات والعمليات الجراحية في الهند | ندوة للرعاية',
          description: 'دليل العلاجات المتقدمة في الهند: جراحة القلب، علاج الأورام، زراعة الأعضاء، وعلاج العقم بأفضل الأسعار وبأعلى معايير الجودة العالمية.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/treatments',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/services',
          title: 'خدمات المرضى الدوليين والتأشيرة | ندوة للرعاية الصحية',
          description: 'خدمات شاملة للمرضى العرب: تأشيرة طبية سريعة، مترجم فوري عربي، استقبال وتوديع في المطار، وتوفير خيارات السكن.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/services',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/about',
          title: 'من نحن | خدمات السياحة العلاجية في الهند | ندوة',
          description: 'ندوة للرعاية الصحية شريكك المعتمد لرحلة علاج ناجحة في أرقى مستشفيات الهند بدون أي رسوم وساطة.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/about',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/contact',
          title: 'اتصل بنا | مكتب المرضى الدوليين 24/7 | ندوة للرعاية الصحية',
          description: 'تواصل مباشرة عبر واتساب مع منسق الحالات الطبية للمرضى العرب للحصول على تقييم فوري وتكلفة العلاج.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/contact',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/faqs',
          title: 'الأسئلة الشائعة حول العلاج في الهند | ندوة للرعاية',
          description: 'إجابات شاملة لجميع استفسارات المرضى حول التأشيرة الطبية الهندية، تكاليف السفر، وفترة النقاهة.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/faqs',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/blog',
          title: 'دليل وتكاليف السياحة العلاجية بالهند | ندوة للرعاية',
          description: 'أدلة طبية متخصصة ومحدثة لعام 2026 للمرضى الدوليين. قارن تكاليف جراحة القلب، علاج الأورام، استبدال المفاصل وزراعة الأعضاء في الهند مع مساعدة مجانية في التأشيرة.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/blog',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/patient-stories',
          title: 'قصص وتجارب المرضى الدوليين في الهند | ندوة للرعاية',
          description: 'قصص وتجارب واقعية لمرضى من مختلف الدول العربية تلقوا علاجهم بنجاح في أرقى مستشفيات الهند مع ندوة للرعاية الصحية.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/patient-stories',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/privacy-policy',
          title: 'سياسة الخصوصية | ندوة للرعاية الصحية',
          description: 'تعرف على سياسة الخصوصية ومعايير حماية البيانات وسرية المعلومات الطبية للمرضى لدى ندوة للرعاية الصحية.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/privacy-policy',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/terms-and-conditions',
          title: 'الشروط والأحكام | ندوة للرعاية الصحية',
          description: 'الشروط والأحكام الخاصة بخدمات التنسيق الطبي الدولي وتسهيل العلاج في الهند من ندوة للرعاية الصحية.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/terms-and-conditions',
          lang: 'ar',
          dir: 'rtl'
        },
        {
          route: '/ar/medical-disclaimer',
          title: 'إخلاء المسؤولية الطبية | ندوة للرعاية الصحية',
          description: 'إخلاء المسؤولية الطبية والمعلومات الصحية الخاصة بخدمات واستشارات ندوة للرعاية الصحية للمرضى الدوليين.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ar/medical-disclaimer',
          lang: 'ar',
          dir: 'rtl'
        }
      );

      // C. French Dedicated Hub Pages (/fr)
      pages.push(
        {
          route: '/fr',
          title: 'Soins Médicaux en Inde | Nadwa Healthcare',
          description: 'Accédez aux meilleurs hôpitaux accrédités JCI et aux chirurgiens éminents en Inde. Assistance visa médical 100% gratuite et coordination francophone.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/hospitals',
          title: 'Hôpitaux Accrédités JCI en Inde | Nadwa Healthcare',
          description: 'Découvrez les plus grands hôpitaux d excellence à Delhi NCR : Medanta, Apollo, Fortis et Max. Zéro frais de coordination.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/hospitals',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/doctors',
          title: 'Meilleurs Médecins & Chirurgiens en Inde | Nadwa',
          description: 'Consultez les plus grands professeurs en cardiologie, oncologie, orthopédie et greffes d organes en Inde. Avis médical sous 24h.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/doctors',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/treatments',
          title: 'Soins Médicaux & Chirurgies en Inde | Nadwa Healthcare',
          description: 'Chirurgie cardiaque, oncologie robotique, prothèses de genou et greffes à des tarifs très abordables en Inde.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/treatments',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/services',
          title: 'Services Internationaux & Visa Médical | Nadwa',
          description: 'Prise en charge complète : invitation officielle VIL sous 24-48h, accueil à l aéroport de Delhi et accompagnement.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/services',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/about',
          title: 'À Propos de Nadwa Healthcare | Soins en Inde',
          description: 'Nadwa Healthcare guide les patients africains et internationaux vers les meilleurs centres médicaux de Delhi NCR sans aucun frais d agence.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/about',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/contact',
          title: 'Contactez Notre Bureau Médical 24/7 | Nadwa Healthcare',
          description: 'Contactez notre équipe via WhatsApp pour une estimation gratuite et rapide de votre traitement médical en Inde.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/contact',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/faqs',
          title: 'FAQ Traitement Médical en Inde | Nadwa Healthcare',
          description: 'Toutes les réponses sur les visas médicaux pour l Inde, les coûts d hospitalisation et l organisation de votre séjour.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/faqs',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/blog',
          title: 'Guides de Voyage Médical en Inde | Nadwa Healthcare',
          description: 'Guides médicaux complets 2026 pour patients internationaux. Comparez les coûts de chirurgie cardiaque, cancérologie, prothèse du genou et greffes en Inde avec visa gratuit.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/blog',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/patient-stories',
          title: 'Témoignages de Patients en Inde | Nadwa Healthcare',
          description: 'Découvrez les récits et avis réels de patients internationaux soignés avec succès dans les meilleurs hôpitaux de Delhi NCR.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/patient-stories',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/privacy-policy',
          title: 'Politique de Confidentialité | Nadwa Healthcare',
          description: 'Politique de confidentialité et protection des données médicales des patients chez Nadwa Healthcare.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/privacy-policy',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/terms-and-conditions',
          title: 'Conditions Générales d\'Utilisation | Nadwa Healthcare',
          description: 'Conditions générales et règles d\'accompagnement médical pour les patients internationaux en Inde.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/terms-and-conditions',
          lang: 'fr',
          dir: 'ltr'
        },
        {
          route: '/fr/medical-disclaimer',
          title: 'Avis de Non-Responsabilité Médicale | Nadwa Healthcare',
          description: 'Mentions légales et avertissement médical concernant les informations fournies par Nadwa Healthcare.',
          canonicalUrl: 'https://www.nadwahealthcare.com/fr/medical-disclaimer',
          lang: 'fr',
          dir: 'ltr'
        }
      );

      // D. Russian Dedicated Hub Pages (/ru)
      pages.push(
        {
          route: '/ru',
          title: 'Лечение в Индии для Иностранных Пациентов | Nadwa',
          description: 'Ведущие аккредитованные клиники JCI и лучшие профессора Индии. 100% бесплатная медицинская виза (VIL) и русскоязычные координаторы.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/hospitals',
          title: 'Клиники Индии с Аккредитацией JCI | Nadwa Healthcare',
          description: 'Ведущие многопрофильные клиники Дели: Меданта, Аполло, Фортис и Макс. Бесплатный подбор клиники и организация лечения.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/hospitals',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/doctors',
          title: 'Ведущие Врачи и Хирурги в Индии | Nadwa Healthcare',
          description: 'Консультации и операции у лучших кардиохирургов, онкологов, ортопедов и трансплантологов Индии. Второе медицинское мнение за 24 часа.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/doctors',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/treatments',
          title: 'Лечение и Операции в Индии: Цены | Nadwa Healthcare',
          description: 'Операции на сердце, роботизированная онкология, замена суставов и трансплантация органов в Индии по доступным ценам.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/treatments',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/services',
          title: 'Услуги для Пациентов и Виза в Индию | Nadwa Healthcare',
          description: 'Полный комплекс услуг: оформление визового приглашения VIL за 24-48 часов, трансфер из аэропорта и русскоязычный переводчик.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/services',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/about',
          title: 'О Компании Nadwa Healthcare | Лечение в Индии',
          description: 'Nadwa Healthcare — надежный партнер для пациентов из СНГ и Центральной Азии по организации лечения в клиниках Дели без комиссии.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/about',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/contact',
          title: 'Контакты Отдела Пациентов 24/7 | Nadwa Healthcare',
          description: 'Свяжитесь с нами через WhatsApp для быстрого расчета стоимости и консультации врача по вашим медицинским выпискам.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/contact',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/faqs',
          title: 'Частые Вопросы о Лечении в Индии | Nadwa Healthcare',
          description: 'Ответы на популярные вопросы: получение медицинской визы в Индию, стоимость лечения, проживание и сроки пребывания.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/faqs',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/blog',
          title: 'Гид и Цены на Лечение в Индии | Nadwa Healthcare',
          description: 'Подробные медицинские руководства 2026 для пациентов из СНГ. Сравнение цен на кардиохирургию, онкологию, эндопротезирование суставов и трансплантацию в клиниках Индии.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/blog',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/patient-stories',
          title: 'Истории Пациентов о Лечении в Индии | Nadwa',
          description: 'Реальные истории и видеоотзывы пациентов из стран СНГ, прошедших успешное лечение в лучших клиниках Индии.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/patient-stories',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/privacy-policy',
          title: 'Политика Конфиденциальности | Nadwa Healthcare',
          description: 'Политика конфиденциальности и стандарты защиты персональных медицинских данных пациентов в Nadwa Healthcare.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/privacy-policy',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/terms-and-conditions',
          title: 'Условия и Положения Обслуживания | Nadwa Healthcare',
          description: 'Правила координации, визовой поддержки и медицинского сопровождения иностранных пациентов в Индии.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/terms-and-conditions',
          lang: 'ru',
          dir: 'ltr'
        },
        {
          route: '/ru/medical-disclaimer',
          title: 'Медицинский Отказ от Ответственности | Nadwa Healthcare',
          description: 'Правовая информация и медицинское предупреждение относительно консультационных материалов Nadwa Healthcare.',
          canonicalUrl: 'https://www.nadwahealthcare.com/ru/medical-disclaimer',
          lang: 'ru',
          dir: 'ltr'
        }
      );

      // E. All Doctors (Dynamic Profiles)
      doctorsData.forEach((doc) => {
        const hospShort = doc.hospitalName.split('–')[0].trim();
        const localizedCanonical = `https://www.nadwahealthcare.com/doctors/${doc.slug}`;
        const defaultDoctorTitle = `${doc.name}: Appointment, OPD Fees & ${hospShort}`.length <= 58
          ? `${doc.name}: Appointment, OPD Fees & ${hospShort}`
          : `${doc.name} Appointment & Fees | ${hospShort}`.slice(0, 58);

        const pageTitle = doctorCustomTitles[doc.slug] || defaultDoctorTitle;
        const pageDescription = doctorCustomDescriptions[doc.slug] || `Book direct appointment with ${doc.name} at ${hospShort}. Check consultation OPD fees, surgery cost estimates, verified reviews & free medical opinion.`.slice(0, 158);
        const schema = buildPhysicianSchema({
          name: doc.name,
          jobTitle: doc.designation,
          medicalSpecialty: doc.specialty,
          description: doc.bio,
          url: localizedCanonical,
          image: doc.image,
          hospitalName: doc.hospitalName,
          hospitalSlug: doc.hospitalSlug,
          city: doc.city,
          awards: doc.awardsAndAchievements,
          faqs: doc.faqs,
        });

        pages.push({
          route: `/doctors/${doc.slug}`,
          title: pageTitle,
          exactTitle: Boolean(doctorCustomTitles[doc.slug]),
          description: pageDescription,
          canonicalUrl: localizedCanonical,
          ogImage: doc.image,
          schema
        });
      });

      // F. All 10 Hospitals (Dynamic Profiles)
      const hospitalCustomSeo: Record<string, { title: string; description: string }> = {
        'medanta-the-medicity': {
          title: 'Medanta – The Medicity Delhi NCR (2026) | Doctors & Fees',
          description: 'Medanta Gurugram (Delhi NCR) JCI/NABH hospital: 1,250+ beds, Dr. Naresh Trehan, Dr. Ashok Rajgopal & Dr. Soin. Free estimate & WhatsApp booking.'
        },
        'fortis-escorts-heart-institute': {
          title: 'Fortis Escorts Heart Institute (FEHI) Delhi | 2026 Guide',
          description: 'Fortis Escorts Heart Institute (FEHI), Okhla Delhi: JCI/NABH cardiac hospital, Dr. Ashok Seth, bypass (CABG), TAVR costs & WhatsApp booking.'
        }
      };

      hospitalsData.forEach((hosp) => {
        const hospMeta = getHospitalPostalMeta(hosp.slug, hosp.city, hosp.locationDetail, hosp.image);
        const hospUrl = `https://www.nadwahealthcare.com/hospitals/${hosp.slug}`;
        const customHospSeo = hospitalCustomSeo[hosp.slug];
        const hospitalNode = {
          '@type': 'Hospital',
          '@id': `${hospUrl}#hospital`,
          'name': hosp.name,
          'telephone': hospMeta.telephone,
          'address': {
            '@type': 'PostalAddress',
            'streetAddress': hospMeta.streetAddress,
            'addressLocality': hospMeta.addressLocality,
            'addressRegion': hospMeta.addressRegion,
            'postalCode': hospMeta.postalCode,
            'addressCountry': hospMeta.addressCountry
          },
          'description': hosp.fullOverview,
          'url': hospUrl,
          'image': hospMeta.image
        };
        const hospSchema = hosp.faqs && hosp.faqs.length > 0
          ? {
              '@context': 'https://schema.org',
              '@graph': [
                hospitalNode,
                {
                  '@type': 'FAQPage',
                  '@id': `${hospUrl}#faq`,
                  'mainEntity': hosp.faqs.map((f) => ({
                    '@type': 'Question',
                    'name': f.question,
                    'acceptedAnswer': {
                      '@type': 'Answer',
                      'text': f.answer
                    }
                  }))
                }
              ]
            }
          : { '@context': 'https://schema.org', ...hospitalNode };

        pages.push({
          route: `/hospitals/${hosp.slug}`,
          title: customHospSeo?.title || `${hosp.name} - ${hosp.city} | Nadwa Healthcare`.slice(0, 58),
          exactTitle: Boolean(customHospSeo),
          description: customHospSeo?.description || `${hosp.name} in ${hosp.locationDetail}. ${hosp.bedCapacity}, accredited by ${hosp.accreditation.join(', ')}. Free patient coordination and medical visa assistance.`,
          canonicalUrl: hospUrl,
          ogImage: hosp.image,
          schema: hospSchema
        });
      });

      // G. All Treatments (Dynamic Treatment Guides with MedicalProcedure + FAQPage schema)
      const buildTreatmentSchema = (
        treatUrl: string,
        treatName: string,
        treatDesc: string,
        treatImage: string,
        faqsList: Array<{ question: string; answer: string }>
      ) => ({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'MedicalProcedure',
            '@id': `${treatUrl}#procedure`,
            'name': treatName,
            'description': treatDesc,
            'bodyLocation': treatName,
            'url': treatUrl,
            'image': treatImage.startsWith('http') ? treatImage : `https://www.nadwahealthcare.com${treatImage}`
          },
          ...(faqsList.length > 0 ? [{
            '@type': 'FAQPage',
            '@id': `${treatUrl}#faq`,
            'mainEntity': faqsList.map((f) => ({
              '@type': 'Question',
              'name': f.question,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': f.answer
              }
            }))
          }] : [])
        ]
      });

      treatmentsData.forEach((treat) => {
        const enTreatUrl = `https://www.nadwahealthcare.com/treatments/${treat.slug}`;
        pages.push({
          route: `/treatments/${treat.slug}`,
          title: `${treat.title} in India | Nadwa Healthcare`.slice(0, 58),
          description: `${treat.shortDesc} Compare accredited hospitals in Delhi NCR, top specialist surgeons, stay: ${treat.recommendedStay}, and get 100% free Medical Visa assistance.`,
          canonicalUrl: enTreatUrl,
          ogImage: treat.image,
          schema: buildTreatmentSchema(enTreatUrl, treat.title, treat.overview, treat.image, treat.faqs || [])
        });
      });

      // G2. Localized Treatments (/ar/treatments/:slug, /fr/treatments/:slug, /ru/treatments/:slug)
      const nonEnLangs: Array<'ar' | 'fr' | 'ru'> = ['ar', 'fr', 'ru'];
      nonEnLangs.forEach((lang) => {
        treatmentsData.forEach((treat) => {
          const loc = getLocalizedTreatment(treat, lang);
          const inIndiaSuffix = lang === 'ar' ? 'في الهند' : lang === 'fr' ? 'en Inde' : 'в Индии';
          const locTreatUrl = `https://www.nadwahealthcare.com/${lang}/treatments/${treat.slug}`;
          pages.push({
            route: `/${lang}/treatments/${treat.slug}`,
            title: `${loc.title} ${inIndiaSuffix} | Nadwa`.slice(0, 58),
            description: `${loc.shortDesc}`,
            canonicalUrl: locTreatUrl,
            ogImage: treat.image,
            schema: buildTreatmentSchema(locTreatUrl, loc.title, loc.overview || treat.overview, treat.image, loc.faqs || treat.faqs || []),
            lang: lang,
            dir: lang === 'ar' ? 'rtl' : 'ltr',
          });
        });

        hospitalsData.forEach((hosp) => {
          const loc = getLocalizedHospital(hosp, lang);
          const hospSeo = getLocalizedHospitalSeoMeta(hosp, lang, loc.city, loc.bedCapacity);
          pages.push({
            route: `/${lang}/hospitals/${hosp.slug}`,
            title: hospSeo.title,
            description: hospSeo.description,
            canonicalUrl: `https://www.nadwahealthcare.com/${lang}/hospitals/${hosp.slug}`,
            ogImage: hosp.image,
            lang: lang,
            dir: lang === 'ar' ? 'rtl' : 'ltr',
          });
        });

        doctorsData.forEach((doc) => {
          const loc = getLocalizedDoctor(doc, lang);
          const docSeo = getLocalizedDoctorSeoMeta(doc, lang, loc.designation, loc.specialty);
          const title = docSeo.title;
          const description = docSeo.description;

          const localizedCanonical = `https://www.nadwahealthcare.com/${lang}/doctors/${doc.slug}`;
          const schema = buildPhysicianSchema({
            name: doc.name,
            jobTitle: loc.designation,
            medicalSpecialty: loc.specialty,
            description,
            url: localizedCanonical,
            image: doc.image,
            hospitalName: doc.hospitalName,
            hospitalSlug: doc.hospitalSlug,
            city: doc.city,
            awards: doc.awardsAndAchievements,
            faqs: loc.faqs,
          });

          pages.push({
            route: `/${lang}/doctors/${doc.slug}`,
            title,
            description,
            canonicalUrl: localizedCanonical,
            ogImage: doc.image,
            schema,
            lang: lang,
            dir: lang === 'ar' ? 'rtl' : 'ltr',
          });
        });
      });

      // H. All Blogs (Dynamic Treatment & Comparison Blogs)
      blogsData.forEach((blog) => {
        const rawTitle = blog.exactMetaTitle
          ? blog.metaTitle
          : blog.metaTitle.includes('|')
          ? blog.metaTitle
          : (blog.metaTitle.length > 50 ? blog.metaTitle : `${blog.metaTitle} | Nadwa`);
        const safeTitle = blog.exactMetaTitle
          ? rawTitle
          : (rawTitle.length <= 56 ? rawTitle : rawTitle.slice(0, 56));

        const buildBlogSchema = (
          blogUrl: string,
          title: string,
          desc: string,
          faqsList: Array<{ question: string; answer: string }>
        ) => ({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'MedicalWebPage',
              '@id': `${blogUrl}#webpage`,
              'url': blogUrl,
              'name': title,
              'description': desc,
              'aspect': ['Diagnosis', 'Treatment', 'Cost', 'Recovery', 'Medical Travel']
            },
            {
              '@type': ['BlogPosting', 'Article'],
              '@id': `${blogUrl}#article`,
              'headline': title,
              'description': desc,
              'image': blog.coverImage.startsWith('http') ? blog.coverImage : `https://www.nadwahealthcare.com${blog.coverImage}`,
              'author': {
                '@type': 'Organization',
                'name': blog.author,
                'url': 'https://www.nadwahealthcare.com/'
              },
              'publisher': {
                '@type': 'Organization',
                'name': 'Nadwa Healthcare',
                'logo': {
                  '@type': 'ImageObject',
                  'url': 'https://www.nadwahealthcare.com/images/brand-logo-square.png'
                }
              },
              'datePublished': '2026-10-28',
              'dateModified': '2026-12-03',
              'mainEntityOfPage': blogUrl,
              'url': blogUrl
            },
            ...(faqsList && faqsList.length > 0 ? [{
              '@type': 'FAQPage',
              '@id': `${blogUrl}#faq`,
              'mainEntity': faqsList.map((f: any) => ({
                '@type': 'Question',
                'name': f.question,
                'acceptedAnswer': {
                  '@type': 'Answer',
                  'text': f.answer
                }
              }))
            }] : [])
          ]
        });

        const enBlogUrl = `https://www.nadwahealthcare.com/blog/${blog.slug}`;
        pages.push({
          route: `/blog/${blog.slug}`,
          title: safeTitle,
          exactTitle: Boolean(blog.exactMetaTitle),
          description: blog.metaDescription,
          canonicalUrl: enBlogUrl,
          ogImage: blog.coverImage,
          ogType: 'article',
          schema: buildBlogSchema(enBlogUrl, blog.h1Title, blog.metaDescription, blog.faqs || [])
        });

        // Localized Blog Pre-rendering (/ar, /fr, /ru)
        (['ar', 'fr', 'ru'] as const).forEach((lang) => {
          const loc = getLocalizedBlog(blog, lang);
          const rawLocTitle = loc.h1Title.includes('|')
            ? loc.h1Title
            : (loc.h1Title.length > 50 ? loc.h1Title : `${loc.h1Title} | Nadwa`);
          const locBlogUrl = `https://www.nadwahealthcare.com/${lang}/blog/${blog.slug}`;
          const locDesc = loc.metaDescription || loc.summary || blog.metaDescription;
          pages.push({
            route: `/${lang}/blog/${blog.slug}`,
            title: rawLocTitle.slice(0, 56),
            description: locDesc,
            canonicalUrl: locBlogUrl,
            ogImage: blog.coverImage,
            ogType: 'article',
            schema: buildBlogSchema(locBlogUrl, loc.h1Title, locDesc, loc.faqs || blog.faqs || []),
            lang: lang,
            dir: lang === 'ar' ? 'rtl' : 'ltr',
          });
        });
      });

      // Generate static HTML files
      let createdCount = 0;
      for (const page of pages) {
        const relativeDir = page.route.replace(/^\//, '');
        const targetDir = path.join(distDir, relativeDir);
        fs.mkdirSync(targetDir, { recursive: true });

        const targetFile = path.join(targetDir, 'index.html');
        const rendered = renderHtml(templateHtml, page);
        fs.writeFileSync(targetFile, rendered, 'utf-8');
        createdCount++;
      }

      // Generate comprehensive sitemap.xml covering all 305 pre-rendered pages with hreflang alternates
      const today = new Date().toISOString().split('T')[0];
      const domain = 'https://www.nadwahealthcare.com';

      const sitemapEntries = pages.map((page) => {
        const loc = `${domain}${page.route === '/' ? '/' : page.route}`;
        const cleanRoute = page.route.replace(/^\/(ar|fr|ru)(\/|$)/, '/');
        const norm = cleanRoute === '/' ? '' : cleanRoute;

        // Determine priority based on page type
        let priority = '0.7';
        let changefreq = 'monthly';
        if (page.route === '/' || page.route === '/ar' || page.route === '/fr' || page.route === '/ru') {
          priority = '1.0';
          changefreq = 'weekly';
        } else if (page.route.includes('/treatments') || page.route.includes('/hospitals') || page.route.includes('/doctors')) {
          priority = page.route.split('/').length > 3 || (!page.route.match(/^\/(ar|fr|ru)/) && page.route.split('/').length > 2) ? '0.85' : '0.9';
          changefreq = 'weekly';
        } else if (page.route.includes('/blog')) {
          priority = '0.8';
          changefreq = 'monthly';
        }

        return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${domain}${norm || '/'}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${domain}/ar${norm}" />
    <xhtml:link rel="alternate" hreflang="fr" href="${domain}/fr${norm}" />
    <xhtml:link rel="alternate" hreflang="ru" href="${domain}/ru${norm}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${domain}${norm || '/'}" />
  </url>`;
      });

      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries.join('\n')}
</urlset>
`;

      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
      fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
      console.log(`🗺️ [Sitemap] Successfully wrote ${pages.length} URLs to dist/sitemap.xml and public/sitemap.xml!`);

      console.log(`\n🎉 [SSG Pre-rendering] Successfully generated ${createdCount} static SEO pages with unique Titles, Meta Descriptions, Hreflangs, and Schemas!`);
    }
  };
}
