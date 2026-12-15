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
    en: "Credential Verification",
    ar: "التحقق من المؤهلات والاعتمادات",
    descEn:
      "Awakened verifies academic degrees, recognised coaching or advisory certifications, and professional background documentation before admitting any independent specialist to our matching pool.",
    descAr:
      "تتحقق أوايكند من الشهادات الأكاديمية والاعتمادات المهنية الموثقة وخلفية الممارسة قبل إدراج أي مختص مستقل في شبكة المواءمة.",
  },
  {
    number: "02",
    en: "Relevant Practical Experience",
    ar: "متطلبات الخبرة العملية",
    descEn:
      "Practitioners must demonstrate practical experience supporting corporate executives, working professionals, individuals or groups across Qatar and international cultural contexts.",
    descAr:
      "يشترط توفر خبرة عملية مثبتة في دعم القيادات التنفيذية والمهنيين والأفراد أو المجموعات ضمن السياق المحلي في قطر والسياقات الدولية.",
  },
  {
    number: "03",
    en: "Ethical Standards & Non-Clinical Boundaries",
    ar: "المعايير الأخلاقية والحدود غير السريرية",
    descEn:
      "Independent specialists agree to strict client confidentiality, respectful conduct, and clear non-clinical coaching scope — recommending referral to a qualified medical or mental health professional where appropriate.",
    descAr:
      "يلتزم المختصون المستقلون بسرية العميل والسلوك المهني والالتزام بنطاق التوجيه غير السريري — مع التوصية بالإحالة إلى مختص طبي أو نفسي مؤهل متى لزم ذلك.",
  },
  {
    number: "04",
    en: "How Matching Works (Points-Based Shortlist)",
    ar: "آلية المواءمة (القائمة المختصرة)",
    descEn:
      "Following your 90-minute Coaching Needs Assessment, Awakened scores independent advisors against your stated priorities, language, delivery format and availability to present a Top-3 shortlist.",
    descAr:
      "عقب جلسة تقييم الاحتياجات (90 دقيقة)، تقيّم أوايكند المختصين وفق أولوياتك المعلنة واللغة وصيغة الجلسات والتوافر لتقديم قائمة بأفضل 3 مستشارين.",
  },
];

