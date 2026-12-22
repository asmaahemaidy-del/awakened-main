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

const COACHING_OPTIONS = [
  {
    id: "individual-session",
    badgeEn: "Step 4 · Individual Session",
    badgeAr: "الخطوة ٤ · جلسة فردية",
    titleEn: "Individual Coaching Session",
    titleAr: "جلسة التوجيه الفردية",
    priceEn: "From QAR 600 — 60 minutes",
    priceAr: "ابتداءً من ٦٠٠ ر.ق — ٦٠ دقيقة",
    subEn: "Delivered by your chosen independent professional; exact QAR rate confirmed before booking",
    subAr: "يقدّمها المختص المستقل المختار؛ ويُؤكَّد السعر الدقيق بالريال قبل الحجز",
    features: [
      { en: "Tailored 60-minute one-to-one coaching following assessment", ar: "جلسة توجيه فردية مخصّصة (٦٠ دقيقة) بعد التقييم" },
      { en: "Coordinated scheduling & coded privacy email", ar: "تنسيق المواعيد وبريد إلكتروني مرمّز للخصوصية" },
    ],
    highlight: false,
  },
  {
    id: "plan-4",
    badgeEn: "Step 4 · Four-Session Plan",
    badgeAr: "الخطوة ٤ · خطة ٤ جلسات",
    titleEn: "Four-Session Coaching Plan",
    titleAr: "خطة التوجيه (٤ جلسات)",
    priceEn: "Tailored QAR Quote",
    priceAr: "عرض سعر مخصص بالريال",
    subEn: "4 × 60-min coaching sessions (assessment separate)",
    subAr: "٤ جلسات توجيه (٦٠ دقيقة) بعد التقييم المستقل",
    features: [
      { en: "Calculated after matching from your professional's agreed rate", ar: "تُحتسب بعد المواءمة وفق رسوم المختص وتُؤكَّد قبل الدفع" },
      { en: "Personal Coaching Action Plans & coordinated follow-up", ar: "خطط عمل شخصية ومتابعة منسّقة عبر أوايكند" },
    ],
    highlight: true,
  },
  {
    id: "plan-8",
    badgeEn: "Step 4 · Eight-Session Plan",
    badgeAr: "الخطوة ٤ · خطة ٨ جلسات",
    titleEn: "Eight-Session Coaching Plan",
    titleAr: "خطة التوجيه (٨ جلسات)",
    priceEn: "Tailored QAR Quote",
    priceAr: "عرض سعر مخصص بالريال",
    subEn: "8 × 60-min coaching sessions (assessment separate)",
    subAr: "٨ جلسات توجيه (٦٠ دقيقة) بعد التقييم المستقل",
    features: [
      { en: "Complete QAR quotation confirmed in writing prior to payment", ar: "تأكيد السعر الكامل بالريال كتابياً قبل أي دفع" },
      { en: "Coordinated scheduling & ongoing review checkpoints", ar: "جدولة منسّقة ونقاط مراجعة دورية للتقدم" },
    ],
    highlight: false,
  },
];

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
      { en: "Reserve your experience spot; optional hotel/venue reservation support or book directly on your own", ar: "احجز مقعد التجربة؛ مع خدمة حجز فندقي/مكان اختيارية أو حرية الحجز بنفسك مباشرة" },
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
      { en: "Includes reserved retreat spots; full right to book accommodation independently on your own or via optional reservation support", ar: "يشمل حجز مقاعد التجربة، مع كامل الحق في حجز الإقامة بنفسك مباشرة أو عبر خدمة الحجز الاختيارية" },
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
      { en: "Quotations separate Awakened reservation & programme fees from venue/hotel charges (optional venue reservation or direct client booking)", ar: "تفصل العروض رسوم الحجز والبرنامج من أوايكند عن رسوم الفندق والموقع (بحجز اختياري أو حجز مباشر من المؤسسة)" },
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
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";
  const location = useLocation();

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
          "Pricing & Booking | Discovery Call, Assessment & Retreats | Awakened Qatar",
          "الأسعار والحجز | المكالمة الاستكشافية والتقييم والرحلات | أوايكند قطر",
        )}
        description={t(
          "Simple QAR pricing for Awakened's free 15-minute discovery call, 90-minute Coaching Needs Assessment (QAR 1,250), coaching sessions from QAR 600, 4- and 8-session plans, corporate proposals and retreats.",
          "أسعار واضحة بالريال القطري للمكالمة الاستكشافية المجانية (١٥ دقيقة)، وجلسة تقييم الاحتياجات (٩٠ دقيقة · ١٬٢٥٠ ر.ق)، وجلسات التوجيه ابتداءً من ٦٠٠ ر.ق، وخطط ٤ و٨ جلسات، وبرامج الشركات والرحلات.",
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

      {/* ROUTE 1: CORPORATE WELLNESS & EMPLOYEE WELLBEING */}
      <section id="corporate" style={{ background: "#F5F1EA", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 py-16">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-3 font-semibold" style={{ fontFamily: fontBody, color: "#284D2D" }}>
            {t("Route 1 · Primary Commercial Division", "المسار ١ · القسم الرئيسي للشركات")}
          </p>
          <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#1A2B1C", fontWeight: 400, marginBottom: 14 }}>
            {t("Corporate Wellness & Employee Wellbeing", "العافية المؤسسية ورفاهية الموظفين")}
          </h2>
          <p className="max-w-3xl mb-3" style={{ fontFamily: fontBody, fontSize: "0.95rem", color: "#2E4A32", lineHeight: 1.8 }}>
            {t(
              "Tell us about your organisation’s priorities and workforce. Our team will arrange an initial consultation and prepare a tailored proposal following the appropriate needs assessment.",
              "أخبرنا عن أولويات مؤسستك وفريق عملك. سيرتب فريقنا استشارة أولية ويُعد مقترحاً مخصصاً بالريال القطري بعد إجراء التقييم المناسب للاحتياجات.",
            )}
          </p>
          <p className="text-xs mb-8" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t(
              "Initial corporate enquiries and introductory scoping discussions do not require any upfront payment.",
              "لا تتطلب الاستفسارات المؤسسية الأولية ومناقشات تحديد النطاق أي دفع مسبق.",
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
              {t("Explore Corporate Wellness →", "تصفح صفحة العافية المؤسسية ←")}
            </Link>
          </div>
        </div>
      </section>

      {/* ROUTE 2: INDIVIDUAL COACHING & PROFESSIONAL MATCHING */}
      <section id="coaching" style={{ background: "var(--brand-cream)", padding: "68px 24px", borderTop: "1px solid #DFD7C9", scrollMarginTop: 80 }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: fontBody,
              fontSize: isAr ? "0.82rem" : "0.65rem",
              letterSpacing: isAr ? 0 : "0.22em",
              textTransform: isAr ? "none" : "uppercase",
              color: "#284D2D",
              fontWeight: 600,
              marginBottom: 10,
            }}
          >
            {t("Route 2 · Personal Support", "المسار ٢ · الدعم الفردي")}
          </p>
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <h2
              style={{
                fontFamily: fontHead,
                fontSize: isAr ? "clamp(1.8rem,4vw,2.6rem)" : "clamp(1.9rem,4vw,2.8rem)",
                fontWeight: 400,
                color: "var(--brand-forest)",
                margin: 0,
              }}
            >
              {t("Individual Coaching & Professional Matching", "التوجيه الفردي والمواءمة المهنية")}
            </h2>
            <Link to="/individuals" className="text-xs underline font-semibold" style={{ fontFamily: fontBody, color: "#1A2B1C" }}>
              {t("View coaching process →", "عرض تفاصيل التوجيه الفردي ←")}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-start mb-4">
            {[
              { labelEn: "Free 15-minute discovery call", labelAr: "مكالمة استكشافية مجانية (١٥ دقيقة)", valEn: "Free", valAr: "مجانية" },
              { labelEn: "90-minute Coaching Needs Assessment", labelAr: "جلسة تقييم احتياجات التوجيه (٩٠ دقيقة)", valEn: "QAR 1,250 (~$343 USD indicative)", valAr: "١٬٢٥٠ ر.ق (~343 دولار تقديري)" },
              { labelEn: "Individual coaching sessions", labelAr: "جلسات التوجيه الفردية (٦٠ دقيقة)", valEn: "From QAR 600 / 60 minutes", valAr: "ابتداءً من ٦٠٠ ر.ق / ٦٠ دقيقة" },
              { labelEn: "4-session and 8-session plans", labelAr: "خطتا ٤ جلسات و٨ جلسات", valEn: "Quoted in QAR after matching", valAr: "تُسعَّر بالريال بعد المواءمة" },
            ].map((row) => (
              <div key={row.labelEn} className="p-4" style={{ background: "#FFFFFF", border: "1px solid #DFD7C9" }}>
                <p className="text-xs font-semibold mb-1.5" style={{ fontFamily: fontBody, color: "#1A2B1C" }}>
                  {t(row.labelEn, row.labelAr)}
                </p>
                <p className="text-sm font-medium m-0" style={{ fontFamily: fontBody, color: "#284D2D" }}>
                  {t(row.valEn, row.valAr)}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs mb-6" style={{ fontFamily: fontBody, color: "#2E4A32", lineHeight: 1.7 }}>
            {t(
              "The Coaching Needs Assessment (QAR 1,250) is an independent, non-clinical question-based scoring evaluation separate from subsequent coaching sessions and 4- or 8-session coaching plans. Lowest-scoring domains guide matching with up to 3 suitable independent coaches (including health & wellness, lifestyle, career, or leadership coaches) strictly for coaching — never diagnosis, therapy, or medical treatment.",
              "تُعد جلسة تقييم الاحتياجات (١٬٢٥٠ ر.ق) تقييماً أولياً غير سريري يعتمد على نظام نقاط منظم لتحديد المجالات الأقل درجة ومنفصلاً عن الجلسات اللاحقة وخطط ٤ أو ٨ جلسات؛ حيث تساعد النتائج في ترشيح حتى ٣ مدربين مستقلين مناسبين (بما في ذلك مدربي الصحة والعافية أو المسار المهني أو القيادة) للتوجيه فقط دون علاج أو تشخيص.",
            )}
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
                  "I confirm my consent prior to booking the assessment: coaching is delivered by independent professionals coordinated by Awakened without routine session recording, and I agree to the ",
                  "أؤكد موافقتي قبل حجز التقييم: يُقدَّم التوجيه عبر مختصين مستقلين بتنسيق من أوايكند دون تسجيل روتيني للجلسات، وأوافق على ",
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

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact?category=coaching"
              className="px-6 py-3.5 text-xs tracking-[0.14em] uppercase font-semibold no-underline"
              style={{ fontFamily: fontBody, border: "1.5px solid #1A2B1C", color: "#1A2B1C", background: "#FFFFFF" }}
            >
              {t("Book Free Discovery Call", "حجز مكالمة استكشافية مجانية")}
            </Link>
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
                  subtitleEn: "Paid 1:1 session · 90 minutes · Up to 3 suitable professional recommendations",
                  subtitleAr: "جلسة فردية مدفوعة · ٩٠ دقيقة · حتى ٣ ترشيحات لمختصين مناسبين",
                  priceQAR: "QAR 1,250",
                  priceUSD: toUSDIndicative(125000, isAr),
                  priceQar: 1250,
                  amountQar: 1250,
                  price: 125000,
                })
              }
              className="px-7 py-3.5 text-xs tracking-[0.14em] uppercase font-semibold border-none cursor-pointer"
              style={{ fontFamily: fontBody, background: "var(--brand-forest)", color: "#FFFFFF" }}
            >
              {t("Book Coaching Needs Assessment", "حجز تقييم احتياجات التوجيه (١٬٢٥٠ ر.ق)")}
            </button>
            <Link
              to="/contact?category=coaching"
              className="px-6 py-3.5 text-xs tracking-[0.14em] uppercase font-semibold no-underline"
              style={{ fontFamily: fontBody, background: "#C9A84C", color: "#141F15" }}
            >
              {t("Enquire After Matching", "استفسار للجلسات بعد المواءمة")}
            </Link>
          </div>
        </div>
      </section>

      {/* ROUTE 3: CURATED RETREATS & EXPERIENCES */}
      <section id="retreats" style={{ background: "#F5F1EA", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 pt-16 pb-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase mb-2" style={{ fontFamily: fontBody, color: "#9E7E2E" }}>
                {t("Route 3 · Enquire First", "المسار ٣ · بالاستفسار أولاً")}
              </p>
              <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "#1A2B1C", fontWeight: 400, margin: 0 }}>
                {t("Curated Retreats & Experiences", "رحلات العافية والتجارب المختارة")}
              </h2>
            </div>
            <Link to="/retreats" className="text-xs underline font-semibold" style={{ fontFamily: fontBody, color: "#1A2B1C" }}>
              {t("Explore all retreats & events →", "استكشف تفاصيل الرحلات والفعاليات ←")}
            </Link>
          </div>
          <p className="text-sm max-w-3xl leading-relaxed mb-8" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t(
              "Awakened reserves and coordinates curated retreat spots under its registered reservation activity (799019), and can facilitate venue or hotel reservations upon request while preserving every client's full right to book accommodation or venues independently on their own. Awakened coordination/programme fees are quoted separately in QAR prior to any commitment.",
              "تنسّق أوايكند وتوفّر حجز مقاعد الرحلات والتجارب المختارة وفق نشاط الحجوزات المرخّص (٧٩٩٠١٩)، مع إمكانية تسهيل حجز الفندق أو الموقع عند الطلب واحتفاظ كل عميل بكامل حقه في حجز الإقامة أو الموقع بنفسه مباشرة. وتُعرض أتعاب التنسيق والبرنامج من أوايكند بشكل منفصل بالريال القطري قبل أي التزام.",
            )}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {retreats.map((retreat) => (
              <div
                key={retreat.number}
                id={`retreat-${retreat.number}`}
                className="p-6 flex flex-col justify-between"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E0D9CE",
                }}
              >
                <div>
                  <span className="text-xs tracking-[0.15em] uppercase font-semibold block mb-2" style={{ fontFamily: fontBody, color: "#284D2D" }}>
                    {retreat.number} · {t(retreat.tagEn, retreat.tagAr)}
                  </span>
                  <h3 className="text-xl mb-3" style={{ fontFamily: fontHead, color: "#1A2B1C" }}>
                    {t(retreat.en, retreat.ar)}
                  </h3>
                  <p className="text-xs mb-4 leading-relaxed" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                    {t(retreat.priceNoteEn, retreat.priceNoteAr)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEnquiryModal({ en: retreat.en, ar: retreat.ar })}
                  className="w-full py-3 text-xs tracking-[0.14em] uppercase font-semibold border-none cursor-pointer"
                  style={{
                    fontFamily: fontBody,
                    background: "#141F15",
                    color: "#FFFFFF",
                  }}
                >
                  {t("Request an Itinerary & Quotation", "طلب البرنامج وعرض السعر")}
                </button>
              </div>
            ))}
          </div>

          {/* CONCISE CANCELLATION & REFUND NOTICE */}
          <div className="p-6 rounded" style={{ background: "#FFFFFF", border: "1px solid #DFD7C9" }}>
            <p className="text-xs tracking-[0.18em] uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
              {t("Payment, Cancellation & Refund Terms", "شروط الدفع والإلغاء والاسترداد")}
            </p>
            <p className="text-sm leading-relaxed m-0" style={{ fontFamily: fontBody, color: "#1D3320" }}>
              {t(
                "Applicable payment, cancellation and refund terms will be provided in writing with your confirmed itinerary, quotation or service confirmation before any booking commitment. For general terms prior to booking, please review our ",
                "تُقدَّم شروط الدفع والإلغاء والاسترداد المطبقة كتابياً مع البرنامج المؤكد أو عرض السعر أو تأكيد الخدمة قبل أي التزام بالحجز. للاطلاع على الشروط العامة، يرجى مراجعة ",
              )}
              <Link to="/refund-policy" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                {t("Refund Policy", "سياسة الاسترداد")}
              </Link>{" "}
              {t("and ", "و")}
              <Link to="/terms" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                {t("Terms of Service", "شروط الخدمة")}
              </Link>
              .
            </p>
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
