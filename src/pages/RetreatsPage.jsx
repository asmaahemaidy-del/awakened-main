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
    destinationEn: "Qatar & Selected International Destinations",
    destinationAr: "قطر ووجهات دولية مختارة",
    durationEn: "Custom (typically 2–7 nights)",
    durationAr: "مخصصة (عادةً من ٢ إلى ٧ ليالٍ)",
    groupSizeEn: "1–4 private guests",
    groupSizeAr: "١–٤ ضيوف (خاصة)",
    inclusionsEn: "Bespoke itinerary, personal consultancy sessions, guided movement/rest practices, and pre-retreat coordination.",
    inclusionsAr: "برنامج مخصص بالكامل، وجلسات استشارة شخصية، وممارسات حركة وراحة موجَّهة، وتنسيق متكامل.",
    accommodationEn: "Clients may use optional reservation facilitation or book & settle accommodation/venues directly on their own; optional dining/healthy catering coordinated on request.",
    accommodationAr: "للعميل كامل الحق في حجز وسداد الإقامة أو الموقع بنفسه مباشرة أو الاستفادة من تسهيل الحجز الاختياري، مع خيارات وجبات صحية عبر مزودي تموين مستقلين عند الطلب.",
    pricingEn: "Custom QAR quotation after scoping (Awakened reserved experience/coordination fees to Awakened W.L.L.; clients retain full choice to pay venues/hotels directly).",
    pricingAr: "عرض سعر مخصص بالريال القطري بعد تحديد النطاق (تُدفع رسوم حجز التجربة والتنسيق لأوايكند ذ.م.م، مع احتفاظ العميل بحرية الحجز والسداد المباشر للفندق/الموقع).",
    roleEn: "Awakened coordinates discovery, matching and logistics; independent venues, facilitators and caterers deliver site hospitality and coaching.",
    roleAr: "تتولى أوايكند الاستكشاف والمواءمة والتنسيق؛ وتتولى المواقع والميسّرون والمزوّدون المستقلون الإقامة والضيافة والتنفيذ الميداني.",
    availabilityEn: "Status: Enquiry open (confirming dates & venue availability)",
    availabilityAr: "الحالة: متاح للاستفسار (لتأكيد التواريخ وتوافر الموقع)",
  },
  {
    number: "02",
    en: "Small-Group Curated Retreat",
    ar: "رحلة عافية جماعية محدودة العدد",
    destinationEn: "Qatar & Regional Venues",
    destinationAr: "قطر ومواقع إقليمية مختارة",
    durationEn: "2–3 days",
    durationAr: "٢–٣ أيام",
    groupSizeEn: "8–12 participants max",
    groupSizeAr: "٨–١٢ مشاركاً بحد أقصى",
    inclusionsEn: "Facilitated group workshops, personal consultancy sessions, mindful movement, and guided reflection.",
    inclusionsAr: "ورش عمل جماعية ميسّرة، وجلسات استشارة شخصية، وحركة واعية، وجلسات تأمل موجَّهة.",
    accommodationEn: "Reserved experience spots coordinated by Awakened; clients retain the full right to book and pay hotel accommodation directly on their own or request optional reservation facilitation; curated dietary options arranged with external caterers.",
    accommodationAr: "مقاعد التجربة محجوزة ومنسقة عبر أوايكند؛ ويحتفظ المشارك بكامل حقه في حجز وسداد الإقامة الفندقية بنفسه مباشرة أو طلب تسهيل الحجز الاختياري، مع خيارات غذائية عبر مزودي تموين مستقلين.",
    pricingEn: "Per-person QAR reserved-spot rate confirmed once cohort dates open (paid to Awakened W.L.L.; client retains full freedom to book accommodation directly with the hotel).",
    pricingAr: "سعر مقعد البرنامج للشخص بالريال القطري يُؤكَّد عند فتح التواريخ (يُدفع لأوايكند ذ.م.م، مع احتفاظ العميل بكامل حقه في حجز الإقامة مباشرة مع الفندق).",
    roleEn: "Awakened curates the group and coordinates facilitators; selected independent venues and coaches deliver hospitality and sessions.",
    roleAr: "تتولى أوايكند تنسيق المجموعة والميسّرين؛ ويدير الموقع المستقل الضيافة والمرافق، بينما يقود المختصون المستقلون الجلسات.",
    availabilityEn: "Status: Enquiry open (Stillness in Motion · 22–23 Jan 2027)",
    availabilityAr: "الحالة: متاح للاستفسار (السكون في الحركة · ٢٢–٢٣ يناير ٢٠٢٧)",
  },
  {
    number: "03",
    en: "Corporate Off-Site Retreat",
    ar: "رحلة عافية مؤسسية خارج المقر",
    destinationEn: "Qatar & Selected International Venues",
    destinationAr: "قطر ومواقع مختارة دولياً",
    durationEn: "Half-day to multi-day (scoped by proposal)",
    durationAr: "من نصف يوم إلى عدة أيام (وفق عرض العمل)",
    groupSizeEn: "Scoped per team / leadership cohort",
    groupSizeAr: "وفق حجم الفريق أو المجموعة القيادية",
    inclusionsEn: "Needs scoping, leadership/team wellbeing workshops, optional 1:1 coaching allocations, and aggregated feedback.",
    inclusionsAr: "تحديد الاحتياجات، وورش عمل لرفاهية الفرق والقيادة، ومخصصات استشارة فردية اختيارية، وتقرير تقييم مجمّع.",
    accommodationEn: "Corporate quotations itemise Awakened reserved-programme & coordination fees separately from venue/hotel charges; client organisations retain full choice to contract and settle venues/hotels directly or use optional reservation facilitation.",
    accommodationAr: "تفصل العروض المؤسسية أتعاب البرنامج والتنسيق من أوايكند عن رسوم الموقع والفندق؛ وتحتفظ المؤسسة بكامل حرية التعاقد والسداد المباشر مع الموقع/الفندق أو طلب تسهيل الحجز الاختياري.",
    pricingEn: "Proposal-first QAR quotation under an executed Corporate SOW (governing fees, schedule, and cancellation terms).",
    pricingAr: "عرض سعر مؤسسي بالريال القطري وفق وثيقة نطاق عمل (SOW) موقعة تحدد الأتعاب والجدول وشروط الإلغاء.",
    roleEn: "Awakened leads scoping, specialist matching, logistics and aggregate reporting; independent venues and facilitators deliver on-site.",
    roleAr: "تتولى أوايكند تحديد النطاق والمواءمة والتنسيق والتقارير المجمّعة؛ وتقدم المواقع والمختصون المستقلون التنفيذ الميداني.",
    availabilityEn: "Status: Enquiry open (request a scoped Corporate Proposal)",
    availabilityAr: "الحالة: متاح للاستفسار (اطلب عرض عمل مؤسسي مخصص)",
  },
];

