import { AnimatePresence, motion, useInView } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { Link } from "react-router";
import { Seo } from "../components/Seo";
import { MEDICAL_DISCLAIMER } from "../content/shared";
import { submitLead } from "../lib/analytics";
import { useLanguage } from "../i18n/LanguageContext";
import { LeafSilhouette } from "../components/LeafSilhouette";
import { PhoneInputWithCountry } from "../components/PhoneInputWithCountry";

function Reveal({ children, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SageLine({ className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { lang } = useLanguage();
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        className="h-px bg-[#6B9970]"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ transformOrigin: lang === "ar" ? "right" : "left" }}
      />
    </div>
  );
}

function BiLabel({ en, ar }) {
  const { t, lang } = useLanguage();
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <p
        className="text-xs tracking-[0.3em] uppercase"
        style={{
          fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans)",
          color: "#4A7A50",
          letterSpacing: lang === "ar" ? 0 : void 0,
        }}
      >
        {t(en, ar)}
      </p>
    </div>
  );
}

const RETREAT_LISTINGS = [
  {
    number: "01",
    en: "Private Curated Retreat",
    ar: "رحلة عافية خاصة ومختارة",
    destinationEn: "Qatar & Select International Partner Destinations",
    destinationAr: "قطر ووجهات شريكة مختارة دولياً",
    durationEn: "Custom (typically 2–7 nights)",
    durationAr: "مخصصة (عادةً من ٢ إلى ٧ ليالٍ)",
    groupSizeEn: "1–4 private guests",
    groupSizeAr: "١–٤ ضيوف (خاصة)",
    inclusionsEn: "Bespoke itinerary, personal consultancy sessions, guided movement/rest practices, and coordination support.",
    inclusionsAr: "برنامج مخصص بالكامل، وجلسات استشارة شخصية، وممارسات حركة وراحة موجَّهة، وتنسيق متكامل.",
    optionalEn: "Private airport transfers, additional specialist 1:1 sessions, custom meal subscription options.",
    optionalAr: "تنقلات خاصة، وجلسات فردية إضافية، وخيارات اشتراكات الوجبات المخصصة.",
    accommodationEn: "Accommodation arrangements and payments are made directly with the selected accommodation provider, unless an alternative arrangement is expressly confirmed and legally authorised.",
    accommodationAr: "تُجرى ترتيبات وسداد الإقامة الفندقية مباشرة مع مزود الإقامة المختار، ما لم يُؤكَّد ترتيب بديل صراحةً وبشكل مرخَّص قانونياً.",
    foodEn: "Partner hotel dining or healthy meal-prep and catering arranged through vetted external catering companies.",
    foodAr: "ضيافة الفندق الشريك أو خيارات وجبات صحية عبر شركات تجهيز الوجبات والتموين الشريكة.",
    pricingEn: "Quotation issued after dates & preferences review — QAR is the contractual currency. Awakened fees and third-party/accommodation charges are itemised separately.",
    pricingAr: "يُصدر عرض السعر بالريال القطري بعد مراجعة التواريخ والتفضيلات، مع فصل أتعاب أوايكند عن رسوم الإقامة والأطراف الثالثة.",
    recipientEn: "Awakened programme & coordination fees are paid to Awakened for Consultations and Reservations W.L.L.; hotel accommodation and third-party hospitality charges are paid directly to the relevant accommodation provider.",
    recipientAr: "تُدفع أتعاب التنسيق والبرنامج إلى شركة أوايكند للاستشارات والحجوزات ذ.م.م؛ بينما تُدفع الإقامة الفندقية مباشرة إلى مزود الإقامة المعني.",
    cancellationEn:
      ">60 days: refundable Awakened programme fees less specifically disclosed non-recoverable third-party costs (any proposed 20% planning deposit allocation disclosed upfront remains subject to Qatar legal review) · 30–60 days: 50% refund of Awakened fees · <30 days / no-show: non-refundable (transferable with 7 days' notice). Direct hotel payments follow the hotel provider's own cancellation terms.",
    cancellationAr:
      "أكثر من 60 يوماً: تُسترد رسوم برنامج أوايكند مخصوماً منها التكاليف غير المستردة لأطراف ثالثة المُفصح عنها تحديداً (ويخضع أي تخصيص مقترح لعربون تخطيط 20% للمراجعة القانونية في قطر) · 30–60 يوماً: استرداد 50% من رسوم أوايكند · أقل من 30 يوماً: غير مسترد (قابل للنقل بإشعار 7 أيام). وتخضع دفعات الفندق المباشرة لشروط الفندق.",
    refundEn: "For sums paid to Awakened, eligible refunds are processed by Awakened within 5–14 business days to the original payment method; direct partner payments follow that partner's disclosed refund terms.",
    refundAr: "للمبالغ المدفوعة لأوايكند، يُعالج الاسترداد المستحق عبر أوايكند خلال 5–14 يوم عمل إلى وسيلة الدفع الأصلية؛ وتخضع المدفوعات المباشرة للشركاء لشروط الشريك المُفصح عنها.",
    partnerRespEn: "Partner venues & independent facilitators deliver accommodation, catering, site safety and on-site hospitality.",
    partnerRespAr: "يتولى الشركاء والميسّرون المستقلون توفير الإقامة والضيافة وسلامة الموقع والخدمات الميدانية.",
    awakenedRespEn: "Awakened coordinates discovery, matching, itinerary alignment, communications and pre-retreat client support.",
    awakenedRespAr: "تتولى أوايكند الاستكشاف والمواءمة وتنسيق البرنامج والتواصل والمتابعة قبل الرحلة.",
    availabilityEn: "Enquire to confirm dates & partner venue availability",
    availabilityAr: "استفسر لتأكيد التواريخ وتوافر الموقع الشريك",
  },
  {
    number: "02",
    en: "Small-Group Curated Retreat",
    ar: "رحلة عافية جماعية محدودة العدد",
    destinationEn: "Qatar (Partner Venues) & Regional Destinations",
    destinationAr: "قطر (مواقع شريكة) ووجهات إقليمية",
    durationEn: "2–3 days",
    durationAr: "٢–٣ أيام",
    groupSizeEn: "8–12 participants max",
    groupSizeAr: "٨–١٢ مشاركاً بحد أقصى",
    inclusionsEn: "Facilitated group workshops, personal consultancy sessions, mindful movement, and guided reflection.",
    inclusionsAr: "ورش عمل جماعية ميسّرة، وجلسات استشارة شخصية، وحركة واعية، وجلسات تأمل موجَّهة.",
    optionalEn: "Overnight room upgrade, extra 1:1 follow-up coaching, partner post-retreat meal-prep plan.",
    optionalAr: "ترقية الغرفة، جلسات متابعة فردية إضافية، وخطة وجبات صحية شريكة بعد الرحلة.",
    accommodationEn: "Accommodation arrangements and payments are made directly with the relevant hotel or accommodation provider (group rate guidance provided after enquiry), unless an alternative arrangement is expressly confirmed and legally authorised.",
    accommodationAr: "تُجرى ترتيبات وسداد الإقامة الفندقية مباشرة مع الفندق أو مزود الإقامة المعني (مع تزويد المشاركين بإرشادات الحجز بعد الاستفسار)، ما لم يُؤكَّد ترتيب بديل صراحةً وبشكل مرخَّص قانونياً.",
    foodEn: "Curated group dining and dietary options coordinated with partner venue kitchens & catering providers.",
    foodAr: "وجبات جماعية متوازنة وخيارات غذائية منسّقة مع مطابخ المواقع الشريكة وشركات التموين.",
    pricingEn: "Per-person QAR programme rate confirmed once cohort dates open (accommodation settled separately with the provider).",
    pricingAr: "سعر البرنامج بالريال القطري للشخص يُؤكَّد عند فتح التسجيل (وتُسدد الإقامة بشكل منفصل ومباشر للمزود).",
    recipientEn: "Programme & facilitation fees are paid to Awakened for Consultations and Reservations W.L.L. via SkipCash or bank transfer; hotel accommodation is paid directly to the accommodation provider.",
    recipientAr: "تُدفع رسوم البرنامج والتيسير إلى شركة أوايكند للاستشارات والحجوزات ذ.م.م عبر سكيب كاش أو التحويل البنكي؛ وتُدفع الإقامة الفندقية مباشرة لمزود الإقامة.",
    cancellationEn:
      ">60 days: refundable Awakened programme fees less specifically disclosed non-recoverable third-party costs (any proposed 20% planning deposit allocation disclosed upfront remains subject to Qatar legal review) · 30–60 days: 50% refund of Awakened fees · <30 days / no-show: non-refundable (transferable with 7 days' notice). Direct hotel payments follow that hotel provider's refund policy.",
    cancellationAr:
      "أكثر من 60 يوماً: تُسترد رسوم برنامج أوايكند مخصوماً منها التكاليف غير المستردة لأطراف ثالثة المُفصح عنها تحديداً (ويخضع أي تخصيص لعربون تخطيط 20% للمراجعة القانونية في قطر) · 30–60 يوماً: استرداد 50% من رسوم أوايكند · أقل من 30 يوماً: غير مسترد (قابل للنقل بإشعار 7 أيام). وتخضع دفعات الفندق المباشرة لسياسة الفندق.",
    refundEn: "Full refund or date transfer if Awakened reschedules/cancels; standard refund processing by Awakened within 5–14 business days.",
    refundAr: "استرداد كامل أو نقل للموعد الجديد إذا ألغت أوايكند؛ معالجة الاسترداد عبر أوايكند خلال 5–14 يوم عمل.",
    partnerRespEn: "Partner venue operates facilities, hospitality, food safety & lodging; independent facilitators lead workshops.",
    partnerRespAr: "يدير الموقع الشريك المرافق والإقامة وسلامة الغذاء؛ ويقود الميسّرون المستقلون الورش.",
    awakenedRespEn: "Awakened curates group cohorts, coordinates facilitators, manages pre-retreat intake & communicates terms.",
    awakenedRespAr: "تتولى أوايكند تشكيل المجموعة وتنسيق الميسّرين وإدارة الاستقبال وتوضيح الشروط.",
    availabilityEn: "Stillness in Motion (22–23 Jan 2027) — Enquire for availability",
    availabilityAr: "السكون في الحركة (٢٢–٢٣ يناير ٢٠٢٧) — استفسر عن التوافر",
  },
  {
    number: "03",
    en: "Corporate Off-Site Retreat",
    ar: "رحلة عافية مؤسسية خارج المقر",
    destinationEn: "Qatar & International Partner Venues",
    destinationAr: "قطر ومواقع شريكة دولياً",
    durationEn: "Half-day to multi-day (scoped by proposal)",
    durationAr: "من نصف يوم إلى عدة أيام (وفق عرض العمل)",
    groupSizeEn: "Scoped per team / leadership cohort",
    groupSizeAr: "وفق حجم الفريق أو المجموعة القيادية",
    inclusionsEn: "Needs scoping, leadership/team wellbeing workshops, and optional 1:1 personal consultancy allocations.",
    inclusionsAr: "تحديد الاحتياجات، وورش عمل لرفاهية الفرق والقيادة، ومخصصات استشارة شخصية اختيارية.",
    optionalEn: "Executive 1:1 follow-up packages, partner nutrition workshops, and aggregated post-retreat feedback.",
    optionalAr: "باقات متابعة تنفيذية فردية، وورش تغذية شريكة، وتقرير تغذية راجعة مجمّع.",
    accommodationEn: "Corporate retreat quotations separate Awakened's coordination & facilitation fees from hotel accommodation and external venue charges; accommodation is booked and settled directly with the hotel provider unless expressly authorised otherwise.",
    accommodationAr: "تفصل عروض الرحلات المؤسسية أتعاب التنسيق من أوايكند عن رسوم الإقامة الفندقية والأطراف الثالثة، وتُسدد الإقامة مباشرة مع مزود الفندق ما لم يُصرَّح بغير ذلك كتابياً وقانونياً.",
    foodEn: "Healthy corporate menus & coffee-break catering arranged through external venue or meal-prep partners.",
    foodAr: "قوائم طعام صحية للشركات وضيافة منظمة عبر مطابخ المواقع أو شركات التموين الشريكة.",
    pricingEn: "Proposal-first — custom QAR quotation in your Corporate Proposal & Statement of Work (SOW), itemising Awakened fees separately from third-party/accommodation costs.",
    pricingAr: "عرض عمل أولاً — تسعير مخصص بالريال القطري في المقترح ووثيقة نطاق العمل مع فصل أتعاب أوايكند عن تكاليف الأطراف الثالثة والإقامة.",
    recipientEn: "Awakened coordination & facilitation fees paid to Awakened for Consultations & Reservations W.L.L. per signed Corporate SOW invoice; hotel accommodation and direct venue charges settled directly with the relevant provider.",
    recipientAr: "تُدفع أتعاب التنسيق والتيسير لشركة أوايكند للاستشارات والحجوزات ذ.م.م وفق وثيقة نطاق العمل الموقعة؛ وتُسدد الإقامة الفندقية مباشرة للمزود المعني.",
    cancellationEn: "Governed first by the signed Corporate SOW (30+ calendar days' written notice to reschedule; non-recoverable third-party costs apply). Where an SOW is silent, general Refund Policy B5 applies.",
    cancellationAr: "تخضع أولاً لوثيقة نطاق العمل الموقعة (إشعار كتابي قبل 30 يوماً لإعادة الجدولة؛ تُحتسب الالتزامات غير المستردة). وإذا خلت الوثيقة من نص خاص، تسري سياسة الاسترداد العامة ب5.",
    refundEn: "Reconciliation or credit handled by Awakened strictly per signed SOW (or Refund Policy if SOW is silent).",
    refundAr: "تتم التسوية أو الرصيد عبر أوايكند وفق وثيقة نطاق العمل الموقعة أو سياسة الاسترداد عند عدم النص.",
    partnerRespEn: "Independent venues & facilitators deliver site facilities, hospitality and on-site session delivery.",
    partnerRespAr: "تقدم المواقع الشريكة والميسّرون المستقلون المرافق والضيافة والتنفيذ الميداني.",
    awakenedRespEn: "Awakened leads scoping, specialist matching, end-to-end logistics coordination and aggregated reporting.",
    awakenedRespAr: "تتولى أوايكند تحديد النطاق ومواءمة المختصين وتنسيق اللوجستيات وإعداد التقرير المجمّع.",
    availabilityEn: "Enquire to request a scoped proposal",
    availabilityAr: "استفسر لطلب عرض عمل مؤسسي",
  },
];

