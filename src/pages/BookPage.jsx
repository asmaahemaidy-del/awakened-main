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

const PRIMARY_SESSION_SKU = "019dce10-primary-session-1747qar";

function toUSDIndicative(qarHalalas, isAr = false) {
  const usd = Math.round(qarHalalas / 100 / 3.64).toLocaleString("en-US");
  return isAr ? `~$${usd} دولار (تقديري)` : `~$${usd} USD (indicative)`;
}

const packages = [
  {
    skuId: "019dce10-c3f0-7669-ac04-e245507ba5c0",
    tier: "Starter",
    tierAr: "البداية",
    sessions: "Assessment + 2 Sessions (3 Total)",
    sessionsAr: "تقييم + جلستان (٣ مواعيد)",
    price: 494700,
    descEn:
      "Includes 1 Coaching Needs Assessment (90 min) plus 2 personalised coaching sessions (3 appointments total).",
    descAr:
      "تتضمن جلسة تقييم الاحتياجات والمواءمة (90 دقيقة) بالإضافة إلى جلستي توجيه مخصصتين (إجمالي ٣ مواعيد).",
    features: [
      { en: "1 × Coaching Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
      { en: "2 personalised coaching sessions (3 total appointments)", ar: "٢ × جلستا توجيه مخصصتان (إجمالي ٣ مواعيد)" },
      { en: "Validity: 4 months · 24h+ free reschedule · Pro-rata unused rules apply", ar: "الصلاحية: ٤ أشهر · إعادة جدولة قبل ٢٤+ ساعة · شروط الجلسات غير المستخدمة" },
      { en: "Assessment already included (upgrade credit rule applies to Core/Immersive)", ar: "التقييم مشمول في الباقة (رصيد الترقية ينطبق على الأساسية والمكثفة)" },
    ],
    highlight: false,
  },
  {
    skuId: "019dce10-cd64-7799-ae81-3b479a68c7b4",
    tier: "Core",
    tierAr: "الأساسية",
    sessions: "Assessment + 5 Sessions (6 Total)",
    sessionsAr: "تقييم + ٥ جلسات (٦ مواعيد)",
    price: 969700,
    descEn:
      "Includes 1 Coaching Needs Assessment (90 min) plus 5 personalised coaching sessions (6 appointments total). Standalone assessment fee credited in full.",
    descAr:
      "تتضمن جلسة تقييم الاحتياجات والمواءمة (90 دقيقة) بالإضافة إلى ٥ جلسات توجيه مخصصة (إجمالي ٦ مواعيد). يُحتسب رسم التقييم المنفرد كاملاً كرصيد مخصوم.",
    features: [
      { en: "1 × Coaching Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
      { en: "5 personalised coaching sessions (6 total appointments)", ar: "٥ × جلسات توجيه مخصصة (إجمالي ٦ مواعيد)" },
      { en: "Assessment credit: QAR 1,747 credited in full if upgrading after assessment", ar: "رصيد التقييم: يُخصم ١٬٧٤٧ ر.ق بالكامل عند الترقية بعد جلسة التقييم" },
      { en: "Validity: 4 months · 24h+ free reschedule · Pro-rata unused rules apply", ar: "الصلاحية: ٤ أشهر · إعادة جدولة قبل ٢٤+ ساعة · شروط الجلسات غير المستخدمة" },
    ],
    highlight: true,
  },
  {
    skuId: "019dce10-d42f-737d-bd6d-dce6efe7d464",
    tier: "Immersive",
    tierAr: "المكثفة",
    sessions: "Assessment + 11 Sessions (12 Total)",
    sessionsAr: "تقييم + ١١ جلسة (١٢ موعداً)",
    price: 1879700,
    descEn:
      "Includes 1 Coaching Needs Assessment (90 min) plus 11 personalised coaching sessions (12 appointments total). Standalone assessment fee credited in full.",
    descAr:
      "تتضمن جلسة تقييم الاحتياجات والمواءمة (90 دقيقة) بالإضافة إلى ١١ جلسة توجيه مخصصة (إجمالي ١٢ موعداً). يُحتسب رسم التقييم المنفرد كاملاً كرصيد مخصوم.",
    features: [
      { en: "1 × Coaching Needs Assessment & Top-3 Shortlist (90 min)", ar: "١ × جلسة تقييم الاحتياجات وقائمة بأفضل ٣ مستشارين (٩٠ دقيقة)" },
      { en: "11 personalised coaching sessions (12 total appointments)", ar: "١١ × جلسة توجيه مخصصة (إجمالي ١٢ موعداً)" },
      { en: "Assessment credit: QAR 1,747 credited in full if upgrading after assessment", ar: "رصيد التقييم: يُخصم ١٬٧٤٧ ر.ق بالكامل عند الترقية بعد جلسة التقييم" },
      { en: "Validity: 4 months · 24h+ free reschedule · Pro-rata unused rules apply", ar: "الصلاحية: ٤ أشهر · إعادة جدولة قبل ٢٤+ ساعة · شروط الجلسات غير المستخدمة" },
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
    price: 755e3,
    priceNoteEn: "Indicative starting guide — confirmed per itinerary & partner venue",
    priceNoteAr: "تقدير مبدئي — يُؤكَّد حسب البرنامج والموقع الشريك",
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
    price: 35e4,
    priceNoteEn: "Indicative per person — confirmed once cohort dates open",
    priceNoteAr: "تقدير للشخص — يُؤكَّد عند فتح التسجيل للدفعة",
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

// Uses EventsPage pricing as confirmed; Art of Rest rescheduled to March 2027.
const events = [
  {
    skuId: "019dce11-2788-749a-ac80-a3d248c38fa7",
    en: "The Art of Rest",
    ar: "فن الراحة",
    typeEn: "Masterclass",
    typeAr: "ماستركلاس",
    date: "March 2027",
    dateAr: "مارس ٢٠٢٧",
    price: 67500,
    location: "Doha, Qatar",
    locationAr: "الدوحة، قطر",
  },
  {
    skuId: "019dce11-33ea-74f8-938f-5c60c3ac7dee",
    en: "Stillness in Motion",
    ar: "السكون في الحركة",
    typeEn: "Weekend Retreat",
    typeAr: "رحلة نهاية الأسبوع",
    date: "22–23 January 2027",
    dateAr: "٢٢–٢٣ يناير ٢٠٢٧",
    price: 162e3,
    location: "Qatar",
    locationAr: "قطر",
  },
  {
    skuId: "019dce11-4118-74ac-ab8d-120ae0d02f1b",
    en: "Leadership & Longevity",
    ar: "القيادة والاستدامة الشخصية",
    typeEn: "Workshop",
    typeAr: "ورشة عمل",
    date: "February 2027",
    dateAr: "فبراير ٢٠٢٧",
    price: 85500,
    location: "Doha, Qatar",
    locationAr: "الدوحة، قطر",
  },
  {
    skuId: "019dce5f-300a-73da-9b2f-50ac3c32c546",
    en: "Curated Book Club",
    ar: "نادي الكتاب المختار",
    typeEn: "Book Club",
    typeAr: "نادي الكتاب",
    date: "Monthly (2026–2027)",
    dateAr: "شهرياً (٢٠٢٦–٢٠٢٧)",
    price: 45e3,
    location: "Doha, Qatar",
    locationAr: "الدوحة، قطر",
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
          "Pricing & Booking | Coaching Assessment, Packages & Retreats | Awakened Qatar",
          "الأسعار والحجز | تقييم التوجيه والباقات والرحلات | أوايكند قطر",
        )}
        description={t(
          "Transparent QAR pricing and indicative USD equivalents for Awakened's 90-minute Coaching Needs Assessment (QAR 1,747), advisory packages, corporate proposals and retreats.",
          "أسعار واضحة بالريال القطري وتقديرات بالدولار لجلسة تقييم احتياجات التوجيه (90 دقيقة · 1,747 ر.ق) والباقات الاستشارية وبرامج الشركات والرحلات.",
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

      {/* PAID 90-MIN ASSESSMENT + CONSENT CHECKBOX BEFORE PAYMENT */}
      <section id="matching" style={{ background: "var(--brand-cream)", padding: "72px 24px", scrollMarginTop: 80 }}>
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
            {t(book.discovery.eyebrow.en, book.discovery.eyebrow.ar)}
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
                  priceQAR: "QAR 1,747",
                  priceUSD: toUSDIndicative(174700, isAr),
                  priceQar: 1747,
                  amountQar: 1747,
                  price: 174700,
                })
              }
              className="px-8 py-3.5 text-xs tracking-[0.15em] uppercase font-semibold border-none cursor-pointer"
              style={{ fontFamily: fontBody, background: "var(--brand-forest)", color: "#FFFFFF" }}
            >
              {t("Book Assessment — QAR 1,747 (~$480 USD indicative)", "حجز جلسة التقييم — ١٬٧٤٧ ر.ق (~480 دولار تقديري)")}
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

      {/* SECTION 01: ADVISORY PACKAGES */}
      <section id="sessions" style={{ background: "#FAF7F2", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 pt-20 pb-12">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t("Section 01", "القسم ٠١")}
          </p>
          <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.8rem, 3.5vw, 3rem)", color: "#1A2B1C", fontWeight: 400 }}>
            {t("Optional Advisory Packages", "الباقات الاستشارية الاختيارية")}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t(
              "Each package combines 1 paid 90-minute Coaching Needs Assessment & Matching session (QAR 1,747) with follow-up coaching sessions delivered by your matched independent advisor (session duration confirmed per advisor match prior to booking). Validity is 4 months from purchase. If you book the standalone QAR 1,747 assessment first and later enrol in Core or Immersive, the assessment fee is credited in full toward that package (does not apply separately to Starter). If you choose follow-up single sessions after matching rather than a package, their standalone QAR rate is confirmed upfront upon match.",
              "تجمع كل باقة بين جلسة تقييم الاحتياجات والمواءمة (90 دقيقة · ١٬٧٤٧ ر.ق) وجلسات توجيه متابعة مع المستشار المستقل المختار (وتُؤكد مدة جلسات المتابعة عند المواءمة وقبل الالتزام). صلاحية الباقات ٤ أشهر من تاريخ الشراء. وعند حجز جلسة التقييم أولاً ثم الاشتراك لاحقاً في الباقة الأساسية (Core) أو المكثفة (Immersive)، يُخصم رسم التقييم كاملاً من قيمة الباقة. وفي حال اختيار جلسات متابعة منفردة بعد المواءمة، يُوضَّح سعرها بالريال القطري قبل الحجز.",
            )}
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-8 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.skuId}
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
                <p className="text-3xl font-light" style={{ fontFamily: fontHead, color: pkg.highlight ? "#F7F4EE" : "#1A2B1C" }}>
                  QAR {(pkg.price / 100).toLocaleString("en-QA")}
                </p>
                <p className="text-xs mt-1 mb-4 font-medium" style={{ fontFamily: fontBody, color: pkg.highlight ? "#D4E7CF" : "#244528" }}>
                  {toUSDIndicative(pkg.price, isAr)}
                </p>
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
                      subtitleEn: "Includes 90-min Coaching Needs Assessment & Matching",
                      subtitleAr: "تشمل جلسة تقييم الاحتياجات والمواءمة (٩٠ دقيقة)",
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02: CORPORATE WELLNESS (PROPOSAL-FIRST FLOW) */}
      <section id="corporate" style={{ background: "#1A2B1C", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 py-20">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: fontBody, color: "#C9A84C" }}>
            {t("Section 02 · Proposal-First Flow", "القسم ٠٢ · عرض عمل مخصص أولاً")}
          </p>
          <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.8rem, 3.5vw, 3rem)", color: "#F7F4EE", fontWeight: 400, marginBottom: 16 }}>
            {t("Corporate Wellness & Employee Wellbeing", "العافية المؤسسية ورفاهية الموظفين")}
          </h2>
          <p className="max-w-2xl mb-10" style={{ fontFamily: fontBody, fontSize: "0.95rem", color: "#D6E8D2", lineHeight: 1.85 }}>
            {t(
              "We do not collect upfront corporate deposits online before scoping. Share your organisation's participant size, objectives and timeframe to receive a tailored Corporate Proposal (Essentials, Annual Partnership, or Executive & Leadership).",
              "لا نطلب أي ودائع مؤسسية عبر الإنترنت قبل تحديد نطاق العمل. شاركنا عدد المشاركين والأهداف والإطار الزمني لنرسل لكم عرض عمل مؤسسي مخصص (الباقة الأساسية، الشراكة السنوية، أو باقة القيادة).",
            )}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/organizations#corporate-proposal"
              data-ga-event="book_corporate_proposal"
              data-ga-category="book_corporate"
              className="px-8 py-3.5 text-xs tracking-[0.16em] uppercase font-semibold no-underline"
              style={{ fontFamily: fontBody, background: "#C9A84C", color: "#141F15" }}
            >
              {t("Request a Corporate Proposal", "طلب عرض عمل مؤسسي")}
            </Link>
            <Link
              to="/organizations"
              className="px-8 py-3.5 text-xs tracking-[0.16em] uppercase font-semibold no-underline"
              style={{ fontFamily: fontBody, border: "1px solid #C9A84C", color: "#C9A84C" }}
            >
              {t("View Corporate Package Outlines", "عرض هياكل الباقات المؤسسية")}
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 03: CURATED RETREATS (ENQUIRE ONLY + CLEAR REFUND TERMS) */}
      <section id="retreats" style={{ background: "#F5F1EA", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 pt-20 pb-12">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: fontBody, color: "#9E7E2E" }}>
            {t("Section 03", "القسم ٠٣")}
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
                    <p className="text-lg font-medium mb-2" style={{ fontFamily: fontHead, color: "#1A2B1C" }}>
                      {t("Custom Proposal", "عرض سعر مخصص")}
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

      {/* SECTION 04: EVENTS (EVENTSPAGE PRICING + ENQUIRE TO CONFIRM AVAILABILITY) */}
      <section id="events" style={{ background: "#EDE8DF", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 pt-20 pb-12">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
            {t("Section 04", "القسم ٠٤")}
          </p>
          <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.8rem, 3.5vw, 3rem)", color: "#1A2B1C", fontWeight: 400 }}>
            {t("Events & Workshops", "الفعاليات وورش العمل")}
          </h2>
        </div>
        <div className="max-w-7xl mx-auto px-8 pb-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((ev) => (
            <div key={ev.skuId} className="p-7 flex flex-col justify-between" style={{ background: "#FFFFFF", border: "1px solid #E0D9CE" }}>
              <div>
                <span className="text-xs uppercase px-2.5 py-1 inline-block mb-3 font-semibold" style={{ fontFamily: fontBody, background: "rgba(30,64,36,0.1)", color: "#18381D" }}>
                  {t(ev.typeEn, ev.typeAr)}
                </span>
                <p className="text-xs font-medium mb-2" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                  {t(ev.date, ev.dateAr)} · {t(ev.location, ev.locationAr)}
                </p>
                <h3 className="text-xl mb-4" style={{ fontFamily: fontHead, color: "#1A2B1C" }}>
                  {t(ev.en, ev.ar)}
                </h3>
                <p className="text-2xl font-light" style={{ fontFamily: fontHead, color: "#1A2B1C" }}>
                  QAR {(ev.price / 100).toLocaleString()}
                </p>
                <p className="text-xs mb-6" style={{ fontFamily: fontBody, color: "#244528" }}>
                  {toUSDIndicative(ev.price, isAr)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEnquiryModal({ en: `${ev.en} (${ev.date})`, ar: `${ev.ar} (${ev.dateAr})` })}
                className="w-full py-3 text-xs tracking-[0.14em] uppercase font-semibold border-none cursor-pointer"
                style={{ fontFamily: fontBody, background: "#141F15", color: "#FFFFFF" }}
              >
                {t("Enquire / Register Interest", "استفسر / سجّل اهتمامك")}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 05: COMMUNITY MEMBERSHIP */}
      <section id="membership" style={{ background: "var(--brand-forest)", scrollMarginTop: "80px" }}>
        <div className="max-w-7xl mx-auto px-8 pt-20 pb-12">
          <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ fontFamily: fontBody, color: "var(--brand-gold)" }}>
            {t(book.membership.eyebrow.en, book.membership.eyebrow.ar)}
          </p>
          <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.8rem, 3.5vw, 3rem)", color: "var(--brand-cream)", fontWeight: 400, marginBottom: 14 }}>
            {t(book.membership.heading.en, book.membership.heading.ar)}
          </h2>
          <p className="max-w-2xl" style={{ fontFamily: fontBody, fontSize: "0.95rem", color: "var(--brand-sage-pale)", lineHeight: 1.75 }}>
            {t(book.membership.body.en, book.membership.body.ar)}
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-8 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {book.membership.tiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col p-8"
                style={{
                  border: tier.highlight ? "1px solid var(--brand-gold)" : "1px solid var(--brand-border-mid)",
                  background: tier.highlight ? "var(--brand-gold-bg)" : "var(--brand-overlay-card)",
                }}
              >
                <p className="text-xs tracking-[0.2em] uppercase mb-2 font-semibold" style={{ fontFamily: fontBody, color: "var(--brand-gold)" }}>
                  {t(tier.tier.en, tier.tier.ar)}
                </p>
                <p className="text-2xl mb-2" style={{ fontFamily: fontHead, color: "var(--brand-cream)" }}>
                  {t(tier.name.en, tier.name.ar)}
                </p>
                <p className="text-sm mb-6 flex-1" style={{ fontFamily: fontBody, color: "#E2ECE0", lineHeight: 1.75 }}>
                  {t(tier.desc.en, tier.desc.ar)}
                </p>
                <ul className="list-none p-0 m-0 mb-6 flex flex-col gap-2">
                  {tier.features.map((feat) => (
                    <li key={feat.id} className="text-xs flex gap-2" style={{ fontFamily: fontBody, color: "#EDF5EC" }}>
                      <span style={{ color: "var(--brand-gold)" }}>◦</span>
                      <span>{t(feat.en, feat.ar)}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-2xl" style={{ fontFamily: fontHead, color: tier.highlight ? "var(--brand-gold)" : "var(--brand-cream)" }}>
                  {tier.priceQAR}
                </p>
                <p className="text-xs mb-6" style={{ fontFamily: fontBody, color: "#E2ECE0" }}>
                  {tier.priceUSD}
                </p>
                <Link
                  to="/community#membership"
                  className="block text-center py-3 text-xs tracking-[0.16em] uppercase no-underline font-semibold"
                  style={{
                    fontFamily: fontBody,
                    background: tier.highlight ? "var(--brand-gold)" : "transparent",
                    border: tier.highlight ? "none" : "1px solid var(--brand-gold)",
                    color: tier.highlight ? "var(--brand-forest)" : "var(--brand-gold)",
                  }}
                >
                  {t(tier.cta.en, tier.cta.ar)}
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center mt-8 text-xs" style={{ fontFamily: fontBody, color: "#D4E7CF" }}>
            {t(book.membership.footnote.en, book.membership.footnote.ar)}
          </p>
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
