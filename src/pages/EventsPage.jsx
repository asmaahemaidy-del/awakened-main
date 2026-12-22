import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../i18n/LanguageContext";
import { Seo } from "../components/Seo";
import { RetreatEnquiryModal } from "../components/RetreatEnquiryModal";

function toUSDIndicative(qarHalalas, isAr = false) {
  const usd = Math.round(qarHalalas / 100 / 3.64).toLocaleString("en-US");
  return isAr ? `~$${usd} دولار (تقديري)` : `~$${usd} USD (indicative)`;
}

// Chronological schedule: Jan 2027 -> Feb 2027 -> Mar 2027 -> Ongoing Monthly (2026–2027)
const events = [
  {
    skuId: "019dce11-33ea-74f8-938f-5c60c3ac7dee",
    month: "22–23 January",
    monthAr: "٢٢–٢٣ يناير",
    year: "2027",
    type: "Weekend Retreat",
    typeAr: "رحلة نهاية الأسبوع",
    statusEn: "Status: Enquiry open",
    statusAr: "الحالة: متاح للاستفسار",
    en: "Stillness in Motion",
    ar: "السكون في الحركة",
    location: "Qatar (Independent Partner Venue)",
    locationAr: "قطر (موقع مستقل شريك)",
    price: 162000,
    capacity: "Max 8 participants · 22–23 Jan 2027",
    capacityAr: "حد أقصى ٨ مشاركين · ٢٢–٢٣ يناير ٢٠٢٧",
    descEn:
      "A two-day curated experience exploring movement, breathwork, and mindful presence at a selected venue in Qatar.",
    descAr:
      "تجربة مختارة لمدة يومين (٢٢–٢٣ يناير ٢٠٢٧) تستكشف الحركة والتنفس الواعي والحضور الذهني في موقع مختار بقطر.",
  },
  {
    skuId: "019dce11-4118-74ac-ab8d-120ae0d02f1b",
    month: "February",
    monthAr: "فبراير",
    year: "2027",
    type: "Workshop",
    typeAr: "ورشة عمل",
    statusEn: "Status: Enquiry open",
    statusAr: "الحالة: متاح للاستفسار",
    en: "Leadership & Longevity",
    ar: "القيادة والاستدامة الشخصية",
    location: "Doha, Qatar",
    locationAr: "الدوحة، قطر",
    price: 85500,
    capacity: "Senior leaders · Limited seats",
    capacityAr: "للقادة التنفيذيين · مقاعد محدودة",
    descEn:
      "A half-day workshop for senior leaders on sustainable performance, energy management and practical wellbeing habits.",
    descAr:
      "ورشة عمل لنصف يوم للقادة الكبار حول الأداء المستدام وإدارة الطاقة وعادات العافية العملية.",
  },
  {
    skuId: "019dce11-2788-749a-ac80-a3d248c38fa7",
    month: "March",
    monthAr: "مارس",
    year: "2027",
    type: "Masterclass",
    typeAr: "ماستركلاس",
    statusEn: "Status: Enquiry open",
    statusAr: "الحالة: متاح للاستفسار",
    en: "The Art of Rest",
    ar: "فن الراحة",
    location: "Doha, Qatar",
    locationAr: "الدوحة، قطر",
    price: 67500,
    capacity: "Small-group format · Limited places",
    capacityAr: "مجموعة محدودة · أماكن محدودة",
    descEn:
      "A practical masterclass exploring restorative rest, daily rhythm, sleep habits and sustainable energy management.",
    descAr:
      "ماستركلاس عملي يستكشف الراحة التجددية والإيقاع اليومي وعادات النوم وإدارة الطاقة المستدامة.",
  },
  {
    skuId: "019dce5f-300a-73da-9b2f-50ac3c32c546",
    month: "Coming Soon",
    monthAr: "قريباً",
    year: "Waitlist",
    type: "Book Club",
    typeAr: "نادي الكتاب",
    statusEn: "Coming Soon — Join the Waitlist",
    statusAr: "قريباً — انضم لقائمة الانتظار",
    en: "Curated Book Club",
    ar: "نادي الكتاب المختار",
    location: "Doha, Qatar",
    locationAr: "الدوحة، قطر",
    waitlistOnly: true,
    capacity: "Small-group reading circle · No active paid membership",
    capacityAr: "حلقة قراءة محدودة · لا توجد عضوية مدفوعة مفعّلة حالياً",
    descEn:
      "A monthly reading community exploring thoughtful books on personal development, leadership and wellbeing. Launching soon — join the waitlist for schedule and QAR fee updates once approved.",
    descAr:
      "مجتمع قراءة يستكشف كتباً مختارة حول التطور الشخصي والقيادة والعافية في حوار منظم. قيد الإطلاق قريباً — انضم لقائمة الانتظار لتصلك المواعيد والأسعار المعتمدة بالريال عند الإتاحة.",
  },
];