const SCHEDULED_EXPERIENCES = [
  {
    en: "Stillness in Motion",
    ar: "السكون في الحركة",
    dateEn: "22–23 January 2027",
    dateAr: "٢٢–٢٣ يناير ٢٠٢٧",
    statusEn: "Status: Enquiry open",
    statusAr: "الحالة: متاح للاستفسار",
    typeEn: "Weekend Retreat · Qatar",
    typeAr: "رحلة نهاية الأسبوع · قطر",
    priceQAR: "QAR 1,620",
    priceUSD: "~$445 USD (indicative)",
    spotsEn: "Max 8 participants · Reserved experience spot; clients may book hotel stay directly or request optional reservation assistance",
    spotsAr: "حد أقصى ٨ مشاركين · الإقامة الفندقية تُسدد مباشرة عند الطلب",
  },
  {
    en: "Leadership & Longevity",
    ar: "القيادة والاستدامة الشخصية",
    dateEn: "February 2027",
    dateAr: "فبراير ٢٠٢٧",
    statusEn: "Status: Enquiry open",
    statusAr: "الحالة: متاح للاستفسار",
    typeEn: "Half-Day Workshop · Doha",
    typeAr: "ورشة عمل · الدوحة",
    priceQAR: "QAR 855",
    priceUSD: "~$235 USD (indicative)",
    spotsEn: "Senior leaders · Limited cohort places",
    spotsAr: "للقادة التنفيذيين · مقاعد محدودة",
  },
  {
    en: "The Art of Rest",
    ar: "فن الراحة",
    dateEn: "March 2027",
    dateAr: "مارس ٢٠٢٧",
    statusEn: "Status: Enquiry open",
    statusAr: "الحالة: متاح للاستفسار",
    typeEn: "Masterclass · Doha",
    typeAr: "ماستركلاس · الدوحة",
    priceQAR: "QAR 675",
    priceUSD: "~$185 USD (indicative)",
    spotsEn: "Small-group format · Limited seats",
    spotsAr: "مجموعة محدودة · أماكن محدودة",
  },
];

