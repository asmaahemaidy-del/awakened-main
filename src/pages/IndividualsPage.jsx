import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router";
import { PRIVACY_STATEMENT } from "../content/shared";
import { Seo } from "../components/Seo";
import { SITE_URL } from "../lib/site";
import { useLanguage } from "../i18n/LanguageContext";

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
      "A non-clinical, question-based coaching scoring assessment conducted by Awakened to identify your lowest-scoring priority domains and objectives — matching you with the right coach (including health and wellness, lifestyle, career, leadership, or family coaches) strictly for coaching support, never therapy or medical treatment.",
    arDesc:
      "تقييم غير سريري يعتمد على أسئلة بنظام نقاط لتحديد المجالات الأقل درجة والأكثر أولوية لديك — لمطابقتك مع المدرب المستقل الأنسب (بما في ذلك مدربي الصحة والعافية ونمط الحياة أو المسار المهني أو الأسري) لأغراض التوجيه فقط دون أي علاج أو تدخل طبي.",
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
    serviceAr: "المكالمة الاستكشافية (١٥ دقيقة)",
    priceEn: "Free",
    priceAr: "مجانية",
  },
  {
    serviceEn: "90-minute needs assessment",
    serviceAr: "تقييم الاحتياجات (٩٠ دقيقة)",
    priceEn: "QAR 1,250",
    priceAr: "١٬٢٥٠ ر.ق",
  },
  {
    serviceEn: "Individual 60-minute session",
    serviceAr: "جلسة توجيه فردية (٦٠ دقيقة)",
    priceEn: "From QAR 600",
    priceAr: "ابتداءً من ٦٠٠ ر.ق",
  },
  {
    serviceEn: "Four-session coaching plan",
    serviceAr: "خطة توجيه من ٤ جلسات",
    priceEn: "Tailored quotation",
    priceAr: "عرض سعر مخصص",
  },
  {
    serviceEn: "Eight-session coaching plan",
    serviceAr: "خطة توجيه من ٨ جلسات",
    priceEn: "Tailored quotation",
    priceAr: "عرض سعر مخصص",
  },
];

