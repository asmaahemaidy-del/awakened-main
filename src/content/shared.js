// Site-wide canonical positioning, privacy statement, divisions, 5-step process, and medical disclaimer.
// Single source of truth shared across EN and AR pages.

export const PRIVACY_STATEMENT = {
  title: {
    en: "Your privacy matters.",
    ar: "خصوصيتك تهمنا.",
  },
  text: {
    en: "Awakened handles personal information with discretion and shares information only where necessary to coordinate the agreed service, with appropriate consent or another valid legal basis. Individual coaching conversations and personal action plans are not shared with employers. Limited legal and safety exceptions may apply and are explained in our Privacy Policy.",
    ar: "تتعامل أوايكند مع المعلومات الشخصية بتقدير وسرية، ولا تشاركها إلا بالقدر اللازم لتنسيق الخدمة المتفق عليها، وبموافقة مناسبة أو أساس قانوني سليم. ولا تتم مشاركة محادثات التوجيه الفردي أو خطط العمل الشخصية مع جهات العمل. وقد تنطبق استثناءات قانونية أو متعلقة بالسلامة محدودة وموضحة في سياسة الخصوصية.",
  },
};

export const CORPORATE_PRIVACY_BOUNDARY = {
  en: "Employers receive aggregated participation and programme feedback. Individual coaching discussions, personal action plans and confidential session notes are not disclosed to employers without an appropriate lawful basis and the individual’s explicit authorization.",
  ar: "تحصل جهات العمل على إحصاءات مشاركة وتقييمات إجمالية للبرنامج فقط. ولا يتم الإفصاح عن مناقشات التوجيه الفردي أو خطط العمل الشخصية أو ملاحظات الجلسات السرية لجهات العمل دون أساس قانوني مناسب وتفويض صريح من الفرد.",
};

export const THREE_DIVISIONS = [
  {
    id: "corporate",
    number: "01",
    en: {
      label: "Primary Division",
      title: "Corporate Wellness & Employee Wellbeing",
      desc: "Structured employee wellbeing programmes, leadership wellbeing support, organisational initiatives and corporate retreats scoped to your workplace.",
      cta: "Corporate Enquiry",
    },
    ar: {
      label: "القسم الرئيسي",
      title: "العافية المؤسسية ورفاهية الموظفين",
      desc: "برامج منظمة لرفاهية الموظفين، ودعم رفاهية القيادات، ومبادرات مؤسسية، ورحلات عافية للشركات تُصمَّم وفق احتياجات بيئة عملكم.",
      cta: "استفسار مؤسسي",
    },
    href: "/organizations",
    ctaHref: "/organizations#corporate-proposal",
  },
  {
    id: "coaching",
    number: "02",
    en: {
      label: "Individual Support",
      title: "Confidential Individual Coaching & Matching",
      desc: "A structured discovery call, a paid 90-minute Coaching Needs Assessment, and up to 3 suitable professional recommendations matched to your priorities.",
      cta: "Request a Private Consultation",
    },
    ar: {
      label: "الدعم الفردي",
      title: "التوجيه الفردي السري والمواءمة المهنية",
      desc: "مكالمة استكشافية مجانية، تليها جلسة مدفوعة لتقييم احتياجات التوجيه والمواءمة (90 دقيقة)، وما يصل إلى 3 ترشيحات لمختصين مناسبين وفق أولوياتك.",
      cta: "طلب استشارة خاصة",
    },
    href: "/individuals",
    ctaHref: "/contact?category=coaching",
  },
  {
    id: "retreats",
    number: "03",
    en: {
      label: "Experiences",
      title: "Curated Retreats & Experiences",
      desc: "Small-group and private retreats, workshops and partner-hosted experiences coordinated in Qatar and internationally.",
      cta: "Enquire About Retreats",
    },
    ar: {
      label: "التجارب",
      title: "رحلات العافية والتجارب المختارة",
      desc: "رحلات عافية جماعية محدودة العدد وخاصة، وورش عمل وتجارب بالتنسيق مع شركاء مختارين في قطر وحول العالم.",
      cta: "استفسر عن الرحلات",
    },
    href: "/retreats",
    ctaHref: "/retreats#retreat-details",
  },
];

