export const book = {
  hero: {
    eyebrow: {
      en: "Pricing & Booking",
      ar: "الأسعار والحجز",
    },
    heading: {
      en: "Book & Enquire",
      ar: "الحجز والاستفسار",
    },
    anchors: [
      { id: "matching", en: "Coaching Needs & Matching", ar: "تقييم الاحتياجات والمواءمة" },
      { id: "sessions", en: "Advisory Sessions", ar: "الجلسات الاستشارية" },
      { id: "corporate", en: "Corporate Wellness", ar: "العافية المؤسسية" },
      { id: "retreats", en: "Curated Retreats", ar: "رحلات العافية المختارة" },
      { id: "events", en: "Events", ar: "الفعاليات" },
      { id: "membership", en: "Community Membership", ar: "عضوية المجتمع" },
    ],
  },
  discovery: {
    eyebrow: {
      en: "Step 02 · Paid 90-Minute Session",
      ar: "الخطوة ٠٢ · جلسة مدفوعة (٩٠ دقيقة)",
    },
    heading: {
      en: "Coaching Needs Assessment & Advisor Matching",
      ar: "تقييم احتياجات التوجيه والمواءمة مع المستشار",
    },
    body: {
      en: "Your paid assessment is a dedicated 90-minute one-on-one session (QAR 1,747 / ~$480 USD indicative) led by Awakened's matching team. Included: structured intake review, 90-minute priorities evaluation, written needs summary, and a scored Top-3 independent advisor shortlist. If you later enrol in the Core or Immersive package, the QAR 1,747 assessment fee is credited in full toward that package (see Booking & Refund Policy for Starter package structure). Free reschedule or full refund with 24h+ notice; non-refundable once delivered, with one complimentary re-match if needed.",
      ar: "جلسة التقييم المدفوعة هي لقاء فردي مخصص لمدة 90 دقيقة (١٬٧٤٧ ر.ق / ~$480 دولار تقديري) مع فريق المواءمة في أوايكند. تشمل: مراجعة الاستمارة، وتقييم الأولويات، وملخصاً مكتوباً، وقائمة بأفضل 3 مستشارين مستقلين. عند الاشتراك لاحقاً في الباقة الأساسية (Core) أو المكثفة (Immersive)، يُحتسب رسم التقييم كاملاً كرصيد مخصوم. تتوفر إعادة الجدولة أو الاسترداد قبل 24 ساعة على الأقل (غير مستردة بعد التنفيذ مع إعادة مواءمة واحدة مجانية عند الحاجة).",
    },
    note: {
      en: "Paid 1:1 session · 90 minutes · Virtual worldwide or in person in Doha. Not ready to book? Start with a free 15-minute discovery call (informational only).",
      ar: "جلسة فردية مدفوعة · 90 دقيقة · عبر الإنترنت حول العالم أو حضورياً في الدوحة. غير مستعد للحجز بعد؟ ابدأ بمكالمة استكشافية مجانية لمدة 15 دقيقة (تعريفية فقط).",
    },
    cta: {
      en: "Book Assessment Session (QAR 1,747)",
      ar: "احجز جلسة التقييم (١٬٧٤٧ ر.ق)",
    },
    emailNote: {
      en: "Every client receives a personalised coded email address. Questions? Contact info@gotawakened.com",
      ar: "يحصل كل عميل على عنوان بريد إلكتروني شخصي مرمّز. للاستفسار: info@gotawakened.com",
    },
  },
  membership: {
    eyebrow: {
      en: "Section 05",
      ar: "القسم ٠٥",
    },
    heading: {
      en: "Community Membership",
      ar: "عضوية المجتمع",
    },
    body: {
      en: "Join the Awakened community for curated events, workshops, book club gatherings and library access throughout the year.",
      ar: "انضم إلى مجتمع أوايكند للوصول إلى الفعاليات المختارة وورش العمل ونادي الكتاب والمكتبة الرقمية على مدار العام.",
    },
    footnote: {
      en: "All memberships are annual. All prices and payments are denominated in Qatari Riyals (QAR). Any USD amount displayed is an indicative conversion for convenience only. The applicable QAR price is the contractual amount payable.",
      ar: "جميع العضويات سنوية. تُحدَّد جميع الأسعار والمدفوعات بالريال القطري (QAR). وأي مبلغ يُعرض بالدولار الأمريكي هو تحويل تقديري لأغراض التيسير فقط، ويكون السعر بالريال القطري هو المبلغ التعاقدي المستحق للدفع.",
    },
    tiers: [
      {
        id: "essential",
        tier: { en: "Essential", ar: "الأساسية" },
        name: { en: "Community Access", ar: "الوصول إلى المجتمع" },
        desc: {
          en: "Access to community events and workshops at member pricing, plus our digital library.",
          ar: "الوصول إلى فعاليات المجتمع وورش العمل بأسعار الأعضاء، بالإضافة إلى المكتبة الرقمية.",
        },
        features: [
          { en: "Priority notice for community events", ar: "إشعارات مبكرة لفعاليات المجتمع", id: "mem-e-1" },
          { en: "Member pricing on workshops & masterclasses", ar: "أسعار الأعضاء على ورش العمل", id: "mem-e-2" },
          { en: "Monthly community newsletter", ar: "النشرة الشهرية للمجتمع", id: "mem-e-3" },
          { en: "Access to the Awakened digital library", ar: "الوصول إلى المكتبة الرقمية", id: "mem-e-4" },
        ],
        priceLabel: { en: "Annual membership", ar: "العضوية السنوية" },
        priceQAR: "QAR 2,400",
        priceUSD: "~$660 USD (indicative)",
        cta: { en: "Apply for Membership", ar: "التقدم للعضوية" },
        highlight: false,
      },
      {
        id: "immersive",
        tier: { en: "Immersive", ar: "المكثفة" },
        name: { en: "Full Community", ar: "المجتمع الكامل" },
        badge: { en: "Most Popular", ar: "الأكثر طلباً" },
        desc: {
          en: "Full access to events and quarterly gatherings, plus one Coaching Needs Assessment & Matching session (QAR 1,747 value).",
          ar: "وصول كامل إلى الفعاليات والتجمعات الربع سنوية، بالإضافة إلى جلسة تقييم الاحتياجات والمواءمة (بقيمة ١٬٧٤٧ ر.ق).",
        },
        features: [
          { en: "Everything in Essential", ar: "كل ما في العضوية الأساسية", id: "mem-i-1" },
          { en: "Quarterly member gatherings", ar: "تجمعات ربع سنوية للأعضاء", id: "mem-i-2" },
          { en: "One 90-minute assessment & matching session (QAR 1,747 value)", ar: "جلسة تقييم ومواءمة لمدة 90 دقيقة (بقيمة ١٬٧٤٧ ر.ق)", id: "mem-i-3" },
          { en: "Mid-year personal wellbeing check-in", ar: "متابعة شخصية منتصف العام", id: "mem-i-4" },
          { en: "Early notice for curated retreats", ar: "أولوية الإشعار بالرحلات المختارة", id: "mem-i-5" },
        ],
        priceLabel: { en: "Annual membership", ar: "العضوية السنوية" },
        priceQAR: "QAR 5,500",
        priceUSD: "~$1,511 USD (indicative)",
        cta: { en: "Apply for Membership", ar: "التقدم للعضوية" },
        highlight: true,
      },
      {
        id: "founding",
        tier: { en: "Founding", ar: "التأسيسية" },
        name: { en: "Founding Member", ar: "العضو المؤسس" },
        desc: {
          en: "Annual founding circle membership including quarterly gatherings and two advisory sessions per year.",
          ar: "عضوية الدائرة التأسيسية السنوية وتشمل اللقاءات الربع سنوية وجلستين استشاريتين سنوياً.",
        },
        features: [
          { en: "Everything in Immersive", ar: "كل ما في العضوية المكثفة", id: "mem-f-1" },
          { en: "Founding member rate protection", ar: "تثبيت أسعار العضو المؤسس", id: "mem-f-2" },
          { en: "Quarterly founding circle gatherings", ar: "لقاءات ربع سنوية للدائرة التأسيسية", id: "mem-f-3" },
          { en: "Two advisory sessions per year", ar: "جلستان استشاريتان سنوياً", id: "mem-f-4" },
          { en: "Optional acknowledgement in Awakened publications", ar: "تقدير اختياري في إصدارات أوايكند", id: "mem-f-5" },
        ],
        priceLabel: { en: "Annual membership · Limited to 20", ar: "العضوية السنوية · محدودة بـ ٢٠" },
        priceQAR: "QAR 9,800",
        priceUSD: "~$2,692 USD (indicative)",
        cta: { en: "Enquire About Founding", ar: "الاستفسار عن التأسيسية" },
        highlight: false,
      },
    ],
  },
};