export function EventsPage() {
  const [enquiryItem, setEnquiryItem] = useState(null);
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";

  return (
    <div style={{ direction: isAr ? "rtl" : "ltr" }}>
      <Seo
        path="/events"
        title={t("Events & Experiences | Awakened Qatar", "الفعاليات والتجارب | أوايكند قطر")}
        description={t(
          "Workshops, masterclasses, and curated gatherings in Doha, Qatar. Enquire for dates and availability or view pricing on our Book page.",
          "ورش عمل ودروس رئيسية وتجمعات مختارة في الدوحة، قطر. استفسر عن التواريخ والتوافر أو راجع الأسعار في صفحة الحجز.",
        )}
      />

      <section id="top" className="relative overflow-hidden" style={{ background: "#F5F1EA", scrollMarginTop: "80px" }}>
        <div className="relative max-w-7xl mx-auto px-8 pt-40 pb-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-px" style={{ background: "#4A7A50" }} />
              <p className="text-[10px] tracking-[0.4em] uppercase" style={{ fontFamily: fontBody, color: "#4A7A50" }}>
                {t("Awakened Events", "فعاليات أوايكند")}
              </p>
            </div>
            <p className="text-[10px] tracking-[0.3em] uppercase hidden sm:block" style={{ fontFamily: fontBody, color: "#3D5C42" }}>
              {t("Doha, Qatar — 2027", "الدوحة، قطر — ٢٠٢٧")}
            </p>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <h1
              style={{
                fontFamily: fontHead,
                fontSize: "clamp(3rem, 6.5vw, 5.5rem)",
                color: "#1A2B1C",
                fontWeight: 400,
                lineHeight: 0.98,
              }}
            >
              {t("Events & Experiences", "الفعاليات والتجارب")}
            </h1>
            <div className="lg:w-80 flex-shrink-0 pb-2">
              <div className="h-px mb-5" style={{ background: "rgba(74,122,80,0.25)" }} />
              <p style={{ fontFamily: fontBody, fontSize: "0.9rem", color: "#3D5C42", lineHeight: 1.85 }}>
                {t(
                  "Workshops, masterclasses and curated gatherings focused on personal development and sustainable wellbeing.",
                  "ورش عمل ودروس رئيسية وتجمعات مختارة تركز على التطور الشخصي والعافية المستدامة.",
                )}
              </p>
              <Link to="/retreats" className="inline-block mt-3 text-xs underline font-semibold" style={{ fontFamily: fontBody, color: "#1A2B1C" }}>
                {t("Explore Curated Retreats →", "استكشف الرحلات المختارة ←")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="events-list" className="py-20 px-6" style={{ background: "#F0EBE3", scrollMarginTop: "80px" }}>
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 flex flex-col items-center text-center">
            <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
              {t("Chronological Schedule · Subject to Written Confirmation", "الجدول الزمني المرتب · رهين بالتأكيد الكتابي")}
            </p>
            <p className="text-xs max-w-xl mb-4" style={{ fontFamily: fontBody, color: "#3D5C42", lineHeight: 1.7 }}>
              {t(
                "Published dates, indicative capacities, venues, facilitators, and final inclusions remain subject to written operational confirmation. An enquiry registers interest only and does not constitute a confirmed booking.",
                "تبقى التواريخ والسعات والمواقع والميسّرون والمشمولات النهائية خاضعة للتأكيد التشغيلي الكتابي، ولا يُعد الاستفسار حجزاً مؤكداً."
              )}
            </p>
            <div className="w-12 h-px" style={{ background: "#3D5C42" }} />
          </div>

          <div className="space-y-6">
            {events.map((event, idx) => {
              const dark = idx % 2 === 1;
              return (
                <div
                  key={event.skuId}
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: dark ? "#1A2B1C" : "#FFFFFF",
                    border: dark ? "none" : "1px solid #E0D9CE",
                  }}
                >
                  <div className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                    <div
                      className="flex flex-col items-center justify-center text-center py-4 px-3 rounded-xl"
                      style={{ background: dark ? "rgba(107,153,112,0.15)" : "#F0EBE3" }}
                    >
                      <span className="text-2xl font-light" style={{ fontFamily: fontHead, color: dark ? "#A8C5A0" : "#1A2B1C" }}>
                        {t(event.month, event.monthAr)}
                      </span>
                      <span className="text-base" style={{ fontFamily: fontHead, color: dark ? "#A8C5A0" : "#3D5C42" }}>
                        {event.year}
                      </span>
                    </div>
                    <div className="md:col-span-2">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                          className="text-xs tracking-[0.15em] uppercase px-3 py-1 rounded-full"
                          style={{
                            fontFamily: fontBody,
                            background: dark ? "rgba(107,153,112,0.2)" : "#F0EBE3",
                            color: dark ? "#A8C5A0" : "#2E4A32",
                          }}
                        >
                          {t(event.type, event.typeAr)}
                        </span>
                        <span
                          className="text-xs tracking-[0.12em] uppercase px-2.5 py-1 rounded-full font-semibold"
                          style={{
                            fontFamily: fontBody,
                            background: dark ? "rgba(201,168,76,0.18)" : "#E6EFE5",
                            color: dark ? "#F0D58A" : "#1B4221",
                          }}
                        >
                          {t(event.statusEn, event.statusAr)}
                        </span>
                        <span className="text-xs" style={{ fontFamily: fontBody, color: dark ? "#A8C5A0" : "#3D5C42" }}>
                          · {t(event.location, event.locationAr)}
                        </span>
                      </div>
                      <h2 className="text-2xl mb-2" style={{ fontFamily: fontHead, color: dark ? "#F7F4EE" : "#1A2B1C" }}>
                        {t(event.en, event.ar)}
                      </h2>
                      <p className="text-sm leading-relaxed mb-2" style={{ fontFamily: fontBody, color: dark ? "#C8D8C4" : "#3D5C42" }}>
                        {t(event.descEn, event.descAr)}
                      </p>
                      <p className="text-xs italic" style={{ fontFamily: fontBody, color: dark ? "#8AB08E" : "#3D5C42" }}>
                        {t(event.capacity, event.capacityAr)}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="mb-1 text-center md:text-start">
                        {event.waitlistOnly ? (
                          <>
                            <p className="text-xl font-light m-0" style={{ fontFamily: fontHead, color: dark ? "#F7F4EE" : "#1A2B1C" }}>
                              {t("Coming Soon", "قريباً")}
                            </p>
                            <p className="text-xs m-0" style={{ fontFamily: fontBody, color: dark ? "#C8D8C4" : "#2E4A32" }}>
                              {t("Waitlist only — no active fee", "قائمة انتظار فقط — دون رسوم حالياً")}
                            </p>
                          </>
                        ) : (
                          <>
                            <p className="text-2xl font-light m-0" style={{ fontFamily: fontHead, color: dark ? "#F7F4EE" : "#1A2B1C" }}>
                              QAR {(event.price / 100).toLocaleString("en-QA")}
                            </p>
                            <p className="text-xs m-0" style={{ fontFamily: fontBody, color: dark ? "#C8D8C4" : "#2E4A32" }}>
                              {toUSDIndicative(event.price, isAr)}
                            </p>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setEnquiryItem({ en: `${event.en} (${event.month} ${event.year})`, ar: `${event.ar} (${event.monthAr} ${event.year})` })}
                        className="w-full py-3 rounded-xl text-xs tracking-[0.12em] uppercase font-semibold border-none cursor-pointer"
                        style={{
                          fontFamily: fontBody,
                          background: dark ? "#C9A84C" : "#1A2B1C",
                          color: dark ? "#1A2B1C" : "#FAF7F2",
                        }}
                      >
                        {event.waitlistOnly ? t("Join Waitlist", "انضم لقائمة الانتظار") : t("Enquire / Register Interest", "استفسر / سجّل اهتمامك")}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-10 p-6 rounded-xl text-start" style={{ background: "#FFFFFF", border: "1px solid #E0D9CE" }}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] mb-2" style={{ fontFamily: fontBody, color: "#1A2B1C" }}>
              {t("Registration, Payment Recipient & Cancellation Summary", "ملخص التسجيل والجهة المستلمة للدفع وشروط الإلغاء")}
            </p>
            <p className="text-xs leading-relaxed mb-2" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
              {t(
                "Registration & Payment Recipient: All events and weekend experiences shown above are enquiry-only until dates, venue details, and participant spaces are confirmed in writing — no upfront online checkout is taken here. Reserved-spot and facilitation fees are payable in QAR to Awakened for Consultations and Reservations W.L.L. (CR 241070 · activity 799019); where optional overnight accommodation applies, you retain the full right to book and settle your venue or hotel room directly on your own (or request optional reservation support without any forced package bundling).",
                "آلية التسجيل والجهة المستلمة: جميع الفعاليات والتجارب المذكورة أعلاه متاحة للاستفسار فقط حتى تأكيد التواريخ والموقع الشريك والمقاعد كتابياً — ولا يُؤخذ دفع إلكتروني مسبق هنا. وتُدفع رسوم مقاعد التجربة والتنسيق بالريال القطري لشركة أوايكند للاستشارات والحجوزات ذ.م.م (سجل ٢٤١٠٧٠ · نشاط ٧٩٩٠١٩)، وحيثما توجد إقامة فندقية اختيارية فيحتفظ المشارك بكامل حقه في حجز وسداد الإقامة والموقع بنفسه مباشرة أو طلب تسهيل الحجز الاختياري دون أي تجميع إجباري.",
              )}
            </p>
            <p className="text-xs leading-relaxed m-0" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
              {t(
                "Currency & Terms: All prices and payments are denominated in Qatari Riyals (QAR); any USD equivalent is indicative only. Applicable payment, cancellation and refund terms will be provided in writing with your confirmed itinerary and quotation before any booking commitment.",
                "العملة والشروط: جميع الأسعار والمدفوعات بالريال القطري، وأي معادل بالدولار استرشادي فقط. وتُقدَّم شروط الدفع والإلغاء والاسترداد المطبقة كتابياً مع البرنامج المؤكد وعرض السعر قبل أي التزام بالحجز.",
              )}{" "}
              <Link to="/refund-policy" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                {t("Read full Refund Policy →", "عرض سياسة الاسترداد الكاملة ←")}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {enquiryItem && (
          <RetreatEnquiryModal
            retreatEn={enquiryItem.en}
            retreatAr={enquiryItem.ar}
            onClose={() => setEnquiryItem(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