const SCHEDULED_EXPERIENCES = [
  {
    en: "Stillness in Motion",
    ar: "السكون في الحركة",
    dateEn: "22–23 January 2027",
    dateAr: "٢٢–٢٣ يناير ٢٠٢٧",
    typeEn: "Weekend Retreat · Qatar",
    typeAr: "رحلة نهاية الأسبوع · قطر",
    priceQAR: "QAR 1,620",
    priceUSD: "~$445 USD (indicative)",
    spotsEn: "Max 8 participants · Enquire for availability",
    spotsAr: "حد أقصى ٨ مشاركين · استفسر عن التوافر",
  },
  {
    en: "Leadership & Longevity",
    ar: "القيادة والاستدامة الشخصية",
    dateEn: "February 2027",
    dateAr: "فبراير ٢٠٢٧",
    typeEn: "Half-Day Workshop · Doha",
    typeAr: "ورشة عمل · الدوحة",
    priceQAR: "QAR 855",
    priceUSD: "~$235 USD (indicative)",
    spotsEn: "Senior leaders · Enquire for seats",
    spotsAr: "للقادة التنفيذيين · استفسر عن المقاعد",
  },
  {
    en: "The Art of Rest",
    ar: "فن الراحة",
    dateEn: "March 2027",
    dateAr: "مارس ٢٠٢٧",
    typeEn: "Masterclass · Doha",
    typeAr: "ماستركلاس · الدوحة",
    priceQAR: "QAR 675",
    priceUSD: "~$185 USD (indicative)",
    spotsEn: "Small-group format · Enquire for availability",
    spotsAr: "مجموعة محدودة · استفسر عن التوافر",
  },
];