export const FIVE_STEP_PROCESS = [
  {
    step: "01",
    en: "Assess",
    ar: "التقييم وفهم الاحتياج",
    taglineEn: "Understand before recommending",
    taglineAr: "نفهم الاحتياج قبل أي توصية",
    enDesc:
      "Review the initial enquiry and clarify objectives, priorities, workforce or personal needs, budget and timelines before making recommendations. An enquiry or free 15-minute discovery call starts the dialogue but does not replace a structured assessment.",
    arDesc:
      "مراجعة الاستفسار الأولي وفهم الأهداف والأولويات واحتياجات المؤسسة أو الفرد والميزانية والجدول الزمني قبل أي توصية. ولا تُعد المكالمة التعريفية (١٥ دقيقة) بديلاً عن التقييم المنظّم.",
  },
  {
    step: "02",
    en: "Match",
    ar: "المواءمة والترشيح",
    taglineEn: "Identify the right expertise and connections",
    taglineAr: "تحديد المختصين والشركاء الأنسب",
    enDesc:
      "Evaluate vetted independent professionals, specialists, venues and partner providers on qualifications, scope, language, availability and client suitability—never ranking, commission or price alone.",
    arDesc:
      "تقييم المختصين المستقلين والمدربين والمواقع الشريكة وفق المؤهلات ونطاق الخبرة واللغة والتوافر وملاءمة العميل—دون الاعتماد على السعر أو العمولة وحدها.",
  },
  {
    step: "03",
    en: "Propose",
    ar: "تقديم العرض والاتفاق",
    taglineEn: "Present a solution that fits",
    taglineAr: "عرض حل عملي وواضح التعاقد",
    enDesc:
      "Present either a Preliminary Proposal (indicative scope and budget range clearly marked as unconfirmed) or a Final QAR Proposal detailing scope, independent provider roles, pricing, payment schedule and cancellation terms prior to commitment.",
    arDesc:
      "تقديم عرض أوّلي (لبيان النطاق والميزانية التقديرية بوضوح قبل التثبيت) أو عرض نهائي معتمد بالريال القطري يتضمن النطاق، ومسؤوليات المزودين المستقلين، والأسعار، وجدول الدفع، وشروط الإلغاء قبل الالتزام.",
  },
  {
    step: "04",
    en: "Coordinate & Execute",
    ar: "التنسيق والتنفيذ",
    taglineEn: "Bring the approved solution together",
    taglineAr: "تنسيق التنفيذ وفق الأدوار المحددة",
    enDesc:
      "Obtain written approval, confirm partner agreements, issue coded client emails where applicable and coordinate scheduling, communications and logistics—while independent professionals and venues deliver their contracted services without routine session recording.",
    arDesc:
      "الحصول على الموافقة الكتابية، وتثبيت اتفاقيات الشركاء، وإصدار البريد المرمّز عند الاقتضاء، وتنسيق الجداول واللوجستيات—بينما يقدّم المختصون والمواقع الشريكة خدماتهم المتعاقد عليها دون تسجيل روتيني للجلسات.",
  },
  {
    step: "05",
    en: "Review & Follow Up",
    ar: "المراجعة والمتابعة",
    taglineEn: "Evaluate, improve and continue",
    taglineAr: "تقييم التجربة واستمرارية الدعم",
    enDesc:
      "Collect service and matching feedback, review delivery against the approved proposal, support action plans or continuation options, and provide strictly aggregated, privacy-protected reporting for corporate partners.",
    arDesc:
      "جمع تقييمات الخدمة والمواءمة، ومراجعة التنفيذ مقارنة بالعرض المعتمد، ومتابعة خطط العمل أو خيارات الاستمرار، وتزويد المؤسسات بتقارير إجمالية مجمّعة تحفظ سرية الأفراد.",
  },
];

export const MEDICAL_DISCLAIMER = {
  en: "Awakened coaching and wellbeing services support personal development, wellbeing and lifestyle goals. They are not a substitute for medical, psychological, psychiatric or emergency care. Please consult a qualified healthcare professional for diagnosis or treatment. In an emergency, call 999 or your local emergency number.",
  ar: "تدعم خدمات التوجيه والعافية في أوايكند التطور الشخصي والرفاهية وأهداف نمط الحياة، ولا تُعد بديلاً عن الرعاية الطبية أو النفسية أو خدمات الطوارئ. يرجى استشارة مختص صحي مؤهل للتشخيص أو العلاج. وفي حالات الطوارئ، اتصل بالرقم 999 أو رقم الطوارئ المحلي.",
};
