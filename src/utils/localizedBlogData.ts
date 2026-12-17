import type { BlogPost } from "../data/blogsData.ts";
import { BLOG_CONTENT_TRANSLATIONS } from "../data/blogContentTranslations.ts";

export const BLOG_LOCALIZATIONS: Record<string, Record<string, {
  h1Title: string;
  metaTitle?: string;
  metaDescription?: string;
  category: string;
  badge: string;
  readingTime: string;
  summary?: string;
  medicalTerms?: Array<{ term: string; simpleExplanation: string }>;
  sections?: Array<{
    h2: string;
    paragraphs?: string[];
    bulletPoints?: string[];
    costTable?: Array<{ procedure: string; indiaCostUsd: string; westernCostUsd: string; savingsPercentage: string }>;
    visaTable?: Array<{ category: string; bestFor: string; validity: string; processingTime: string }>;
    callout?: string;
    h3List?: Array<{ h3: string; paragraphs: string[]; bulletPoints?: string[] }>;
  }>;
  faqs?: Array<{ question: string; answer: string }>;
}>> = {
  "indian-medical-visa-guide-documents-invitation-letter": {
    ar: {
      h1Title: "دليل الحصول على التأشيرة العلاجية للهند 2026: المستندات، الخطوات وخطاب الدعوة المجاني",
      metaDescription: "دليل التأشيرة الطبية للهند 2026 (MED و MED-X): المستندات المطلوبة، خطوات التقديم، المدة، وخطاب دعوة المستشفى الرسمي مجاناً عبر ندوة للرعاية الصحية.",
      category: "السياحة العلاجية والتأشيرات",
      badge: "دليل التأشيرة الطبية للهند",
      readingTime: "8 دقائق قراءة",
      summary: "دليل إرشادي شامل للمرضى الدوليين من الإمارات والسعودية والخليج للحصول على التأشيرة الطبية للهند (MED) وتأشيرة المرافق (MED-X)، المستندات المطلوبة، خطوات التقديم، والحصول على خطاب دعوة مستشفى رسمي مجاناً عبر ندوة للرعاية الصحية."
    },
    ru: {
      h1Title: "Как получить медицинскую визу в Индию в 2026 году: пошаговое руководство, документы и приглашение",
      metaDescription: "Полное руководство по медицинской визе в Индию 2026 (e-Medical Visa и MED-X): список документов, сроки, сборы и бесплатное приглашение (VIL) от клиники.",
      category: "Медицинский туризм и визы",
      badge: "Гид по медицинской визе",
      readingTime: "8 мин чтения",
      summary: "Полное руководство для иностранных пациентов по оформлению электронной и регулярной медицинской визы в Индию (MED и MED-X), список документов и бесплатное получение официального визового приглашения из клиники."
    },
    fr: {
      h1Title: "Comment obtenir un visa médical pour l'Inde en 2026 : Guide complet, documents et lettre d'invitation gratuite",
      metaDescription: "Guide complet 2026 du visa médical pour l'Inde (e-Medical Visa & MED-X) : documents requis, délais et lettre d'invitation hospitalière gratuite.",
      category: "Tourisme médical & Visas",
      badge: "Guide Visa Médical Inde",
      readingTime: "8 min de lecture",
      summary: "Guide complet pour les patients internationaux souhaitant obtenir un visa médical indien (e-Medical Visa et MED-X), liste des documents requis, démarches et obtention gratuite de la lettre d'invitation hospitalière via Nadwa Healthcare."
    }
  },
  "cardiology-heart-surgery-india-cost-guide": {
    ar: {
      h1Title: "جراحة القلب في الهند: التكاليف، أفضل مستشفيات القلب ودليل التعافي للمرضى الدوليين",
      category: "أمراض وجراحة القلب",
      badge: "دليل 2026 الشامل",
      readingTime: "8 دقائق قراءة",
      summary: "اكتشف لماذا يختار آلاف المرضى من الإمارات، دول الخليج، إفريقيا وآسيا الوسطى الهند لجراحات القلب المتقدمة—بما في ذلك مجازة الشريان التاجي (CABG)، استبدال الصمامات، وجراحات عيوب القلب للأطفال بتوفير 70% إلى 85%."
    },
    ru: {
      h1Title: "Кардиохирургия в Индии: стоимость, лучшие кардиоцентры и реабилитация",
      category: "Кардиология и кардиохирургия",
      badge: "Полный гид 2026",
      readingTime: "8 мин чтения",
      summary: "Узнайте, почему тысячи пациентов из ОАЭ, стран Персидского залива, СНГ и Африки выбирают Индию для операций на сердце — включая АКШ, замену клапанов и детскую кардиохирургию по ценам на 70–85% ниже, чем на Западе."
    },
    fr: {
      h1Title: "Chirurgie cardiaque en Inde : Coûts, meilleurs hôpitaux et guide de rétablissement",
      category: "Cardiologie & Chirurgie cardiaque",
      badge: "Guide Complet 2026",
      readingTime: "8 min de lecture",
      summary: "Découvrez pourquoi des milliers de patients des pays du Golfe, d'Afrique et d'Europe choisissent l'Inde pour des interventions cardiaques de pointe : pontage aorto-coronarien (PAC), remplacements valvulaires et cardiopathies pédiatriques."
    }
  },
  "cancer-treatment-oncology-india-cost-guide": {
    ar: {
      h1Title: "علاج السرطان في الهند: أحدث تقنيات الأورام، أفضل المستشفيات وتفاصيل التكلفة للمرضى الدوليين",
      category: "علاج وأورام السرطان",
      badge: "دليل الأورام المعتمد",
      readingTime: "9 دقائق قراءة",
      summary: "يتطلب تشخيص السرطان نهجاً سريرياً متكاملاً، وبدءاً سريعاً للعلاج، والوصول لأحدث التقنيات الطبية. بفضل مجالس الأورام متعددة التخصصات (Tumor Boards)، ومسرعات TrueBeam، وجراحة السايبر نايف والعلاج المناعي CAR-T، تقدم مستشفيات الهند نسب شفاء تضاهي المعايير العالمية بتوفير 70% إلى 85%."
    },
    ru: {
      h1Title: "Лечение рака в Индии: передовая онкология, лучшие клиники и стоимость для зарубежных пациентов",
      category: "Онкология и лечение рака",
      badge: "Гид по онкологии 2026",
      readingTime: "9 мин чтения",
      summary: "Диагноз онкологии требует мультидисциплинарного подхода и быстрого начала лечения. Институциональные онкоконсилиумы (Tumor Boards), линейные ускорители TrueBeam, CyberKnife, таргетная и CAR-T клеточная терапия в Индии обеспечивают мировые стандарты выживаемости по ценам на 70–85% ниже западных."
    },
    fr: {
      h1Title: "Traitement du cancer en Inde : Oncologie de pointe, meilleurs hôpitaux et coûts pour les patients internationaux",
      category: "Cancérologie & Oncologie",
      badge: "Guide Oncologie 2026",
      readingTime: "9 min de lecture",
      summary: "Un diagnostic de cancer exige une approche clinique intégrée et un accès direct aux technologies de pointe. Grâce aux Tumor Boards multidisciplinaires, aux accélérateurs TrueBeam, au CyberKnife et à l'immunothérapie CAR-T, les centres d'oncologie en Inde offrent des soins personnalisés à des coûts 70% à 85% inférieurs aux standards occidentaux."
    }
  },
  "knee-hip-replacement-surgery-cost-india": {
    ar: {
      h1Title: "استبدال مفصل الركبة والورك في الهند: الجراحة الروبوتية، التكاليف ودليل الإقامة",
      category: "جراحة العظام والمفاصل",
      badge: "دليل استبدال المفاصل",
      readingTime: "7 دقائق قراءة",
      summary: "استعد القدرة على المشي براحة تامة مع جراحات استبدال مفصل الركبة والورك الروبوتية الموجهة بالذكاء الاصطناعي في دلهي الكبرى. مفاصل سيراميك وتيتانيوم معتمدة من FDA تدوم لأكثر من 25 عاماً بتكلفة أقل بنسبة 70% مقارنة بالدول الغربية والخليج."
    },
    ru: {
      h1Title: "Эндопротезирование коленного и тазобедренного суставов в Индии: робот-ассистированные операции и цены",
      category: "Ортопедия и замена суставов",
      badge: "Гид по ортопедии 2026",
      readingTime: "7 мин чтения",
      summary: "Верните свободу движений с помощью роботизированного эндопротезирования суставов в Дели NCR. Сертифицированные FDA титановые и керамические импланты со сроком службы 25+ лет по ценам в разы ниже западных."
    },
    fr: {
      h1Title: "Remplacement du genou et de la hanche en Inde : Chirurgie robotique et coûts",
      category: "Orthopédie & Prothèses",
      badge: "Guide Orthopédie 2026",
      readingTime: "7 min de lecture",
      summary: "Retrouvez une mobilité fluide grâce au remplacement robotisé du genou et de la hanche à Delhi NCR. Implants en titane et céramique approuvés par la FDA américaine d'une longévité de plus de 25 ans à des tarifs très compétitifs."
    }
  },
  "neurosurgery-spine-surgery-india-cost-guide": {
    ar: {
      h1Title: "جراحة المخ والأعصاب والعمود الفقري في الهند: أورام الدماغ، جراحة العمود الفقري بالمنظار والتكاليف",
      category: "جراحة المخ والأعصاب والعمود الفقري",
      badge: "دليل جراحة المخ والأعصاب",
      readingTime: "9 دقائق قراءة",
      summary: "تعرف على كيفية تحقيق جراحة المخ والأعصاب والعمود الفقري طفيفة التوغل في دلهي الكبرى لنتائج تعافٍ سريرية فائقة لحالات الانزلاق الغضروفي، أورام الدماغ، الجنف وآلام العصب الخامس بأحدث تقنيات الملاحة العصبية.",
      medicalTerms: [
        {
          term: "MISS (جراحة العمود الفقري طفيفة التوغل)",
          simpleExplanation: "جراحة للعمود الفقري تُجرى عبر شقوق متناهية الصغر (ثقب المفتاح) باستخدام أنابيب وكاميرات دقيقة، مما يقلل من تضرر عضلات الظهر ويتيح للمريض المشي خلال 24 ساعة."
        },
        {
          term: "الملاحة العصبية والرنين المغناطيسي أثناء الجراحة",
          simpleExplanation: "نظام توجيه شبيه بنظام الملاحة بالأقمار الصناعية داخل الدماغ، يتيح للجراحين استئصال الأورام الحساسة بدقة فائقة دون المساس بمراكز النطق أو الحركة الحيوية."
        }
      ],
      sections: [
        {
          h2: "أحدث التقنيات لجراحة المخ والأعصاب والعمود الفقري في دلهي الكبرى",
          paragraphs: [
            "يتطلب الدماغ البشري والحبل الشوكي دقة جراحية لا تضاهى. تتميز مستشفيات دلهي الكبرى بوحدات عناية مركزة عصبية فائقة التطور، وأنظمة مراقبة عصبية مستمرة أثناء الجراحة، وميكروسكوبات جراحية متطورة من Carl Zeiss.",
            "يحصل المرضى القادمون من دول الخليج العربي وأوزبكستان وكازاخستان على رعاية طبية عالمية لأورام العصب السمعي، أورام الغدة النخامية، الانزلاق الغضروفي القطني، وعمليات تثبيت الفقرات بجزء يسير من التكاليف العالمية."
          ]
        },
        {
          h2: "تفاصيل تكاليف جراحة المخ والأعصاب والعمود الفقري (بالدولار الأمريكي)",
          costTable: [
            {
              procedure: "استئصال الغضروف بالميكروسكوب (علاج عرق النسا والانزلاق)",
              indiaCostUsd: "$3,200 – $4,500",
              westernCostUsd: "$28,000 – $40,000",
              savingsPercentage: "85%"
            },
            {
              procedure: "دمج وتثبيت الفقرات (TLIF / دمج الفقرات العنقية ACDF)",
              indiaCostUsd: "$5,000 – $7,200",
              westernCostUsd: "$55,000 – $80,000",
              savingsPercentage: "88%"
            },
            {
              procedure: "فتح الجمجمة واستئصال أورام الدماغ",
              indiaCostUsd: "$5,500 – $8,500",
              westernCostUsd: "$75,000 – $110,000",
              savingsPercentage: "88%"
            },
            {
              procedure: "التحفيز العميق للدماغ (DBS لعلاج الشلل الرعاش - باركنسون)",
              indiaCostUsd: "$20,000 – $26,000",
              westernCostUsd: "$90,000 – $140,000",
              savingsPercentage: "78%"
            }
          ]
        }
      ],
      faqs: [
        {
          question: "متى يمكن للمريض المشي بعد جراحة الانزلاق الغضروفي بالمنظار؟",
          answer: "يستطيع معظم المرضى الوقوف والمشي بحزام داعم للظهر خلال 12 إلى 24 ساعة من إجراء استئصال الغضروف المجهري طفيف التوغل."
        }
      ]
    },
    ru: {
      h1Title: "Нейрохирургия и операции на позвоночнике в Индии: опухоли мозга, эндоскопия и стоимость",
      category: "Нейрохирургия и позвоночник",
      badge: "Гид по нейрохирургии 2026",
      readingTime: "9 мин чтения",
      summary: "Узнайте, как малоинвазивная нейрохирургия в Дели NCR обеспечивает быстрое восстановление при грыжах межпозвоночных дисков, опухолях головного мозга, сколиозе и невралгии тройничного нерва.",
      medicalTerms: [
        {
          term: "MISS (Малоинвазивная хирургия позвоночника)",
          simpleExplanation: "Операция через микроскопические проколы с помощью камер, позволяющая пациенту вставать и ходить уже через 24 часа."
        },
        {
          term: "Нейронавигация и интраоперационный МРТ",
          simpleExplanation: "Высокоточная GPS-навигация в головном мозге, позволяющая удалить опухоль без повреждения речевых и двигательных центров."
        }
      ],
      sections: [
        {
          h2: "Передовые нейрохирургические технологии в клиниках Дели NCR",
          paragraphs: [
            "Головной и спинной мозг требуют ювелирной точности. Клиники Дели оснащены передовыми нейро-реанимациями, мониторингом нервных путей и микроскопами Carl Zeiss.",
            "Пациенты из Узбекистана, Казахстана и стран СНГ получают высококлассную помощь при невриномах слухового нерва, аденомах гипофиза, грыжах межпозвоночных дисков и спондилодезе по доступным ценам."
          ]
        },
        {
          h2: "Ориентировочная стоимость нейрохирургии и операций на позвоночнике (USD)",
          costTable: [
            {
              procedure: "Микродискэктомия (удаление грыжи диска / радикулит)",
              indiaCostUsd: "$3,200 – $4,500",
              westernCostUsd: "$28,000 – $40,000",
              savingsPercentage: "85%"
            },
            {
              procedure: "Спондилодез позвоночника (TLIF / ACDF)",
              indiaCostUsd: "$5,000 – $7,200",
              westernCostUsd: "$55,000 – $80,000",
              savingsPercentage: "88%"
            },
            {
              procedure: "Краниотомия и удаление опухоли головного мозга",
              indiaCostUsd: "$5,500 – $8,500",
              westernCostUsd: "$75,000 – $110,000",
              savingsPercentage: "88%"
            },
            {
              procedure: "DBS (Глубокая стимуляция мозга при болезни Паркинсона)",
              indiaCostUsd: "$20,000 – $26,000",
              westernCostUsd: "$90,000 – $140,000",
              savingsPercentage: "78%"
            }
          ]
        }
      ],
      faqs: [
        {
          question: "Когда пациент может ходить после эндоскопической операции по удалению грыжи диска?",
          answer: "Большинство пациентов встают и ходят в поддерживающем поясе уже через 12–24 часа после малоинвазивной микродискэктомии."
        }
      ]
    },
    fr: {
      h1Title: "Neurochirurgie et chirurgie du rachis en Inde : Tumeurs cérébrales et coûts",
      category: "Neurochirurgie & Rachis",
      badge: "Guide Neurochirurgie 2026",
      readingTime: "9 min de lecture",
      summary: "Découvrez comment la neurochirurgie mini-invasive du cerveau et du rachis à Delhi NCR permet une récupération optimale pour les hernies discales, tumeurs cérébrales et névralgies.",
      medicalTerms: [
        {
          term: "MISS (Chirurgie mini-invasive du rachis)",
          simpleExplanation: "Chirurgie de la colonne réalisée par micro-incisions avec des tubes optiques, permettant au patient de remarcher dans les 24 heures."
        },
        {
          term: "Neuronavigation & IRM peropératoire",
          simpleExplanation: "Guidage GPS de haute précision dans le cerveau permettant d'enlever les tumeurs sans léser les zones de la parole et de la motricité."
        }
      ],
      sections: [
        {
          h2: "Technologies neurochirurgicales avancées à Delhi NCR",
          paragraphs: [
            "Le cerveau et la moelle épinière exigent une précision absolue. Les hôpitaux de Delhi NCR disposent d'unités de soins intensifs neuro-spécialisées et de microscopes Carl Zeiss.",
            "Les patients internationaux bénéficient d'une prise en charge de pointe pour les neurinomes, adénomes hypophysaires, hernies discales et arthrodèses à un coût très avantageux."
          ]
        },
        {
          h2: "Estimation des coûts en neurochirurgie et colonne vertébrale (en USD)",
          costTable: [
            {
              procedure: "Microdiscectomie (Hernie discale / Sciatique)",
              indiaCostUsd: "$3,200 – $4,500",
              westernCostUsd: "$28,000 – $40,000",
              savingsPercentage: "85%"
            },
            {
              procedure: "Arthrodèse vertébrale (TLIF / ACDF cervicale)",
              indiaCostUsd: "$5,000 – $7,200",
              westernCostUsd: "$55,000 – $80,000",
              savingsPercentage: "88%"
            },
            {
              procedure: "Craniotomie pour résection de tumeur cérébrale",
              indiaCostUsd: "$5,500 – $8,500",
              westernCostUsd: "$75,000 – $110,000",
              savingsPercentage: "88%"
            },
            {
              procedure: "DBS (Stimulation cérébrale profonde - Parkinson)",
              indiaCostUsd: "$20,000 – $26,000",
              westernCostUsd: "$90,000 – $140,000",
              savingsPercentage: "78%"
            }
          ]
        }
      ],
      faqs: [
        {
          question: "Quand le patient peut-il remarcher après une chirurgie de hernie discale ?",
          answer: "La grande majorité des patients se lèvent et marchent avec une ceinture de maintien dans les 12 à 24 heures suivant la microdiscectomie."
        }
      ]
    }
  },
  "kidney-treatment-urology-cost-india-guide": {
    ar: {
      h1Title: "علاج أمراض الكلى والمسالك البولية في الهند: تفتيت الحصى بالليزر والتكاليف",
      category: "الكلى والمسالك البولية",
      badge: "دليل أمراض الكلى 2026",
      readingTime: "7 دقائق قراءة",
      summary: "اكتشف علاجات تفتيت حصوات الكلى بالليزر سريعة التعافي (RIRS / PCNL) وعلاج تضخم البروستاتا بالليزر (HoLEP) في دلهي الكبرى بدون شقوق جراحية مع خروج في نفس اليوم أو خلال 24 ساعة."
    },
    ru: {
      h1Title: "Лечение почек и урология в Индии: лазерное дробление камней, нефрология и цены",
      category: "Урология и нефрология",
      badge: "Гид по урологии 2026",
      readingTime: "7 мин чтения",
      summary: "Быстрое и безболезненное лазерное удаление камней в почках (RIRS / PCNL) и лазерная энуклеация простаты (HoLEP) в Дели NCR без разрезов и с быстрой выпиской."
    },
    fr: {
      h1Title: "Maladies rénales et urologie en Inde : Laser pour calculs et coûts",
      category: "Néphrologie & Urologie",
      badge: "Guide Urologie 2026",
      readingTime: "7 min de lecture",
      summary: "Découvrez les traitements au laser des calculs rénaux (RIRS / PCNL) et de la prostate (HoLEP) à Delhi NCR : interventions sans incision, récupération ultra-rapide et séjour hospitalier minimal."
    }
  },
  "gastroenterology-liver-treatment-india-guide": {
    ar: {
      h1Title: "أمراض الجهاز الهضمي والكبد في الهند: المناظير، علاج التليف ورعاية المرضى",
      category: "أمراض الجهاز الهضمي والكبد",
      badge: "دليل الجهاز الهضمي",
      readingTime: "8 دقائق قراءة",
      summary: "دليل شامل للرعاية المتقدمة لأمراض الجهاز الهضمي والكبد في دلهي الكبرى، بدءاً من مناظير القنوات المرارية المعقدة (ERCP) وحتى العلاج الطبي الحديث لتليف الكبد والتهابات الكبد الفيروسية."
    },
    ru: {
      h1Title: "Гастроэнтерология и заболевания печени в Индии: эндоскопия, цирроз и цены",
      category: "Гастроэнтерология и гепатология",
      badge: "Гид по гепатологии 2026",
      readingTime: "8 мин чтения",
      summary: "Комплексная диагностика и терапия заболеваний органов пищеварения и печени в Дели NCR: от сложных эндоскопических процедур ЭРХПГ до современного лечения гепатитов и цирроза."
    },
    fr: {
      h1Title: "Gastro-entérologie et maladies du foie en Inde : Endoscopie et soins",
      category: "Gastro-entérologie & Foie",
      badge: "Guide Hépatique 2026",
      readingTime: "8 min de lecture",
      summary: "Prise en charge complète des pathologies hépato-gastro-entérologiques à Delhi NCR : extraction de calculs par CPRE, endoscopies digestives avancées et protocoles thérapeutiques innovants."
    }
  },
  "ivf-fertility-treatment-in-india-cost-guide": {
    ar: {
      h1Title: "أطفال الأنابيب وعلاج العقم في الهند: تقنية الحقن المجهري ونسب النجاح للأزواج الدوليين",
      category: "أطفال الأنابيب والخصوبة",
      badge: "دليل الخصوبة الشامل",
      readingTime: "8 دقائق قراءة",
      summary: "حققوا حلم الإنجاب والأبوة مع أحدث تقنيات الإخصاب المساعد (ART) والحقن المجهري (ICSI) وزراعة الكيسة الأريمية في دلهي الكبرى بنسب نجاح تتراوح بين 65% و 75% بتكلفة اقتصادية ملائمة."
    },
    ru: {
      h1Title: "ЭКО и лечение бесплодия в Индии: ИКСИ, культивирование бластоцист и показатели успеха",
      category: "ЭКО и лечение бесплодия",
      badge: "Гид по ЭКО 2026",
      readingTime: "8 мин чтения",
      summary: "Осуществите мечту о рождении ребенка с помощью современных технологий ЭКО, ИКСИ и культивирования бластоцист в Дели NCR с показателями успеха от 65% до 75% по доступным ценам."
    },
    fr: {
      h1Title: "FIV et fertilité en Inde : ICSI, culture de blastocystes et taux de réussite",
      category: "FIV & Fertilité",
      badge: "Guide Fertilité 2026",
      readingTime: "8 min de lecture",
      summary: "Réalisez votre projet parental grâce aux technologies de procréation médicalement assistée (PMA), FIV, ICSI et culture de blastocystes à Delhi NCR avec un taux de réussite de 65% à 75%."
    }
  },
  "cosmetic-plastic-surgery-in-india-guide": {
    ar: {
      h1Title: "جراحة التجميل والترميم في الهند: تجميل الأنف، نحت القوام والجراحة التجميلية المتقدمة",
      category: "جراحة التجميل والترميم",
      badge: "دليل التجميل المعتمد",
      readingTime: "7 دقائق قراءة",
      summary: "جددي إشراقتك وجمالك الطبيعي مع نخبة من كبار جراحي التجميل المعتمدين في دلهي الكبرى. شفط الدهون بالفيزر، تجميل الأنف عالي الدقة، وعمليات شد القوام في أجنحة تعافٍ فاخرة وخاصة."
    },
    ru: {
      h1Title: "Пластическая и эстетическая хирургия в Индии: ринопластика, контурирование тела и цены",
      category: "Пластическая хирургия",
      badge: "Гид по пластике 2026",
      readingTime: "7 мин чтения",
      summary: "Преобразите внешность под руководством ведущих сертифицированных пластических хирургов Дели NCR: VASER-липосакция, ринопластика высокой точности и программы послеродового восстановления."
    },
    fr: {
      h1Title: "Chirurgie plastique et esthétique en Inde : Rhinoplastie, remodelage corporel et coûts",
      category: "Chirurgie plastique & Esthétique",
      badge: "Guide Esthétique 2026",
      readingTime: "7 min de lecture",
      summary: "Sublimez votre silhouette avec les meilleurs chirurgiens plasticiens certifiés de Delhi NCR : liposuccion VASER, rhinoplastie ultrasonique et forfaits remodelage corporel en suites de luxe."
    }
  },
  "general-laparoscopic-surgery-india-cost-guide": {
    ar: {
      h1Title: "الجراحة العامة والمنظار في الهند: الفتق، المرارة والعمليات الجراحية طفيفة التوغل",
      category: "الجراحة العامة والمنظار",
      badge: "دليل جراحة المنظار",
      readingTime: "6 دقائق قراءة",
      summary: "علاج فعال وسريع لأمراض البطن والجهاز الهضمي الشائعة بالمنظار الجراحي بدون ندبات ظاهرة في دلهي الكبرى، مع إقامة بالمستشفى من 24 إلى 48 ساعة وعودة سريعة لممارسة أنشطتك اليومية."
    },
    ru: {
      h1Title: "Общая и лапароскопическая хирургия в Индии: грыжи, желчный пузырь и цены",
      category: "Общая и лапароскопическая хирургия",
      badge: "Гид по лапароскопии 2026",
      readingTime: "6 мин чтения",
      summary: "Эффективное лечение грыж и заболеваний желчного пузыря с помощью малоинвазивной лапароскопической хирургии в Дели NCR с госпитализацией всего на 24–48 часов."
    },
    fr: {
      h1Title: "Chirurgie générale et cœlioscopie en Inde : Hernies, vésicule biliaire et coûts",
      category: "Chirurgie générale & Cœlioscopie",
      badge: "Guide Chirurgie 2026",
      readingTime: "6 min de lecture",
      summary: "Interventions abdominales rapides et sans cicatrice visible par cœlioscopie à Delhi NCR : chirurgie des hernies et de la vésicule biliaire avec seulement 24 à 48h d'hospitalisation."
    }
  },
  "neurology-treatment-in-india-care-guide": {
    ar: {
      h1Title: "رعاية أمراض الأعصاب في الهند: تأهيل السكتة الدماغية، باركنسون والصرع",
      category: "الأعصاب والسكتة الدماغية",
      badge: "دليل طب الأعصاب",
      readingTime: "7 دقائق قراءة",
      summary: "دقة تشخيصية متناهية وصالات تأهيل عصبي متطورة واستشارات تخصصية في دلهي الكبرى لمرضى السكتة الدماغية، اعتلال الأعصاب الطرفية، باركنسون واضطرابات الحركة."
    },
    ru: {
      h1Title: "Неврология в Индии: реабилитация после инсульта, лечение Паркинсона и эпилепсии",
      category: "Неврология и реабилитация",
      badge: "Гид по неврологии 2026",
      readingTime: "7 мин чтения",
      summary: "Высокоточная нейродиагностика, специализированные реабилитационные залы и консультации ведущих неврологов Дели NCR при инсультах, нейропатии и болезни Паркинсона."
    },
    fr: {
      h1Title: "Soins neurologiques en Inde : Rééducation post-AVC, Parkinson et épilepsie",
      category: "Neurologie & Rééducation",
      badge: "Guide Neurologie 2026",
      readingTime: "7 min de lecture",
      summary: "Précision diagnostique, plateaux techniques de neurorééducation robotisée et consultations de neurologues experts à Delhi NCR pour AVC, neuropathies et maladie de Parkinson."
    }
  },
  "liver-transplant-cost-in-india-complete-guide": {
    ar: {
      h1Title: "زراعة الكبد في الهند: المتبرع الحي، التكاليف، الموافقات القانونية ونسب النجاح",
      category: "زراعة الكبد",
      badge: "دليل زراعة الكبد المعتمد",
      readingTime: "9 دقائق قراءة",
      summary: "دليل العائلات الدولي الشامل لزراعة الكبد من متبرع حي في دلهي الكبرى: نسب نجاح تفوق 95%، بروتوكولات قانونية سلسة، أقصى معايير أمان للمتبرع وتكاليف شفافة بدون أي رسوم خفية."
    },
    ru: {
      h1Title: "Трансплантация печени в Индии: родственное донорство, стоимость, юридическое оформление и успех",
      category: "Трансплантация печени",
      badge: "Гид по трансплантации 2026",
      readingTime: "9 мин чтения",
      summary: "Все, что необходимо знать иностранным пациентам о родственной трансплантации печени в Дели NCR: успешность 95%+, строгие протоколы безопасности донора и прозрачные пакетные цены."
    },
    fr: {
      h1Title: "Greffe de foie en Inde : Donneur vivant, coûts, protocoles légaux et taux de succès",
      category: "Transplantation hépatique",
      badge: "Guide Greffe de Foie 2026",
      readingTime: "9 min de lecture",
      summary: "Tout ce que les familles internationales doivent savoir sur la greffe de foie avec donneur vivant à Delhi NCR : taux de succès supérieur à 95%, conformité légale et sécurité absolue du donneur."
    }
  },
  "dental-treatment-tourism-in-india-cost-guide": {
    ar: {
      h1Title: "سياحة طب الأسنان في الهند: زراعة الأسنان، ابتسامة هوليوود وإعادة تأهيل الفم بالكامل",
      category: "طب وزراعة الأسنان",
      badge: "دليل طب الأسنان 2026",
      readingTime: "6 دقائق قراءة",
      summary: "استعد ابتسامتك الواثقة مع زرعات الأسنان السويسرية والألمانية من التيتانيوم النقي، والمسح الرقمي ثلاثي الأبعاد وتيجان الزيركونيا في دلهي الكبرى بتوفير يصل إلى 70% مقارنة بالأسعار العالمية."
    },
    ru: {
      h1Title: "Стоматологический туризм в Индии: имплантация, виниры и восстановление зубов",
      category: "Стоматология и имплантация",
      badge: "Гид по стоматологии 2026",
      readingTime: "6 мин чтения",
      summary: "Восстановите идеальную улыбку с помощью швейцарских и немецких титановых имплантов, 3D-сканирования и коронок из диоксида циркония в Дели NCR со скидкой до 70%."
    },
    fr: {
      h1Title: "Tourisme dentaire en Inde : Implants, facettes et réhabilitation complète",
      category: "Soins dentaires & Implants",
      badge: "Guide Dentaire 2026",
      readingTime: "6 min de lecture",
      summary: "Retrouvez un sourire éclatant grâce aux implants dentaires suisses et allemands en titane pur, au scan 3D intra-oral et aux couronnes en zircone à Delhi NCR avec 70% d'économie."
    }
  },
  "what-is-bone-marrow-types-diseases-care-guide": {
    ar: {
      h1Title: "ما هو نخاع العظم؟ أنواعه ووظائفه وزراعته | ندوة",
      category: "أمراض الدم والأورام",
      badge: "دليل أمراض الدم 2026",
      readingTime: "9 دقائق قراءة",
      summary: "دليل شامل حول نخاع العظم الأحمر والأصفر، تكوين خلايا الدم، أمراض اللوكيميا والأنيميا اللاتنسجية، وزراعة نخاع العظم (BMT) في أفضل مستشفيات دلهي المعتمدة بتوفير حتى 85%."
    },
    fr: {
      h1Title: "La Moelle Osseuse : Types, Greffe et Soins | Nadwa",
      category: "Oncologie & Hématologie",
      badge: "Guide Hématologie 2026",
      readingTime: "9 min de lecture",
      summary: "Guide complet sur la moelle osseuse rouge et jaune, l'hématopoïèse, les maladies hématologiques (leucémie, myélome, aplasie) et la greffe de moelle osseuse en Inde avec 80% d'économie."
    },
    ru: {
      h1Title: "Костный Мозг: Виды, Функции и Пересадка | Nadwa",
      category: "Онкология и гематология",
      badge: "Гид по гематологии 2026",
      readingTime: "9 мин чтения",
      summary: "Полное клиническое руководство по костному мозгу: красный и желтый мозг, кроветворение, лейкоз, апластическая анемия, трансплантация костного мозга (ТКМ) в лучших клиниках Индии."
    }
  },
  "top-nabh-jci-accredited-hospitals-delhi-ncr": {
    ar: {
      h1Title: "أفضل مستشفيات معتمدة في دلهي إن سي آر | ندوة",
      category: "المستشفيات المعتمدة",
      badge: "دليل المستشفيات 2026",
      readingTime: "8 دقائق قراءة",
      summary: "مقارنة شاملة بين أفضل المستشفيات المعتمدة دولياً NABH و JCI في دلهي إن سي آر: ميدانتا، أبولو، فورتيس، مانيبال دواركا، وماكس، مع رأي طبي وتأشيرة مجاناً."
    },
    fr: {
      h1Title: "Hôpitaux Accrédités NABH & JCI Delhi NCR | Nadwa",
      category: "Hôpitaux Accrédités",
      badge: "Guide Hôpitaux 2026",
      readingTime: "8 min de lecture",
      summary: "Comparez les meilleurs hôpitaux accrédités NABH et JCI à Delhi NCR : Medanta, Apollo, Fortis, Max et Manipal Dwarka. Avis médical et visa gratuits."
    },
    ru: {
      h1Title: "Клиники NABH и JCI в Дели NCR: Гид 2026 | Nadwa",
      category: "Аккредитованные клиники",
      badge: "Гид по клиникам 2026",
      readingTime: "8 мин чтения",
      summary: "Сравнение ведущих клиник Дели NCR с международной аккредитацией NABH и JCI: Medanta, Apollo, Fortis, Manipal Dwarka, Max. Бесплатная консультация и визовая поддержка."
    }
  },
  "bone-marrow-transplant-cost-india-autologous-allogeneic": {
    ar: {
      h1Title: "تكلفة زراعة نخاع العظم في الهند 2026: الذاتية، التناسلية ونصف المتطابقة",
      metaTitle: "تكلفة زراعة نخاع العظم في الهند 2026 | ندوة",
      metaDescription: "قارن تكلفة زراعة نخاع العظم في الهند: الذاتية ($15,000–$18,000)، المتطابقة ($22,000–$30,000)، ونصف المتطابقة ($32,000–$45,000) لمرضى العراق واليمن والإمارات وأوزبكستان.",
      category: "أمراض الدم والأورام",
      badge: "دليل تكلفة زراعة النخاع 2026",
      readingTime: "8 دقائق قراءة",
      summary: "دليل تفصيلي لتكلفة زراعة نخاع العظم في مستشفيات دلهي المعتمدة (ميدانتا، أبولو، فورتيس) للمرضى من العراق واليمن والإمارات وأوزبكستان: الذاتية، من شقيق متطابق، ونصف المتطابقة شاملة غرفة العزل HEPA لمدة 30-45 يوماً."
    },
    fr: {
      h1Title: "Coût Greffe de Moelle Osseuse en Inde 2026 : Autologue & Allogénique",
      metaTitle: "Coût Greffe Moelle Osseuse Inde (USD) | Nadwa",
      metaDescription: "Comparez les tarifs de greffe de moelle osseuse en Inde : autogreffe (15k$-18k$), allogreffe fratrie (22k$-30k$), haplo-identique (32k$-45k$) tout compris.",
      category: "Oncologie & Hématologie",
      badge: "Guide Coûts BMT 2026",
      readingTime: "8 min de lecture",
      summary: "Comparatif complet des forfaits de greffe de moelle osseuse en Inde (Delhi NCR) en chambre stérile HEPA : autologue, allogénique et haplo-identique avec économies jusqu'à 90%."
    },
    ru: {
      h1Title: "Стоимость трансплантации костного мозга в Индии 2026: цены в USD",
      metaTitle: "Цена пересадки костного мозга в Индии 2026 | Nadwa",
      metaDescription: "Цены на трансплантацию костного мозга в Индии: аутологичная ($15k-$18k), аллогенная от сиблинга ($22k-$30k), гаплоидентичная ($32k-$45k). Гид для пациентов из СНГ и Ирака.",
      category: "Онкология и гематология",
      badge: "Гид по ценам ТКМ 2026",
      readingTime: "8 мин чтения",
      summary: "Подробный разбор стоимости пересадки костного мозга в Дели NCR (Меданта, Аполло, Фортис) для пациентов из Узбекистана, Ирака, ОАЭ и Йемена: пакеты со стерильным боксом HEPA на 30–45 дней."
    }
  },
  "bone-marrow-transplant-success-rate-recovery-timeline-india": {
    ar: {
      h1Title: "نسبة نجاح زراعة نخاع العظم والجدول الزمني للتعافي في الهند",
      metaTitle: "نسب نجاح زراعة نخاع العظم والتعافي | ندوة",
      metaDescription: "تعرف على نسب نجاح زراعة نخاع العظم للثلاسيميا واللوكيميا والأنيميا اللاتنسجية والجدول الأسبوعي للإقامة 6-8 أسابيع في دلهي وبروتوكولات العزل HEPA.",
      category: "أمراض الدم والأورام",
      badge: "النتائج الطبية والتعافي",
      readingTime: "8 دقائق قراءة",
      summary: "نسب النجاح الطبية لزراعة نخاع العظم في الهند حسب نوع المرض (الثلاسيميا، اللوكيميا، فقر الدم اللاتنسجي، المايلوما) والجدول الأسبوعي للإقامة لمدة 6-8 أسابيع في دلهي وبروتوكولات مكافحة العدوى."
    },
    fr: {
      h1Title: "Taux de Succès et Calendrier de Rétablissement Greffe Moelle Inde",
      metaTitle: "Taux de Succès Greffe Moelle & Récupération | Nadwa",
      metaDescription: "Taux de réussite par maladie (thalassémie, aplasie, leucémie, myélome), calendrier semaine par semaine sur 6-8 semaines à Delhi NCR et chambres HEPA.",
      category: "Oncologie & Hématologie",
      badge: "Résultats & Rétablissement",
      readingTime: "8 min de lecture",
      summary: "Découvrez les taux de rémission par pathologie et le calendrier précis de séjour sur 6 à 8 semaines en Inde (isolement HEPA, prise de greffe et suivi ambulatoire)."
    },
    ru: {
      h1Title: "Успешность и сроки восстановления после пересадки костного мозга в Индии",
      metaTitle: "Успешность ТКМ и сроки реабилитации в Индии | Nadwa",
      metaDescription: "Показатели выживаемости при талассемии, апластической анемии и лейкозе, понедельный план пребывания в Дели (6–8 недель) и стандарты стерильности HEPA.",
      category: "Онкология и гематология",
      badge: "Прогноз и реабилитация",
      readingTime: "8 мин чтения",
      summary: "Статистика приживаемости и ремиссии по диагнозам, подробный понедельный план пребывания в Дели NCR на 6–8 недель и протоколы защиты от инфекций в HEPA-боксах."
    }
  },
  "hla-matching-donor-medical-visa-rules-india-bmt": {
    ar: {
      h1Title: "تطابق أنسجة HLA وقواعد التأشيرة الطبية للمتبرع لزراعة النخاع في الهند",
      metaTitle: "فحص HLA وتأشيرة المتبرع لزراعة النخاع | ندوة",
      metaDescription: "دليل فحص HLA بين الأشقاء وزراعة نصف التطابق، مستندات المتبرع في الهند، وإجراءات التأشيرة الطبية (MED) وتأشيرة المرافق (MED-X) مع خطاب الدعوة المجاني.",
      category: "السياحة العلاجية والتأشيرات",
      badge: "تطابق HLA والتأشيرة",
      readingTime: "8 دقائق قراءة",
      summary: "شرح فحص تطابق الأنسجة HLA للمتبرع الشقيق مقابل نصف المتطابق (الوالدين)، مستندات المتبرع المطلوبة في الهند، واستخراج التأشيرة الطبية (MED) وتأشيرة المتبرع المرافق (MED-X) مجاناً."
    },
    fr: {
      h1Title: "Typage HLA et Règles Visa Médical Donneur pour Greffe BMT en Inde",
      metaTitle: "Typage HLA et Visa Donneur BMT Inde | Nadwa",
      metaDescription: "Procédure de typage HLA (fratrie vs haplo-identique), dossier donneur en Inde et démarches de visa médical MED / accompagnant MED-X avec lettre VIL gratuite.",
      category: "Tourisme médical & Visas",
      badge: "Règles HLA & Visa 2026",
      readingTime: "8 min de lecture",
      summary: "Tout savoir sur la compatibilité HLA (10/10 vs haplo-identique), les documents légaux du donneur en Inde et l'obtention du visa médical (MED) et accompagnant (MED-X)."
    },
    ru: {
      h1Title: "HLA-типирование и правила медицинской визы донора для ТКМ в Индии",
      metaTitle: "HLA-совместимость и виза донора ТКМ в Индию | Nadwa",
      metaDescription: "Отличия родственного и гаплоидентичного HLA-подбора, документы донора в клиниках Индии и оформление виз MED и MED-X с бесплатным приглашением (VIL).",
      category: "Медицинский туризм и визы",
      badge: "HLA и визовые правила",
      readingTime: "8 мин чтения",
      summary: "Подробно о процедуре HLA-типирования (сиблинг vs гаплодонор), требованиях клиник Индии к донорам и совместном оформлении виз MED (пациент) и MED-X (донор)."
    }
  },
  "liver-transplant-cost-india-international-patients": {
    ar: {
      h1Title: "تكلفة زراعة الكبد في الهند للمرضى الدوليين 2026: مقارنة شاملة",
      metaTitle: "تكلفة زراعة الكبد في الهند للمرضى الدوليين | ندوة",
      metaDescription: "تكلفة زراعة الكبد من متبرع حي في الهند ($28,000–$38,000): فحوصات المتبرع، الجراحة، العناية المركزة، إقامة 3-4 أسابيع، ومقارنة العراق واليمن والإمارات وأوزبكستان.",
      category: "زراعة الكبد",
      badge: "دليل تكلفة زراعة الكبد 2026",
      readingTime: "8 دقائق قراءة",
      summary: "تفاصيل باقة زراعة الكبد من متبرع حي في دلهي ($28,000–$38,000) شاملة تقييم المتبرع والمريض والجراحة المزدوجة والعناية المركزة وإقامة 3-4 أسابيع مع مقارنة لمرضى العراق واليمن والإمارات وأوزبكستان."
    },
    fr: {
      h1Title: "Coût Greffe du Foie en Inde pour Patients Internationaux 2026",
      metaTitle: "Coût Greffe du Foie Inde (USD) | Nadwa Healthcare",
      metaDescription: "Forfait greffe hépatique donneur vivant en Inde (28 000 $–38 000 $) : bilan donneur/receveur, chirurgie, réanimation 3-4 semaines et comparatif Irak, Yémen, EAU, Ouzbékistan.",
      category: "Transplantation hépatique",
      badge: "Guide Coûts Foie 2026",
      readingTime: "8 min de lecture",
      summary: "Tout comprendre sur le forfait tout compris de greffe de foie en Inde (28 000 $–38 000 $) avec bilan complet, soins intensifs hépatiques et séjour hospitalier de 3 à 4 semaines."
    },
    ru: {
      h1Title: "Стоимость пересадки печени в Индии для иностранных пациентов 2026",
      metaTitle: "Цена пересадки печени в Индии 2026 (USD) | Nadwa",
      metaDescription: "Стоимость родственной трансплантации печени в Индии ($28,000–$38,000): обследование донора, операция, ОРИТ, 3–4 недели стационара. Сравнение для СНГ, Ирака и ОАЭ.",
      category: "Трансплантация печени",
      badge: "Цены на пересадку печени",
      readingTime: "8 мин чтения",
      summary: "Детальный разбор пакета родственной трансплантации печени в Дели NCR ($28,000–$38,000): обследование, операция, 3–4 недели госпитализации и сравнение для Узбекистана, Ирака, Йемена и ОАЭ."
    }
  },
  "living-donor-liver-transplant-rules-documents-india": {
    ar: {
      h1Title: "قواعد زراعة الكبد من متبرع حي والمستندات وتأشيرة الهند 2026",
      metaTitle: "شروط ومستندات زراعة الكبد وتأشيرة المتبرع في الهند",
      metaDescription: "شروط القرابة القانونية لمتبرع الكبد في الهند (THOA)، لجنة التصريح، خطاب عدم ممانعة السفارة (NOC)، وتصديق وزارة الخارجية وتأشيرة MED و MED-X.",
      category: "زراعة الكبد",
      badge: "القوانين وتأشيرة المتبرع",
      readingTime: "8 دقائق قراءة",
      summary: "الدليل القانوني الكامل للمرضى الدوليين في الهند: من يحق له التبرع بالكبد بموجب قانون THOA، موافقة لجنة التصريح، خطاب NOC من السفارة، وتأشيرة المريض والمتبرع."
    },
    fr: {
      h1Title: "Règles du Donneur Vivant de Foie, NOC & Documents Visa en Inde",
      metaTitle: "Règles Donneur Foie, NOC Ambassade & Visa Inde | Nadwa",
      metaDescription: "Conditions légales THOA pour donneur familial de foie en Inde, Comité d'Autorisation, attestation MOFA, NOC d'ambassade et visas MED / MED-X.",
      category: "Transplantation hépatique",
      badge: "Règles Légales & Visa",
      readingTime: "8 min de lecture",
      summary: "Critères d'éligibilité du donneur apparenté selon la loi indienne THOA, dossier légalisé MOFA, certificat NOC d'ambassade et démarches pour les visas MED et MED-X."
    },
    ru: {
      h1Title: "Правила родственного донорства печени, NOC посольства и виза в Индию",
      metaTitle: "Правила донорства печени и документы для визы в Индию",
      metaDescription: "Требования закона THOA к родственному донору печени в Индии, разрешение Комитета, справка NOC посольства, легализация документов и визы MED / MED-X.",
      category: "Трансплантация печени",
      badge: "Закон THOA и документы",
      readingTime: "8 мин чтения",
      summary: "Полный юридический и визовый гид: кто может стать донором печени в Индии по закону THOA, интервью комиссии, справка NOC и оформление виз MED и MED-X."
    }
  },
  "liver-transplant-success-rate-recovery-timeline-india": {
    ar: {
      h1Title: "نسبة نجاح زراعة الكبد والجدول الزمني للتعافي في الهند 2026",
      metaTitle: "نسب نجاح زراعة الكبد والتعافي في الهند | ندوة",
      metaDescription: "نسب نجاح زراعة الكبد في الهند (90%–95%+)، الجدول الأسبوعي للإقامة 6-8 أسابيع في دلهي، تعافي المتبرع خلال أسبوع، والمتابعة الطبية بعد العودة.",
      category: "زراعة الكبد",
      badge: "نسب النجاح والتعافي",
      readingTime: "8 دقائق قراءة",
      summary: "تعرف على معدلات البقاء والنجاح في زراعة الكبد في دلهي (90%–95%+) للمتبرع والمريض، والجدول الأسبوعي للإقامة لمدة 6-8 أسابيع، وتجديد الكبد والمتابعة طويلة الأمد."
    },
    fr: {
      h1Title: "Taux de Succès Greffe du Foie & Calendrier de Récupération Inde",
      metaTitle: "Taux de Succès Greffe Foie & Récupération Inde | Nadwa",
      metaDescription: "Taux de réussite (90%–95%+) des greffes hépatiques avec donneur vivant en Inde, calendrier de 6-8 semaines à Delhi NCR, récupération du donneur et suivi Tacrolimus.",
      category: "Transplantation hépatique",
      badge: "Succès & Rétablissement",
      readingTime: "8 min de lecture",
      summary: "Résultats cliniques (90%–95%+ de survie) en greffe hépatique LDLT en Inde, calendrier hebdomadaire sur 6 à 8 semaines à Delhi NCR et suivi post-opératoire."
    },
    ru: {
      h1Title: "Успешность пересадки печени и сроки восстановления в Индии 2026",
      metaTitle: "Успешность пересадки печени и реабилитация в Индии",
      metaDescription: "Выживаемость 90%–95%+ при родственной пересадке печени в Индии, понедельный план пребывания в Дели (6–8 недель), восстановление донора и контроль Такролимуса.",
      category: "Трансплантация печени",
      badge: "Прогноз и реабилитация",
      readingTime: "8 мин чтения",
      summary: "Клинические показатели выживаемости (90%–95%+), понедельный график стационара и наблюдения в Дели NCR на 6–8 недель, регенерация печени донора и постоперационный контроль."
    }
  }
};

