export interface SeoOverviewData {
  h2Title: string;
  badge: string;
  paragraphs: string[];
  highlightsTitle?: string;
  highlights?: string[];
  faqsTitle: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const HOME_SEO_OVERVIEW: Record<'en' | 'ar' | 'fr' | 'ru', SeoOverviewData> = {
  en: {
    badge: "Official Medical Travel Guide",
    h2Title: "Medical Care in India: Top Hospitals & Doctors in Delhi NCR",
    paragraphs: [
      "India is a top place for safe and modern health care. Every year, thousands of global guests visit Delhi NCR for planned care. Delhi NCR covers New Delhi, Gurugram, Noida, and Faridabad.",
      "This region hosts many hospitals approved by JCI and NABH. Key centers are Medanta, Apollo, Fortis FMRI, Fortis Escorts, Max Saket, and Artemis. Doctors use smart tools like robotic arms, CyberKnife, and 3T MRI scans. Results match top centers in the US and Europe.",
      "Guests travel from the Middle East, Africa, Central Asia, Europe, and the US. Common care covers heart surgery, knee and hip joints, cancer care, brain and spine work, and transplants. Costs stay 70% to 90% lower than private bills in the US, UK, or UAE. Patients also skip long wait times.",
      "Nadwa Healthcare (NHC) helps foreign patients at zero cost. Our team links you straight to head doctors and hospital desks. You get clear care plans and full USD price quotes. There are no middleman markups or hidden charges.",
      "Our team guides you from home until you heal well. Partner hospitals send Indian Medical Visa Letters (VIL) in 24 to 48 hours. We also set up free New Delhi (DEL) airport rides, Arabic, French, and Russian translators, nearby stays, and post-care video calls."
    ],
    highlightsTitle: "Key Benefits for Patients in Delhi NCR",
    highlights: [
      "Direct access to JCI and NABH approved hospitals near New Delhi airport (DEL).",
      "Free second opinions from senior doctors within 24 hours.",
      "Hospital Visa Invitation Letters (VIL) sent in 24 to 48 hours for free.",
      "Save 70% to 90% and pay your bills straight at the hospital desk.",
      "Free Arabic, French, Russian, and English help during your trip."
    ],
    faqsTitle: "Common Questions About Medical Trips to India",
    faqs: [
      {
        question: "Why do global guests pick Delhi NCR hospitals in India?",
        answer: "Delhi NCR holds India's largest group of JCI and NABH approved hospitals. Senior doctors train globally. Surgical tools are modern, wait times are short, and direct flights land at New Delhi airport (DEL)."
      },
      {
        question: "Why is Nadwa Healthcare 100% free for patients?",
        answer: "Nadwa Healthcare works straight with partner hospitals. Patients pay all care bills directly at the hospital desk. We charge zero service fees."
      },
      {
        question: "How fast can I get an Indian Medical Visa Letter (VIL)?",
        answer: "Send your passport copy and scan reports. Partner hospitals issue your official Visa Letter in 24 to 48 hours."
      },
      {
        question: "What is inside the free hospital medical opinion?",
        answer: "A senior doctor checks your scans and notes. You receive a clear care plan, expected days in India, healing time, and a USD cost quote."
      }
    ]
  },
  ar: {
    badge: "دليل السياحة العلاجية المعتمد",
    h2Title: "السياحة العلاجية المتكاملة في الهند: أفضل المستشفيات المعتمدة دولياً ورعاية كبار الجراحين في دلهي إن سي آر",
    paragraphs: [
      "تعتبر الهند الوجهة العالمية الرائدة للمرضى الباحثين عن أعلى مستويات الرعاية الطبية والجراحية المتقدمة. وتضم منطقة دلهي إن سي آر (العاصمة نيو دلهي، وجوروجرام، ونويدا، وفريد آباد) أكبر تجمع للمستشفيات المعتمدة من الهيئة الدولية المشتركة (JCI) والمجلس الوطني لاعتماد المستشفيات (NABH). وتوفر الصروح الطبية العملاقة مثل ميدانتا، وفورتيس إسكورتس للقلب، وأبولو إندرابراستا، وماكس التخصصي ساكيت، ومستشفى أرتيميس بنية تحتية فائقة التطور، تشمل جراحة الروبوت دافنشي، وسايبر نايف، والتصوير بالرنين المغناطيسي أثناء العمليات، مع نسب نجاح جراحية تضاهي أكبر المستشفيات في الولايات المتحدة وأوروبا.",
      "يقصد المرضى من دول الخليج العربي والشرق الأوسط وآسيا الوسطى وإفريقيا مستشفيات دلهي لإجراء جراحات القلب المعقدة، واستبدال المفاصل الروبوتي، وعلاج الأورام الدقيق، وجراحة المخ والأعصاب، وزراعة الأعضاء (الكبد والكلى) من متبرعين أحياء، بتوفير مالي يتراوح بين 70% إلى 90% مقارنة بالأسعار الخاصة في أوروبا وأمريكا، وبدون أي قوائم انتظار.",
      "يعمل مكتب ندوة للرعاية الصحية (NHC) كمنصة تنسيق طبي موثوقة ومجانية بالكامل. نوفر ربطاً مباشراً بين المريض وكبار رؤساء الأقسام والجراحين الاستشاريين في أشهر المستشفيات، مع تقديم استشارات طبية موثقة وخطط علاجية مسبقة وتكاليف علاجية شفافة مباشرة من إدارة المستشفيات بدون أي رسوم وساطة أو هوامش إضافية.",
      "تشمل خدماتنا اللوجستية استخراج خطابات الدعوة للتأشيرة العلاجية الهندية (VIL) للمريض ومرافقيه خلال 24 إلى 48 ساعة، والاستقبال المجاني في مطار إنديرا غاندي الدولي بسيارات مجهزة، وتوفير مترجمين طبيين متخصصين باللغة العربية طوال فترة الإقامة، والمساعدة في اختيار السكن القريب من المستشفى، والمتابعة المستمرة بعد العودة للوطن."
    ],
    faqsTitle: "الأسئلة الشائعة حول السياحة العلاجية في دلهي إن سي آر، الهند",
    faqs: [
      {
        question: "لماذا يفضل المرضى الدوليون مستشفيات دلهي إن سي آر لإجراء العمليات الجراحية المعقدة؟",
        answer: "تحتضن دلهي إن سي آر نخبة المستشفيات الحاصلة على اعتمادات JCI العالمية، وأشهر الجراحين الحائزين على جوائز وزمالات دولية، وتوفر أحدث أنظمة الجراحة الروبوتية مع رحلات طيران مباشرة من كافة العواصم العربية."
      },
      {
        question: "كيف تقدم ندوة للرعاية الصحية خدمات التنسيق الطبي مجاناً بدون أي رسوم؟",
        answer: "تعمل ندوة للرعاية الصحية عبر اتفاقيات التنسيق الدولي المباشرة مع المستشفيات المعتمدة، ويدفع المريض كافة فواتيره مباشرة لصندوق محاسبة المستشفى بدون أي رسوم خدمة أو زيادة أسعار."
      },
      {
        question: "كم يستغرق استخراج خطاب دعوة التأشيرة الطبية الهندية (VIL)؟",
        answer: "يصدر خطاب الدعوة الطبية الرسمي الصادر على ورق المستشفى المعتمد خلال 24 إلى 48 ساعة عمل من تاريخ استلام صور جوازات السفر والتقارير الطبية الحديثة."
      },
      {
        question: "ماذا تتضمن الاستشارة الطبية والتقدير المالي المجاني؟",
        answer: "تتضمن مراجعة دقيقة لتقارير المريض وصور الأشعة من قبل رئيس القسم المختص، وتحديد الخطة العلاجية ومدة الإقامة المتوقعة، وتقديم عرض سعر تفصيلي يشمل تكاليف الجراحة والإقامة."
      }
    ]
  },
  fr: {
    badge: "Guide Officiel du Tourisme Médical",
    h2Title: "Tourisme Médical Complet en Inde : Hôpitaux Accrédités JCI et Spécialistes à Delhi NCR",
    paragraphs: [
      "L'Inde s'est imposée comme une destination mondiale de premier plan pour les patients internationaux nécessitant des soins tertiaires et quaternaires de pointe. La région de Delhi NCR (New Delhi, Gurugram, Noida et Faridabad) abrite la plus forte concentration d'institutions hospitalières accréditées par la Joint Commission International (JCI) et le NABH. Des établissements de référence tels que Medanta – The Medicity, Fortis Escorts Heart Institute, Indraprastha Apollo Hospitals, Fortis Memorial Research Institute (FMRI), Max Super Speciality Hospital Saket et Artemis Hospital disposent d'équipements technologiques ultra-modernes : robotique chirurgicale da Vinci Xi, CyberKnife, et IRM peropératoire 3-Tesla.",
      "Des patients d'Afrique, d'Europe, du Moyen-Orient et d'Asie centrale se rendent à Delhi pour des chirurgies cardiaques avancées, des arthroplasties robotisées du genou et de la hanche, des traitements oncologiques de précision, des chirurgies du rachis et des greffes d'organes (foie et rein). Avec des coûts de 70% à 90% inférieurs à ceux pratiqués en Europe occidentale et aux États-Unis, sans aucun délai d'attente, l'Inde allie haute performance médicale et accessibilité financière.",
      "Nadwa Healthcare (NHC) agit comme un bureau officiel de facilitation médicale internationale sans frais d'intermédiaire pour les patients. Nous facilitons un accès direct aux chefs de service et aux chirurgiens émérites, vous garantissant un second avis médical documenté, des protocoles de soins clairs et des devis hospitaliers transparents émis directement par les hôpitaux.",
      "Notre accompagnement complet inclut l'émission rapide des lettres d'invitation pour visa médical (VIL) en 24 à 48 heures, l'accueil gratuit à l'aéroport international Indira Gandhi (DEL), la présence d'interprètes médicaux francophones dédiés, l'assistance pour l'hébergement de proximité et le suivi post-opératoire rigoureux."
    ],
    faqsTitle: "Foire Aux Questions sur les Soins Médicaux à Delhi NCR, Inde",
    faqs: [
      {
        question: "Pourquoi choisir les hôpitaux de Delhi NCR pour des chirurgies majeures ?",
        answer: "Delhi NCR regroupe les plus prestigieux hôpitaux accrédités JCI d'Asie, des chirurgiens formés dans les meilleurs centres internationaux, des blocs opératoires robotisés et des services d'accueil exclusifs pour les patients étrangers."
      },
      {
        question: "Comment Nadwa Healthcare assure-t-elle une coordination 100% gratuite ?",
        answer: "Nadwa Healthcare intervient dans le cadre d'accords institutionnels avec les hôpitaux partenaires. Tous les règlements sont effectués directement aux guichets hospitaliers, sans aucun surcoût ni commission d'agence."
      },
      {
        question: "Quel est le délai pour obtenir une lettre d'invitation de visa médical (VIL) ?",
        answer: "Dès réception des passeports et dossiers médicaux, nos hôpitaux partenaires émettent la lettre officielle d'invitation pour visa médical sous 24 à 48 heures ouvrables."
      },
      {
        question: "Que comprend le second avis médical gratuit ?",
        answer: "Il comprend l'analyse détaillée de vos examens par un médecin chef de département, le protocole thérapeutique préconisé, la durée estimée du séjour hospitalier et une estimation financière transparente."
      }
    ]
  },
  ru: {
    badge: "Официальный Гид по Лечению",
    h2Title: "Медицинский Туризм в Индии: Лучшие Клиники JCI и Ведущие Профессора в Дели NCR",
    paragraphs: [
      "Индия признана мировым лидером в сфере высокотехнологичной медицины и хирургии четвертичного уровня. В регионе Дели NCR (Нью-Дели, Гуруграм, Нойда и Фаридабад) сосредоточено максимальное количество клиник с международной аккредитацией Joint Commission International (JCI) и NABH. Ведущие медицинские центры — Medanta The Medicity, Fortis Escorts, Indraprastha Apollo, Fortis Memorial (FMRI), Max Super Speciality Saket и Artemis — оснащены роботизированными хирургическими комплексами da Vinci Xi, линейными ускорителями CyberKnife и интраоперационными МРТ 3-Тесла.",
      "Пациенты из стран СНГ, Центральной Азии и Европы выбирают клиники Дели для сложных кардиохирургических операций, роботизированного эндопротезирования суставов, комплексной онкотерапии, нейрохирургии позвоночника и трансплантации органов (печени и почек) от живых доноров. Стоимость лечения на 70–90% ниже, чем в клиниках Германии, Израиля или США, при полном отсутствии очередей.",
      "Международный координационный отдел Nadwa Healthcare (NHC) предоставляет иностранным пациентам бесплатные профессиональные консультации и организационную поддержку. Мы организуем второе врачебное мнение ведущих профессоров, составляем официальные сметы от госпиталей без агентских наценок и скрытых комиссий.",
      "Полный сервис включает оформление официального визового приглашения (Medical Visa Invitation Letter - VIL) за 24–48 часов, бесплатную встречу в аэропорту Дели, сопровождение персонального русскоязычного медицинского переводчика, бронирование жилья рядом с клиникой и дистанционный мониторинг после возвращения домой."
    ],
    faqsTitle: "Часто Задаваемые Вопросы о Лечении в Дели NCR, Индия",
    faqs: [
      {
        question: "Почему иностранные пациенты выбирают клиники Дели NCR для сложных операций?",
        answer: "В Дели NCR сосредоточены крупнейшие клиники Азии с аккредитацией JCI, оперируют всемирно известные хирурги с европейской практикой, применяются передовые роботизированные методики и организованы прямые рейсы."
      },
      {
        question: "Почему услуги координации Nadwa Healthcare абсолютно бесплатны для пациента?",
        answer: "Мы работаем по прямым институциональным соглашениям с аккредитованными госпиталями. Пациент оплачивает лечение исключительно в кассу клиники по официальным государственным тарифам без комиссий."
      },
      {
        question: "Как быстро оформляется визовое приглашение для медицинской визы (VIL)?",
        answer: "После предоставления копий паспортов пациента и сопровождающих, а также медицинских выписок, официальное приглашение клиники оформляется в течение 24–48 рабочих часов."
      },
      {
        question: "Что входит в бесплатную консультацию и расчет стоимости лечения?",
        answer: "Анализ ваших снимков (МРТ, КТ) заведующим отделением клиники, выбор оптимального метода операции, расчет сроков госпитализации и детализированная официальная смета госпиталя."
      }
    ]
  }
};
