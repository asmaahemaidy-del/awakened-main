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
    providerEn: "Coordinated by Awakened with vetted partner hospitality & wellness providers",
    providerAr: "بتنسيق من أوايكند مع شركاء ضيافة وعافية معتمدين",
    durationEn: "Custom (typically 2–7 nights)",
    durationAr: "مخصصة (عادةً من ٢ إلى ٧ ليالٍ)",
    inclusionsEn:
      "Bespoke itinerary, personal consultancy sessions, guided movement/rest practices, venue coordination, and optional healthy food & meal subscriptions coordinated with partner meal-prep and catering companies.",
    inclusionsAr:
      "برنامج مخصص بالكامل، وجلسات استشارة شخصية، وممارسات حركة وراحة موجَّهة، وتنسيق الموقع، وخيار تنسيق وجبات صحية واشتراكات غذائية عبر شركات تجهيز الوجبات الشريكة.",
    pricingEn: "Priced upon itinerary confirmation — see Book page for deposit guidance.",
    pricingAr: "يُحدَّد السعر عند تأكيد البرنامج — راجع صفحة الأسعار والحجز.",
    cancellationEn:
      ">60 days: full refund minus 20% non-refundable deposit · 30–60 days: 50% refund · <30 days: non-refundable (transferable with 7 days' notice).",
    cancellationAr:
      "أكثر من 60 يوماً: استرداد كامل بعد خصم عربون 20% · 30–60 يوماً: استرداد 50% · أقل من 30 يوماً: غير مسترد (قابل للتحويل بإشعار 7 أيام).",
    availabilityEn: "Enquire to confirm dates & partner venue availability",
    availabilityAr: "استفسر لتأكيد التواريخ وتوافر الموقع الشريك",
  },
  {
    number: "02",
    en: "Small-Group Curated Retreat",
    ar: "رحلة عافية جماعية محدودة العدد",
    destinationEn: "Qatar (Partner Venues) & Regional Destinations",
    destinationAr: "قطر (مواقع شريكة) ووجهات إقليمية",
    providerEn: "Coordinated by Awakened with partner venues & facilitators",
    providerAr: "بتنسيق من أوايكند مع المواقع والميسّرين الشركاء",
    durationEn: "2–3 days · Max 8–12 participants",
    durationAr: "٢–٣ أيام · بحد أقصى ٨–١٢ مشاركاً",
    inclusionsEn:
      "Facilitated group workshops, personal consultancy sessions, mindful movement, quiet reflection time, and partner catering/healthy meal coordination.",
    inclusionsAr:
      "ورش عمل جماعية ميسّرة، وجلسات استشارة شخصية، وحركة واعية، ووقت للتأمل، وتنسيق وجبات صحية عبر شركات التجهيز الشريكة.",
    pricingEn: "Per-person rate confirmed per scheduled cohort (see Book page).",
    pricingAr: "يُؤكَّد السعر للشخص حسب الدفعة المجدولة (راجع صفحة الأسعار والحجز).",
    cancellationEn:
      ">60 days: full refund minus 20% non-refundable deposit · 30–60 days: 50% refund · <30 days: non-refundable (transferable with 7 days' notice).",
    cancellationAr:
      "أكثر من 60 يوماً: استرداد كامل بعد خصم عربون 20% · 30–60 يوماً: استرداد 50% · أقل من 30 يوماً: غير مسترد (قابل للتحويل بإشعار 7 أيام).",
    availabilityEn: "Stillness in Motion (22–23 Jan 2027) — Enquire for availability",
    availabilityAr: "السكون في الحركة (٢٢–٢٣ يناير ٢٠٢٧) — استفسر عن التوافر",
  },
  {
    number: "03",
    en: "Corporate Off-Site Retreat",
    ar: "رحلة عافية مؤسسية خارج المقر",
    destinationEn: "Qatar & International Partner Venues",
    destinationAr: "قطر ومواقع شريكة دولياً",
    providerEn: "Coordinated by Awakened with partner venues, specialists & catering partners",
    providerAr: "بتنسيق من أوايكند مع المواقع الشريكة والمختصين وشركات التجهيز",
    durationEn: "Half-day to multi-day (scoped by proposal)",
    durationAr: "من نصف يوم إلى عدة أيام (وفق عرض العمل)",
    inclusionsEn:
      "Needs scoping, structured team & leadership wellbeing sessions, optional 1:1 personal consultancy sessions, partner venue coordination, and healthy meal-prep/catering options.",
    inclusionsAr:
      "تحديد الاحتياجات، وجلسات رفاهية منظمة للفرق والقيادة، وجلسات استشارة شخصية اختيارية، وتنسيق الموقع الشريك، وخيارات الوجبات الصحية.",
    pricingEn: "Proposal-first — scoped in your written Corporate Proposal & SOW.",
    pricingAr: "يُقدَّم عرض عمل أولاً — يُحدَّد السعر في المقترح المكتوب ووثيقة نطاق العمل.",
    cancellationEn: "Governed by written Corporate Agreement / SOW (30 days written notice to reschedule).",
    cancellationAr: "يخضع للاتفاقية المؤسسية المكتوبة (إشعار كتابي قبل 30 يوماً لإعادة الجدولة).",
    availabilityEn: "Enquire to request a scoped proposal",
    availabilityAr: "استفسر لطلب عرض عمل مؤسسي",
  },
];

