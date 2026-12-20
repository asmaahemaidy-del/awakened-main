import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { book } from "../content/pages";
import { useLanguage } from "../i18n/LanguageContext";
import { Seo } from "../components/Seo";
import { CheckoutModal } from "../components/CheckoutModal";
import { RetreatEnquiryModal } from "../components/RetreatEnquiryModal";
import { startOneTimeCommerceCheckout } from "../lib/commerce";
import { trackButtonEvent } from "../lib/analytics";

const PRIMARY_SESSION_SKU = "019dce10-primary-session-1250qar";

function toUSDIndicative(qarHalalas, isAr = false) {
  const usd = Math.round(qarHalalas / 100 / 3.64).toLocaleString("en-US");
  return isAr ? `~$${usd} دولار (تقديري)` : `~$${usd} USD (indicative)`;
}

const STANDING_TIERS = [
  {
    id: "established",
    tabEn: "Level 1 · Established",
    tabAr: "المستوى ١ · معتمد",
    levelEn: "Level 1 · Established Network Professional",
    levelAr: "المستوى ١ · مختص معتمد في الشبكة",
    focusedEn: "QAR 600–750 / 60 min",
    focusedAr: "٦٠٠–٧٥٠ ر.ق / ٦٠ د",
    integratedEn: "QAR 850–950 / 60 min",
    integratedAr: "٨٥٠–٩٥٠ ر.ق / ٦٠ د",
    noteEn: "Verified qualifications, defined scope & practical experience. Exact package total confirmed upon your Top-3 advisor shortlist (Assessment QAR 1,250 credited toward Core or Immersive).",
    noteAr: "مؤهلات موثقة ونطاق واضح وخبرة عملية. يُؤكَّد السعر الإجمالي للباقة عند تقديم القائمة الثلاثية (ويُخصم رسم التقييم ١٬٢٥٠ ر.ق بالكامل في الباقة الأساسية والمكثفة).",
    packages: [
      {
        tier: "Starter (Established)",
        tierAr: "البداية (مختص معتمد)",
        sessions: "Assessment + 2 Sessions (3 Total)",
        sessionsAr: "تقييم + جلستان (٣ مواعيد)",
        bandEn: "QAR 600–950 / 60-min session",
        bandAr: "٦٠٠–٩٥٠ ر.ق / جلسة ٦٠ د",
        subEn: "Package total confirmed upon advisor match",
        subAr: "يُؤكَّد إجمالي الباقة عند المواءمة",
        descEn: "1 Awakened Coaching Needs Assessment (90 min) plus 2 × 60-minute coaching sessions (Focused or Integrated advisor matched to your goals).",
        descAr: "جلسة تقييم احتياجات ومواءمة (٩٠ دقيقة) مع أوايكند بالإضافة إلى جلستي توجيه (٦٠ دقيقة لكل جلسة).",
        features: [
          { en: "1 × Awakened Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
          { en: "2 × 60-minute sessions with your matched Established advisor", ar: "٢ × جلستا توجيه (٦٠ دقيقة) مع المستشار المعتمد المختار" },
          { en: "Validity: 4 months · 24h+ free reschedule · Pro-rata unused rules apply", ar: "الصلاحية: ٤ أشهر · إعادة جدولة قبل ٢٤+ ساعة · شروط الجلسات غير المستخدمة" },
        ],
        highlight: false,
      },
      {
        tier: "Core (Established)",
        tierAr: "الأساسية (مختص معتمد)",
        sessions: "Assessment + 5 Sessions (6 Total)",
        sessionsAr: "تقييم + ٥ جلسات (٦ مواعيد)",
        bandEn: "QAR 600–950 / 60-min session",
        bandAr: "٦٠٠–٩٥٠ ر.ق / جلسة ٦٠ د",
        subEn: "Scoped upon match · QAR 1,250 assessment credited",
        subAr: "يُحدَّد عند المواءمة · يُخصم رسم التقييم ١٬٢٥٠ ر.ق",
        descEn: "1 Awakened Coaching Needs Assessment (90 min) plus 5 × 60-minute coaching sessions with Personal Coaching Action Plans.",
        descAr: "جلسة تقييم احتياجات ومواءمة (٩٠ دقيقة) مع ٥ جلسات توجيه (٦٠ دقيقة) وخطط عمل شخصية.",
        features: [
          { en: "1 × Awakened Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
          { en: "5 × 60-minute sessions with your matched Established advisor", ar: "٥ × جلسات توجيه (٦٠ دقيقة) مع المستشار المعتمد المختار" },
          { en: "Assessment credit: QAR 1,250 credited in full if upgrading after assessment", ar: "رصيد التقييم: يُخصم ١٬٢٥٠ ر.ق بالكامل عند الترقية بعد جلسة التقييم" },
          { en: "Validity: 4 months · 24h+ free reschedule", ar: "الصلاحية: ٤ أشهر · إعادة جدولة قبل ٢٤+ ساعة" },
        ],
        highlight: true,
      },
      {
        tier: "Immersive (Established)",
        tierAr: "المكثفة (مختص معتمد)",
        sessions: "Assessment + 11 Sessions (12 Total)",
        sessionsAr: "تقييم + ١١ جلسة (١٢ موعداً)",
        bandEn: "QAR 600–950 / 60-min session",
        bandAr: "٦٠٠–٩٥٠ ر.ق / جلسة ٦٠ د",
        subEn: "Scoped upon match · QAR 1,250 assessment credited",
        subAr: "يُحدَّد عند المواءمة · يُخصم رسم التقييم ١٬٢٥٠ ر.ق",
        descEn: "1 Awakened Coaching Needs Assessment (90 min) plus 11 × 60-minute coaching sessions for sustained multi-month momentum.",
        descAr: "جلسة تقييم احتياجات ومواءمة (٩٠ دقيقة) مع ١١ جلسة توجيه (٦٠ دقيقة) لمسار تطوير مستمر.",
        features: [
          { en: "1 × Awakened Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
          { en: "11 × 60-minute sessions with your matched Established advisor", ar: "١١ × جلسة توجيه (٦٠ دقيقة) مع المستشار المعتمد المختار" },
          { en: "Assessment credit: QAR 1,250 credited in full if upgrading after assessment", ar: "رصيد التقييم: يُخصم ١٬٢٥٠ ر.ق بالكامل عند الترقية بعد جلسة التقييم" },
          { en: "Validity: 4 months · 24h+ free reschedule", ar: "الصلاحية: ٤ أشهر · إعادة جدولة قبل ٢٤+ ساعة" },
        ],
        highlight: false,
      },
    ],
  },
  {
    id: "advanced",
    tabEn: "Level 2 · Advanced Specialist",
    tabAr: "المستوى ٢ · مختص متقدّم",
    levelEn: "Level 2 · Advanced Specialist",
    levelAr: "المستوى ٢ · مختص متقدّم",
    focusedEn: "QAR 750–950 / 60 min",
    focusedAr: "٧٥٠–٩٥٠ ر.ق / ٦٠ د",
    integratedEn: "QAR 950–1,150 / 60 min",
    integratedAr: "٩٥٠–١٬١٥٠ ر.ق / ٦٠ د",
    noteEn: "Substantial field depth, specialist training & complex client requirements. Eligible for 6–12+ month Long-Term Mentoring. Package total confirmed upfront upon advisor match.",
    noteAr: "خبرة معمّقة وتأهيل تخصصي وتجارب متقدمة، ومؤهلون للإرشاد طويل الأمد (٦–١٢+ شهراً). يُؤكَّد إجمالي الباقة بالريال القطري عند المواءمة.",
    packages: [
      {
        tier: "Starter (Advanced)",
        tierAr: "البداية (مختص متقدّم)",
        sessions: "Assessment + 2 Sessions (3 Total)",
        sessionsAr: "تقييم + جلستان (٣ مواعيد)",
        bandEn: "QAR 750–1,150 / 60-min session",
        bandAr: "٧٥٠–١٬١٥٠ ر.ق / جلسة ٦٠ د",
        subEn: "Package total confirmed upon advisor match",
        subAr: "يُؤكَّد إجمالي الباقة عند المواءمة",
        descEn: "1 Awakened Coaching Needs Assessment (90 min) plus 2 × 60-minute sessions with an Advanced Specialist.",
        descAr: "جلسة تقييم احتياجات ومواءمة (٩٠ دقيقة) بالإضافة إلى جلستي توجيه (٦٠ دقيقة) مع مختص متقدّم.",
        features: [
          { en: "1 × Awakened Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
          { en: "2 × 60-minute sessions with a verified Advanced Specialist", ar: "٢ × جلستا توجيه (٦٠ دقيقة) مع مختص متقدّم معتمد" },
          { en: "Validity: 4 months · 24h+ free reschedule", ar: "الصلاحية: ٤ أشهر · إعادة جدولة قبل ٢٤+ ساعة" },
        ],
        highlight: false,
      },
      {
        tier: "Core (Advanced)",
        tierAr: "الأساسية (مختص متقدّم)",
        sessions: "Assessment + 5 Sessions (6 Total)",
        sessionsAr: "تقييم + ٥ جلسات (٦ مواعيد)",
        bandEn: "QAR 750–1,150 / 60-min session",
        bandAr: "٧٥٠–١٬١٥٠ ر.ق / جلسة ٦٠ د",
        subEn: "Scoped upon match · QAR 1,250 assessment credited",
        subAr: "يُحدَّد عند المواءمة · يُخصم رسم التقييم ١٬٢٥٠ ر.ق",
        descEn: "1 Awakened Coaching Needs Assessment (90 min) plus 5 × 60-minute sessions with a specialist matched to complex goals.",
        descAr: "جلسة تقييم احتياجات ومواءمة (٩٠ دقيقة) مع ٥ جلسات توجيه (٦٠ دقيقة) مع مختص متقدّم.",
        features: [
          { en: "1 × Awakened Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
          { en: "5 × 60-minute sessions with a verified Advanced Specialist", ar: "٥ × جلسات توجيه (٦٠ دقيقة) مع مختص متقدّم معتمد" },
          { en: "Assessment credit: QAR 1,250 credited in full if upgrading after assessment", ar: "رصيد التقييم: يُخصم ١٬٢٥٠ ر.ق بالكامل عند الترقية بعد جلسة التقييم" },
          { en: "Validity: 4 months · Eligible for quarterly Long-Term Mentoring extension", ar: "الصلاحية: ٤ أشهر · قابل للتمديد لمسار الإرشاد طويل الأمد" },
        ],
        highlight: true,
      },
      {
        tier: "Immersive (Advanced)",
        tierAr: "المكثفة (مختص متقدّم)",
        sessions: "Assessment + 11 Sessions (12 Total)",
        sessionsAr: "تقييم + ١١ جلسة (١٢ موعداً)",
        bandEn: "QAR 750–1,150 / 60-min session",
        bandAr: "٧٥٠–١٬١٥٠ ر.ق / جلسة ٦٠ د",
        subEn: "Scoped upon match · QAR 1,250 assessment credited",
        subAr: "يُحدَّد عند المواءمة · يُخصم رسم التقييم ١٬٢٥٠ ر.ق",
        descEn: "1 Awakened Coaching Needs Assessment (90 min) plus 11 × 60-minute sessions — ideal entry into Long-Term Mentoring.",
        descAr: "جلسة تقييم احتياجات ومواءمة (٩٠ دقيقة) مع ١١ جلسة توجيه (٦٠ دقيقة) — مثالية لبدء مسار إرشاد طويل الأمد.",
        features: [
          { en: "1 × Awakened Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
          { en: "11 × 60-minute sessions with a verified Advanced Specialist", ar: "١١ × جلسة توجيه (٦٠ دقيقة) مع مختص متقدّم معتمد" },
          { en: "Assessment credit: QAR 1,250 credited in full if upgrading after assessment", ar: "رصيد التقييم: يُخصم ١٬٢٥٠ ر.ق بالكامل عند الترقية بعد جلسة التقييم" },
          { en: "Validity: 4 months · Quarterly progress checkpoints included", ar: "الصلاحية: ٤ أشهر · يشمل نقاط مراجعة ربع سنوية للتقدم" },
        ],
        highlight: false,
      },
    ],
  },
  {
    id: "signature",
    tabEn: "Level 3 · Signature (Premium)",
    tabAr: "المستوى ٣ · نخبة (Signature)",
    levelEn: "Level 3 · Signature Professional",
    levelAr: "المستوى ٣ · مختص نخبة (Signature)",
    focusedEn: "QAR 1,200–1,450+ / 60 min",
    focusedAr: "١٬٢٠٠–١٬٤٥٠+ ر.ق / ٦٠ د",
    integratedEn: "QAR 1,200–1,500+ / 60 min",
    integratedAr: "١٬٢٠٠–١٬٥٠٠+ ر.ق / ٦٠ د",
    noteEn: "Recognised domain authority & senior track record (Awakened-approved). The published Signature package prices below (QAR 4,150 / 8,250 / 16,250) apply specifically to the QAR 1,450 retail Signature Professional profile (QAR 1,000 contracted session fee, QAR 1,250 assessment allocation, and QAR 0 / 250 / 950 package savings). They are NOT applied universally to coaches whose contracted rate differs — all other advisors and QAR 1,500+ Integrated or 6–12+ month Long-Term Mentoring retainers are quoted individually in QAR upon your shortlist match.",
    noteAr: "سجل مهني راسخ وخبرة قيادية باعتماد أوايكند. تنطبق باقات النخبة المعروضة أدناه (٤٬١٥٠ / ٨٬٢٥٠ / ١٦٬٢٥٠ ر.ق) حصرياً على الملف المرجعي لمختص النخبة ذي الجلسة الفردية (١٬٤٥٠ ر.ق مقابل ١٬٠٠٠ ر.ق أتعاب المختص وتخصيص ١٬٢٥٠ ر.ق للتقييم ووفورات ٠ / ٢٥٠ / ٩٥٠ ر.ق)، ولا تُطبَّق تلقائياً على المختصين ذوي الرسوم التعاقدية المختلفة — إذ تُسعَّر باقات كل مختص بناءً على رسومه المعتمدة وتُؤكَّد بالريال قبل الاختيار.",
    packages: [
      {
        skuId: "019dce10-c3f0-7669-ac04-e245507ba5c0",
        tier: "Premium Starter",
        tierAr: "البداية المميزة",
        sessions: "Assessment + 2 Sessions (3 Total)",
        sessionsAr: "تقييم + جلستان (٣ مواعيد)",
        price: 415000,
        descEn:
          "Includes 1 Awakened Needs Assessment (90 min) plus 2 × 60-minute sessions with a Signature Professional (QAR 1,450 rate benchmark).",
        descAr:
          "تتضمن جلسة تقييم الاحتياجات والمواءمة (٩٠ دقيقة) بالإضافة إلى جلستي توجيه (٦٠ دقيقة) مع مختص نخبة.",
        features: [
          { en: "1 × Awakened Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
          { en: "2 × 60-minute coaching sessions with a Signature Professional", ar: "٢ × جلستا توجيه (٦٠ دقيقة) مع مختص نخبة معتمد" },
          { en: "Validity: 4 months · 24h+ free reschedule · Pro-rata unused rules apply", ar: "الصلاحية: ٤ أشهر · إعادة جدولة قبل ٢٤+ ساعة · شروط الجلسات غير المستخدمة" },
          { en: "Assessment included in package (upgrade credit rule applies to Core/Immersive)", ar: "التقييم مشمول في الباقة (رصيد الترقية ينطبق على الأساسية والمكثفة)" },
        ],
        highlight: false,
      },
      {
        skuId: "019dce10-cd64-7799-ae81-3b479a68c7b4",
        tier: "Premium Core",
        tierAr: "الأساسية المميزة",
        sessions: "Assessment + 5 Sessions (6 Total)",
        sessionsAr: "تقييم + ٥ جلسات (٦ مواعيد)",
        price: 825000,
        descEn:
          "Includes 1 Awakened Needs Assessment (90 min) plus 5 × 60-minute Signature sessions (includes QAR 250 package saving). Standalone assessment credited in full.",
        descAr:
          "تتضمن جلسة تقييم الاحتياجات (٩٠ دقيقة) بالإضافة إلى ٥ جلسات توجيه مع مختص نخبة (بخصم باقة ٢٥٠ ر.ق). يُحتسب رسم التقييم المنفرد كاملاً.",
        features: [
          { en: "1 × Awakened Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
          { en: "5 × 60-minute coaching sessions with a Signature Professional", ar: "٥ × جلسات توجيه (٦٠ دقيقة) مع مختص نخبة معتمد" },
          { en: "Includes QAR 250 package saving · QAR 1,250 assessment credited in full if upgrading", ar: "توفير ٢٥٠ ر.ق في الباقة · يُخصم ١٬٢٥٠ ر.ق بالكامل عند الترقية بعد التقييم" },
          { en: "Validity: 4 months · 24h+ free reschedule · Action Plan after each session", ar: "الصلاحية: ٤ أشهر · إعادة جدولة قبل ٢٤+ ساعة · خطة عمل بعد كل جلسة" },
        ],
        highlight: true,
      },
      {
        skuId: "019dce10-d42f-737d-bd6d-dce6efe7d464",
        tier: "Premium Immersive",
        tierAr: "المكثفة المميزة",
        sessions: "Assessment + 11 Sessions (12 Total)",
        sessionsAr: "تقييم + ١١ جلسة (١٢ موعداً)",
        price: 1625000,
        descEn:
          "Includes 1 Awakened Needs Assessment (90 min) plus 11 × 60-minute Signature sessions (includes QAR 950 package saving). Ideal for executive & Long-Term Mentoring.",
        descAr:
          "تتضمن جلسة تقييم الاحتياجات (٩٠ دقيقة) بالإضافة إلى ١١ جلسة مع مختص نخبة (بخصم باقة ٩٥٠ ر.ق) — مثالية للقيادات والإرشاد طويل الأمد.",
        features: [
          { en: "1 × Awakened Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
          { en: "11 × 60-minute coaching sessions with a Signature Professional", ar: "١١ × جلسة توجيه (٦٠ دقيقة) مع مختص نخبة معتمد" },
          { en: "Includes QAR 950 package saving · QAR 1,250 assessment credited in full if upgrading", ar: "توفير ٩٥٠ ر.ق في الباقة · يُخصم ١٬٢٥٠ ر.ق بالكامل عند الترقية بعد التقييم" },
          { en: "Validity: 4 months · Eligible for multi-month Long-Term Mentoring continuity", ar: "الصلاحية: ٤ أشهر · قابلة للاستمرار في مسار الإرشاد طويل الأمد" },
        ],
        highlight: false,
      },
    ],
  },
];

const STANDING_RATE_BANDS = STANDING_TIERS;

const retreats = [
  {
    number: "01",
    en: "Private Curated Retreat",
    ar: "رحلة عافية خاصة ومختارة",
    tagEn: "Enquire Only",
    tagAr: "بالاستفسار",
    price: null,
    priceNoteEn: "Custom QAR quote — confirmed per itinerary, dates & partner venue",
    priceNoteAr: "عرض سعر مخصص بالريال القطري — يُؤكَّد حسب البرنامج والتواريخ والموقع الشريك",
    features: [
      { en: "Coordinated with partner venues in Qatar and internationally", ar: "بالتنسيق مع مواقع شريكة في قطر وخارجها" },
      { en: "Personal consultancy sessions & bespoke schedule", ar: "جلسات استشارة شخصية وبرنامج مخصص" },
      { en: "Optional healthy food & meal-prep catering coordination", ar: "تنسيق اختياري لوجبات صحية مع شركات التجهيز الشريكة" },
    ],
    dark: true,
  },
  {
    number: "02",
    en: "Small-Group Curated Retreat",
    ar: "رحلة عافية جماعية محدودة العدد",
    tagEn: "Max 8–12 · Enquire",
    tagAr: "٨–١٢ بحد أقصى · استفسر",
    price: null,
    priceNoteEn: "Per-person QAR rate confirmed once cohort dates & venue open",
    priceNoteAr: "يُؤكَّد السعر للشخص بالريال القطري عند فتح التواريخ والموقع الشريك",
    features: [
      { en: "Small-group experience (8–12 max)", ar: "تجربة جماعية محدودة العدد (٨–١٢ بحد أقصى)" },
      { en: "Facilitated workshops & personal consultancy touchpoints", ar: "ورش عمل ميسّرة ونقاط استشارة شخصية" },
      { en: "Partner hospitality & healthy meal options", ar: "ضيافة شريكة وخيارات وجبات صحية" },
    ],
    dark: false,
  },
  {
    number: "03",
    en: "Corporate Retreat",
    ar: "رحلة عافية مؤسسية",
    tagEn: "Proposal-First",
    tagAr: "بعرض عمل مخصص",
    price: null,
    priceNoteEn: "Scoped and priced in a tailored Corporate Proposal",
    priceNoteAr: "يُحدَّد السعر في عرض العمل المؤسسي المخصص",
    features: [
      { en: "Tailored for leadership or cross-functional teams", ar: "مصممة للقيادات أو فرق العمل" },
      { en: "Partner venues in Qatar and worldwide", ar: "مواقع شريكة في قطر وحول العالم" },
      { en: "Aggregated feedback summary — individual privacy protected", ar: "ملخص تغذية راجعة مجمّع — مع حماية الخصوصية الفردية" },
    ],
    dark: false,
  },
];

export function BookPage() {
  const [checkoutItem, setCheckoutItem] = useState(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [assessmentConsent, setAssessmentConsent] = useState(false);
  const [assessmentConsentErr, setAssessmentConsentErr] = useState(false);
  const [enquiryModal, setEnquiryModal] = useState(null);
  const [selectedStanding, setSelectedStanding] = useState("signature");
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";
  const location = useLocation();
  const activeTier = STANDING_TIERS.find((s) => s.id === selectedStanding) || STANDING_TIERS[2];

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      }
    }
  }, [location.hash]);

  const handleProceed = async (checkoutData) => {
    setCheckoutLoading(true);
    setCheckoutError("");
    try {
      const result = await startOneTimeCommerceCheckout({
        skuId: checkoutData.item.skuId,
        quantity: 1,
        customer: checkoutData.customer,
        consents: checkoutData.consents,
        item: checkoutData.item,
      });
      if (result.success && result.checkoutUrl) {
        window.location.href = result.checkoutUrl;
        return;
      }
      setCheckoutError(
        result.error ||
          t(
            "Unable to connect to payment gateway. Please contact info@gotawakened.com",
            "تعذر الاتصال ببوابة الدفع. يرجى التواصل معنا عبر info@gotawakened.com",
          ),
      );
    } catch (err) {
      setCheckoutError(err instanceof Error ? err.message : t("Checkout failed.", "فشل الدفع."));
    } finally {
      setCheckoutLoading(false);
    }
  };

  const openAssessmentCheckout = (item) => {
    if (!assessmentConsent) {
      setAssessmentConsentErr(true);
      const box = document.getElementById("book-consent-box");
      if (box) box.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setAssessmentConsentErr(false);
    trackButtonEvent("book_checkout_open", { item: item.titleEn });
    setCheckoutItem(item);
  };

  return (
    <div style={{ direction: isAr ? "rtl" : "ltr" }}>
      <Seo
        path="/book"
        title={t(
          "Pricing & Booking | Coaching Assessment, Packages & Retreats | Awakened Qatar",
          "الأسعار والحجز | تقييم التوجيه والباقات والرحلات | أوايكند قطر",
        )}
        description={t(
          "Transparent QAR pricing and indicative USD equivalents for Awakened's 90-minute Coaching Needs Assessment (QAR 1,250), advisory packages, corporate proposals and retreats.",
          "أسعار واضحة بالريال القطري وتقديرات بالدولار لجلسة تقييم احتياجات التوجيه (90 دقيقة · 1,250 ر.ق) والباقات الاستشارية وبرامج الشركات والرحلات.",
        )}
      />

      {/* HERO */}
      <section id="top" className="relative overflow-hidden" style={{ background: "#1A2B1C", scrollMarginTop: "80px" }}>
        <div className="relative max-w-7xl mx-auto px-8 pt-40 pb-20">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-4" style={{ fontFamily: fontBody, color: "#C9A84C" }}>
            {t(book.hero.eyebrow.en, book.hero.eyebrow.ar)}
          </p>
          <h1
            style={{
              fontFamily: fontHead,
              fontSize: "clamp(2.6rem, 5.5vw, 4.6rem)",
              color: "#F7F4EE",
              fontWeight: 400,
              lineHeight: 1.05,
              marginBottom: "1.25rem",
            }}
          >
            {t(book.hero.heading.en, book.hero.heading.ar)}
          </h1>
          <p className="max-w-2xl mb-8" style={{ fontFamily: fontBody, fontSize: "0.95rem", color: "#D4E7CF", lineHeight: 1.75 }}>
            {t(
              "All prices and payments are denominated in Qatari Riyals (QAR). Any USD amount displayed is an indicative conversion for convenience only. The applicable QAR price is the contractual amount payable. Corporate programmes and retreats start with a proposal or enquiry.",
              "تُحدَّد جميع الأسعار والمدفوعات بالريال القطري (QAR). وأي مبلغ يُعرض بالدولار الأمريكي هو تحويل تقديري لأغراض التيسير فقط، ويكون السعر المعتمد بالريال القطري هو المبلغ التعاقدي المستحق للدفع. وتبدأ البرامج المؤسسية والرحلات بطلب عرض أو استفسار.",
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            {book.hero.anchors.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="px-5 py-2 text-[10px] tracking-[0.18em] uppercase no-underline"
                style={{ fontFamily: fontBody, border: "1px solid rgba(203,226,198,0.45)", color: "#D4E7CF" }}
              >
                {t(a.en, a.ar)}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 01: CORPORATE WELLNESS (PRIMARY DIVISION — PROPOSAL-FIRST FLOW) */}
      <section id="corporate" style={{ background: "#F5F1EA", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 py-20">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-3 font-semibold" style={{ fontFamily: fontBody, color: "#284D2D" }}>
            {t("Service 01 · Primary Division · Proposal-First Flow", "الخدمة ٠١ · القطاع الرئيسي · عرض عمل مخصص أولاً")}
          </p>
          <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.8rem, 3.5vw, 3rem)", color: "#1A2B1C", fontWeight: 400, marginBottom: 16 }}>
            {t("Corporate Wellness & Employee Wellbeing", "العافية المؤسسية ورفاهية الموظفين")}
          </h2>
          <p className="max-w-2xl mb-10" style={{ fontFamily: fontBody, fontSize: "0.95rem", color: "#2E4A32", lineHeight: 1.85 }}>
            {t(
              "We do not collect upfront corporate deposits online before scoping. Share your organisation's participant size, objectives and timeframe to receive a tailored Corporate Proposal (Essentials, Annual Partnership, or Executive & Leadership) in QAR.",
              "لا نطلب أي ودائع مؤسسية عبر الإنترنت قبل تحديد نطاق العمل. شاركنا عدد المشاركين والأهداف والإطار الزمني لنرسل لكم عرض عمل مؤسسي مخصص (الباقة الأساسية، الشراكة السنوية، أو باقة القيادة) بالريال القطري.",
            )}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/organizations#corporate-proposal"
              data-ga-event="book_corporate_proposal"
              data-ga-category="book_corporate"
              className="px-8 py-3.5 text-xs tracking-[0.16em] uppercase font-semibold no-underline"
              style={{ fontFamily: fontBody, background: "#1A2B1C", color: "#C9A84C" }}
            >
              {t("Request a Corporate Proposal", "طلب عرض عمل مؤسسي")}
            </Link>
            <Link
              to="/organizations"
              className="px-8 py-3.5 text-xs tracking-[0.16em] uppercase font-semibold no-underline"
              style={{ fontFamily: fontBody, border: "1.5px solid #1A2B1C", color: "#1A2B1C" }}
            >
              {t("View Corporate Package Outlines", "عرض هياكل الباقات المؤسسية")}
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 02: CONFIDENTIAL INDIVIDUAL COACHING & MATCHING */}
      <section id="matching" style={{ background: "var(--brand-cream)", padding: "72px 24px", borderTop: "1px solid #DFD7C9", scrollMarginTop: 80 }}>
        <div style={{ maxWidth: 780, margin: "0 auto", textAlign: "center" }}>
          <p
            style={{
              fontFamily: fontBody,
              fontSize: isAr ? "0.82rem" : "0.65rem",
              letterSpacing: isAr ? 0 : "0.22em",
              textTransform: isAr ? "none" : "uppercase",
              color: "#284D2D",
              fontWeight: 600,
              marginBottom: 14,
            }}
          >
            {t("Service 02 · Step 01 (Assess) · Paid 90-Minute Assessment", "الخدمة ٠٢ · الخطوة ٠١ (التقييم) · جلسة تقييم مدفوعة (٩٠ دقيقة)")}
          </p>
          <h2
            style={{
              fontFamily: fontHead,
              fontSize: isAr ? "clamp(1.8rem,4.5vw,2.8rem)" : "clamp(2rem,4.5vw,3rem)",
              fontWeight: 400,
              color: "var(--brand-forest)",
              marginBottom: 16,
            }}
          >
            {t(book.discovery.heading.en, book.discovery.heading.ar)}
          </h2>
          <p style={{ fontFamily: fontBody, fontSize: "0.96rem", color: "var(--brand-forest-mid)", lineHeight: 1.85, maxWidth: 640, margin: "0 auto 14px" }}>
            {t(book.discovery.body.en, book.discovery.body.ar)}
          </p>
          <p style={{ fontFamily: fontBody, fontSize: "0.84rem", color: "#2E4A32", fontStyle: isAr ? "normal" : "italic", marginBottom: 28 }}>
            {t(book.discovery.note.en, book.discovery.note.ar)}
          </p>

          {/* Pre-payment Consent Checkbox */}
          <div
            id="book-consent-box"
            className="p-5 rounded text-start mb-6"
            style={{
              background: "#FFFFFF",
              border: assessmentConsentErr ? "2px solid #C0392B" : "1px solid #C9A84C",
            }}
          >
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={assessmentConsent}
                onChange={(e) => {
                  setAssessmentConsent(e.target.checked);
                  if (e.target.checked) setAssessmentConsentErr(false);
                }}
                className="mt-1 w-4 h-4 accent-[#1A2B1C] shrink-0"
              />
              <span style={{ fontFamily: fontBody, fontSize: "0.82rem", color: "#1A2B1C", lineHeight: 1.7 }}>
                {t(
                  "I confirm my service consent prior to payment: coaching sessions are delivered by independent vetted professionals coordinated by Awakened and are not routinely recorded (no automatic transcripts; continuity uses a Personal Coaching Action Plan and concise session report); separate explicit consent applies for any optional health context I choose to share (additional research and marketing options appear cleanly at checkout); and I agree to the ",
                  "أؤكد موافقتي على الخدمة قبل الدفع: يُقدَّم التوجيه عبر مختصين مستقلين معتمدين بتنسيق من أوايكند ولا تُسجَّل الجلسات روتينياً (ولا تُنشأ نصوص تفريغ؛ تعتمد المتابعة على خطة العمل الشخصية وتقرير الجلسة الموجز)؛ وتنطبق موافقة صريحة منفصلة لأي معلومات صحية أختار مشاركتها (مع خيارات البحث والتسويق المنفصلة في نافذة الدفع)؛ وأوافق على ",
                )}
                <Link to="/privacy" target="_blank" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                  {t("Privacy Policy", "سياسة الخصوصية")}
                </Link>
                ,{" "}
                <Link to="/terms" target="_blank" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                  {t("Terms", "الشروط")}
                </Link>{" "}
                {t("and ", "و")}
                <Link to="/refund-policy" target="_blank" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                  {t("Refund Policy", "سياسة الاسترداد")}
                </Link>
                .
              </span>
            </label>
            {assessmentConsentErr && (
              <p className="mt-2 text-xs font-semibold" style={{ color: "#C0392B", fontFamily: fontBody }}>
                {t("Please check the consent box above before proceeding to payment.", "يرجى تحديد مربع الموافقة أعلاه قبل المتابعة للدفع.")}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-5">
            <button
              type="button"
              onClick={() =>
                openAssessmentCheckout({
                  skuId: PRIMARY_SESSION_SKU,
                  title: "Coaching Needs Assessment & Matching (90 min)",
                  titleEn: "Coaching Needs Assessment & Matching (90 min)",
                  titleAr: "جلسة تقييم احتياجات التوجيه والمواءمة (٩٠ دقيقة)",
                  name: "Coaching Needs Assessment & Matching (90 min)",
                  nameEn: "Coaching Needs Assessment & Matching (90 min)",
                  nameAr: "جلسة تقييم احتياجات التوجيه والمواءمة (٩٠ دقيقة)",
                  subtitleEn: "Paid 1:1 session · 90 minutes · Top-3 advisor shortlist",
                  subtitleAr: "جلسة فردية مدفوعة · ٩٠ دقيقة · قائمة بأفضل ٣ مستشارين",
                  priceQAR: "QAR 1,250",
                  priceUSD: toUSDIndicative(125000, isAr),
                  priceQar: 1250,
                  amountQar: 1250,
                  price: 125000,
                })
              }
              className="px-8 py-3.5 text-xs tracking-[0.15em] uppercase font-semibold border-none cursor-pointer"
              style={{ fontFamily: fontBody, background: "var(--brand-forest)", color: "#FFFFFF" }}
            >
              {t("Book Assessment — QAR 1,250 (~$343 USD indicative)", "حجز جلسة التقييم — ١٬٢٥٠ ر.ق (~343 دولار تقديري)")}
            </button>
            <Link
              to="/contact?category=coaching"
              className="px-6 py-3.5 text-xs tracking-[0.15em] uppercase font-semibold no-underline"
              style={{ fontFamily: fontBody, color: "var(--brand-forest)", border: "1.5px solid #2E4A32" }}
            >
              {t("Free 15-Min Discovery Call", "مكالمة استكشافية مجانية (١٥ دقيقة)")}
            </Link>
          </div>

          <p style={{ fontFamily: fontBody, fontSize: "0.78rem", color: "#2E4A32" }}>
            {t(book.discovery.emailNote.en, book.discovery.emailNote.ar)}
          </p>
        </div>
      </section>

      {/* SECTION 02B: OPTIONAL COACHING PACKAGES */}
      <section id="sessions" style={{ background: "#FAF7F2", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 pt-12 pb-10">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t("Service 02 · Optional Coaching Packages", "الخدمة ٠٢ · الباقات الاستشارية الاختيارية")}
          </p>
          <h3 style={{ fontFamily: fontHead, fontSize: "clamp(1.7rem, 3.2vw, 2.6rem)", color: "#1A2B1C", fontWeight: 400 }}>
            {t("Session Rates & Optional Advisory Packages", "نطاقات أسعار الجلسات والباقات الاستشارية الاختيارية")}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t(
              "Each coaching package includes 1 initial Awakened Needs Assessment & Matching session (90 min · led by Awakened), professional matching, 2, 5, or 11 60-minute coaching sessions delivered by your chosen independent coach, coordination, and client-facing Personal Coaching Action Plans. The Awakened assessment is separate from coach-delivered sessions. Packages are valid for 4 months, and standalone QAR 1,250 assessment fees are credited in full toward Core or Immersive (does not apply separately to Starter).",
              "تتضمن كل باقة جلسة تقييم الاحتياجات والمواءمة الأولى (٩٠ دقيقة · تُقدَّم عبر فريق أوايكند)، والمواءمة المهنية، وجلسات التوجيه (٢ أو ٥ أو ١١ جلسة · مدة كل منها ٦٠ دقيقة) مع المستشار المستقل المختار، بالإضافة إلى التنسيق وخطط العمل الشخصية. وجلسة التقييم مستقلة عن جلسات المدرب. صلاحية الباقات ٤ أشهر، ويُحتسب رسم التقييم المنفرد (١٬٢٥٠ ر.ق) كاملاً كرصيد مخصوم عند الاشتراك في الباقة الأساسية (Core) أو المكثفة (Immersive).",
            )}
          </p>

          {/* Indicative 60-Minute Session Rate Bands by Classification */}
          <div className="mt-8 p-6 md:p-7" style={{ background: "#FFFFFF", border: "1px solid #DFD7C9" }}>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 mb-5">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase mb-1 font-semibold" style={{ fontFamily: fontBody, color: "#9E7E2E" }}>
                  {t("Indicative 60-Minute Single-Session Rate Bands", "النطاقات الاسترشادية لأسعار الجلسة الفردية (٦٠ دقيقة)")}
                </p>
                <p className="text-xs m-0" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                  {t(
                    "Confirmed upfront upon your Top-3 advisor shortlist — we match for client suitability and objectives, never price alone.",
                    "يُؤكَّد السعر الدقيق قبل الالتزام ضمن قائمة الترشيح الثلاثية — وتُجرى المواءمة وفق أهداف العميل وملاءمته لا السعر وحده.",
                  )}
                </p>
              </div>
              <Link to="/experts" className="text-xs underline font-semibold shrink-0" style={{ fontFamily: fontBody, color: "#1A2B1C" }}>
                {t("View Network Classification Framework →", "عرض إطار تصنيف الشبكة المهنية ←")}
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse" style={{ fontFamily: fontBody, fontSize: "0.82rem" }}>
                <thead>
                  <tr style={{ background: "#1A2B1C", color: "#F7F4EE" }}>
                    <th className="p-3 font-semibold">{t("Professional Standing", "المستوى المهني")}</th>
                    <th className="p-3 font-semibold">{t("Focused Expertise (60 min)", "التخصص المركّز (٦٠ دقيقة)")}</th>
                    <th className="p-3 font-semibold">{t("Integrated Expertise (60 min)", "الخبرة المتكاملة (٦٠ دقيقة)")}</th>
                  </tr>
                </thead>
                <tbody>
                  {STANDING_RATE_BANDS.map((band, i) => (
                    <tr key={band.levelEn} style={{ background: i % 2 === 0 ? "#FAF7F2" : "#FFFFFF", borderBottom: "1px solid #E6E0D5" }}>
                      <td className="p-3 align-top">
                        <div className="font-semibold" style={{ color: "#1A2B1C" }}>{t(band.levelEn, band.levelAr)}</div>
                        <div className="text-[11px] mt-0.5" style={{ color: "#4A6B4E" }}>{t(band.noteEn, band.noteAr)}</div>
                      </td>
                      <td className="p-3 font-medium align-top" style={{ color: "#1A2B1C" }}>{t(band.focusedEn, band.focusedAr)}</td>
                      <td className="p-3 font-medium align-top" style={{ color: "#1A2B1C" }}>{t(band.integratedEn, band.integratedAr)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] mt-3 mb-0" style={{ fontFamily: fontBody, color: "#4A6B4E", lineHeight: 1.65 }}>
              {t(
                "Note: These are indicative retail QAR price bands, not guaranteed rates. Actual pricing reflects the matched professional's agreed rate and coordination scope. A specialist with one deep expertise may carry a higher fee than a generalist — breadth alone never determines price. Multi-month Long-Term Mentoring (6–12+ months with Advanced Specialist or Signature mentors) is scoped in QAR upfront after your Needs Assessment.",
                "ملاحظة: هذه نطاقات أسعار استرشادية بالريال القطري وليست أسعاراً مضمونة؛ ويُحدَّد السعر الفعلي وفق رسوم المختص المختار ونطاق التنسيق. ولا يُحدِّد اتساع المجالات وحده قيمة الجلسة. كما تُحدَّد تكلفة الإرشاد طويل الأمد (٦–١٢+ شهراً مع مختص متقدّم أو نخبة) بالريال القطري بعد جلسة التقييم.",
              )}
            </p>
            <div className="mt-4 p-4" style={{ background: "#FAF7F2", borderInlineStart: "3px solid #C9A84C" }}>
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold mb-1" style={{ fontFamily: fontBody, color: "#1A2B1C" }}>
                {t("Profile-Specific Package Pricing Rule", "ضابط تسعير الباقات حسب المختص")}
              </p>
              <p className="text-xs m-0" style={{ fontFamily: fontBody, color: "#2E4A32", lineHeight: 1.7 }}>
                {t(
                  "Signature packages below (QAR 4,150 / 8,250 / 16,250) apply only to the QAR 1,450 retail Signature Professional benchmark (QAR 1,000 coach fee) and are never applied universally where an advisor's agreed fee differs. Before confirming any booking, you review the selected advisor, session count, duration, QAR total and applicable terms.",
                  "تُطبَّق أسعار باقات النخبة أدناه (٤٬١٥٠ / ٨٬٢٥٠ / ١٦٬٢٥٠ ر.ق) حصرياً على الملف المرجعي ذي سعر الجلسة (١٬٤٥٠ ر.ق / أتعاب مختص ١٬٠٠٠ ر.ق) ولا تُعمَّم على المختصين ذوي الرسوم المختلفة. وقبل تأكيد أي حجز، تطّلع على المختص المختار، وعدد الجلسات، ومدتها، وإجمالي الباقة بالريال، والشروط المطبقة.",
                )}
              </p>
            </div>
          </div>
          {/* Standing Level Switcher for Tiered Packages */}
          <div className="mt-8 mb-6 flex flex-col gap-3">
            <p className="text-[11px] tracking-[0.18em] uppercase font-semibold m-0" style={{ fontFamily: fontBody, color: "#1A2B1C" }}>
              {t("Select Professional Standing Tier to View Package Structure:", "اختر المستوى المهني لعرض هيكل الباقات:")}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {STANDING_TIERS.map((tier) => {
                const isSelected = tier.id === selectedStanding;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedStanding(tier.id)}
                    className="px-5 py-2.5 text-xs tracking-[0.12em] uppercase font-semibold cursor-pointer transition-colors"
                    style={{
                      fontFamily: fontBody,
                      background: isSelected ? "#1A2B1C" : "#FFFFFF",
                      color: isSelected ? "#C9A84C" : "#1A2B1C",
                      border: isSelected ? "1px solid #1A2B1C" : "1px solid #C8BFB0",
                    }}
                  >
                    {t(tier.tabEn, tier.tabAr)}
                  </button>
                );
              })}
            </div>
            <p className="text-xs m-0" style={{ fontFamily: fontBody, color: "#2E4A32", lineHeight: 1.7 }}>
              <strong>{t(activeTier.levelEn, activeTier.levelAr)}:</strong> {t(activeTier.noteEn, activeTier.noteAr)}
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeTier.packages.map((pkg) => (
              <div
                key={pkg.tier}
                className="flex flex-col p-8"
                style={{
                  background: pkg.highlight ? "#1A2B1C" : "#FFFFFF",
                  border: pkg.highlight ? "none" : "1px solid #E0D9CE",
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span
                    className="text-xs tracking-[0.2em] uppercase px-3 py-1 font-medium"
                    style={{
                      fontFamily: fontBody,
                      background: pkg.highlight ? "rgba(201,168,76,0.2)" : "#E6EFE5",
                      color: pkg.highlight ? "#F0D58A" : "#1B4221",
                    }}
                  >
                    {t(pkg.tier, pkg.tierAr)}
                  </span>
                  <span className="text-xs font-medium text-end" style={{ fontFamily: fontBody, color: pkg.highlight ? "#D4E7CF" : "#2E4A32" }}>
                    {t(pkg.sessions, pkg.sessionsAr)}
                  </span>
                </div>
                {pkg.price ? (
                  <>
                    <p className="text-3xl font-light" style={{ fontFamily: fontHead, color: pkg.highlight ? "#F7F4EE" : "#1A2B1C" }}>
                      QAR {(pkg.price / 100).toLocaleString("en-QA")}
                    </p>
                    <p className="text-xs mt-1 mb-4 font-medium" style={{ fontFamily: fontBody, color: pkg.highlight ? "#D4E7CF" : "#244528" }}>
                      {toUSDIndicative(pkg.price, isAr)}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-2xl font-light" style={{ fontFamily: fontHead, color: pkg.highlight ? "#F7F4EE" : "#1A2B1C" }}>
                      {t(pkg.bandEn, pkg.bandAr)}
                    </p>
                    <p className="text-xs mt-1 mb-4 font-medium" style={{ fontFamily: fontBody, color: pkg.highlight ? "#F0D58A" : "#244528" }}>
                      {t(pkg.subEn, pkg.subAr)}
                    </p>
                  </>
                )}
                <p className="text-xs mb-5" style={{ fontFamily: fontBody, color: pkg.highlight ? "#D4E7CF" : "#2E4A32", lineHeight: 1.65 }}>
                  {t(pkg.descEn, pkg.descAr)}
                </p>
                <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                  {pkg.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span style={{ color: pkg.highlight ? "#C9A84C" : "#244528", fontWeight: "bold" }}>—</span>
                      <span className="text-xs" style={{ fontFamily: fontBody, color: pkg.highlight ? "#F0F5EE" : "#1B3320", lineHeight: 1.6 }}>
                        {t(f.en, f.ar)}
                      </span>
                    </li>
                  ))}
                </ul>
                {pkg.price ? (
                  <button
                    type="button"
                    onClick={() => {
                      const amountQar = pkg.price / 100;
                      openAssessmentCheckout({
                        skuId: pkg.skuId,
                        title: `${pkg.tier} Advisory Package (${pkg.sessions})`,
                        titleEn: `${pkg.tier} Advisory Package (${pkg.sessions})`,
                        titleAr: `باقة ${pkg.tierAr} (${pkg.sessionsAr})`,
                        name: `${pkg.tier} Advisory Package (${pkg.sessions})`,
                        nameEn: `${pkg.tier} Advisory Package (${pkg.sessions})`,
                        nameAr: `باقة ${pkg.tierAr} (${pkg.sessionsAr})`,
                        subtitleEn: "QAR 1,450 Signature benchmark profile · Includes 90-min Awakened Needs Assessment + 60-min coaching sessions",
                        subtitleAr: "ملف مختص النخبة المرجعي (١٬٤٥٠ ر.ق/جلسة) · يشمل تقييم الاحتياجات (٩٠ دقيقة) وجلسات ٦٠ دقيقة",
                        priceQAR: `QAR ${amountQar.toLocaleString("en-QA")}`,
                        priceUSD: toUSDIndicative(pkg.price, isAr),
                        priceQar: amountQar,
                        amountQar,
                        price: pkg.price,
                      });
                    }}
                    className="w-full py-3.5 text-xs tracking-[0.14em] uppercase font-semibold border-none cursor-pointer"
                    style={{
                      fontFamily: fontBody,
                      background: pkg.highlight ? "#C9A84C" : "#141F15",
                      color: pkg.highlight ? "#141F15" : "#FFFFFF",
                    }}
                  >
                    {t("Select Package", "اختر الباقة")}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      openAssessmentCheckout({
                        skuId: PRIMARY_SESSION_SKU,
                        title: "Coaching Needs Assessment & Matching (90 min)",
                        titleEn: "Coaching Needs Assessment & Matching (90 min)",
                        titleAr: "جلسة تقييم احتياجات التوجيه والمواءمة (٩٠ دقيقة)",
                        name: "Coaching Needs Assessment & Matching (90 min)",
                        nameEn: "Coaching Needs Assessment & Matching (90 min)",
                        nameAr: "جلسة تقييم احتياجات التوجيه والمواءمة (٩٠ دقيقة)",
                        subtitleEn: `Assessment for ${pkg.tier} (${pkg.bandEn})`,
                        subtitleAr: `تقييم لباقة ${pkg.tierAr} (${pkg.bandAr})`,
                        priceQAR: "QAR 1,250",
                        priceUSD: toUSDIndicative(125000, isAr),
                        priceQar: 1250,
                        amountQar: 1250,
                        price: 125000,
                      })
                    }
                    className="w-full py-3.5 text-xs tracking-[0.14em] uppercase font-semibold border-none cursor-pointer"
                    style={{
                      fontFamily: fontBody,
                      background: pkg.highlight ? "#C9A84C" : "#141F15",
                      color: pkg.highlight ? "#141F15" : "#FFFFFF",
                    }}
                  >
                    {t("Start with Assessment (QAR 1,250)", "ابدأ بجلسة التقييم (١٬٢٥٠ ر.ق)")}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: CURATED RETREATS & EXPERIENCES (ENQUIRE ONLY + CLEAR REFUND TERMS) */}
      <section id="retreats" style={{ background: "#F5F1EA", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 pt-20 pb-12">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: fontBody, color: "#9E7E2E" }}>
            {t("Service 03 · Enquire First", "الخدمة ٠٣ · بالاستفسار أولاً")}
          </p>
          <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.8rem, 3.5vw, 3rem)", color: "#1A2B1C", fontWeight: 400, marginBottom: 10 }}>
            {t("Curated Retreats & Experiences", "رحلات العافية والتجارب المختارة")}
          </h2>
          <p className="text-sm max-w-2xl" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t(
              "Coordinated with partner venues and meal-prep/catering partners. Retreats are currently enquiry-only until availability is confirmed.",
              "بالتنسيق مع المواقع الشريكة وشركات تجهيز الوجبات الصحية. الرحلات متاحة حالياً للاستفسار فقط حتى تأكيد التوافر.",
            )}
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-8 pb-10 flex flex-col gap-6">
          {retreats.map((retreat) => (
            <div
              key={retreat.number}
              id={`retreat-${retreat.number}`}
              className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8"
              style={{
                background: retreat.dark ? "#1A2B1C" : "#FFFFFF",
                border: retreat.dark ? "none" : "1px solid #E0D9CE",
              }}
            >
              <div className="md:col-span-2">
                <span
                  className="text-xs tracking-[0.15em] uppercase px-3 py-1 font-semibold inline-block mb-4"
                  style={{
                    fontFamily: fontBody,
                    background: retreat.dark ? "rgba(201,168,76,0.2)" : "#E6EFE5",
                    color: retreat.dark ? "#F0D58A" : "#18381D",
                  }}
                >
                  {retreat.number} · {t(retreat.tagEn, retreat.tagAr)}
                </span>
                <h3 className="text-2xl mb-4" style={{ fontFamily: fontHead, color: retreat.dark ? "#F7F4EE" : "#1A2B1C" }}>
                  {t(retreat.en, retreat.ar)}
                </h3>
                <ul className="flex flex-col gap-2">
                  {retreat.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs" style={{ fontFamily: fontBody, color: retreat.dark ? "#F0F5EE" : "#1B3320" }}>
                      <span style={{ color: "#C9A84C" }}>—</span>
                      <span>{t(f.en, f.ar)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  {retreat.price ? (
                    <>
                      <p className="text-2xl font-light" style={{ fontFamily: fontHead, color: retreat.dark ? "#F7F4EE" : "#1A2B1C" }}>
                        {t("From ", "ابتداءً من ")}QAR {(retreat.price / 100).toLocaleString()}
                      </p>
                      <p className="text-xs mt-1 mb-2" style={{ fontFamily: fontBody, color: retreat.dark ? "#D4E7CF" : "#244528" }}>
                        {toUSDIndicative(retreat.price, isAr)}
                      </p>
                    </>
                  ) : (
                    <p className="text-lg font-medium mb-2" style={{ fontFamily: fontHead, color: retreat.dark ? "#F7F4EE" : "#1A2B1C" }}>
                      {retreat.number === "03" ? t("Custom Proposal", "عرض سعر مخصص") : t("Custom Quote · Enquire Only", "عرض سعر مخصص · بالاستفسار فقط")}
                    </p>
                  )}
                  <p className="text-xs mb-6" style={{ fontFamily: fontBody, color: retreat.dark ? "#D4E7CF" : "#2E4A32" }}>
                    {t(retreat.priceNoteEn, retreat.priceNoteAr)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEnquiryModal({ en: retreat.en, ar: retreat.ar })}
                  className="w-full py-3.5 text-xs tracking-[0.14em] uppercase font-semibold border-none cursor-pointer"
                  style={{
                    fontFamily: fontBody,
                    background: retreat.dark ? "#C9A84C" : "#141F15",
                    color: retreat.dark ? "#141F15" : "#FFFFFF",
                  }}
                >
                  {t("Enquire", "استفسر")}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* REWRITTEN CLEAR REFUND & CANCELLATION BLOCK */}
        <div className="max-w-4xl mx-auto px-8 pb-20 pt-8">
          <div className="pt-8" style={{ borderTop: "1px solid #D6CFC4" }}>
            <p className="text-xs tracking-[0.26em] uppercase mb-2 font-semibold" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
              {t("Cancellation & Refund Terms", "شروط الإلغاء والاسترداد")}
            </p>
            <h3 className="mb-6" style={{ fontFamily: fontHead, fontSize: "1.6rem", color: "#1A2B1C" }}>
              {t("Clear Terms for Sessions, Private & Corporate Retreats", "شروط واضحة للجلسات والرحلات الخاصة والمؤسسية")}
            </h3>
            <div className="flex flex-col gap-4">
              <div className="p-6" style={{ background: "#FAF7F2", borderInlineStart: "2px solid #2E4A32" }}>
                <p className="text-xs tracking-[0.18em] uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                  {t("Advisory Sessions & Packages", "الجلسات الاستشارية والباقات")}
                </p>
                <p className="text-sm leading-relaxed m-0" style={{ fontFamily: fontBody, color: "#1D3320" }}>
                  {t(
                    "Reschedule or cancel at least 24 hours before for a free reschedule or full refund. Cancellations between 4–24 hours receive a 50% refund; under 4 hours or no-show is non-refundable. Once the 90-minute assessment has taken place, it is non-refundable (one complimentary re-match is offered if needed). Packages are valid for 4 months; within 14 days if unused you receive a full refund, or after the first session unused sessions may be refunded pro-rata minus delivered sessions at the standard single-session rate (expired sessions after 4 months are non-refundable).",
                    "يمكن إعادة الجدولة مجاناً أو استرداد كامل المبلغ قبل الموعد بـ 24 ساعة على الأقل. الإلغاء بين 4 و24 ساعة يسترد 50%، وأقل من 4 ساعات أو عدم الحضور غير مسترد. بعد انعقاد جلسة التقييم (90 دقيقة) لا يُسترد رسمها (مع إعادة مواءمة واحدة مجانية عند الحاجة). الباقات صالحة لمدة 4 أشهر؛ وخلال 14 يوماً دون استخدام يُسترد المبلغ كاملاً، أو بعد الجلسة الأولى تُسترد الجلسات المتبقية بخصم الجلسات المنفذة بالسعر الفردي (الجلسات المنتهية بعد ٤ أشهر غير مستردة).",
                  )}
                </p>
              </div>
              <div className="p-6" style={{ background: "#FAF7F2", borderInlineStart: "2px solid #2E4A32" }}>
                <p className="text-xs tracking-[0.18em] uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                  {t("Private & Group Retreats", "رحلات العافية الخاصة والجماعية")}
                </p>
                <p className="text-sm leading-relaxed m-0" style={{ fontFamily: fontBody, color: "#1D3320" }}>
                  {t(
                    "Before booking, Awakened discloses total QAR price, deposit amount (20% planning deposit covering retreat curation, partner coordination and reservation administration), refund eligibility, cancellation deadlines, payment recipient (Awakened vs. external venue partner), and any third-party non-recoverable expenses. More than 60 days before start: the refundable amount is the amount paid, less the disclosed 20% non-refundable planning deposit and any specifically disclosed non-recoverable third-party costs, subject to the applicable cancellation period and terms. Between 30–60 days before start: 50% refund. Fewer than 30 days or no-show: non-refundable; you may transfer your place to another attendee with 7 days' written notice. Refunds for sums paid to Awakened are processed via the original payment method.",
                    "قبل تأكيد الحجز، تفصح أوايكند عن السعر الإجمالي بالريال القطري، وقيمة العربون التخطيطي (20% لتغطية الإعداد والتنسيق الإداري وحجوزات الشركاء)، وأهلية الاسترداد، ومهل الإلغاء، والجهة المستلمة للدفع، وأي تكاليف غير مستردة لأطراف ثالثة. أكثر من 60 يوماً قبل البدء: المبلغ القابل للاسترداد هو المبلغ المدفوع مخصوماً منه عربون التخطيط غير المسترد البالغ 20% وأي تكاليف غير مستردة لأطراف ثالثة مُفصح عنها تحديداً، وذلك وفقاً لفترة الإلغاء وشروطه المطبقة. بين 30 و60 يوماً: استرداد 50%. أقل من 30 يوماً أو عدم الحضور: غير مسترد، مع إمكانية نقل المقعد لشخص آخر بإشعار كتابي قبل 7 أيام. تُعالج المبالغ المدفوعة لأوايكند عبر وسيلة الدفع الأصلية.",
                  )}
                </p>
              </div>
              <div className="p-6" style={{ background: "#FAF7F2", borderInlineStart: "2px solid #2E4A32" }}>
                <p className="text-xs tracking-[0.18em] uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                  {t("Corporate Programmes & Retreats", "البرامج والرحلات المؤسسية")}
                </p>
                <p className="text-sm leading-relaxed m-0" style={{ fontFamily: fontBody, color: "#1D3320" }}>
                  {t(
                    "Corporate workshops and corporate retreats follow the signed Corporate Agreement / Statement of Work (SOW), which governs deposit allocation, 30-day rescheduling notice, and third-party commitments. Only where the executed SOW is silent do the general Refund Policy schedules apply.",
                    "تخضع البرامج والرحلات المؤسسية للاتفاقية المكتوبة / وثيقة نطاق العمل (SOW) الموقعة، التي تحدد أحكام العربون وإشعار إعادة الجدولة (30 يوماً) والتزامات الأطراف الثالثة. ولا تُطبق الجداول العامة في سياسة الاسترداد إلا إذا خلت وثيقة نطاق العمل من نص خاص.",
                  )}{" "}
                  <Link to="/refund-policy" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                    {t("Read full Refund Policy →", "عرض سياسة الاسترداد الكاملة ←")}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CheckoutModal
        isOpen={!!checkoutItem}
        onClose={() => {
          setCheckoutItem(null);
          setCheckoutError("");
        }}
        item={checkoutItem}
        onProceed={handleProceed}
        loading={checkoutLoading}
        error={checkoutError}
      />

      <AnimatePresence>
        {enquiryModal && (
          <RetreatEnquiryModal
            retreatEn={enquiryModal.en}
            retreatAr={enquiryModal.ar}
            onClose={() => setEnquiryModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