const COACHING_FAQS = [
  {
    qEn: "How does Awakened's role differ from the independent coach?",
    qAr: "ما الفرق بين دور أوايكند ودور المختص المستقل؟",
    aEn: "Awakened conducts your initial assessment, recommends suitable vetted professionals, and coordinates scheduling, coded email communication, and follow-up. Independent professionals deliver the coaching sessions themselves under clear non-clinical scope.",
    aAr: "تتولى أوايكند إجراء التقييم الأولي وترشيح المختصين المستقلين المعتمدين وتنسيق المواعيد والبريد المرمّز والمتابعة، بينما يقدّم المختص المستقل جلسات التوجيه نفسها ضمن نطاق غير سريري واضح.",
  },
  {
    qEn: "How are recommendations chosen, and can I change my match?",
    qAr: "كيف تُختار الترشيحات، وهل يمكنني طلب بديل؟",
    aEn: "Recommendations are based on suitability, qualifications, experience, language, and your goals—never price or commission alone. You may accept a recommended professional, request another suitable match, or decline without pressure.",
    aAr: "تعتمد الترشيحات على الملاءمة والمؤهلات والخبرة واللغة وأهدافك—وليس السعر وحده. ويمكنك قبول الترشيح، أو طلب ترشيح بديل، أو الرفض دون أي ضغط.",
  },
  {
    qEn: "What coaching focus areas are available?",
    qAr: "ما مجالات التوجيه الفردي المتاحة؟",
    aEn: "Independent professionals in our vetted network support Personal Growth & Confidence, Career Growth & Transitions, Leadership & Executive Presence, Wellbeing & Lifestyle Integration, and Parenting & Family Guidance.",
    aAr: "يدعم المختصون في شبكتنا مجالات النمو الشخصي والثقة، والتطور المهني والتحولات الوظيفية، والقيادة والحضور التنفيذي، وتوازن نمط الحياة، والتوجيه الأسري والتربوي.",
  },
  {
    qEn: "Is the 90-minute assessment included in coaching plans?",
    qAr: "هل تشمل خطط الجلسات رسم تقييم الاحتياجات؟",
    aEn: "No. The 90-minute Coaching Needs Assessment (QAR 1,250) is a distinct initial service led by Awakened prior to matching. Four-session and eight-session coaching plans cover ongoing sessions with your chosen professional, priced in QAR after matching and confirmed before payment.",
    aAr: "لا. تُعد جلسة تقييم الاحتياجات (٩٠ دقيقة · ١٬٢٥٠ ر.ق) خدمة مستقلة أولية تسبق المواءمة، بينما تغطي خطط ٤ و٨ جلسات الجلسات المستمرة مع المختص المختار وتُسعَّر بالريال القطري بعد المواءمة وتُؤكَّد قبل الدفع.",
  },
  {
    qEn: "What is the cancellation and refund policy?",
    qAr: "ما شروط الإلغاء وإعادة الجدولة والاسترداد؟",
    aEn: "Individual sessions and Needs Assessments cancelled 24+ hours ahead qualify for free rescheduling or a full refund; 4–24 hours receives 50%; under 4 hours or no-show is non-refundable (subject to Law No. 8 of 2008), while 4- and 8-session plans apply fair pro-rata unused-session rules. Full terms appear in our Refund Policy.",
    aAr: "الجلسات الفردية وتقييم الاحتياجات الملغاة قبل ٢٤ ساعة فأكثر مؤهلة لإعادة جدولة مجانية أو استرداد كامل، و٤–٢٤ ساعة ٥٠٪، وأقل من ٤ ساعات غير مسترد (وفق القانون ٨ لسنة ٢٠٠٨)، وتخضع خطتا ٤ و٨ جلسات لقواعد الاسترداد النسبي العادل. راجع سياسة الاسترداد.",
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
        {/* 1. SHORT INTRODUCTION + SINGLE PRIMARY CTA */}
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
              <div className="flex justify-center">
                <Link
                  to="/contact?category=coaching"
                  data-ga-event="individuals_discovery_call"
                  data-ga-category="individuals_hero"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    background: "var(--brand-gold)",
                    padding: "14px 34px",
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.92rem" : "0.72rem",
                    letterSpacing: isAr ? 0 : "0.16em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-forest)",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  {t("Book Your Free Discovery Call", "احجز مكالمتك الاستكشافية المجانية")}
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. FOUR-STEP CUSTOMER JOURNEY */}
        <section style={{ background: "var(--brand-cream)", padding: "80px 24px", borderBottom: "1px solid var(--brand-cream-mid)" }}>
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            <Reveal>
              <div style={{ textAlign: "center", marginBottom: 48 }}>
                <p
                  style={{
                    fontFamily: fontBody,
                    fontSize: "0.65rem",
                    letterSpacing: isAr ? 0 : "0.24em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-gold-dark)",
                    marginBottom: 12,
                  }}
                >
                  {t("Four-Stage Client Journey", "رحلة العميل من أربع خطوات")}
                </p>
                <h2
                  style={{
                    fontFamily: fontHead,
                    fontSize: isAr ? "clamp(1.6rem,4vw,2.4rem)" : "clamp(1.8rem,4vw,2.6rem)",
                    fontWeight: 400,
                    color: "var(--brand-forest)",
                    marginBottom: 8,
                  }}
                >
                  {t("From Free Discovery Call to Your Coaching Journey", "من المكالمة المجانية إلى رحلة التوجيه الخاصة بك")}
                </h2>
              </div>
            </Reveal>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {COACHING_STEPS.map((s, i) => (
                <Reveal key={s.step} delay={i * 0.06}>
                  <div style={{ borderTop: "1px solid var(--brand-border-subtle)", padding: "28px 0" }}>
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
                          fontSize: "1.2rem",
                          fontStyle: isAr ? "normal" : "italic",
                          color: "var(--brand-gold-dark)",
                          fontWeight: 600,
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
                            color: "var(--brand-forest)",
                            marginBottom: 6,
                          }}
                        >
                          {t(s.en, s.ar)}
                        </h3>
                        <p style={{ fontFamily: fontBody, fontSize: "0.9rem", color: "var(--brand-forest-mid)", lineHeight: 1.75, margin: 0 }}>
                          {t(s.enDesc, s.arDesc)}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
              <div style={{ height: 1, background: "var(--brand-border-subtle)" }} />
            </div>
          </div>
        </section>

        {/* 3. SIMPLE PRICING TABLE (SERVICE | PRICE) */}
        <section style={{ background: "var(--brand-cream-warm)", padding: "72px 24px", borderBottom: "1px solid var(--brand-cream-mid)" }}>
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <Reveal>
              <div className="p-6 md:p-8" style={{ background: "#FFFFFF", border: "1px solid var(--brand-border-subtle)" }}>
                <div className="text-center mb-6">
                  <p className="text-xs tracking-[0.22em] uppercase mb-1 font-semibold" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                    {t("Coaching Pricing", "أسعار التوجيه الفردي")}
                  </p>
                  <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.45rem,3vw,2rem)", color: "var(--brand-forest)", fontWeight: 400, marginBottom: 8 }}>
                    {t("Clear Public Pricing (QAR)", "أسعار واضحة ومبسطة بالريال القطري")}
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-start border-collapse" style={{ fontFamily: fontBody, fontSize: "0.9rem" }}>
                    <thead>
                      <tr style={{ background: "var(--brand-forest)", color: "var(--brand-cream)" }}>
                        <th className="p-3.5 font-semibold">{t("Service", "الخدمة")}</th>
                        <th className="p-3.5 font-semibold">{t("Price", "السعر")}</th>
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
                          <td className="p-3.5 font-medium" style={{ color: "var(--brand-forest)" }}>
                            {t(row.serviceEn, row.serviceAr)}
                          </td>
                          <td className="p-3.5 font-semibold" style={{ color: "var(--brand-gold-dark)" }}>
                            {t(row.priceEn, row.priceAr)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs mt-5 mb-2 text-center leading-relaxed" style={{ fontFamily: fontBody, color: "var(--brand-forest-mid)" }}>
                  {t(
                    "The 90-minute Coaching Needs Assessment (QAR 1,250) is a separate service prior to matching and is not automatically included in either coaching plan. Exact QAR pricing for individual sessions and 4-session or 8-session plans is calculated after matching based on your chosen professional's agreed rate and confirmed in writing before payment. All prices and payments are denominated in QAR; any USD equivalent is indicative only.",
                    "جلسة تقييم الاحتياجات (٩٠ دقيقة · ١٬٢٥٠ ر.ق) خدمة مستقلة تسبق المواءمة ولا تدخل تلقائياً ضمن خطط التوجيه. ويُحدَّد السعر الدقيق بالريال للجلسات أو خطط ٤ أو ٨ جلسات بعد المواءمة وفق رسوم المختص المختار ويُؤكَّد كتابياً قبل الدفع. جميع الأسعار والمدفوعات بالريال القطري وأي معادل بالدولار استرشادي فقط.",
                  )}
                </p>
                <p className="text-xs mt-3 mb-0 text-center" style={{ fontFamily: fontBody }}>
                  <Link to="/book#coaching" className="underline font-semibold" style={{ color: "var(--brand-forest)" }}>
                    {t("Ready for assessment checkout? Go to Book Page →", "جاهز لحجز جلسة التقييم؟ الانتقال إلى صفحة الحجز ←")}
                  </Link>
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. CONFIDENTIALITY EXPLANATION */}
        <section style={{ background: "var(--brand-forest)", padding: "76px 24px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Privacy & Confidentiality", "الخصوصية والسرية")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,3.5vw,2.2rem)" : "clamp(1.7rem,3.5vw,2.4rem)",
                  color: "var(--brand-cream)",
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
                  color: "var(--brand-sage-pale)",
                  textAlign: "center",
                  lineHeight: 1.85,
                  maxWidth: 700,
                  margin: "0 auto 36px",
                }}
              >
                {t(PRIVACY_STATEMENT.text.en, PRIVACY_STATEMENT.text.ar)}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  en: "Non-Clinical Boundaries First",
                  ar: "نطاق غير سريري بضوابط واضحة",
                  descEn: "Before assessment or sessions begin, you confirm consent terms and our non-clinical boundary (we do not collect medical records or diagnostic health data); optional research or marketing preferences stay separate.",
                  descAr: "قبل بدء التقييم أو الجلسات، تؤكد موافقتك والنطاق غير السريري للخدمة (لا نجمع سجلات طبية أو بيانات صحية تشخيصية)؛ وتبقى خيارات البحث والتسويق منفصلة تماماً.",
                },
                {
                  en: "Personalised Coded Email",
                  ar: "بريد إلكتروني شخصي مرمّز",
                  descEn: "Every coaching client receives a coded email address for session coordination with neutral subject lines and no personal health disclosures.",
                  descAr: "يحصل كل عميل على عنوان بريد إلكتروني مرمّز لمراسلات الجلسات بعناوين محايدة ودون أي تفاصيل صحية.",
                },
                {
                  en: "Not Routinely Recorded",
                  ar: "لا تسجيل روتيني للجلسات",
                  descEn: "Sessions are not routinely recorded or transcribed, and individual coaching records are never shared with employers.",
                  descAr: "لا تُسجَّل جلسات التوجيه أو تُفرَّغ روتينياً، ولا تُشارك السجلات الفردية إطلاقاً مع جهات العمل.",
                },
              ].map((box, i) => (
                <div
                  key={i}
                  className="p-6"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--brand-border-mid)" }}
                >
                  <h3 style={{ fontFamily: fontHead, fontSize: "1.15rem", color: "var(--brand-gold)", fontWeight: 600, marginBottom: 8 }}>
                    {t(box.en, box.ar)}
                  </h3>
                  <p style={{ fontFamily: fontBody, fontSize: "0.85rem", color: "var(--brand-sage-pale)", lineHeight: 1.75, margin: 0 }}>
                    {t(box.descEn, box.descAr)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SHORT FAQ */}
        <section style={{ background: "var(--brand-cream)", padding: "76px 24px", borderBottom: "1px solid var(--brand-cream-mid)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <Reveal>
              <p
                className="text-center mb-3"
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                }}
              >
                {t("Frequently Asked Questions", "الأسئلة الشائعة")}
              </p>
              <h2
                className="text-center mb-10"
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,3.5vw,2.2rem)" : "clamp(1.7rem,3.5vw,2.4rem)",
                  color: "var(--brand-forest)",
                  fontWeight: 400,
                }}
              >
                {t("Key Questions Answered Clearly", "إجابات واضحة لأبرز استفساراتكم")}
              </h2>
            </Reveal>
            <div className="flex flex-col gap-4">
              {COACHING_FAQS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6"
                  style={{ background: "#FFFFFF", border: "1px solid var(--brand-border-subtle)" }}
                >
                  <h3 style={{ fontFamily: fontHead, fontSize: "1.15rem", color: "var(--brand-forest)", fontWeight: 600, marginBottom: 8 }}>
                    {t(item.qEn, item.qAr)}
                  </h3>
                  <p style={{ fontFamily: fontBody, fontSize: "0.88rem", color: "var(--brand-forest-mid)", lineHeight: 1.75, margin: 0 }}>
                    {t(item.aEn, item.aAr)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. SINGLE BOTTOM PRIMARY CTA */}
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
                "Ask questions with no commitment before deciding whether to schedule your 90-minute Coaching Needs Assessment.",
                "اطرح أسئلتك دون أي التزام قبل اختيار حجز جلسة تقييم الاحتياجات (٩٠ دقيقة).",
              )}
            </p>
            <div className="flex justify-center">
              <Link
                to="/contact?category=coaching"
                data-ga-event="individuals_bottom_discovery"
                data-ga-category="individuals_bottom"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "var(--brand-forest)",
                  padding: "14px 36px",
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.92rem" : "0.72rem",
                  letterSpacing: isAr ? 0 : "0.16em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold)",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                {t("Book Your Free Discovery Call", "احجز مكالمتك الاستكشافية المجانية")}
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
