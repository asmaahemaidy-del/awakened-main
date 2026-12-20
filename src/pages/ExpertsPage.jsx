import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router";
import { Seo } from "../components/Seo";
import { FIVE_STEP_PROCESS } from "../content/shared";
import { team } from "../content/team";
import { useLanguage } from "../i18n/LanguageContext";

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-60px",
  });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

const SELECTION_CRITERIA = [
  {
    number: "01",
    en: "Verified Credentials & Practice History",
    ar: "مراجعة المؤهلات والخبرة العملية",
    descEn:
      "Before onboarding, Awakened verifies identity, relevant qualifications, areas of competence, practical experience, independent references, and explicit consent prior to any client match.",
    descAr:
      "قبل الانضمام، تتحقق أوايكند من الهوية، والمؤهلات العلمية، ومجالات الكفاءة، والخبرة العملية، والتوصيات المهنية، والموافقة الصريحة قبل إجراء أي مواءمة.",
  },
  {
    number: "02",
    en: "Non-Clinical Ethical Boundaries",
    ar: "المعايير الأخلاقية والحدود غير السريرية",
    descEn:
      "Independent professionals agree to Awakened's confidentiality rules, non-recording default, respectful conduct, and clear non-clinical scope—recommending referral to a qualified healthcare provider where appropriate.",
    descAr:
      "يلتزم المختصون المستقلون بقواعد السرية، وعدم التسجيل الروتيني، والسلوك المهني، وحدود التوجيه غير السريري—مع التوصية بالإحالة لمختص رعاية صحية مؤهل متى لزم ذلك.",
  },
  {
    number: "03",
    en: "Suitability-First Matching (Never Ranked by Price)",
    ar: "المواءمة وفق الملاءمة (ولا يُرتب المختصون حسب السعر)",
    descEn:
      "Recommendations are based on suitability, professional experience, expertise and individual client goals—never ranked publicly by price or commercial commission, and never implying a higher fee guarantees a better match.",
    descAr:
      "تستند التوصيات إلى الملاءمة والخبرة المهنية والتخصص وأهداف العميل الفردية—ولا يُرتب المختصون علناً حسب السعر أو العمولة، ولا يعني ارتفاع السعر تلقائياً أن المواءمة أفضل.",
  },
  {
    number: "04",
    en: "Independent Professionals vs. Business Partners",
    ar: "تمييز المختصين المستقلين عن الشركاء التجاريين",
    descEn:
      "Awakened clearly distinguishes independent coaches and facilitators (who deliver professional coaching and workshops under their own scope) from formal business partners (venues, hospitality, or meal-prep catering providers).",
    descAr:
      "تميز أوايكند بوضوح بين المختصين والمدربين المستقلين (الذين يقدمون جلسات التوجيه وورش العمل ضمن نطاقهم المستقل) وبين الشركاء التجاريين الرسميين (كالمواقع والفنادق وشركات التموين).",
  },
];

const PUBLIC_PROFILE_ELEMENTS = [
  {
    num: "01",
    en: "Areas of Expertise",
    ar: "مجالات التخصص والخبرة",
    descEn: "Clear summary of the coaching themes, workplace topics, or retreat focus areas the practitioner supports.",
    descAr: "ملخص واضح لموضوعات التوجيه أو العافية المؤسسية أو الرحلات التي يدعمها المختص.",
  },
  {
    num: "02",
    en: "Professional Experience",
    ar: "الخبرة المهنية والمؤهلات",
    descEn: "Verified background, years in practice, languages, and relevant professional qualifications or training.",
    descAr: "الخلفية المهنية الموثقة وسنوات الممارسة واللغات والمؤهلات والشهادات ذات الصلة.",
  },
  {
    num: "03",
    en: "Approach",
    ar: "منهجية العمل والأسلوب",
    descEn: "How the professional works with clients in practice—tone, structure, and delivery format (online or Doha).",
    descAr: "أسلوب عمل المختص مع العملاء وهيكل الجلسات وصيغة التقديم (عن بُعد أو في الدوحة).",
  },
];