/**
 * Returns a fully localized Blog item
 */
BLOG_LOCALIZATIONS["heart-surgery-cost-in-india-guide"] = BLOG_LOCALIZATIONS["cardiology-heart-surgery-india-cost-guide"];
BLOG_LOCALIZATIONS["cancer-treatment-in-india-oncology-cost-guide"] = BLOG_LOCALIZATIONS["cancer-treatment-oncology-india-cost-guide"];

function trimMetaDescription(text: string, maxLen = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\-—–]+$/, '')}.`;
}

export function getLocalizedBlog(blog: BlogPost, lang: string): BlogPost {
  if (lang === 'en') return blog;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const loc = (BLOG_LOCALIZATIONS[blog.id]?.[lang] || BLOG_LOCALIZATIONS[blog.slug]?.[lang]) as any;
  const contentLoc = BLOG_CONTENT_TRANSLATIONS[blog.id]?.[lang] || BLOG_CONTENT_TRANSLATIONS[blog.slug]?.[lang];
  const localizedSummary = loc?.summary || blog.summary;
  const localizedMetaDesc = loc?.metaDescription
    ? trimMetaDescription(loc.metaDescription)
    : loc?.summary
    ? trimMetaDescription(loc.summary)
    : blog.metaDescription;

  return {
    ...blog,
    h1Title: loc?.h1Title || blog.h1Title,
    metaTitle: loc?.metaTitle || loc?.h1Title || blog.metaTitle,
    metaDescription: localizedMetaDesc,
    category: loc?.category || blog.category,
    badge: loc?.badge || blog.badge,
    readingTime: loc?.readingTime || blog.readingTime,
    summary: localizedSummary,
    medicalTerms: contentLoc?.medicalTerms || loc?.medicalTerms || blog.medicalTerms,
    sections: contentLoc?.sections || loc?.sections || blog.sections,
    faqs: contentLoc?.faqs || loc?.faqs || blog.faqs,
  };
}

