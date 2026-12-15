// Site-wide canonical positioning, privacy statement, divisions, 5-step process, and medical disclaimer.
// Single source of truth shared across EN and AR pages.

export const PRIVACY_STATEMENT = {
  title: {
    en: "Your privacy matters.",
    ar: "خصوصيتك تهمنا.",
  },
  text: {
    en: "We handle personal information with discretion, share it only with your consent and as needed to coordinate your support, and never pass individual coaching details to employers. Limited legal and safety exceptions are explained in our Privacy Policy. Every client receives a personalised coded email address for their sessions.",
    ar: "نتعامل مع المعلومات الشخصية بتقدير وسرية، ولا نشاركها إلا بموافقتك وبالقدر اللازم لتنسيق دعمك، ولا نمرر تفاصيل التوجيه الفردي إلى جهات العمل إطلاقاً. وتوضح سياسة الخصوصية الاستثناءات القانونية والمتعلقة بالسلامة المحدودة. ويحصل كل عميل على عنوان بريد إلكتروني شخصي مرمّز لجلساته.",
  },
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
      desc: "A structured discovery call, a paid 90-minute Coaching Needs Assessment & Advisor Matching session, and a Top-3 advisor shortlist matched to your priorities.",
      cta: "Request a Private Consultation",
    },
    ar: {
      label: "الدعم الفردي",
      title: "التوجيه الفردي السري والمواءمة المهنية",
      desc: "مكالمة استكشافية مجانية، تليها جلسة مدفوعة لتقييم احتياجات التوجيه والمواءمة (90 دقيقة)، وقائمة مختصرة بأفضل 3 مستشارين وفق أولوياتك.",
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
    en: "Understand",
    ar: "الفهم",
    enDesc:
      "Start with a free 15-minute discovery call (informational only) or share your corporate objectives so we understand your priorities and context.",
    arDesc:
      "ابدأ بمكالمة استكشافية مجانية مدتها 15 دقيقة (تعريفية فقط) أو شاركنا أهداف مؤسستك لنفهم أولوياتك وسياقك بدقة.",
  },
  {
    step: "02",
    en: "Assess",
    ar: "التقييم",
    enDesc:
      "Complete our structured intake and a 90-minute Coaching Needs Assessment (QAR 1,747 / ~$480 USD indicative) — or a corporate scoping review for organisations.",
    arDesc:
      "أكمل استمارة التقييم وجلسة تقييم احتياجات التوجيه والمواءمة لمدة 90 دقيقة (1,747 ر.ق / ~480 دولار تقديري) — أو مراجعة نطاق العمل للمؤسسات.",
  },
  {
    step: "03",
    en: "Recommend",
    ar: "التوصية",
    enDesc:
      "Receive a Top-3 advisor shortlist ranked using our scoring framework against your stated priorities — or a tailored corporate proposal and package outline.",
    arDesc:
      "احصل على قائمة مختصرة بأفضل 3 مستشارين مرتّبين وفق نظام النقاط المعتمد بناءً على أولوياتك المعلنة — أو مقترح عمل مؤسسي مخصص.",
  },
  {
    step: "04",
    en: "Coordinate",
    ar: "التنسيق",
    enDesc:
      "We coordinate scheduling, your personalised coded email address, partner venues, or partner meal-prep and catering options where part of your programme.",
    arDesc:
      "نتولى تنسيق المواعيد، وإنشاء بريدك الإلكتروني الشخصي المرمّز، وترتيبات الشركاء أو خيارات الوجبات الصحية بالتنسيق مع شركات التجهيز الشريكة.",
  },
  {
    step: "05",
    en: "Support",
    ar: "الدعم",
    enDesc:
      "Continue with single coaching sessions or optional packages at your own pace, with periodic feedback and aggregated organisational reporting for corporate clients.",
    arDesc:
      "تابع بجلسات فردية أو باقات اختيارية بإيقاعك الخاص، مع متابعة دورية وتقارير إجمالية مجهولة الهوية للعملاء من المؤسسات.",
  },
];

export const MEDICAL_DISCLAIMER = {
  en: "Awakened coaching and wellbeing services support personal development, wellbeing and lifestyle goals. They are not a substitute for medical, psychological, psychiatric or emergency care. Please consult a qualified healthcare professional for diagnosis or treatment. In an emergency, call 999 or your local emergency number.",
  ar: "تدعم خدمات التوجيه والعافية في أوايكند التطور الشخصي والرفاهية وأهداف نمط الحياة، ولا تُعد بديلاً عن الرعاية الطبية أو النفسية أو خدمات الطوارئ. يرجى استشارة مختص صحي مؤهل للتشخيص أو العلاج. وفي حالات الطوارئ، اتصل بالرقم 999 أو رقم الطوارئ المحلي.",
};
