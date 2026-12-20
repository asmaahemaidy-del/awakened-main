import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router";
import { individuals } from "../content/pages";
import { PRIVACY_STATEMENT } from "../content/shared";
import { Seo } from "../components/Seo";
import { SITE_URL } from "../lib/site";
import { useLanguage } from "../i18n/LanguageContext";
import { LeafSilhouette } from "../components/LeafSilhouette";

function Reveal({ children, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

const COACHING_STEPS = [
  {
    step: "Step 1",
    stepAr: "الخطوة ١",
    en: "Free Discovery Call",
    ar: "مكالمة استكشافية مجانية",
    enDesc:
      "A complimentary 15-minute introductory call to understand your initial needs, answer your questions, and explain how Awakened works—with no obligation.",
    arDesc:
      "مكالمة تعريفية مجانية مدتها ١٥ دقيقة لفهم احتياجاتك الأولية، والإجابة عن أسئلتك، وتوضيح كيفية عمل أوايكند—دون أي التزام.",
  },
  {
    step: "Step 2",
    stepAr: "الخطوة ٢",
    en: "Coaching Needs Assessment (QAR 1,250 · 90 Minutes)",
    ar: "تقييم احتياجات التوجيه (١٬٢٥٠ ر.ق · ٩٠ دقيقة)",
    enDesc:
      "A dedicated 90-minute paid assessment conducted by Awakened to identify your objectives, preferences, boundaries and suitable professional support.",
    arDesc:
      "جلسة تقييم مدفوعة مخصصة لمدة ٩٠ دقيقة تُجريها أوايكند لتحديد أهدافك وتفضيلاتك ونوع الدعم المهني الأنسب لك.",
  },
  {
    step: "Step 3",
    stepAr: "الخطوة ٣",
    en: "Professional Matching (Up to 3 Recommendations)",
    ar: "المواءمة المهنية (حتى ٣ ترشيحات مناسبة)",
    enDesc:
      "Awakened recommends up to three suitable independent professionals based on suitability, professional experience, expertise and your individual requirements—never price or commission alone. You may accept a match, request another suitable match, or decline without pressure.",
    arDesc:
      "ترشّح أوايكند حتى ثلاثة مختصين مستقلين بناءً على الملاءمة والخبرة المهنية والتخصص ومتطلباتك الفردية—وليس السعر وحده. ولك حرية قبول الترشيح أو طلب بديل أو الرفض دون أي ضغط.",
  },
  {
    step: "Step 4",
    stepAr: "الخطوة ٤",
    en: "Coaching Journey (Individual Sessions or 4- / 8-Session Plan)",
    ar: "رحلة التوجيه (جلسات فردية أو خطة ٤ / ٨ جلسات)",
    enDesc:
      "Select individual coaching sessions or a structured 4-session or 8-session plan (quoted in QAR after matching). Awakened issues a coded email and coordinates scheduling and follow-up; your chosen independent professional delivers the sessions without routine recording.",
    arDesc:
      "تختار بين جلسات توجيه فردية أو خطة منظمة من ٤ أو ٨ جلسات (يُؤكَّد سعرها بالريال بعد المواءمة). تتولى أوايكند إصدار البريد المرمّز وتنسيق المواعيد والمتابعة، بينما يقدّم المختص المستقل الجلسات دون تسجيل روتيني.",
  },
];

const PUBLIC_COACHING_PRICING = [
  {
    serviceEn: "Discovery call",
    serviceAr: "المكالمة الاستكشافية",
    detailEn: "Free — 15 minutes",
    detailAr: "مجانية — ١٥ دقيقة",
    noteEn: "Introductory overview of how Awakened works",
    noteAr: "تعريف أولي بآلية عمل أوايكند",
  },
  {
    serviceEn: "Needs assessment",
    serviceAr: "تقييم الاحتياجات والمواءمة",
    detailEn: "QAR 1,250 — 90 minutes",
    detailAr: "١٬٢٥٠ ر.ق — ٩٠ دقيقة",
    noteEn: "Distinct paid assessment + written needs profile & matching (~$343 USD indicative)",
    noteAr: "جلسة تقييم مدفوعة مستقلة + ملخص احتياجات وترشيحات المواءمة (~٣٤٣ دولار تقديري)",
  },
  {
    serviceEn: "Individual coaching",
    serviceAr: "جلسة التوجيه الفردية",
    detailEn: "From QAR 600 — 60 minutes",
    detailAr: "ابتداءً من ٦٠٠ ر.ق — ٦٠ دقيقة",
    noteEn: "Delivered by your matched independent professional (confirmed before payment)",
    noteAr: "يقدّمها المختص المستقل المختار (يُؤكَّد السعر قبل الدفع)",
  },
  {
    serviceEn: "Structured coaching",
    serviceAr: "التوجيه المنظّم",
    detailEn: "4-session plan",
    detailAr: "خطة ٤ جلسات",
    noteEn: "Tailored QAR quotation calculated after matching & confirmed before payment",
    noteAr: "عرض سعر مخصص بالريال بعد المواءمة ويُؤكَّد قبل الدفع",
  },
  {
    serviceEn: "Extended coaching",
    serviceAr: "التوجيه الممتد",
    detailEn: "8-session plan",
    detailAr: "خطة ٨ جلسات",
    noteEn: "Tailored QAR quotation calculated after matching & confirmed before payment",
    noteAr: "عرض سعر مخصص بالريال بعد المواءمة ويُؤكَّد قبل الدفع",
  },
];

export function IndividualsPage() {
  const { lang, t } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";

  return (
    <>
      <Seo
        path="/individuals"
        title={t(
          "Confidential Individual Coaching & Matching | Awakened Qatar",
          "التوجيه الفردي السري والمواءمة المهنية | أوايكند قطر",
        )}
        description={t(
          "Start with a free 15-minute discovery call, book a 90-minute Coaching Needs Assessment (QAR 1,250), and receive personalised independent advisor recommendations in Qatar and worldwide.",
          "ابدأ بمكالمة استكشافية مجانية (١٥ دقيقة)، واحجز جلسة تقييم الاحتياجات (٩٠ دقيقة · ١٬٢٥٠ ر.ق)، واحصل على ترشيحات مخصصة من مختصين مستقلين في قطر وحول العالم.",
        )}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How Awakened Works — Individual Coaching & Matching",
          description:
            "Four clear steps from free discovery call and needs assessment to matched coaching sessions.",
          url: `${SITE_URL}/individuals`,
          step: COACHING_STEPS.map((s, idx) => ({
            "@type": "HowToStep",
            position: idx + 1,
            name: s.en,
            text: s.enDesc,
          })),
        }}
      />

      <div style={{ direction: isAr ? "rtl" : "ltr" }}>
        {/* HERO */}
        <section
          style={{
            background: "var(--brand-forest)",
            paddingTop: 140,
            paddingBottom: 80,
            paddingLeft: 24,
            paddingRight: 24,
          }}
        >
          <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.65rem",
                  letterSpacing: isAr ? 0 : "0.22em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold)",
                  marginBottom: 20,
                }}
              >
                {t("Division 02 · Confidential Individual Coaching & Matching", "القسم ٠٢ · التوجيه الفردي السري والمواءمة المهنية")}
              </p>
              <h1
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.95rem,4.8vw,3.1rem)" : "clamp(2.15rem,4.8vw,3.4rem)",
                  fontWeight: 400,
                  color: "var(--brand-cream)",
                  lineHeight: isAr ? 1.5 : 1.15,
                  marginBottom: 24,
                }}
              >
                {t(
                  "The Right Professional Support Starts With Understanding Your Needs.",
                  "الدعم المهني المناسب يبدأ بفهم احتياجاتك بدقة.",
                )}
              </h1>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "1.05rem" : "1rem",
                  color: "var(--brand-sage-pale)",
                  lineHeight: isAr ? 2 : 1.8,
                  maxWidth: 640,
                  margin: "0 auto 36px",
                }}
              >
                {t(
                  "Awakened helps you identify the support you need and connects you with suitable independent professionals. Through a confidential assessment and personalised matching process, we help you take the next step with clarity and confidence.",
                  "تساعدك أوايكند على تحديد الدعم الذي تحتاجه وتصلك بمختصين مستقلين ملائمين. ومن خلال تقييم سري ومواءمة مهنية مخصصة، نساعدك على المضي قدماً بوضوح وثقة.",
                )}
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  to="/contact?category=coaching"
                  data-ga-event="individuals_discovery_call"
                  data-ga-category="individuals_hero"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    background: "var(--brand-gold)",
                    padding: "13px 32px",
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.9rem" : "0.7rem",
                    letterSpacing: isAr ? 0 : "0.16em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-forest)",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  {t("Book Your Free Discovery Call", "احجز مكالمتك الاستكشافية المجانية")}
                </Link>
                <Link
                  to="/book#matching"
                  data-ga-event="individuals_proceed_assessment"
                  data-ga-category="individuals_hero"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    border: "1px solid var(--brand-gold)",
                    padding: "13px 28px",
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.9rem" : "0.7rem",
                    letterSpacing: isAr ? 0 : "0.16em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-gold)",
                    textDecoration: "none",
                  }}
                >
                  {t("Completed Discovery? Book Needs Assessment (QAR 1,250)", "أتممت المكالمة؟ احجز التقييم (١٬٢٥٠ ر.ق)")}
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SIMPLIFIED PUBLIC PRICING OVERVIEW */}
        <section style={{ background: "var(--brand-cream)", padding: "64px 24px", borderBottom: "1px solid var(--brand-cream-mid)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <Reveal>
              <div className="p-6 md:p-8" style={{ background: "#FFFFFF", border: "1px solid var(--brand-border-subtle)" }}>
                <div className="text-center mb-6">
                  <p className="text-xs tracking-[0.22em] uppercase mb-1 font-semibold" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                    {t("Transparent Pricing Overview · QAR Contractual Currency", "نظرة واضحة على الأسعار · العملة التعاقدية: الريال القطري")}
                  </p>
                  <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.45rem,3vw,2rem)", color: "var(--brand-forest)", fontWeight: 400, marginBottom: 8 }}>
                    {t("Clear steps and simple public pricing", "خطوات واضحة وأسعار معلنة ببساطة")}
                  </h2>
                  <p className="text-xs max-w-2xl mx-auto m-0" style={{ fontFamily: fontBody, color: "var(--brand-forest-mid)", lineHeight: 1.75 }}>
                    {t(
                      "Your 90-minute Coaching Needs Assessment is a distinct paid service led by Awakened. Following matching, the exact QAR rate for individual sessions or a 4-session / 8-session plan is calculated from your selected professional’s agreed fee and confirmed in writing before payment.",
                      "تُعد جلسة تقييم الاحتياجات (٩٠ دقيقة) خدمة مستقلة مدفوعة تقودها أوايكند. وبعد المواءمة، يُحدَّد السعر الدقيق بالريال القطري للجلسات الفردية أو خطة ٤ / ٨ جلسات وفق رسوم المختص المختار ويُؤكَّد كتابياً قبل الدفع.",
                    )}
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse" style={{ fontFamily: fontBody, fontSize: "0.86rem" }}>
                    <thead>
                      <tr style={{ background: "var(--brand-forest)", color: "var(--brand-cream)" }}>
                        <th className="p-3 font-semibold">{t("Service", "الخدمة")}</th>
                        <th className="p-3 font-semibold">{t("Public Presentation", "التفاصيل والسعر المعلن")}</th>
                        <th className="p-3 font-semibold">{t("What It Covers", "النطاق والتوضيح")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PUBLIC_COACHING_PRICING.map((row, idx) => (
                        <tr
                          key={row.serviceEn}
                          style={{
                            background: idx % 2 === 0 ? "var(--brand-cream)" : "#FFFFFF",
                            borderBottom: "1px solid var(--brand-border-subtle)",
                          }}
                        >
                          <td className="p-3 font-semibold" style={{ color: "var(--brand-forest)" }}>
                            {t(row.serviceEn, row.serviceAr)}
                          </td>
                          <td className="p-3 font-semibold" style={{ color: "var(--brand-gold-dark)" }}>
                            {t(row.detailEn, row.detailAr)}
                          </td>
                          <td className="p-3 text-xs" style={{ color: "var(--brand-forest-mid)", lineHeight: 1.6 }}>
                            {t(row.noteEn, row.noteAr)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] mt-4 mb-0 text-center" style={{ fontFamily: fontBody, color: "#4A6B4E" }}>
                  {t(
                    "All prices and payments are denominated in Qatari Riyals (QAR). Any USD amount displayed is indicative only.",
                    "تُحدَّد جميع الأسعار والمدفوعات بالريال القطري (QAR). وأي معادل بالدولار الأمريكي هو قيمة استرشادية فقط.",
                  )}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* WHY START WITH AWAKENED */}
        <section style={{ background: "var(--brand-cream-warm)", padding: "76px 24px", borderBottom: "1px solid var(--brand-cream-mid)" }}>
          <div style={{ maxWidth: 920, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Why Start With Awakened?", "لماذا تبدأ مع أوايكند؟")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,4vw,2.3rem)" : "clamp(1.8rem,4vw,2.5rem)",
                  color: "var(--brand-forest)",
                  textAlign: "center",
                  marginBottom: 40,
                  fontWeight: 400,
                }}
              >
                {t("Structured matching before you commit to ongoing sessions", "مواءمة منظّمة قبل الالتزام بالجلسات المستمرة")}
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  en: "Vetted Selection",
                  ar: "اختيار مدروس ومعتمد",
                  descEn: "Advisors are reviewed for qualifications, experience and ethical standards before joining our professional network.",
                  descAr: "تتم مراجعة المستشارين من حيث المؤهلات والخبرة والمعايير الأخلاقية قبل الانضمام إلى شبكتنا المهنية.",
                },
                {
                  en: "Top-3 Shortlist by Priority",
                  ar: "أفضل ٣ مستشارين وفق أولوياتك",
                  descEn: "Your intake answers and 90-minute assessment score candidate advisors against your stated priority, language and preferences.",
                  descAr: "تعتمد المواءمة على استمارتك وجلسة التقييم (90 دقيقة) لترتيب أفضل ثلاثة مستشارين وفق أولوياتك المعلنة.",
                },
                {
                  en: "Flexible Ongoing Options",
                  ar: "خيارات مرنة للمتابعة",
                  descEn: "Transparent pricing shown upfront on our booking page: sessions start from QAR 600, with tailored 4-session or 8-session plans quoted upon matching and confirmed before payment.",
                  descAr: "الأسعار الأساسية معلنة مسبقاً في صفحة الحجز: تبدأ الجلسات من ٦٠٠ ر.ق، وتُحدَّد عروض خطط ٤ أو ٨ جلسات بعد المواءمة وتُؤكَّد كتابياً قبل الدفع.",
                },
              ].map((card, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <div
                    className="p-7 h-full"
                    style={{
                      background: "var(--brand-cream)",
                      border: "1px solid var(--brand-border-subtle)",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: fontHead,
                        fontSize: "1.25rem",
                        color: "var(--brand-forest)",
                        fontWeight: 600,
                        marginBottom: 10,
                      }}
                    >
                      {t(card.en, card.ar)}
                    </h3>
                    <p style={{ fontFamily: fontBody, fontSize: "0.88rem", color: "var(--brand-forest-mid)", lineHeight: 1.75, margin: 0 }}>
                      {t(card.descEn, card.descAr)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FIVE COACHING AREAS (SIMPLE CATEGORIES ONLY) */}
        <section style={{ background: "var(--brand-cream)", padding: "80px 24px" }}>
          <div style={{ maxWidth: 940, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Coaching Areas", "مجالات التوجيه")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,4vw,2.4rem)" : "clamp(1.8rem,4vw,2.6rem)",
                  fontWeight: 400,
                  color: "var(--brand-forest)",
                  textAlign: "center",
                  marginBottom: 14,
                }}
              >
                {t("Five coaching focus areas", "خمس فئات لمجالات التوجيه")}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "1rem" : "0.94rem",
                  color: "var(--brand-forest-mid)",
                  textAlign: "center",
                  lineHeight: 1.75,
                  maxWidth: 600,
                  margin: "0 auto 48px",
                }}
              >
                {t(
                  "Choose one primary area or combine categories during your Coaching Needs Assessment so we match you accordingly.",
                  "اختر مجالاً رئيسياً أو اجمع بين أكثر من فئة خلال جلسة تقييم الاحتياجات لنوائمك مع المستشار الأنسب.",
                )}
              </p>
            </Reveal>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: 20,
              }}
            >
              {individuals.PATHWAYS.map((p, i) => {
                const content = isAr ? p.ar : p.en;
                return (
                  <Reveal key={p.id} delay={i * 0.06}>
                    <div
                      id={p.id}
                      style={{
                        height: "100%",
                        padding: "28px 24px",
                        background: "var(--brand-cream-mid)",
                        border: "1px solid var(--brand-border-subtle)",
                      }}
                    >
                      <div style={{ marginBottom: 14 }}>
                        <LeafSilhouette variant="ginkgo" size={26} color="var(--brand-sage)" />
                      </div>
                      <h3
                        style={{
                          fontFamily: fontHead,
                          fontSize: "1.15rem",
                          fontWeight: 600,
                          color: "var(--brand-forest)",
                          marginBottom: 8,
                        }}
                      >
                        {content.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: fontBody,
                          fontSize: "0.84rem",
                          color: "var(--brand-sage)",
                          fontStyle: isAr ? "normal" : "italic",
                          marginBottom: 10,
                        }}
                      >
                        {content.sub}
                      </p>
                      <p style={{ fontFamily: fontBody, fontSize: "0.86rem", color: "var(--brand-forest-mid)", lineHeight: 1.75, margin: 0 }}>
                        {content.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* FIVE-STEP JOURNEY */}
        <section style={{ background: "var(--brand-forest)", padding: "84px 24px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            <Reveal>
              <div style={{ textAlign: "center", marginBottom: 52 }}>
                <p
                  style={{
                    fontFamily: fontBody,
                    fontSize: "0.65rem",
                    letterSpacing: isAr ? 0 : "0.24em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-gold)",
                    marginBottom: 12,
                  }}
                >
                  {t("Four Simple Steps", "أربع خطوات واضحة")}
                </p>
                <h2
                  style={{
                    fontFamily: fontHead,
                    fontSize: isAr ? "clamp(1.6rem,4vw,2.4rem)" : "clamp(1.8rem,4vw,2.6rem)",
                    fontWeight: 400,
                    color: "var(--brand-cream)",
                    marginBottom: 12,
                  }}
                >
                  {t(
                    "From Free Discovery Call to Ongoing Support",
                    "من المكالمة الاستكشافية المجانية إلى رحلة التوجيه",
                  )}
                </h2>
              </div>
            </Reveal>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {COACHING_STEPS.map((s, i) => (
                <Reveal key={s.step} delay={i * 0.07}>
                  <div style={{ borderTop: "1px solid var(--brand-forest-mid)", padding: "30px 0" }}>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "92px 1fr",
                        gap: 20,
                        alignItems: "start",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: fontHead,
                          fontSize: "1.25rem",
                          fontStyle: isAr ? "normal" : "italic",
                          color: "var(--brand-gold)",
                        }}
                      >
                        {t(s.step, s.stepAr)}
                      </div>
                      <div>
                        <h3
                          style={{
                            fontFamily: fontHead,
                            fontSize: "1.2rem",
                            fontWeight: 600,
                            color: "var(--brand-cream)",
                            marginBottom: 8,
                          }}
                        >
                          {t(s.en, s.ar)}
                        </h3>
                        <p style={{ fontFamily: fontBody, fontSize: "0.9rem", color: "var(--brand-sage-pale)", lineHeight: 1.8, margin: 0 }}>
                          {t(s.enDesc, s.arDesc)}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
              <div style={{ height: 1, background: "var(--brand-forest-mid)" }} />
            </div>

            {/* ASSESSMENT & MATCHING CLARITY GRID */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  en: "Who conducts the assessment & what you receive",
                  ar: "من يجري التقييم وماذا تستلم بعده",
                  descEn: "Conducted by Awakened's matching team (QAR 1,250 · 90 minutes). You receive a written needs summary and up to three curated recommendations of vetted independent professionals matched to your stated goals.",
                  descAr: "يجري التقييم فريق المواءمة في أوايكند (١٬٢٥٠ ر.ق · ٩٠ دقيقة)، وتستلم بعده ملخصاً مكتوباً للاحتياجات وما يصل إلى ثلاثة ترشيحات من مختصين مستقلين معتمدين وفق أهدافك.",
                },
                {
                  en: "Matching criteria & declining recommendations",
                  ar: "معايير المواءمة وإمكانية طلب بديل أو الرفض",
                  descEn: "Recommendations are based on suitability, professional experience, qualifications, communication style, availability and your requirements — never price or commission alone. You can accept a recommendation, request another match, or decline without pressure.",
                  descAr: "تستند الترشيحات إلى الملاءمة والخبرة المهنية والمؤهلات وأسلوب التواصل والتوافر ومتطلباتك الفردية — وليس السعر وحده. ولك حرية قبول الترشيح أو طلب بديل أو الرفض دون أي ضغط.",
                },
                {
                  en: "Distinct Needs Assessment & transparent post-match quoting",
                  ar: "استقلالية التقييم ووضوح تسعير خطط التوجيه بعد المواءمة",
                  descEn: "The 90-minute assessment (QAR 1,250) is an explicit, clearly identified service conducted prior to coaching. Individual sessions start from QAR 600 (60 min), and 4-session or 8-session coaching plans are quoted in QAR after matching based on your chosen professional's agreed rate and confirmed before payment.",
                  descAr: "تُعد جلسة التقييم (٩٠ دقيقة · ١٬٢٥٠ ر.ق) خدمة محددة ومستقلة تُجرى قبل بدء التوجيه. تبدأ الجلسات الفردية من ٦٠٠ ر.ق (٦٠ دقيقة)، وتُسعَّر خطط ٤ أو ٨ جلسات بالريال بعد المواءمة وفق رسوم المختص المختار وتُؤكَّد قبل الدفع.",
                },
                {
                  en: "Coordinator vs independent coaching delivery",
                  ar: "دور أوايكند التنسيقي مقابل المختص المستقل",
                  descEn: "Awakened acts as your advisory, matching and coordination partner; coaching sessions themselves are delivered by independent vetted professionals under clear non-clinical scope.",
                  descAr: "تعمل أوايكند كجهة استشارية وتنسيقية للمواءمة، بينما تُقدَّم جلسات التوجيه نفسها عبر مختصين مستقلين معتمدين ضمن نطاق غير سريري واضح.",
                },
              ].map((card, idx) => (
                <div key={idx} className="p-6" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--brand-border-mid)" }}>
                  <h3 style={{ fontFamily: fontHead, fontSize: "1.18rem", color: "var(--brand-gold)", marginBottom: 8 }}>
                    {t(card.en, card.ar)}
                  </h3>
                  <p style={{ fontFamily: fontBody, fontSize: "0.88rem", color: "var(--brand-sage-pale)", lineHeight: 1.75, margin: 0 }}>
                    {t(card.descEn, card.descAr)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONFIDENTIALITY SECTION (PRIVACY STATEMENT + CODED EMAIL + CONSENT + RECORDING) */}
        <section style={{ background: "var(--brand-cream)", padding: "76px 24px", borderBottom: "1px solid var(--brand-cream-mid)" }}>
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Privacy, Consent & Session Records", "الخصوصية والموافقة وسجلات الجلسات")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,3.5vw,2.2rem)" : "clamp(1.7rem,3.5vw,2.4rem)",
                  color: "var(--brand-forest)",
                  textAlign: "center",
                  fontStyle: isAr ? "normal" : "italic",
                  marginBottom: 18,
                }}
              >
                {t(PRIVACY_STATEMENT.title.en, PRIVACY_STATEMENT.title.ar)}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.95rem",
                  color: "var(--brand-forest-mid)",
                  textAlign: "center",
                  lineHeight: 1.85,
                  marginBottom: 32,
                }}
              >
                {t(PRIVACY_STATEMENT.text.en, PRIVACY_STATEMENT.text.ar)}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  en: "Explicit Consent First",
                  ar: "موافقة صريحة مسبقة",
                  descEn: "Before assessment or sessions begin, you confirm consent terms covering health information you choose to share and optional research use.",
                  descAr: "قبل بدء التقييم أو الجلسات، تؤكد موافقتك على شروط التعامل مع المعلومات الصحية التي تختار مشاركتها وخيارات البحث الاختيارية.",
                },
                {
                  en: "Personalised Coded Email",
                  ar: "بريد إلكتروني شخصي مرمّز",
                  descEn: "Every coaching client receives a personalised coded email address for session coordination with neutral subject lines and no personal health details.",
                  descAr: "يحصل كل عميل على عنوان بريد إلكتروني شخصي مرمّز لمراسلات الجلسات بعناوين محايدة ودون تفاصيل صحية.",
                },
                {
                  en: "Not Routinely Recorded · Action Plans",
                  ar: "لا تسجيل روتيني · خطط عمل واضحة",
                  descEn: "Coaching sessions are not routinely recorded. Follow-up uses a Personal Coaching Action Plan shared with you after each session, a concise confidential session report, and separate restricted-access handling if any safety or complaint issue arises.",
                  descAr: "لا تُسجَّل جلسات التوجيه بشكل روتيني. تعتمد المتابعة على خطة عمل شخصية تُسلَّم لك بعد كل جلسة، وتقرير جلسة سري موجز، وسجل مقيّد ومنفصل لأي بلاغ أو مسألة سلامة.",
                },
              ].map((box, i) => (
                <div
                  key={i}
                  className="p-6"
                  style={{ background: "var(--brand-cream-warm)", border: "1px solid var(--brand-border-subtle)" }}
                >
                  <h3 style={{ fontFamily: fontHead, fontSize: "1.15rem", color: "var(--brand-forest)", fontWeight: 600, marginBottom: 8 }}>
                    {t(box.en, box.ar)}
                  </h3>
                  <p style={{ fontFamily: fontBody, fontSize: "0.85rem", color: "var(--brand-forest-mid)", lineHeight: 1.75, margin: 0 }}>
                    {t(box.descEn, box.descAr)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: "var(--brand-cream-warm)", padding: "76px 24px", textAlign: "center" }}>
          <Reveal>
            <h2
              style={{
                fontFamily: fontHead,
                fontSize: isAr ? "clamp(1.6rem,4vw,2.4rem)" : "clamp(1.8rem,4vw,2.6rem)",
                fontWeight: 400,
                color: "var(--brand-forest)",
                marginBottom: 16,
              }}
            >
              {t("Begin with a free 15-minute discovery call", "ابدأ بمكالمة استكشافية مجانية (١٥ دقيقة)")}
            </h2>
            <p
              style={{
                fontFamily: fontBody,
                fontSize: isAr ? "1rem" : "0.95rem",
                color: "var(--brand-forest-mid)",
                lineHeight: 1.75,
                maxWidth: 520,
                margin: "0 auto 32px",
              }}
            >
              {t(
                "Ask questions with no commitment, or proceed directly to book your 90-minute Coaching Needs Assessment & Advisor Matching session.",
                "اطرح أسئلتك دون أي التزام، أو انتقل مباشرة إلى حجز جلسة تقييم الاحتياجات والمواءمة (90 دقيقة).",
              )}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact?category=coaching"
                data-ga-event="individuals_bottom_discovery"
                data-ga-category="individuals_bottom"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "var(--brand-forest)",
                  padding: "14px 32px",
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.9rem" : "0.7rem",
                  letterSpacing: isAr ? 0 : "0.16em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold)",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                {t("Book Your Free Discovery Call", "احجز مكالمتك الاستكشافية المجانية")}
              </Link>
              <Link
                to="/book#matching"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  border: "1px solid var(--brand-forest)",
                  padding: "14px 28px",
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.9rem" : "0.7rem",
                  letterSpacing: isAr ? 0 : "0.16em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-forest)",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                {t("See Pricing on Book Page", "عرض الأسعار والحجز")}
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
