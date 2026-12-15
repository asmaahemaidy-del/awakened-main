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
    step: "01",
    en: "Understand — Free 15-Minute Discovery Call",
    ar: "الفهم — مكالمة استكشافية مجانية (١٥ دقيقة)",
    enDesc:
      "Informational only, with no obligation or pitch. We answer your questions about how Awakened works and confirm whether coaching matching fits what you are looking for.",
    arDesc:
      "مكالمة تعريفية فقط دون أي التزام. نجيب فيها عن أسئلتك حول آلية عمل أوايكند ونؤكد مدى ملاءمة خدمة المواءمة والتوجيه لاحتياجاتك.",
  },
  {
    step: "02",
    en: "Assess — Paid Coaching Needs Assessment (90 Minutes)",
    ar: "التقييم — جلسة تقييم احتياجات التوجيه والمواءمة (٩٠ دقيقة)",
    enDesc:
      "You complete our structured intake form and attend a 90-minute Coaching Needs Assessment & Matching Session (see Pricing & Booking for fees). You decide what personal or health context to share.",
    arDesc:
      "تُكمل استمارة التقييم المنظمة وتحضر جلسة تقييم احتياجات التوجيه والمواءمة لمدة 90 دقيقة (انظر صفحة الأسعار والحجز). وأنت من يقرر ما تختار مشاركته.",
  },
  {
    step: "03",
    en: "Recommend — Top-3 Advisor Shortlist",
    ar: "التوصية — قائمة مختصرة بأفضل ٣ مستشارين",
    enDesc:
      "Using our points system weighted by your stated priorities, language and format preferences, we present a shortlist of the top three vetted advisors matched to you.",
    arDesc:
      "باستخدام نظام النقاط الموزون وفق أولوياتك المعلنة واللغة وصيغة الجلسات، نقدم لك قائمة مختصرة بأفضل ثلاثة مستشارين معتمدين يلائمون وضعك.",
  },
  {
    step: "04",
    en: "Coordinate — Coded Email, Consent & Scheduling",
    ar: "التنسيق — البريد المرمّز والموافقة والجدولة",
    enDesc:
      "You receive a personalised coded email address for programme communications, confirm consent (including Microsoft Teams recording for legal, safety and quality records), and schedule your sessions.",
    arDesc:
      "تحصل على عنوان بريد إلكتروني شخصي مرمّز لمراسلات البرنامج، وتؤكد الموافقات المطلوبة (بما في ذلك تسجيل جلسات Microsoft Teams للأغراض القانونية والسلامة والجودة)، وتحدّد مواعيد جلساتك.",
  },
  {
    step: "05",
    en: "Support — Single Sessions or Optional Packages",
    ar: "الدعم — جلسات فردية أو باقات اختيارية",
    enDesc:
      "Continue with single sessions or choose an optional package priced lower per session than single bookings. Your 90-minute assessment fee is included in advisory packages.",
    arDesc:
      "تواصل بالجلسات الفردية أو اختر إحدى الباقات الاختيارية بسعر أقل للجلسة مقارنةً بالحجز الفردي، حيث تُحتسب جلسة التقييم ضمن الباقات الاستشارية.",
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
          "Confidential Coaching & Personalised Professional Matching | Awakened Qatar",
          "التوجيه الفردي السري والمواءمة المهنية المخصصة | أوايكند قطر",
        )}
        description={t(
          "Confidential individual coaching and Top-3 advisor matching in Qatar and worldwide. Start with a free 15-minute discovery call, followed by a 90-minute Coaching Needs Assessment.",
          "توجيه فردي سري ومواءمة مهنية مع أفضل ٣ مستشارين في قطر وحول العالم. ابدأ بمكالمة استكشافية مجانية (١٥ دقيقة) تليها جلسة تقييم الاحتياجات (٩٠ دقيقة).",
        )}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How Awakened Works — Individual Coaching & Matching Process",
          description:
            "Five-step confidential coaching and professional matching journey at Awakened.",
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
          <div style={{ maxWidth: 780, margin: "0 auto", textAlign: "center" }}>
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
                {t("Division 02 · For Individuals", "القسم ٠٢ · للأفراد")}
              </p>
              <h1
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(2rem,5vw,3.2rem)" : "clamp(2.2rem,5vw,3.6rem)",
                  fontWeight: 400,
                  color: "var(--brand-cream)",
                  lineHeight: isAr ? 1.5 : 1.15,
                  marginBottom: 24,
                }}
              >
                {t(
                  "Confidential Coaching & Personalised Professional Matching.",
                  "التوجيه الفردي السري والمواءمة المهنية المخصصة.",
                )}
              </h1>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "1.05rem" : "1rem",
                  color: "var(--brand-sage-pale)",
                  lineHeight: isAr ? 2 : 1.8,
                  maxWidth: 620,
                  margin: "0 auto 36px",
                }}
              >
                {t(
                  "Instead of guessing from open directories, Awakened evaluates your goals and matches you with a Top-3 shortlist of vetted advisors using your stated priorities — confidentially, virtually or in person.",
                  "بدلاً من البحث العشوائي في الأدلة المفتوحة، تقيّم أوايكند أهدافك وتقدم لك قائمة مختصرة بأفضل ٣ مستشارين معتمدين وفق أولوياتك المعلنة — بسرية تامة، حضورياً أو عبر الإنترنت.",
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
                  {t("Request a Private Consultation", "طلب استشارة خاصة")}
                </Link>
                <Link
                  to="/book#matching"
                  data-ga-event="individuals_view_pricing"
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
                  {t("View Assessment & Package Pricing", "عرض أسعار التقييم والباقات")}
                </Link>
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
                  descEn: "Transparent pricing shown upfront on our booking page. Choose single sessions or optional packages priced lower per session.",
                  descAr: "الأسعار معلنة مسبقاً في صفحة الحجز. يمكنك اختيار جلسات فردية أو باقات اختيارية بسعر أقل للجلسة.",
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
                  {t("The 5-Step Journey", "رحلة الدعم من ٥ خطوات")}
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
                  {t("How individual coaching & matching works", "كيف تسير رحلة التوجيه والمواءمة")}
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
                        gridTemplateColumns: "56px 1fr",
                        gap: 20,
                        alignItems: "start",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: fontHead,
                          fontSize: "1.45rem",
                          fontStyle: "italic",
                          color: "var(--brand-gold)",
                        }}
                      >
                        {s.step}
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
                  en: "Session Recording for Legal Protection",
                  ar: "تسجيل الجلسات للحماية القانونية",
                  descEn: "Coaching sessions are held on Microsoft Teams and recorded for mutual legal protection, safety and quality records under strict access logging — never for marketing.",
                  descAr: "تُعقد الجلسات عبر Microsoft Teams وتُسجَّل للحماية القانونية المتبادلة والسلامة والجودة مع صلاحيات وصول مقيدة — ولا تُستخدم للتسويق مطلقاً.",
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
                {t("Request a Private Consultation", "طلب استشارة خاصة")}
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
