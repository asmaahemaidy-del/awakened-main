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
    en: "Assess — Discovery Call & Paid 90-Minute Needs Assessment",
    ar: "التقييم — مكالمة استكشافية وجلسة التقييم المدفوعة (٩٠ دقيقة)",
    enDesc:
      "Start with a complimentary 15-minute discovery call (informational only; not a completed assessment), then complete your intake and 90-minute Coaching Needs Assessment (QAR 1,250) with Awakened's matching team to establish your objectives, preferences, budget and written summary.",
    arDesc:
      "ابدأ بمكالمة استكشافية مجانية (١٥ دقيقة — تعريفية فقط ولا تغني عن التقييم)، ثم أكمل الاستمارة وجلسة تقييم الاحتياجات المدفوعة (٩٠ دقيقة — ١٬٢٥٠ ر.ق) لتوثيق أهدافك وأولوياتك وميزانيتك في ملخص مكتوب.",
  },
  {
    step: "02",
    en: "Match — Vetted Network Evaluation & Top-3 Shortlist",
    ar: "المواءمة — تقييم الشبكة المعتمدة وقائمة بأفضل ٣ مستشارين",
    enDesc:
      "Awakened evaluates verified independent professionals across Focused or Integrated Expertise and standing tiers against qualifications, ethics, suitability, language, availability and fee fit—never price or commission alone. Receive up to three recommendations and decline any if unsuitable.",
    arDesc:
      "تقيّم أوايكند المختصين المستقلين المعتمدين وفق التخصص المركّز أو المتكامل والمستوى المهني بناءً على المؤهلات والأخلاقيات والملاءمة واللغة والتوافر—وليس السعر وحده. تستلم حتى ٣ ترشيحات مع حرية رفض أي ترشيح.",
  },
  {
    step: "03",
    en: "Propose — Matching Rationale, Terms & Programme Options",
    ar: "العرض — مبررات الترشيح والخيارات والشروط التعاقدية",
    enDesc:
      "Review a clear proposal setting out matching rationale, advisor background, proposed session duration and format, QAR fees (confirmed single sessions, optional Starter/Core/Immersive packages or Long-Term Mentoring), independent provider responsibilities, and cancellation/refund terms.",
    arDesc:
      "اطلع على عرض واضح يتضمن مبررات الترشيح وخلفية المختص وصيغة الجلسات ومدتها والأسعار بالريال القطري (جلسات مفردة أو باقات أو إرشاد طويل الأمد) ومسؤوليات المزود المستقل وشروط الإلغاء.",
  },
  {
    step: "04",
    en: "Coordinate & Execute — Consent, Coded Email & Coaching Sessions",
    ar: "التنسيق والتنفيذ — الموافقات والبريد المرمّز وتقديم الجلسات",
    enDesc:
      "Once you confirm your selection and accept the service agreement, Awakened issues a coded email address and coordinates scheduling. Your chosen independent professional delivers the coaching sessions; routine sessions are never audio or video recorded.",
    arDesc:
      "بعد تأكيد اختيارك وقبول اتفاقية الخدمة، تصدر أوايكند بريداً إلكترونياً مرمّزاً وتنسّق الجدولة، بينما يقدّم المختص المستقل الجلسات التوجيهية دون تسجيل صوتي أو مرئي روتيني.",
  },
  {
    step: "05",
    en: "Review & Follow Up — Action Plans, Feedback & Continuation",
    ar: "المراجعة والمتابعة — خطط العمل والتقييم واستمرارية المسار",
    enDesc:
      "Receive a client-facing Personal Coaching Action Plan after each session, share feedback on the matching and coordination experience (without disclosing private session content), adjust or request a rematch if needed, and review ongoing continuation options.",
    arDesc:
      "استلم خطة عمل شخصية بعد كل جلسة، وشارك تقييمك لتجربة المواءمة والتنسيق دون الحاجة لإفشاء تفاصيل الجلسات الخاصة، مع إمكانية التعديل أو طلب إعادة المواءمة أو المتابعة.",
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
          "Individual Coaching & Matching | Focused, Integrated & Signature Advisors | Awakened Qatar",
          "التوجيه الفردي والمواءمة | التخصص المركّز والخبرة المتكاملة ومختصو النخبة | أوايكند قطر",
        )}
        description={t(
          "Confidential individual coaching, paid 90-minute Needs Assessment (QAR 1,250) and Top-3 matching across Focused Expertise, Integrated Expertise and Signature Professionals in Qatar and worldwide.",
          "توجيه فردي سري وتقييم احتياجات مدفوع (٩٠ دقيقة · ١٬٢٥٠ ر.ق) ومواءمة مع أفضل ٣ مستشارين عبر التخصص المركّز والخبرة المتكاملة ومختصي النخبة في قطر وحول العالم.",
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
                  maxWidth: 640,
                  margin: "0 auto 36px",
                }}
              >
                {t(
                  "Awakened coordinates assessment and professional matching while independent vetted coaches deliver your coaching sessions. Begin with a free 15-minute discovery call, followed by a structured needs assessment and Top-3 advisor shortlist.",
                  "تتولى أوايكند تقييم الاحتياجات والمواءمة المهنية وتنسيق الرحلة، بينما يقدّم المستشارون المستقلون المعتمدون جلسات التوجيه. ابدأ بمكالمة استكشافية مجانية (١٥ دقيقة)، تليها جلسة تقييم منظمة وقائمة بأفضل ٣ مستشارين.",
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

        {/* FOCUSED, INTEGRATED & SIGNATURE EXPERTISE (SECTION 7) */}
        <section style={{ background: "var(--brand-cream)", padding: "64px 24px", borderBottom: "1px solid var(--brand-cream-mid)" }}>
          <div style={{ maxWidth: 940, margin: "0 auto" }}>
            <Reveal>
              <div className="p-6 md:p-8" style={{ background: "#FFFFFF", border: "1px solid var(--brand-border-subtle)" }}>
                <div className="text-center mb-6">
                  <p className="text-xs tracking-[0.22em] uppercase mb-1 font-semibold" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                    {t("Professional Network Classification & Session Guidelines", "تصنيف الشبكة المهنية ونطاقات الجلسات الاسترشادية")}
                  </p>
                  <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.45rem,3vw,1.9rem)", color: "var(--brand-forest)", fontWeight: 400, marginBottom: 8 }}>
                    {t("Different expertise. Different approaches. One Awakened standard of professionalism and personalised support.", "تخصصات متنوعة. أساليب متعددة. معيار واحد من أوايكند للاحترافية والدعم المخصّص.")}
                  </h2>
                  <p className="text-xs max-w-2xl mx-auto m-0" style={{ fontFamily: fontBody, color: "var(--brand-forest-mid)", lineHeight: 1.75 }}>
                    {t(
                      "Your Top-3 shortlist draws from practitioners classified across two independent dimensions—scope of expertise and verified standing—never implying that focused depth is inferior to multi-area work, and never matching by price alone.",
                      "تستند قائمة الترشيح الثلاثية إلى تصنيف المختصين عبر بُعدين مستقلين — نطاق التخصص والمستوى المهني المعتمد — دون الانتقاص من التخصص المنفرد ودون الاعتماد على السعر وحده في الترشيح.",
                    )}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                  {[
                    {
                      tagEn: "Scope A",
                      tagAr: "النطاق أ",
                      titleEn: "Focused Expertise",
                      titleAr: "التخصص المركّز",
                      bodyEn: "Deep specialist practice concentrated in one defined domain such as career development, leadership, personal growth, fitness & lifestyle, or parenting & family guidance.",
                      bodyAr: "ممارسة تخصصية مركّزة في مجال واحد محدد مثل التطوير المهني، أو القيادة، أو النمو الشخصي، أو اللياقة ونمط الحياة، أو التوجيه الأسري والوالدية.",
                    },
                    {
                      tagEn: "Scope B",
                      tagAr: "النطاق ب",
                      titleEn: "Integrated Expertise",
                      titleAr: "الخبرة المتكاملة",
                      bodyEn: "Verified qualifications and demonstrated practice spanning complementary areas (e.g. career & personal growth, leadership & communication, or lifestyle & wellbeing).",
                      bodyAr: "مؤهلات موثقة وممارسة عملية تغطي مجالات متكاملة (مثل التطور المهني والنمو الشخصي، أو القيادة والتواصل، أو نمط الحياة والعافية).",
                    },
                    {
                      tagEn: "Standing Distinction",
                      tagAr: "تميّز المستوى المهني",
                      titleEn: "Signature Professionals",
                      titleAr: "مختصو النخبة (Signature)",
                      bodyEn: "An additional standing distinction for senior practitioners with recognised track records. Signature Professionals can belong to either Focused Expertise or Integrated Expertise.",
                      bodyAr: "تصنيف مهني إضافي للممارسين ذوي السجل القيادي الراسخ. يمكن لمختصي النخبة الانتماء إلى التخصص المركّز أو الخبرة المتكاملة على حد سواء.",
                    },
                  ].map((b) => (
                    <div key={b.titleEn} className="p-5" style={{ background: "var(--brand-cream)", border: "1px solid var(--brand-border-subtle)" }}>
                      <p className="text-[11px] uppercase tracking-[0.16em] font-semibold mb-1" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                        {t(b.tagEn, b.tagAr)}
                      </p>
                      <h3 style={{ fontFamily: fontHead, fontSize: "1.15rem", color: "var(--brand-forest)", fontWeight: 600, marginBottom: 6 }}>
                        {t(b.titleEn, b.titleAr)}
                      </h3>
                      <p className="text-xs m-0" style={{ fontFamily: fontBody, color: "var(--brand-forest-mid)", lineHeight: 1.7 }}>
                        {t(b.bodyEn, b.bodyAr)}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="p-4 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3" style={{ background: "var(--brand-cream-mid)", border: "1px solid var(--brand-border-subtle)" }}>
                  <p className="m-0" style={{ fontFamily: fontBody, color: "var(--brand-forest)", lineHeight: 1.65 }}>
                    <strong>{t("Indicative 60-Min Session Guidelines (QAR): ", "النطاقات الاسترشادية لجلسات ٦٠ دقيقة (ر.ق): ")}</strong>
                    {t(
                      "Established QAR 600–750 (Focused) / QAR 850–950 (Integrated) · Advanced Specialist QAR 750–950 / QAR 950–1,150 · Signature QAR 1,200–1,450+ / QAR 1,200–1,500+. Confirmed in QAR upon match; optional packages scoped to your chosen advisor.",
                      "المعتمد ٦٠٠–٧٥٠ / ٨٥٠–٩٥٠ ر.ق · المتقدّم ٧٥٠–٩٥٠ / ٩٥٠–١٬١٥٠ ر.ق · النخبة ١٬٢٠٠–١٬٤٥٠+ / ١٬٢٠٠–١٬٥٠٠+ ر.ق. وتُؤكَّد الأسعار والباقات وفق المختص المختار.",
                    )}
                  </p>
                  <Link to="/book#sessions" className="underline font-semibold shrink-0" style={{ fontFamily: fontBody, color: "var(--brand-forest)" }}>
                    {t("Full Rate Bands & Packages →", "النطاقات والباقات ←")}
                  </Link>
                </div>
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
                  {t("The Unified 5-Step Journey", "المنهجية الموحدة من ٥ خطوات")}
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
                    "Assess → Match → Propose → Coordinate & Execute → Review & Follow Up",
                    "التقييم ← المواءمة ← العرض ← التنسيق والتنفيذ ← المراجعة والمتابعة"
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

            {/* ASSESSMENT & MATCHING CLARITY GRID */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  en: "Who conducts the assessment & what you receive",
                  ar: "من يجري التقييم وماذا تستلم بعده",
                  descEn: "Conducted by Awakened's matching team. Following your 90-minute session and intake review, you receive a written needs summary and a Top-3 shortlist of vetted independent advisors matched to your stated goals.",
                  descAr: "يجري التقييم فريق المواءمة في أوايكند. بعد الجلسة (90 دقيقة) تستلم ملخصاً مكتوباً للاحتياجات وقائمة بأفضل 3 مستشارين مستقلين معتمدين وفق أهدافك المعلنة.",
                },
                {
                  en: "Matching criteria & declining recommendations",
                  ar: "معايير المواءمة وإمكانية رفض الترشيحات",
                  descEn: "Advisors are matched across Focused or Integrated Expertise against your goals, verified credentials, communication style, availability and budget — never recommending the highest-priced option automatically. You are free to decline all three matches; if none feel right, we offer one complimentary re-match search without guaranteeing any outcome.",
                  descAr: "تُجرى المواءمة بين التخصص المركّز والخبرة المتكاملة وفق أهدافك والمؤهلات الموثقة وأسلوب التواصل والتوافر والميزانية — دون ترشيح الأعلى سعراً تلقائياً. ولك حرية رفض جميع الترشيحات، وفي حال عدم ملاءمتها نقدم إعادة مواءمة واحدة دون رسوم إضافية ودون ضمان نتيجة بعينها.",
                },
                {
                  en: "How assessment & 60-min rates relate to packages",
                  ar: "علاقة التقييم وأسعار الجلسات بالباقات اللاحقة",
                  descEn: "Full pricing and indicative 60-minute QAR rate bands (Established, Advanced Specialist, Signature) are shown on our Pricing & Booking page. The 90-minute Awakened assessment is separate from coach-delivered sessions and is credited in full toward Core or Immersive packages if you continue.",
                  descAr: "تُعرض الأسعار والنطاقات الاسترشادية لجلسات الـ ٦٠ دقيقة في صفحة الأسعار والحجز. وتُقدَّم جلسة التقييم (٩٠ دقيقة) عبر أوايكند بشكل مستقل عن جلسات المدرب، وتُحتسب رسومها كرصيد كامل عند الاشتراك في الباقة الأساسية أو المكثفة.",
                },
                {
                  en: "Coordinator vs independent coaching delivery",
                  ar: "دور أوايكند التنسيقي مقابل المستشار المستقل",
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
