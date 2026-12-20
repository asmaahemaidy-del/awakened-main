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
    id: "discovery",
    badgeEn: "Step 1 · Introductory",
    badgeAr: "الخطوة ١ · تعريفي",
    titleEn: "Free Discovery Call",
    titleAr: "مكالمة استكشافية مجانية",
    priceEn: "Free — 15 minutes",
    priceAr: "مجانية — ١٥ دقيقة",
    subEn: "Understand your initial needs and how Awakened works",
    subAr: "لفهم احتياجاتك الأولية وآلية عمل أوايكند",
    features: [
      { en: "Complimentary 15-minute introductory conversation", ar: "محادثة تعريفية مجانية لمدة ١٥ دقيقة" },
      { en: "Ask questions about coaching or corporate support", ar: "طرح أسئلتك حول التوجيه الفردي أو الدعم المؤسسي" },
      { en: "No commitment or payment required", ar: "دون أي التزام أو دفع مسبق" },
    ],
    ctaType: "discovery",
    highlight: false,
  },
  {
    id: "individual-session",
    badgeEn: "Step 4 · Individual Session",
    badgeAr: "الخطوة ٤ · جلسة فردية",
    titleEn: "Individual Coaching Session",
    titleAr: "جلسة التوجيه الفردية",
    priceEn: "From QAR 600 — 60 minutes",
    priceAr: "ابتداءً من ٦٠٠ ر.ق — ٦٠ دقيقة",
    subEn: "Exact QAR fee confirmed after matching prior to booking",
    subAr: "يُؤكَّد السعر الدقيق بالريال بعد المواءمة وقبل الحجز",
    features: [
      { en: "Delivered by your matched independent professional", ar: "يقدّمها المختص المستقل الملائم لك" },
      { en: "Tailored 60-minute one-to-one coaching", ar: "جلسة توجيه فردية مخصّصة لمدة ٦٠ دقيقة" },
      { en: "Coordinated scheduling & coded privacy email", ar: "تنسيق المواعيد وبريد إلكتروني مرمّز للخصوصية" },
    ],
    ctaType: "post-match",
    highlight: false,
  },
  {
    id: "plan-4",
    badgeEn: "Step 4 · Structured Plan",
    badgeAr: "الخطوة ٤ · خطة منظّمة",
    titleEn: "Structured Coaching (4-Session Plan)",
    titleAr: "التوجيه المنظّم (خطة ٤ جلسات)",
    priceEn: "Tailored QAR Quote",
    priceAr: "عرض سعر مخصص بالريال",
    subEn: "4 × 60-min coaching sessions · Calculated after matching",
    subAr: "٤ جلسات توجيه (٦٠ دقيقة) · تُسعَّر بعد المواءمة",
    features: [
      { en: "Four 60-minute coaching sessions following your assessment", ar: "أربع جلسات توجيه (٦٠ دقيقة) تلي جلسة التقييم" },
      { en: "Priced per your matched professional's agreed rate", ar: "تُحتسب وفق رسوم المختص المختار وتُؤكَّد قبل الدفع" },
      { en: "Personal Coaching Action Plans & coordinated follow-up", ar: "خطط عمل شخصية ومتابعة منسّقة عبر أوايكند" },
    ],
    ctaType: "post-match",
    highlight: true,
  },
  {
    id: "plan-8",
    badgeEn: "Step 4 · Extended Plan",
    badgeAr: "الخطوة ٤ · خطة ممتدة",
    titleEn: "Extended Coaching (8-Session Plan)",
    titleAr: "التوجيه الممتد (خطة ٨ جلسات)",
    priceEn: "Tailored QAR Quote",
    priceAr: "عرض سعر مخصص بالريال",
    subEn: "8 × 60-min coaching sessions · Calculated after matching",
    subAr: "٨ جلسات توجيه (٦٠ دقيقة) · تُسعَّر بعد المواءمة",
    features: [
      { en: "Eight 60-minute coaching sessions following your assessment", ar: "ثماني جلسات توجيه (٦٠ دقيقة) تلي جلسة التقييم" },
      { en: "Complete QAR quotation confirmed in writing prior to payment", ar: "تأكيد السعر الكامل بالريال كتابياً قبل أي دفع" },
      { en: "Coordinated scheduling & ongoing review checkpoints", ar: "جدولة منسّقة ونقاط مراجعة دورية للتقدم" },
    ],
    ctaType: "post-match",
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
      { en: "Accommodation arranged & paid directly with the hotel provider", ar: "تُرتَّب الإقامة الفندقية وتُسدد مباشرة لمزود الإقامة" },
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
      { en: "Hotel accommodation arranged & paid directly with the provider", ar: "تُرتَّب الإقامة الفندقية وتُسدد مباشرة مع مزود الإقامة" },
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
      { en: "Quotations separate Awakened fees from direct hotel/venue charges", ar: "تفصل العروض أتعاب أوايكند عن رسوم الفنادق والمواقع المباشرة" },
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
            {t("Service 02 · Step 02 · Paid 90-Minute Assessment", "الخدمة ٠٢ · الخطوة ٠٢ · جلسة التقييم المدفوعة (٩٠ دقيقة)")}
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

          <div className="flex flex-col items-center justify-center gap-3 mb-5">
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
              className="text-xs underline"
              style={{ fontFamily: fontBody, color: "#2E4A32" }}
            >
              {t("New to Awakened? Start with your Free 15-Minute Discovery Call →", "جديد لدى أوايكند؟ ابدأ بمكالمتك الاستكشافية المجانية (١٥ دقيقة) ←")}
            </Link>
          </div>

          <p style={{ fontFamily: fontBody, fontSize: "0.78rem", color: "#2E4A32" }}>
            {t(book.discovery.emailNote.en, book.discovery.emailNote.ar)}
          </p>
        </div>
      </section>

      {/* SECTION 02B: SIMPLIFIED COACHING SESSIONS & PLANS */}
      <section id="sessions" style={{ background: "#FAF7F2", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 pt-12 pb-10">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t("Service 02 · Coaching Sessions & Plans", "الخدمة ٠٢ · جلسات وخطط التوجيه")}
          </p>
          <h3 style={{ fontFamily: fontHead, fontSize: "clamp(1.7rem, 3.2vw, 2.6rem)", color: "#1A2B1C", fontWeight: 400 }}>
            {t("Simple Public Coaching Options", "خيارات التوجيه الفردي المبسّطة")}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t(
              "The 90-minute Coaching Needs Assessment (QAR 1,250) is an explicit, separate service conducted prior to coaching. Once you review your professional matches, the exact QAR price for an individual 60-minute session (from QAR 600) or a structured 4-session or 8-session plan is calculated from your selected professional's agreed rate and confirmed in writing prior to payment.",
              "تُعد جلسة تقييم الاحتياجات (٩٠ دقيقة · ١٬٢٥٠ ر.ق) خدمة مستقلة تُجرى قبل بدء التوجيه. وبعد استعراض الترشيحات، يُحدَّد السعر الدقيق بالريال القطري للجلسة الفردية (ابتداءً من ٦٠٠ ر.ق / ٦٠ دقيقة) أو خطة ٤ أو ٨ جلسات وفق رسوم المختص المختار ويُؤكَّد كتابياً قبل الدفع.",
            )}
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-8 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COACHING_OPTIONS.map((opt) => (
              <div
                key={opt.id}
                className="flex flex-col p-7"
                style={{
                  background: opt.highlight ? "#1A2B1C" : "#FFFFFF",
                  border: opt.highlight ? "none" : "1px solid #E0D9CE",
                }}
              >
                <span
                  className="text-xs tracking-[0.18em] uppercase px-3 py-1 font-medium self-start mb-5"
                  style={{
                    fontFamily: fontBody,
                    background: opt.highlight ? "rgba(201,168,76,0.2)" : "#E6EFE5",
                    color: opt.highlight ? "#F0D58A" : "#1B4221",
                  }}
                >
                  {t(opt.badgeEn, opt.badgeAr)}
                </span>
                <h4 className="text-xl mb-2" style={{ fontFamily: fontHead, color: opt.highlight ? "#F7F4EE" : "#1A2B1C", fontWeight: 500 }}>
                  {t(opt.titleEn, opt.titleAr)}
                </h4>
                <p className="text-2xl font-light mb-1" style={{ fontFamily: fontHead, color: opt.highlight ? "#F0D58A" : "#1A2B1C" }}>
                  {t(opt.priceEn, opt.priceAr)}
                </p>
                <p className="text-xs mb-5" style={{ fontFamily: fontBody, color: opt.highlight ? "#D4E7CF" : "#2E4A32", lineHeight: 1.6 }}>
                  {t(opt.subEn, opt.subAr)}
                </p>
                <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                  {opt.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span style={{ color: opt.highlight ? "#C9A84C" : "#244528", fontWeight: "bold" }}>—</span>
                      <span className="text-xs" style={{ fontFamily: fontBody, color: opt.highlight ? "#F0F5EE" : "#1B3320", lineHeight: 1.6 }}>
                        {t(f.en, f.ar)}
                      </span>
                    </li>
                  ))}
                </ul>
                {opt.ctaType === "discovery" ? (
                  <Link
                    to="/contact?category=coaching"
                    className="block text-center w-full py-3.5 text-xs tracking-[0.14em] uppercase font-semibold no-underline"
                    style={{
                      fontFamily: fontBody,
                      background: "#141F15",
                      color: "#FFFFFF",
                    }}
                  >
                    {t("Book Your Free Discovery Call", "احجز مكالمتك المجانية")}
                  </Link>
                ) : (
                  <Link
                    to="/contact?category=coaching"
                    className="block text-center w-full py-3.5 text-xs tracking-[0.14em] uppercase font-semibold no-underline"
                    style={{
                      fontFamily: fontBody,
                      background: opt.highlight ? "#C9A84C" : "#141F15",
                      color: opt.highlight ? "#141F15" : "#FFFFFF",
                    }}
                  >
                    {t("Enquire / Confirmed After Match", "استفسار / يُؤكَّد بعد المواءمة")}
                  </Link>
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
          <p className="text-sm max-w-3xl leading-relaxed" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t(
              "Awakened curates and coordinates retreat experiences with selected venues and independent service providers. Accommodation arrangements and payments are made directly with the relevant accommodation provider unless an alternative arrangement is expressly confirmed and legally authorised. All retreats are enquiry-only with no combined accommodation checkout.",
              "تتولى أوايكند تصميم تجارب الرحلات وتنسيقها مع المواقع المختارة ومقدمي الخدمات المستقلين. وتُجرى ترتيبات وسداد الإقامة الفندقية مباشرة مع مزود الإقامة المعني ما لم يُؤكَّد ترتيب بديل صراحةً وبشكل مرخَّص قانونياً. جميع الرحلات متاحة بالاستفسار فقط دون إجراءات دفع مجمّعة للإقامة.",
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
                  {t("Needs Assessment, Coaching Sessions & Plans", "جلسة التقييم وجلسات وخطط التوجيه")}
                </p>
                <p className="text-sm leading-relaxed m-0" style={{ fontFamily: fontBody, color: "#1D3320" }}>
                  {t(
                    "Reschedule or cancel at least 24 hours before for a free reschedule or full refund. Cancellations between 4–24 hours receive a 50% refund; under 4 hours or no-show is non-refundable. Once the 90-minute assessment has taken place, it is non-refundable (one complimentary re-match is offered if needed). For 4-session and 8-session coaching plans confirmed after matching, exact QAR totals, validity and cancellation terms are confirmed in writing prior to payment.",
                    "يمكن إعادة الجدولة مجاناً أو استرداد كامل المبلغ قبل الموعد بـ 24 ساعة على الأقل. الإلغاء بين 4 و24 ساعة يسترد 50%، وأقل من 4 ساعات أو عدم الحضور غير مسترد. بعد انعقاد جلسة التقييم (90 دقيقة) لا يُسترد رسمها (مع إعادة مواءمة مجانية عند الحاجة). وبالنسبة لخطط التوجيه من ٤ أو ٨ جلسات المعتمدة بعد المواءمة، يُؤكَّد السعر الإجمالي بالريال والصلاحية وشروط الإلغاء كتابياً قبل الدفع.",
                  )}
                </p>
              </div>
              <div className="p-6" style={{ background: "#FAF7F2", borderInlineStart: "2px solid #2E4A32" }}>
                <p className="text-xs tracking-[0.18em] uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                  {t("Private & Group Retreats", "رحلات العافية الخاصة والجماعية")}
                </p>
                <p className="text-sm leading-relaxed m-0" style={{ fontFamily: fontBody, color: "#1D3320" }}>
                  {t(
                    "Awakened curates and coordinates retreat experiences; hotel accommodation arrangements and payments are made directly with the accommodation provider unless expressly confirmed otherwise and legally authorised. Before commitment, Awakened discloses Awakened's QAR programme fees separately from direct accommodation/third-party costs, payment recipients, and separate cancellation rules. For Awakened programme fees: >60 days before start: refundable less specifically disclosed non-recoverable third-party costs (any proposed 20% planning deposit remains subject to Qatar legal review); 30–60 days: 50% refund of Awakened fees; <30 days or no-show: non-refundable (transferable with 7 days' written notice). Direct hotel payments follow that hotel's refund policy.",
                    "تصمم أوايكند وتنسق تجارب الرحلات؛ وتُجرى ترتيبات وسداد الإقامة الفندقية مباشرة مع مزود الإقامة ما لم يُؤكَّد خلاف ذلك صراحةً وبشكل مرخَّص قانونياً. وقبل الالتزام، تفصح أوايكند عن رسوم البرنامج بالريال القطري منفصلةً عن تكاليف الإقامة والأطراف الثالثة والجهة المستلمة وشروط الإلغاء. لرسوم برنامج أوايكند: أكثر من 60 يوماً: تُسترد مخصوماً منها التكاليف غير المستردة لأطراف ثالثة المُفصح عنها (ويخضع أي تخصيص لعربون تخطيط 20% للمراجعة القانونية في قطر)؛ 30–60 يوماً: استرداد 50%؛ أقل من 30 يوماً: غير مسترد (قابل للنقل بإشعار كتابي قبل 7 أيام). وتخضع دفعات الفندق المباشرة لسياسة الفندق.",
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