const RETREAT_BOOKING_STEPS = [
  { step: "01", en: "Enquiry & Preferences", ar: "الاستفسار والتفضيلات", descEn: "Share your preferred format, dates and goals — no upfront payment required.", descAr: "شاركنا الصيغة المفضلة والتواريخ والأهداف — دون أي دفع مسبق." },
  { step: "02", en: "Partner Availability Check", ar: "التحقق من توافر الشركاء", descEn: "Awakened confirms venue, facilitator and partner catering availability.", descAr: "تتحقق أوايكند من توافر الموقع الشريك والميسّرين وخيارات الضيافة الصحية." },
  { step: "03", en: "Inclusions & Terms Review", ar: "مراجعة التفاصيل والشروط", descEn: "Receive full inclusions, final QAR pricing and clear cancellation terms before committing.", descAr: "تستلم كافة التفاصيل والأسعار النهائية بالريال القطري وشروط الإلغاء قبل الالتزام." },
  { step: "04", en: "Consent & Confirmation", ar: "الموافقة والتأكيد", descEn: "Confirm privacy, non-medical and cancellation terms prior to payment.", descAr: "تؤكد الموافقة على شروط الخصوصية والطبيعة غير الطبية والإلغاء قبل الدفع." },
  { step: "05", en: "Coordinated Delivery", ar: "التنفيذ المنسّق", descEn: "Awakened coordinates your schedule, coded communication and partner logistics.", descAr: "تنسّق أوايكند الجدول والتواصل المرمّز والترتيبات اللوجستية مع الشركاء." },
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
                    <div>
                      <strong>{t("Destination: ", "الوجهة: ")}</strong>
                      {t(r.destinationEn, r.destinationAr)}
                    </div>
                    <div>
                      <strong>{t("Provider: ", "الجهة المنسّقة: ")}</strong>
                      {t(r.providerEn, r.providerAr)}
                    </div>
                    <div>
                      <strong>{t("Duration: ", "المدة: ")}</strong>
                      {t(r.durationEn, r.durationAr)}
                    </div>
                    <div>
                      <strong>{t("Availability: ", "التوافر: ")}</strong>
                      {t(r.availabilityEn, r.availabilityAr)}
                    </div>
                    <div className="md:col-span-2">
                      <strong>{t("Inclusions: ", "ما تشمله الرحلة: ")}</strong>
                      {t(r.inclusionsEn, r.inclusionsAr)}
                    </div>
                    <div>
                      <strong>{t("Price & Coverage: ", "السعر وما يغطيه: ")}</strong>
                      {t(r.pricingEn, r.pricingAr)}
                    </div>
                    <div>
                      <strong>{t("Cancellation Terms: ", "شروط الإلغاء: ")}</strong>
                      {t(r.cancellationEn, r.cancellationAr)}
                    </div>
                  </div>
                </div>
              </Reveal>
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
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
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