const RETREAT_BOOKING_STEPS = [
  { step: "01", en: "Assess", ar: "التقييم وفهم الاحتياج", descEn: "Share your purpose (individual, private group or corporate), preferred destination, dates, participant count, budget and dietary/accessibility needs — no payment upfront.", descAr: "شاركنا هدف الرحلة (فردية أو مجموعة خاصة أو مؤسسية) والوجهة والتواريخ والعدد والميزانية والاحتياجات الغذائية دون أي دفع مسبق." },
  { step: "02", en: "Match", ar: "المواءمة واختيار الشركاء", descEn: "Awakened identifies suitable retreat facilitators, wellness venues, hotel partners, catering teams and activity providers based on fit and verified capacity.", descAr: "تحدد أوايكند الميسّرين ومواقع العافية والشركاء الفندقيين وشركات التموين الأنسب وفق الملاءمة والطاقة الاستيعابية." },
  { step: "03", en: "Propose", ar: "تقديم العرض (الأوّلي / النهائي)", descEn: "Receive a Preliminary Concept Proposal or Final Confirmed Itinerary & QAR Quotation detailing reserved-spot inclusions, optional venue/hotel reservation support, your full right to book venues directly on your own, payment recipients, and written cancellation terms.", descAr: "تستلم تصوراً أوّلياً أو برنامجاً نهائياً بالريال القطري يوضح مقاعد التجربة المشمولة، وخيار تسهيل حجز الموقع/الفندق أو حقك الكامل في الحجز بنفسك مباشرة، والجهات المستلمة وشروط الإلغاء المكتوبة." },
  { step: "04", en: "Coordinate & Execute", ar: "التنسيق والتنفيذ", descEn: "Confirm terms, complete permitted spot reservations (and direct hotel bookings or optional reservation facilitation where selected), coordinate logistics and support on-site programme delivery by partners.", descAr: "تأكيد الشروط وإتمام حجوزات المقاعد المصرّح بها (مع حجز الفندق مباشرة من قبلك أو تسهيله عند الطلب)، وتنسيق اللوجستيات وتنفيذ الشركاء للبرنامج." },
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
                "Awakened coordinates with selected independent venues, facilitators and catering providers. Retreats are enquiry-first until dates, inclusions and venue availability are confirmed.",
                "تنسّق أوايكند مع مواقع وميسّرين ومزوّدي خدمات مستقلين مختارين. تبدأ جميع الرحلات بالاستفسار حتى تأكيد التواريخ والتفاصيل والتوافر.",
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
                        {r.number} · {t(r.availabilityEn, r.availabilityAr)}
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
                    <div><strong>{t("Duration & Group Size: ", "المدة والعدد: ")}</strong>{t(`${r.durationEn} · ${r.groupSizeEn}`, `${r.durationAr} · ${r.groupSizeAr}`)}</div>
                    <div className="md:col-span-2"><strong>{t("Programme Inclusions: ", "ما يشمله البرنامج: ")}</strong>{t(r.inclusionsEn, r.inclusionsAr)}</div>
                    <div className="md:col-span-2"><strong>{t("Accommodation & Meals: ", "الإقامة والوجبات: ")}</strong>{t(r.accommodationEn, r.accommodationAr)}</div>
                    <div className="md:col-span-2"><strong>{t("Pricing & Payment Recipient: ", "التسعير والجهة المستلمة: ")}</strong>{t(r.pricingEn, r.pricingAr)}</div>
                    <div className="md:col-span-2"><strong>{t("Coordination vs. Independent Delivery: ", "دور التنسيق والتنفيذ المستقل: ")}</strong>{t(r.roleEn, r.roleAr)}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* ONE CONCISE SHARED PAYMENT & CANCELLATION DISCLOSURE */}
          <div className="mt-8 p-7" style={{ background: "#FFFFFF", border: "1px solid #DFD7C9" }}>
            <p className="text-xs tracking-[0.18em] uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "#284D2D" }}>
              {t("Payment, Accommodation & Cancellation Summary", "ملخص الدفع والإقامة وشروط الإلغاء")}
            </p>
            <p className="text-sm leading-relaxed mb-0" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
              {t(
                "All prices are denominated in Qatari Riyals (QAR); any USD amount shown is indicative only. Awakened reserves and sells reserved experience spots and coordinates retreats (CR 241070 · activity 799019), while preserving every client's right to book and settle venue or hotel accommodation independently on their own rather than forcing bundled packages. Applicable payment, cancellation and refund terms will be provided in writing with your confirmed itinerary and quotation before any booking commitment. ",
                "تُحدَّد جميع الأسعار بالريال القطري، وأي معادل بالدولار استرشادي فقط. توفّر أوايكند حجز مقاعد التجارب المختارة وتنسيق الرحلات (سجل ٢٤١٠٧٠ · نشاط ٧٩٩٠١٩)، مع احتفاظ كل عميل بكامل حقه في حجز وسداد الإقامة أو الموقع الفندقي بنفسه مباشرة دون فرض أي باقات سياحية مجمّعة. وتُقدَّم شروط الدفع والإلغاء والاسترداد المطبقة كتابياً مع البرنامج المؤكد وعرض السعر قبل أي التزام بالحجز. ",
              )}
              <Link to="/refund-policy" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                {t("Read full Refund Policy →", "عرض سياسة الاسترداد الكاملة ←")}
              </Link>
            </p>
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
                "Dates arranged chronologically. All published dates, venues, facilitators, capacities, and final QAR programme inclusions remain subject to written confirmation — submitting an enquiry does not constitute a confirmed booking. All prices are denominated in QAR (USD equivalents are indicative only).",
                "التواريخ مرتبة زمنياً، وتبقى المواعيد والمواقع والميسّرون والسعات والمشمولات النهائية بالريال القطري خاضعة للتأكيد الكتابي — ولا يُعد الاستفسار حجزاً مؤكداً. تُحدَّد جميع الأسعار بالريال القطري (المبالغ بالدولار تقديرية فقط).",
              )}
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCHEDULED_EXPERIENCES.map((exp) => (
              <div key={exp.en} className="p-7 flex flex-col justify-between" style={{ background: "#FFFFFF", border: "1px solid #DFD7C9" }}>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] font-semibold mb-1.5" style={{ fontFamily: fontBody, color: "#4A7A50" }}>
                    {t(exp.dateEn, exp.dateAr)}
                  </p>
                  <span className="inline-block text-[11px] uppercase tracking-[0.12em] font-semibold px-2.5 py-0.5 rounded-full mb-2.5" style={{ fontFamily: fontBody, background: "#E6EFE5", color: "#1B4221" }}>
                    {t(exp.statusEn, exp.statusAr)}
                  </span>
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
              "Optional Meals Note: Where healthy dining or meal plans are requested, Awakened can coordinate with independent catering and meal-preparation providers.",
              "ملاحظة الوجبات الاختيارية: عند طلب خيارات غذائية صحية، تنسّق أوايكند مع مزودي التموين وإعداد الوجبات المستقلين.",
            )}
          </p>
          <div className="mt-6 p-5 rounded" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.35)" }}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ fontFamily: fontBody, color: "#C9A84C" }}>
              {t("Reservation Scope, Client Direct-Booking Right & Partner Notice", "نطاق الحجز وحق العميل في الحجز المباشر وإفصاح الشركاء")}
            </p>
            <p className="text-xs m-0" style={{ fontFamily: fontBody, color: "#E6EFE4", lineHeight: 1.75 }}>
              {t(
                "Awakened curates retreats and reserves participant experience spots (and offers optional hotel/venue reservation facilitation under registered activity 799019), while strictly upholding every client's independent right to book accommodation or partner venues directly on their own. Awakened does not own hotels, operate as a licensed tour operator (7912), or require combined accommodation checkout: any hotel or venue stay arranged directly by you is contracted and paid with that accommodation provider, and every quotation specifies exact payment recipients and separate cancellation terms prior to commitment.",
                "تصمّم أوايكند الرحلات وتبيع حجز مقاعد التجارب (وتوفّر خدمة تسهيل حجز الفندق/الموقع اختيارياً ضمن نشاط الحجوزات ٧٩٩٠١٩)، مع ضمان كامل حق العميل في حجز الإقامة أو الموقع بنفسه مباشرة دون إلزام. ولا تمتلك أوايكند فنادق ولا تعمل كمنظم باقات سياحية مرخّص (٧٩١٢) ولا تفرض دفعاً مجمّعاً للإقامة؛ وتخضع أي إقامة يحجزها العميل مباشرة لشروط مزود الإقامة، مع توضيح الجهة المستلمة وشروط الإلغاء لكل بند قبل أي التزام.",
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