const RETREAT_BOOKING_STEPS = [
  { step: "01", en: "Assess", ar: "التقييم وفهم الاحتياج", descEn: "Share your purpose (individual, private group or corporate), preferred destination, dates, participant count, budget and dietary/accessibility needs — no payment upfront.", descAr: "شاركنا هدف الرحلة (فردية أو مجموعة خاصة أو مؤسسية) والوجهة والتواريخ والعدد والميزانية والاحتياجات الغذائية دون أي دفع مسبق." },
  { step: "02", en: "Match", ar: "المواءمة واختيار الشركاء", descEn: "Awakened identifies suitable retreat facilitators, wellness venues, hotel partners, catering teams and activity providers based on fit and verified capacity.", descAr: "تحدد أوايكند الميسّرين ومواقع العافية والشركاء الفندقيين وشركات التموين الأنسب وفق الملاءمة والطاقة الاستيعابية." },
  { step: "03", en: "Propose", ar: "تقديم العرض (الأوّلي / النهائي)", descEn: "Receive a Preliminary Concept Proposal where scoping is exploratory, or a Final Confirmed Itinerary & QAR Quotation detailing inclusions, exclusions, separate hotel settlement, disclosed deposit/refund terms, independent supplier roles and payment recipients.", descAr: "تستلم تصوراً أوّلياً عند استكشاف الخيارات، أو برنامجاً نهائياً معتمداً بالريال القطري يوضح المشمولات والمستثنيات وسداد الفندق المباشر وشروط العربون والإلغاء والجهات المستلمة قبل الالتزام." },
  { step: "04", en: "Coordinate & Execute", ar: "التنسيق والتنفيذ", descEn: "Confirm privacy and cancellation terms, execute permitted bookings (separating third-party hotel settlement where applicable), coordinate logistics and support on-site programme delivery by partners.", descAr: "تأكيد الموافقات والشروط، وإتمام الحجوزات المصرّح بها (مع فصل سداد الفندق مباشرة حيثما ينطبق)، وتنسيق اللوجستيات وتنفيذ الشركاء للبرنامج." },
  { step: "05", en: "Review & Follow Up", ar: "المراجعة والمتابعة", descEn: "Collect participant and organiser feedback, review itinerary and supplier performance, resolve any post-retreat items and plan future experiences.", descAr: "جمع تقييمات المشاركين والمنظمين، ومراجعة أداء الشركاء مقارنة بالبرنامج، وحسم أي متطلبات لاحقة، وتخطيط تجارب مستقبلية." },
];