export function ExpertsPage() {
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";

  return (
    <div style={{ direction: isAr ? "rtl" : "ltr" }}>
      <Seo
        path="/experts"
        noindex={true}
        title={t(
          "Our Network | Vetted Independent Professionals | Awakened Qatar",
          "شبكتنا المهنية | مختصون مستقلون معتمدون | أوايكند قطر",
        )}
        description={t(
          "Awakened vets independent coaches, workshop facilitators and specialist professionals for qualifications, experience and ethical standards before any client match is made.",
          "تراجع أوايكند المختصين المستقلين والمدربين من حيث المؤهلات والخبرة والمعايير الأخلاقية قبل إجراء أي مواءمة.",
        )}
      />

      <section
        id="top"
        className="relative pt-44 pb-24 overflow-hidden"
        style={{ background: "#1A2B1C", scrollMarginTop: "80px" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 50% 60%, rgba(107,153,112,0.12) 0%, transparent 65%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-8 text-center">
          <Reveal>
            <p
              className="text-xs tracking-[0.28em] uppercase mb-5"
              style={{ fontFamily: fontBody, color: "var(--brand-gold)" }}
            >
              {t(team.eyebrow.en, team.eyebrow.ar)}
            </p>
            <h1
              style={{
                fontFamily: fontHead,
                fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                color: "var(--brand-cream)",
                fontWeight: 400,
                lineHeight: isAr ? 1.45 : 1.12,
                marginBottom: 24,
              }}
            >
              {t("Our Professional Network", "شبكتنا المهنية")}
            </h1>
            <p
              className="max-w-2xl mx-auto mb-10"
              style={{
                fontFamily: fontBody,
                fontSize: isAr ? "1.12rem" : "1.06rem",
                color: "var(--brand-sage-pale)",
                lineHeight: isAr ? 2 : 1.85,
              }}
            >
              {t(team.body.en, team.body.ar)}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div
              className="max-w-xl mx-auto p-6 rounded"
              style={{
                background: "rgba(201,168,76,0.12)",
                border: "1px solid var(--brand-gold)",
              }}
            >
              <p
                className="text-xs tracking-[0.22em] uppercase mb-2 font-semibold"
                style={{ fontFamily: fontBody, color: "var(--brand-gold)" }}
              >
                {t("Verified Profiles Published Only Upon Approval", "تُنشر الملفات المعتمدة بعد استكمال التحقق والموافقة فقط")}
              </p>
              <p
                style={{
                  fontFamily: fontHead,
                  fontSize: "clamp(1.2rem, 2.5vw, 1.45rem)",
                  color: "var(--brand-cream)",
                  fontStyle: isAr ? "normal" : "italic",
                  marginBottom: 8,
                }}
              >
                {t(team.notice.en, team.notice.ar)}
              </p>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.86rem",
                  color: "var(--brand-sage-pale)",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {t(
                  "Awakened does not publish placeholder profiles or unverified names. Individual profiles appear publicly only once practitioner vetting, agreements and explicit listing consent are completed. In the meantime, matching takes place through your structured Coaching Needs Assessment.",
                  "لا تنشر أوايكند أسماءً افتراضية أو مختصين غير معتمدين. ولا يظهر أي ملف فردي علناً إلا بعد إتمام التحقق وتوقيع الاتفاقيات وأخذ موافقة النشر الصريحة. وفي الأثناء، تتم المواءمة عبر جلسة تقييم الاحتياجات.",
                )}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-8" style={{ background: "var(--brand-cream)" }}>
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <p
                className="text-xs tracking-[0.28em] uppercase mb-3"
                style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}
              >
                {t("Profile Structure", "هيكل الملف المهني المعتمد")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
                  color: "var(--brand-forest)",
                  fontWeight: 400,
                }}
              >
                {t("What Every Approved Profile Presents", "ما يعرضه كل ملف مهني معتمد")}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {PUBLIC_PROFILE_ELEMENTS.map((item) => (
              <div
                key={item.num}
                className="p-7"
                style={{ background: "var(--brand-cream-warm)", border: "1px solid var(--brand-border-subtle)" }}
              >
                <span className="text-xs tracking-[0.2em] block mb-2 font-semibold" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                  {item.num}
                </span>
                <h3 className="mb-2.5" style={{ fontFamily: fontHead, fontSize: "1.28rem", color: "var(--brand-forest)", fontWeight: 600 }}>
                  {t(item.en, item.ar)}
                </h3>
                <p className="m-0" style={{ fontFamily: fontBody, fontSize: "0.88rem", color: "var(--brand-forest-mid)", lineHeight: 1.75 }}>
                  {t(item.descEn, item.descAr)}
                </p>
              </div>
            ))}
          </div>

          <Reveal>
            <div className="text-center mb-12">
              <p
                className="text-xs tracking-[0.28em] uppercase mb-3"
                style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}
              >
                {t("Vetting & Selection Standards", "معايير التحقق والمواءمة")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
                  color: "var(--brand-forest)",
                  fontWeight: 400,
                }}
              >
                {t("Independent professionals deliver the service — Awakened coordinates the match", "المختصون المستقلون يقدمون الخدمة — وأوايكند تنسّق المواءمة")}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {SELECTION_CRITERIA.map((item, i) => (
              <Reveal key={item.number} delay={i * 0.06}>
                <div
                  className="p-8 h-full"
                  style={{
                    background: "var(--brand-cream-warm)",
                    border: "1px solid var(--brand-border-subtle)",
                  }}
                >
                  <span
                    className="text-xs tracking-[0.2em] block mb-3"
                    style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)", fontWeight: 600 }}
                  >
                    {item.number}
                  </span>
                  <h3
                    className="mb-3"
                    style={{
                      fontFamily: fontHead,
                      fontSize: "1.3rem",
                      color: "var(--brand-forest)",
                      fontWeight: 600,
                    }}
                  >
                    {t(item.en, item.ar)}
                  </h3>
                  <p
                    style={{
                      fontFamily: fontBody,
                      fontSize: "0.9rem",
                      color: "var(--brand-forest-mid)",
                      lineHeight: 1.8,
                    }}
                  >
                    {t(item.descEn, item.descAr)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div
            className="p-8 rounded"
            style={{
              background: "#1A2B1C",
              color: "var(--brand-cream)",
            }}
          >
            <p
              className="text-xs tracking-[0.25em] uppercase mb-3 text-center"
              style={{ fontFamily: fontBody, color: "var(--brand-gold)" }}
            >
              {t("Unified Five-Step Journey", "المنهجية الموحدة من خمس خطوات")}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-6">
              {FIVE_STEP_PROCESS.map((s) => (
                <div key={s.step} className="p-4" style={{ border: "1px solid var(--brand-border-subtle)" }}>
                  <p style={{ fontFamily: fontHead, fontSize: "1.05rem", color: "var(--brand-gold)", marginBottom: 4 }}>
                    {s.step} · {t(s.en, s.ar)}
                  </p>
                  <p style={{ fontFamily: fontBody, fontSize: "0.8rem", color: "var(--brand-sage-pale)", lineHeight: 1.65 }}>
                    {t(s.enDesc, s.arDesc)}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link
                to="/contact?category=coaching"
                data-ga-event="network_private_consultation"
                data-ga-category="network"
                className="px-7 py-3 text-xs tracking-[0.16em] uppercase font-semibold no-underline"
                style={{ fontFamily: fontBody, background: "var(--brand-gold)", color: "#1A2B1C" }}
              >
                {t("Book Your Free Discovery Call", "احجز مكالمتك الاستكشافية المجانية")}
              </Link>
              <Link
                to="/partners"
                className="px-7 py-3 text-xs tracking-[0.16em] uppercase font-semibold no-underline"
                style={{ fontFamily: fontBody, border: "1px solid var(--brand-gold)", color: "var(--brand-gold)" }}
              >
                {t("Partners & Application Criteria", "الشركاء ومعايير الانضمام")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