const ILLUSTRATIVE_PROFILES = [
  {
    id: "ex-a",
    tagEn: "Illustrative Anonymized Example · Not a Public Listing",
    tagAr: "مثال توضيحي مجهول الهوية · ليس ملفاً منشوراً",
    roleEn: "Leadership & Executive Resilience Advisor",
    roleAr: "مستشار مرونة القيادة والأداء التنفيذي",
    scopeEn: "Focus Areas: Leadership transitions, sustainable executive pacing, workload boundaries, bilingual EN/AR delivery.",
    scopeAr: "مجالات التركيز: التحولات القيادية، واستدامة الأداء التنفيذي، وتوازن أعباء العمل، والتقديم بالعربية والإنجليزية.",
    deliveryEn: "Independent coach coordinated by Awakened · Online or Doha partner venue.",
    deliveryAr: "مستشار مستقل بتنسيق عبر أوايكند · عن بُعد أو في مواقع شريكة بالدوحة.",
  },
  {
    id: "ex-b",
    tagEn: "Illustrative Anonymized Example · Not a Public Listing",
    tagAr: "مثال توضيحي مجهول الهوية · ليس ملفاً منشوراً",
    roleEn: "Daily Routines, Sleep Habits & Lifestyle Coach",
    roleAr: "مدرب الروتين اليومي وعادات النوم ونمط الحياة",
    scopeEn: "Focus Areas: Evening wind-down routines, workday habit architecture, stress-habit management, optional partner meal-prep coordination.",
    scopeAr: "مجالات التركيز: روتين النوم اليومي، وتنظيم عادات العمل، وإدارة ضغوط نمط الحياة، مع خيارات تنسيق الوجبات الصحية الشريكة.",
    deliveryEn: "Independent coach coordinated by Awakened · Non-clinical lifestyle support.",
    deliveryAr: "مدرب مستقل بتنسيق عبر أوايكند · دعم غير سريري لنمط الحياة.",
  },
  {
    id: "ex-c",
    tagEn: "Illustrative Anonymized Example · Not a Public Listing",
    tagAr: "مثال توضيحي مجهول الهوية · ليس ملفاً منشوراً",
    roleEn: "Workplace Wellbeing & Group Workshop Facilitator",
    roleAr: "ميسّر ورش العافية المؤسسية وبرامج الفرق",
    scopeEn: "Focus Areas: Interactive employee wellbeing workshops, team stress-management sessions, corporate retreat facilitation.",
    scopeAr: "مجالات التركيز: ورش عمل تفاعلية لرفاهية الموظفين، وجلسات إدارة الضغوط للفرق، وتيسير رحلات العافية للشركات.",
    deliveryEn: "Independent facilitator coordinated for corporate & retreat programmes.",
    deliveryAr: "ميسّر مستقل يُنسَّق لبرامج الشركات ورحلات العافية.",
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
        title={t("Our Network | How We Select & Match Professionals | Awakened Qatar", "شبكتنا المهنية | كيف نختار ونوائم المختصين | أوايكند قطر")}
        description={t(
          "How Awakened vets and matches professionals across our network for qualifications, experience and ethical practice. Advisor profiles will be published soon.",
          "كيف تختار أوايكند وتوائم المختصين في شبكتها المهنية وفق المؤهلات والخبرة والممارسة الأخلاقية. سيتم نشر ملفات المستشارين قريباً.",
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
              {t("How we select and match professionals", "كيف نختار ونوائم المختصين")}
            </h1>
            <p
              className="max-w-2xl mx-auto mb-10"
              style={{
                fontFamily: fontBody,
                fontSize: isAr ? "1.12rem" : "1.08rem",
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
                {t("Network Directory Update", "تحديث دليل الشبكة المهنية")}
              </p>
              <p
                style={{
                  fontFamily: fontHead,
                  fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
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
                  "Individual advisor profiles are added only as each practitioner completes verification and onboarding. In the meantime, matching takes place through our structured assessment.",
                  "تُضاف ملفات المستشارين الفردية بعد إتمام التحقق والانضمام الرسمي لكل مختص. وفي الأثناء، تتم المواءمة عبر جلسة التقييم المنظّمة.",
                )}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 px-8" style={{ background: "var(--brand-cream)" }}>
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <p
                className="text-xs tracking-[0.28em] uppercase mb-3"
                style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}
              >
                {t("Vetting & Matching Standards", "معايير التحقق والمواءمة")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                  color: "var(--brand-forest)",
                  fontWeight: 400,
                }}
              >
                {t("Independent professionals deliver the service — Awakened coordinates the match", "المختصون المستقلون يقدمون الخدمة — وأوايكند تنسّق المواءمة والترتيب")}
              </h2>
            </div>
          </Reveal>

          <div className="mb-16">
            <div className="text-center mb-8">
              <p className="text-xs tracking-[0.22em] uppercase mb-2 font-semibold" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                {t("Illustrative Network Examples", "أمثلة توضيحية لشبكة المختصين")}
              </p>
              <p className="max-w-2xl mx-auto" style={{ fontFamily: fontBody, fontSize: "0.94rem", color: "var(--brand-forest-mid)", lineHeight: 1.75 }}>
                {t(
                  "Because verified individual advisor profiles are published only after practitioner onboarding and permission, the examples below illustrate typical advisory areas across our network.",
                  "نظراً لأن ملفات المستشارين الفردية تُنشر فقط بعد إتمام الانضمام والموافقة الصريحة، توضّح الأمثلة التالية التخصصات النموذجية ضمن شبكتنا (دون اختلاق أسماء أو شهادات).",
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ILLUSTRATIVE_PROFILES.map((p) => (
                <div key={p.id} className="p-6" style={{ background: "var(--brand-cream-warm)", border: "1px solid var(--brand-border-subtle)" }}>
                  <p className="text-xs uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)", letterSpacing: isAr ? 0 : "0.1em" }}>
                    {t(p.tagEn, p.tagAr)}
                  </p>
                  <h3 className="mb-3" style={{ fontFamily: fontHead, fontSize: "1.22rem", color: "var(--brand-forest)", fontWeight: 600 }}>
                    {t(p.roleEn, p.roleAr)}
                  </h3>
                  <p className="mb-3" style={{ fontFamily: fontBody, fontSize: "0.9rem", color: "var(--brand-forest-mid)", lineHeight: 1.7 }}>
                    {t(p.scopeEn, p.scopeAr)}
                  </p>
                  <p style={{ fontFamily: fontBody, fontSize: "0.84rem", color: "#2E4A32", fontStyle: isAr ? "normal" : "italic", margin: 0 }}>
                    {t(p.deliveryEn, p.deliveryAr)}
                  </p>
                </div>
              ))}
            </div>
          </div>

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
              {t("Our 5-Step Journey", "مسارنا من ٥ خطوات")}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mt-6">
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
                {t("Request a Private Consultation", "طلب استشارة خاصة")}
              </Link>
              <Link
                to="/partners"
                className="px-7 py-3 text-xs tracking-[0.16em] uppercase font-semibold no-underline"
                style={{ fontFamily: fontBody, border: "1px solid var(--brand-gold)", color: "var(--brand-gold)" }}
              >
                {t("Join Our Professional Network", "انضم إلى شبكتنا المهنية")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