function RetreatEnquiryModal({ retreat, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", dates: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { t, lang } = useLanguage();
  const fontBody = lang === "ar" ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = lang === "ar" ? "var(--font-arabic)" : "var(--font-heading)";
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (e.target.website?.value) {
      setSubmitted(true);
      return;
    }
    setSubmitting(true);
    try {
      const retreatTitle = retreat ? retreat.en || "Retreat" : "Retreat";
      const messageContent = [
        `Selected Retreat: ${retreatTitle}`,
        form.dates ? `Preferred dates: ${form.dates}` : null,
        form.message,
      ]
        .filter(Boolean)
        .join("\n\n");

      await submitLead({
        category: "retreat",
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        subject: `Retreat Enquiry: ${retreatTitle}`,
        message: messageContent,
        sourcePage: "/retreats",
        language: lang,
        extraFields: { preferred_dates: form.dates, retreat_type: retreatTitle },
      });
    } catch (err) {
      console.error("[Awakened] Retreat inquiry error:", err);
    }
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputStyle = {
    fontFamily: fontBody,
    background: "#FDFAF5",
    color: "#1A2B1C",
    border: "1px solid #C0B8A8",
    outline: "none",
    fontSize: "0.88rem",
    lineHeight: 1.6,
    width: "100%",
    padding: "0.75rem 0.9rem",
    direction: lang === "ar" ? "rtl" : "ltr",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(26,43,28,0.6)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative w-full max-w-lg overflow-y-auto"
        style={{ background: "#FAF7F2", maxHeight: "90vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-8 pt-8 pb-6" style={{ borderBottom: "1px solid #E0D9CE" }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.25em] uppercase mb-1" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                {t("Retreat Enquiry", "استفسار رحلة عافية")}
              </p>
              <h3 style={{ fontFamily: fontHead, fontSize: "1.4rem", color: "#1A2B1C", fontStyle: lang === "ar" ? "normal" : "italic" }}>
                {retreat ? t(retreat.en, retreat.ar) : t("Retreat & Experience Enquiry", "استفسار الرحلات والتجارب")}
              </h3>
            </div>
            <button onClick={onClose} aria-label="Close" style={{ color: "#4A7A50", background: "none", border: "none", cursor: "pointer", fontSize: "1.5rem" }}>
              ×
            </button>
          </div>
        </div>
        <div className="px-8 py-7">
          {submitted ? (
            <div className="py-6 text-center">
              <p style={{ fontFamily: fontHead, fontSize: "1.5rem", color: "#1A2B1C" }}>
                {t("Enquiry received", "تم استلام الاستفسار")}
              </p>
              <p className="mt-4 text-sm leading-relaxed" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                {t(
                  "Thank you. We will confirm partner venue availability, inclusions and exact pricing before any booking is finalised.",
                  "شكراً لكم. سنتحقق من توافر الموقع الشريك والتفاصيل والأسعار الدقيقة قبل تأكيد أي حجز.",
                )}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <input type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs tracking-[0.12em] uppercase block mb-1" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                    {t("Full Name *", "الاسم الكامل *")}
                  </label>
                  <input required value={form.name} onChange={set("name")} style={inputStyle} />
                </div>
                <div>
                  <label className="text-xs tracking-[0.12em] uppercase block mb-1" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                    {t("Email *", "البريد الإلكتروني *")}
                  </label>
                  <input type="email" required value={form.email} onChange={set("email")} style={inputStyle} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs tracking-[0.12em] uppercase block mb-1" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                    {t("Phone / WhatsApp", "الهاتف / واتساب")}
                  </label>
                  <PhoneInputWithCountry value={form.phone} onChange={(val) => set("phone")({ target: { value: val } })} variant="light" />
                </div>
                <div>
                  <label className="text-xs tracking-[0.12em] uppercase block mb-1" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                    {t("Preferred Dates", "التواريخ المفضلة")}
                  </label>
                  <input value={form.dates} onChange={set("dates")} placeholder={t("e.g. January 2027", "مثال: يناير ٢٠٢٧")} style={inputStyle} />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-[0.12em] uppercase block mb-1" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                  {t("Goals & Preferences", "الأهداف والتفضيلات")}
                </label>
                <textarea rows={3} value={form.message} onChange={set("message")} style={{ ...inputStyle, resize: "vertical" }} />
              </div>
              <div className="flex items-start gap-2.5">
                <input type="checkbox" id="retreat-enquiry-consent" required className="mt-1 cursor-pointer accent-[#4A7A50]" />
                <label htmlFor="retreat-enquiry-consent" className="text-xs leading-relaxed cursor-pointer" style={{ fontFamily: fontBody, color: "#3D5C42" }}>
                  {t("I have read and agree to the ", "أقر بموافقتي على ")}
                  <Link to="/privacy" target="_blank" rel="noopener noreferrer" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                    {t("Privacy Policy", "سياسة الخصوصية")}
                  </Link>{" "}
                  {t("and ", "و")}
                  <Link to="/terms" target="_blank" rel="noopener noreferrer" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                    {t("Terms", "الشروط")}
                  </Link>
                  .
                </label>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 text-xs tracking-[0.2em] uppercase"
                style={{ fontFamily: fontBody, background: "#4A7A50", color: "#FFFFFF", border: "none", cursor: "pointer" }}
              >
                {submitting ? t("Sending…", "جارٍ الإرسال…") : t("Send Enquiry", "إرسال الاستفسار")}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function RetreatsPage() {
  const [enquiryRetreat, setEnquiryRetreat] = useState(null);
  const openEnquiry = useCallback((r) => setEnquiryRetreat(r), []);
  const closeEnquiry = useCallback(() => setEnquiryRetreat(null), []);
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";

  return (
    <div style={{ direction: isAr ? "rtl" : "ltr" }}>
      <Seo
        path="/retreats"
        title={t(
          "Curated Wellness Retreats & Experiences in Qatar and Worldwide | Awakened",
          "رحلات العافية والتجارب المختارة في قطر وحول العالم | أوايكند",
        )}
        description={t(
          "Curated wellness retreats and experiences coordinated with partner providers in Qatar and worldwide. Enquire for dates, inclusions and availability.",
          "رحلات عافية وتجارب مختارة بالتنسيق مع شركاء في قطر وحول العالم. استفسر عن التواريخ والتفاصيل والتوافر.",
        )}
      />

      {/* HERO */}
      <section id="top" className="relative pt-44 pb-24 overflow-hidden" style={{ background: "#F5F1EA", scrollMarginTop: "80px" }}>
        <div className="relative z-10 max-w-5xl mx-auto px-8 text-center">
          <Reveal>
            <BiLabel en="Division 03 · Retreats & Experiences" ar="القسم ٠٣ · الرحلات والتجارب" />
          </Reveal>
          <Reveal delay={0.1}>
            <h1
              className="mt-5 mb-6"
              style={{
                fontFamily: fontHead,
                fontSize: "clamp(2.4rem, 5.2vw, 4.2rem)",
                color: "#1A2B1C",
                fontWeight: 600,
                lineHeight: 1.12,
              }}
            >
              {t(
                "Curated Wellness Retreats & Experiences in Qatar and Worldwide.",
                "رحلات العافية والتجارب المختارة في قطر وحول العالم.",
              )}
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p
              className="max-w-2xl mx-auto mb-8"
              style={{ fontFamily: fontBody, fontSize: "1rem", color: "#2E4A32", lineHeight: 1.85 }}
            >
              {t(
                "Awakened coordinates private, small-group and corporate retreats alongside partner providers and venues — with personal consultancy sessions, guided movement, quiet restoration, and optional healthy food and meal subscriptions arranged through partner meal-prep and catering companies.",
                "تنسّق أوايكند رحلات عافية خاصة وجماعية ومؤسسية بالتعاون مع مزوّدين ومواقع شريكة — تتضمن جلسات استشارة شخصية، وحركة موجَّهة، واستراحة هادئة، مع إمكانية تنسيق وجبات صحية واشتراكات غذائية عبر شركات التجهيز الشريكة.",
              )}
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => openEnquiry({ en: "Curated Retreat Enquiry", ar: "استفسار رحلة عافية مختارة" })}
                data-ga-event="retreats_hero_enquire"
                data-ga-category="retreats_hero"
                className="px-8 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer border-none"
                style={{ fontFamily: fontBody, background: "#1A2B1C", color: "#C9A84C" }}
              >
                {t("Enquire About a Retreat", "استفسر عن رحلة عافية")}
              </button>
              <Link
                to="/book#retreats"
                className="px-8 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold no-underline"
                style={{ fontFamily: fontBody, border: "1px solid #1A2B1C", color: "#1A2B1C" }}
              >
                {t("See Pricing Overview", "عرض نظرة على الأسعار")}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* RETREAT LISTINGS WITH ALL 7 REQUIRED FIELDS */}
      <section id="retreat-details" className="relative py-20" style={{ background: "#F5F1EA", scrollMarginTop: "80px" }}>
        <div className="max-w-6xl mx-auto px-8">
          <Reveal>
            <BiLabel en="Partner-Coordinated Formats" ar="برامج منسّقة مع الشركاء" />
            <h2
              className="text-center mt-4 mb-4"
              style={{ fontFamily: fontHead, fontSize: "clamp(1.9rem, 3.8vw, 3rem)", color: "#1A2B1C", fontWeight: 600 }}
            >
              {t("Explore retreat formats", "استكشف صيغ الرحلات")}
            </h2>
            <p className="text-center max-w-2xl mx-auto mb-14" style={{ fontFamily: fontBody, fontSize: "0.92rem", color: "#2E4A32", lineHeight: 1.8 }}>
              {t(
                "Awakened coordinates with vetted partner providers and hospitality venues. Retreats are enquiry-first until dates, inclusions and venue availability are confirmed.",
                "تنسّق أوايكند مع مزوّدين ومواقع شريكة معتمدة. تبدأ جميع الرحلات بالاستفسار حتى تأكيد التواريخ والتفاصيل والتوافر.",
              )}
            </p>
          </Reveal>

          <div className="flex flex-col gap-8">
            {RETREAT_LISTINGS.map((r, i) => (
              <Reveal key={r.number} delay={i * 0.06}>
                <div className="p-8 md:p-10" style={{ background: "#FFFFFF", border: "1px solid #DFD7C9" }}>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                      <span className="text-xs tracking-[0.2em] block mb-1" style={{ fontFamily: fontBody, color: "#4A7A50", fontWeight: 600 }}>
                        {r.number}
                      </span>
                      <h3 style={{ fontFamily: fontHead, fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)", color: "#1A2B1C", fontWeight: 600 }}>
                        {t(r.en, r.ar)}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEnquiry(r)}
                      data-ga-event={`retreat_enquire_${r.number}`}
                      data-ga-category="retreats_list"
                      className="px-8 py-3 text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer border-none"
                      style={{ fontFamily: fontBody, background: "#4A7A50", color: "#FFFFFF" }}
                    >
                      {t("Enquire", "استفسر")}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                    <div><strong>{t("Destination: ", "الوجهة: ")}</strong>{t(r.destinationEn, r.destinationAr)}</div>
                    <div><strong>{t("Duration: ", "المدة: ")}</strong>{t(r.durationEn, r.durationAr)}</div>
                    <div><strong>{t("Maximum Group Size: ", "الحد الأقصى للمشاركين: ")}</strong>{t(r.groupSizeEn, r.groupSizeAr)}</div>
                    <div><strong>{t("Availability: ", "التوافر: ")}</strong>{t(r.availabilityEn, r.availabilityAr)}</div>
                    <div className="md:col-span-2"><strong>{t("Programme Inclusions: ", "ما يشمله البرنامج: ")}</strong>{t(r.inclusionsEn, r.inclusionsAr)}</div>
                    <div><strong>{t("Optional Services: ", "الخدمات الاختيارية: ")}</strong>{t(r.optionalEn, r.optionalAr)}</div>
                    <div><strong>{t("Accommodation: ", "الإقامة: ")}</strong>{t(r.accommodationEn, r.accommodationAr)}</div>
                    <div className="md:col-span-2"><strong>{t("Food & Partner Catering: ", "الغذاء والتموين الشريك: ")}</strong>{t(r.foodEn, r.foodAr)}</div>
                    <div><strong>{t("Price / Quotation: ", "السعر / عرض الأسعار: ")}</strong>{t(r.pricingEn, r.pricingAr)}</div>
                    <div><strong>{t("Payment Recipient: ", "جهة استلام الدفع: ")}</strong>{t(r.recipientEn, r.recipientAr)}</div>
                    <div><strong>{t("Cancellation Terms: ", "شروط الإلغاء: ")}</strong>{t(r.cancellationEn, r.cancellationAr)}</div>
                    <div><strong>{t("Refund Process: ", "آلية الاسترداد: ")}</strong>{t(r.refundEn, r.refundAr)}</div>
                    <div><strong>{t("Awakened's Role: ", "مسؤولية أوايكند (التنسيق): ")}</strong>{t(r.awakenedRespEn, r.awakenedRespAr)}</div>
                    <div><strong>{t("Partner Responsibilities: ", "مسؤوليات الشركاء: ")}</strong>{t(r.partnerRespEn, r.partnerRespAr)}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING SCHEDULED EXPERIENCES (CHRONOLOGICAL ORDER) */}
      <section id="scheduled-experiences" className="py-20 px-8" style={{ background: "#FAF7F2", scrollMarginTop: "80px" }}>
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <BiLabel en="Chronological Calendar · Q1 2027" ar="الجدول الزمني المرتب · الربع الأول ٢٠٢٧" />
            <h2
              className="text-center mt-4 mb-4"
              style={{ fontFamily: fontHead, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#1A2B1C", fontWeight: 600 }}
            >
              {t("Upcoming Scheduled Experiences", "التجارب والرحلات المجدولة القادمة")}
            </h2>
            <p className="text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: fontBody, fontSize: "0.9rem", color: "#2E4A32", lineHeight: 1.8 }}>
              {t(
                "Dates arranged chronologically. All prices are denominated in QAR (USD equivalents are indicative only).",
                "التواريخ مرتبة زمنياً. تُحدَّد جميع الأسعار بالريال القطري (المبالغ بالدولار تقديرية فقط).",
              )}
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCHEDULED_EXPERIENCES.map((exp) => (
              <div key={exp.en} className="p-7 flex flex-col justify-between" style={{ background: "#FFFFFF", border: "1px solid #DFD7C9" }}>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] font-semibold mb-2" style={{ fontFamily: fontBody, color: "#4A7A50" }}>
                    {t(exp.dateEn, exp.dateAr)}
                  </p>
                  <p className="text-xs mb-3" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                    {t(exp.typeEn, exp.typeAr)}
                  </p>
                  <h3 className="text-2xl mb-3" style={{ fontFamily: fontHead, color: "#1A2B1C", fontWeight: 600 }}>
                    {t(exp.en, exp.ar)}
                  </h3>
                  <p className="text-xs italic mb-5" style={{ fontFamily: fontBody, color: "#3D5C42" }}>
                    {t(exp.spotsEn, exp.spotsAr)}
                  </p>
                  <p className="text-2xl font-light m-0" style={{ fontFamily: fontHead, color: "#1A2B1C" }}>
                    {exp.priceQAR}
                  </p>
                  <p className="text-xs mb-6" style={{ fontFamily: fontBody, color: "#244528" }}>
                    {exp.priceUSD}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openEnquiry({ en: `${exp.en} (${exp.dateEn})`, ar: `${exp.ar} (${exp.dateAr})` })}
                  className="w-full py-3 text-xs tracking-[0.16em] uppercase font-semibold cursor-pointer border-none"
                  style={{ fontFamily: fontBody, background: "#1A2B1C", color: "#C9A84C" }}
                >
                  {t("Enquire", "استفسر")}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIVE-STEP BOOKING JOURNEY */}
      <section className="py-20 px-8" style={{ background: "#1A2B1C" }}>
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <p className="text-xs tracking-[0.28em] uppercase text-center mb-3" style={{ fontFamily: fontBody, color: "#C9A84C" }}>
              {t("Booking Journey", "خطوات الحجز")}
            </p>
            <h2 className="text-center mb-12" style={{ fontFamily: fontHead, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#F5F1EA", fontWeight: 400 }}>
              {t("Five steps from enquiry to retreat", "خمس خطوات من الاستفسار إلى الرحلة")}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {RETREAT_BOOKING_STEPS.map((s) => (
              <div key={s.step} className="p-5" style={{ border: "1px solid rgba(201,168,76,0.28)", background: "rgba(255,255,255,0.03)" }}>
                <p style={{ fontFamily: fontHead, fontSize: "1.1rem", color: "#C9A84C", marginBottom: 6 }}>
                  {s.step} · {t(s.en, s.ar)}
                </p>
                <p style={{ fontFamily: fontBody, fontSize: "0.82rem", color: "#D6E5D3", lineHeight: 1.7, margin: 0 }}>
                  {t(s.descEn, s.descAr)}
                </p>
              </div>
            ))}
          </div>
          <p className="text-center mt-10 text-xs" style={{ fontFamily: fontBody, color: "#C8D8C4" }}>
            {t(
              "Partner Meals Note: Where nutrition or meal plans are requested, Awakened coordinates with partner meal-prep and catering companies to offer healthy food and meal subscription options.",
              "ملاحظة الوجبات الصحية: عند طلب خيارات غذائية، تنسّق أوايكند مع شركات شريكة متخصصة في إعداد الوجبات والتموين لتوفير وجبات صحية واشتراكات غذائية.",
            )}
          </p>
          <div className="mt-6 p-5 rounded" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.35)" }}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ fontFamily: fontBody, color: "#C9A84C" }}>
              {t("Accommodation & Third-Party Partner Payment Notice", "إفصاح الحجز الفندقي والدفع للأطراف الثالثة")}
            </p>
            <p className="text-xs m-0" style={{ fontFamily: fontBody, color: "#E6EFE4", lineHeight: 1.75 }}>
              {t(
                "Awakened curates and coordinates retreat experiences with selected venues and independent service providers. Accommodation arrangements and payments are made directly with the relevant accommodation provider unless an alternative arrangement is expressly confirmed and legally authorised. Awakened does not own hotels or operate direct accommodation facilities, and no combined accommodation checkout is offered. Every proposal and confirmation clearly identifies Awakened's coordination fees, third-party services, the exact payment recipient for each charge, and separate cancellation responsibilities prior to customer commitment.",
                "تتولى أوايكند تصميم تجارب الرحلات وتنسيقها مع المواقع المختارة ومقدمي الخدمات المستقلين. وتُجرى ترتيبات وسداد الإقامة الفندقية مباشرة مع مزود الإقامة المعني ما لم يُؤكَّد ترتيب بديل صراحةً وبشكل مرخَّص قانونياً. ولا تمتلك أوايكند فنادق ولا تقدم إجراءات دفع مجمّعة تشمل الإقامة الفندقية، كما يحدد كل عرض وحجز الجهة المستلمة لكل رسوم وشروط الإلغاء لكل طرف بشكل منفصل قبل أي التزام.",
              )}
            </p>
          </div>
        </div>
      </section>

      {/* DISCLAIMER & FOOTER CTA */}
      <section className="py-16 px-8" style={{ background: "#EDE8DF" }}>
        <div className="max-w-3xl mx-auto text-center">
          <SageLine className="w-12 mx-auto mb-8" />
          <div className="p-5 mb-8 rounded border text-start" style={{ background: "rgba(74, 122, 80, 0.08)", borderColor: "#A8C5A0" }}>
            <p style={{ fontFamily: fontBody, fontSize: "0.82rem", color: "#2E4A32", lineHeight: 1.7, margin: 0 }}>
              {t(MEDICAL_DISCLAIMER.en, MEDICAL_DISCLAIMER.ar)}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => openEnquiry({ en: "Retreat & Experience Enquiry", ar: "استفسار الرحلات والتجارب" })}
              className="px-9 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold cursor-pointer border-none"
              style={{ fontFamily: fontBody, background: "#4A7A50", color: "#FFFFFF" }}
            >
              {t("Enquire Now", "استفسر الآن")}
            </button>
            <Link
              to="/events#top"
              className="px-9 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold no-underline"
              style={{ fontFamily: fontBody, border: "1px solid #1A2B1C", color: "#1A2B1C" }}
            >
              {t("View Upcoming Events", "عرض الفعاليات القادمة")}
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {enquiryRetreat && <RetreatEnquiryModal retreat={enquiryRetreat} onClose={closeEnquiry} />}
      </AnimatePresence>
    </div>
  );
}
