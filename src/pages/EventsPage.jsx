import { useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../i18n/LanguageContext";
import { Seo } from "../components/Seo";
import { startOneTimeCommerceCheckout } from "../lib/commerce";

const events = [
  {
    skuId: "019dce11-2788-749a-ac80-a3d248c38fa7",
    month: "December",
    monthAr: "ديسمبر",
    year: "2026",
    type: "Masterclass",
    typeAr: "درس رئيسي",
    en: "The Art of Rest",
    ar: "فن الراحة",
    price: 67500,
    location: "Doha, Qatar",
    locationAr: "الدوحة، قطر",
    capacity: "Limited capacity",
    capacityAr: "أماكن محدودة",
    descEn:
      "A masterclass exploring the science and practice of restorative rest, sleep optimisation, and deep recovery. Practical tools you can apply from day one.",
    descAr:
      "درس رئيسي يستكشف علم الراحة التصالحية وتحسين النوم والتعافي العميق. أدوات عملية تبدأ بتطبيقها من اليوم الأول",
  },
  {
    skuId: "019dce11-33ea-74f8-938f-5c60c3ac7dee",
    month: "22–23 January",
    monthAr: "٢٢–٢٣ يناير",
    year: "2027",
    type: "Weekend Retreat",
    typeAr: "رحلة نهاية الأسبوع للعافية والرفاهية",
    en: "Stillness in Motion",
    ar: "السكون في الحركة",
    price: 162e3,
    location: "Qatar",
    locationAr: "قطر",
    capacity: "Max 8 participants · 22–23 Jan 2027",
    capacityAr: "حد أقصى ٨ مشاركين · ٢٢–٢٣ يناير ٢٠٢٧",
    descEn:
      "A two-day private experience exploring movement, breathwork, and mindful presence. Held at a curated luxury venue. Spaces are strictly limited.",
    descAr:
      "تجربة خاصة لمدة يومين (٢٢–٢٣ يناير ٢٠٢٧) تستكشف الحركة والتنفس الواعي والحضور الحقيقي. تُعقد في مكان راقٍ مختار بعناية. الأماكن محدودة للغاية",
  },
  {
    skuId: "019dce11-4118-74ac-ab8d-120ae0d02f1b",
    month: "February",
    monthAr: "فبراير",
    year: "2027",
    type: "Workshop",
    typeAr: "ورشة عمل",
    en: "Leadership & Longevity",
    ar: "القيادة وطول العمر",
    price: 85500,
    location: "Doha, Qatar",
    locationAr: "الدوحة، قطر",
    capacity: "Senior leaders only",
    capacityAr: "للقادة الكبار حصراً",
    descEn:
      "An exclusive half-day workshop for senior leaders on sustainable performance, energy management, and long-term vitality. Intimate setting, direct application.",
    descAr:
      "ورشة عمل حصرية لنصف يوم للقادة الكبار حول الأداء المستدام وإدارة الطاقة والحيوية طويلة الأمد. بيئة حميمة وتطبيق مباشر",
  },
  {
    skuId: "019dce5f-300a-73da-9b2f-50ac3c32c546",
    month: "Monthly",
    monthAr: "شهرياً",
    year: "2026–2027",
    type: "Book Club",
    typeAr: "نادي الكتاب",
    en: "High-Value Book Club",
    ar: "نادي الكتاب الراقي",
    price: 45e3,
    location: "Doha, Qatar",
    locationAr: "الدوحة، قطر",
    capacity: "Max 12 members",
    capacityAr: "حد أقصى ١٢ عضواً",
    descEn:
      "A monthly gathering of like-minded individuals exploring books that create subtle, lasting transformation. Each session is curated around a single title — deep discussion, shared reflection, and genuine connection in a private, high-value setting.",
    descAr:
      "تجمع شهري لعقول متقاربة تستكشف كتباً تُحدث تحولاً خفياً ودائماً. تُبنى كل جلسة حول عنوان واحد — نقاش عميق وتأمل مشترك وتواصل حقيقي في بيئة خاصة وراقية",
  },
];

function PolicyAgreement({ id, agreed, onToggle, isAr, fontBody, dark = false, hasError = false, t }) {
  return (
    <div className="w-full my-3">
      <div className="flex items-start gap-2.5 text-start">
        <input
          type="checkbox"
          id={id}
          checked={agreed}
          onChange={(e) => onToggle(e.target.checked)}
          className="mt-1 cursor-pointer accent-[#4A7A50] shrink-0"
        />
        <label
          htmlFor={id}
          className="text-xs leading-relaxed cursor-pointer select-none"
          style={{
            fontFamily: fontBody,
            color: dark ? "#D6E5D3" : "#3D5C42",
          }}
        >
          {isAr ? (
            <>
              أوافق على{" "}
              <Link
                to="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold"
                style={{ color: dark ? "#E4C56B" : "#1A2B1C" }}
              >
                الشروط والأحكام
              </Link>{" "}
              و{" "}
              <Link
                to="/refund-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold"
                style={{ color: dark ? "#E4C56B" : "#1A2B1C" }}
              >
                سياسة الاسترداد والإلغاء
              </Link>
            </>
          ) : (
            <>
              I agree to the{" "}
              <Link
                to="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold"
                style={{ color: dark ? "#E4C56B" : "#1A2B1C" }}
              >
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link
                to="/refund-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold"
                style={{ color: dark ? "#E4C56B" : "#1A2B1C" }}
              >
                Refund Policy
              </Link>
            </>
          )}
        </label>
      </div>
      {hasError && !agreed && (
        <p
          className="text-xs mt-1.5 font-medium"
          style={{
            fontFamily: fontBody,
            color: dark ? "#FFA07A" : "#C0392B",
          }}
        >
          {t(
            "Please agree to the Terms & Conditions and Refund Policy to proceed.",
            "يرجى الموافقة على الشروط والأحكام وسياسة الاسترداد للمتابعة.",
          )}
        </p>
      )}
    </div>
  );
}

export function EventsPage() {
  const [loadingSkuId, setLoadingSkuId] = useState(null);
  const [error, setError] = useState(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = lang === "ar" ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = lang === "ar" ? "var(--font-arabic)" : "var(--font-heading)";
  const handleCheckout = async (skuId) => {
    if (!agreedToTerms) {
      setTermsError(true);
      return;
    }
    setTermsError(false);
    setLoadingSkuId(skuId);
    setError(null);
    const result = await startOneTimeCommerceCheckout({
      skuId,
      quantity: 1,
    });
    if (result.success && result.checkoutUrl) {
      window.location.href = result.checkoutUrl;
      return;
    }
    setError(result.error || "Unable to start checkout. Please try again.");
    setLoadingSkuId(null);
  };
  return (
    <div
      style={{
        direction: lang === "ar" ? "rtl" : "ltr",
      }}
    >
      <Seo
        path="/events"
        title={t("Events & Experiences — Awakened", "الفعاليات والتجارب — أوايكند")}
        description={t(
          "Workshops, masterclasses, and curated gatherings in Doha, Qatar. All spaces are strictly limited",
          "ورش عمل ودروس رئيسية وتجمعات مختارة في الدوحة، قطر. جميع الأماكن محدودة للغاية",
        )}
      />
      <section
        id="top"
        className="relative overflow-hidden"
        style={{
          background: "#F5F1EA",
          scrollMarginTop: "80px",
        }}
      >
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(107,153,112,0.06) 0px, rgba(107,153,112,0.06) 1px, transparent 1px, transparent 80px)",
            }}
          />
          <div
            className="absolute -top-20 -right-20 w-[600px] h-[600px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(168,197,160,0.18) 0%, transparent 65%)",
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-8 pt-40 pb-20">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-px"
                style={{
                  background: "#4A7A50",
                }}
              />
              <p
                className="text-[10px] tracking-[0.4em] uppercase"
                style={{
                  fontFamily: fontBody,
                  color: "#4A7A50",
                }}
              >
                {t("Awakened Presents", "تقدّم أوايكند")}
              </p>
            </div>
            <p
              className="text-[10px] tracking-[0.3em] uppercase hidden sm:block"
              style={{
                fontFamily: fontBody,
                color: "#3D5C42",
              }}
            >
              {t("Doha, Qatar — 2026", "الدوحة، قطر — ٢٠٢٦")}
            </p>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div>
              <h1
                style={{
                  fontFamily: fontHead,
                  fontSize: "clamp(3.2rem, 7vw, 6.5rem)",
                  color: "#1A2B1C",
                  fontWeight: 400,
                  lineHeight: 0.95,
                  letterSpacing: isAr ? 0 : "-0.025em",
                }}
              >
                {t(
                  <>
                    <span
                      style={{
                        display: "block",
                      }}
                    >
                      Events
                    </span>
                    <span
                      style={{
                        display: "block",
                        color: "#4A7A50",
                        fontStyle: "italic",
                        paddingLeft: "2rem",
                      }}
                    >
                      {"& Experiences"}
                    </span>
                  </>,
                  <>
                    <span
                      style={{
                        display: "block",
                      }}
                    >
                      الفعاليات
                    </span>
                    <span
                      style={{
                        display: "block",
                        color: "#4A7A50",
                      }}
                    >
                      والتجارب
                    </span>
                  </>,
                )}
              </h1>
            </div>
            <div className="lg:w-72 flex-shrink-0 pb-2">
              <div
                className="h-px mb-5"
                style={{
                  background: "rgba(74,122,80,0.25)",
                }}
              />
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.9rem",
                  color: "#3D5C42",
                  lineHeight: 1.9,
                }}
              >
                {t(
                  "Workshops, masterclasses, and curated gatherings for those ready to invest in genuine transformation",
                  "ورش عمل ودروس رئيسية وتجمعات مختارة لمن هم مستعدون للاستثمار في تحول حقيقي",
                )}
              </p>
              <p
                className="mt-3 text-xs tracking-[0.15em] uppercase"
                style={{
                  fontFamily: fontBody,
                  color: "#3D5C42",
                }}
              >
                {t("All spaces strictly limited", "جميع الأماكن محدودة للغاية")}
              </p>
            </div>
          </div>
          <div
            className="mt-14 pt-8 flex flex-wrap gap-10"
            style={{
              borderTop: "1px solid rgba(74,122,80,0.18)",
            }}
          >
            {[
              {
                num: "3",
                label: t("Event formats", "أشكال الفعاليات"),
              },
              {
                num: "8–12",
                label: t("Max per event", "الحد الأقصى لكل فعالية"),
              },
              {
                num: "QAR",
                label: t("Priced in Qatari Riyal", "بالريال القطري"),
              },
            ].map((stat, i) => (
              <div key={i} className="flex items-baseline gap-3">
                <span
                  style={{
                    fontFamily: fontHead,
                    fontSize: "1.6rem",
                    color: "#1A2B1C",
                    fontWeight: 400,
                  }}
                >
                  {stat.num}
                </span>
                <span
                  className="text-xs tracking-[0.12em] uppercase"
                  style={{
                    fontFamily: fontBody,
                    color: "#3D5C42",
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="events-list"
        className="py-20 px-6"
        style={{
          background: "#F0EBE3",
          scrollMarginTop: "80px",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 flex flex-col items-center text-center">
            <p
              className="text-xs tracking-[0.3em] uppercase mb-4"
              style={{
                fontFamily: fontBody,
                color: "#2E4A32",
              }}
            >
              {t("Upcoming Events", "الفعاليات القادمة")}
            </p>
            <div
              className="w-12 h-px"
              style={{
                background: "#3D5C42",
              }}
            />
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
                    boxShadow: dark
                      ? "0 8px 40px rgba(26,43,28,0.18)"
                      : "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                >
                  <div className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
                    <div
                      className="flex flex-col items-center justify-center text-center py-4 px-3 rounded-xl"
                      style={{
                        background: dark ? "rgba(107,153,112,0.15)" : "#F0EBE3",
                      }}
                    >
                      <span
                        className="text-3xl font-light"
                        style={{
                          fontFamily: fontHead,
                          color: dark ? "#A8C5A0" : "#1A2B1C",
                        }}
                      >
                        {t(event.month, event.monthAr)}
                      </span>
                      <span
                        className="text-lg"
                        style={{
                          fontFamily: fontHead,
                          color: dark ? "#A8C5A0" : "#3D5C42",
                        }}
                      >
                        {event.year}
                      </span>
                    </div>
                    <div className="md:col-span-2">
                      <div className="flex items-center gap-2 mb-3">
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
                          className="text-xs"
                          style={{
                            fontFamily: fontBody,
                            color: dark ? "#A8C5A0" : "#3D5C42",
                          }}
                        >
                          {"· "}
                          {t(event.location, event.locationAr)}
                        </span>
                      </div>
                      <h2
                        className="text-2xl mb-1"
                        style={{
                          fontFamily: fontHead,
                          color: dark ? "#F7F4EE" : "#1A2B1C",
                        }}
                      >
                        {t(event.en, event.ar)}
                      </h2>
                      <p
                        className="text-sm leading-relaxed mb-2"
                        style={{
                          fontFamily: fontBody,
                          color: dark ? "#C8D8C4" : "#3D5C42",
                        }}
                      >
                        {t(event.descEn, event.descAr)}
                      </p>
                      <p
                        className="text-xs mt-3 italic"
                        style={{
                          fontFamily: fontBody,
                          color: dark ? "#8AB08E" : "#3D5C42",
                        }}
                      >
                        {t(event.capacity, event.capacityAr)}
                      </p>
                    </div>
                    <div className="flex flex-col justify-between h-full">
                      <div className="mb-4">
                        <p
                          className="text-xs mb-1"
                          style={{
                            fontFamily: fontBody,
                            color: dark ? "#A8C5A0" : "#3D5C42",
                          }}
                        >
                          {t("Per person", "للشخص")}
                        </p>
                        <p
                          className="text-2xl font-light"
                          style={{
                            fontFamily: fontHead,
                            color: dark ? "#F7F4EE" : "#1A2B1C",
                          }}
                        >
                          {"QAR "}
                          {(event.price / 100).toLocaleString()}
                        </p>
                      </div>
                      <PolicyAgreement
                        id={`agree-event-page-${event.skuId}`}
                        agreed={agreedToTerms}
                        onToggle={(val) => {
                          setAgreedToTerms(val);
                          if (val) setTermsError(false);
                        }}
                        isAr={isAr}
                        fontBody={fontBody}
                        dark={dark}
                        hasError={termsError}
                        t={t}
                      />
                      <button
                        onClick={() => handleCheckout(event.skuId)}
                        disabled={loadingSkuId === event.skuId}
                        className="w-full py-3 rounded-xl text-sm tracking-[0.1em] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                        style={{
                          fontFamily: fontBody,
                          background: dark ? "#3D6B44" : "#1A2B1C",
                          color: "#FAF7F2",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        {loadingSkuId === event.skuId
                          ? t("Preparing…", "جارٍ التحضير…")
                          : t("Reserve Your Place", "احجز مكانك")}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {error && (
            <p
              className="text-center mt-6 text-sm"
              style={{
                color: "#C0392B",
                fontFamily: fontBody,
              }}
            >
              {error}
            </p>
          )}
          <div className="max-w-xl mx-auto mt-10 text-center">
            <p
              className="text-xs leading-relaxed"
              style={{
                fontFamily: fontBody,
                color: "#3D5C42",
              }}
            >
              {t(
                "Registration confirms your place. All events are conducted under Awakened's confidentiality standards",
                "يؤكد التسجيل مكانك. تُعقد جميع الفعاليات وفق معايير السرية في أوايكند",
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
