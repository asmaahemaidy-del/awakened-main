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
    en: "Qualifications & Credentials",
    ar: "المؤهلات والاعتمادات",
    descEn:
      "Every advisor in our professional network is reviewed for recognised training, coaching or advisory credentials, and relevant professional background.",
    descAr:
      "تتم مراجعة كل مستشار في شبكتنا المهنية للتحقق من التدريب المعتمد والشهادات المهنية والخلفية العملية ذات الصلة.",
  },
  {
    number: "02",
    en: "Practical Experience & Fit",
    ar: "الخبرة العملية والملاءمة",
    descEn:
      "We evaluate practical experience supporting corporate leaders, professionals, individuals or groups across Qatar and international contexts.",
    descAr:
      "نقيّم الخبرة العملية في دعم القيادات والمهنيين والأفراد والمجموعات في قطر والسياقات الدولية.",
  },
  {
    number: "03",
    en: "Ethical Practice & Clear Boundaries",
    ar: "الممارسة الأخلاقية والحدود الواضحة",
    descEn:
      "Professionals adhere to strict confidentiality, respectful communication, and non-clinical scope — recommending referral to a qualified medical or mental health professional where appropriate.",
    descAr:
      "يلتزم المختصون بالسرية التامة والتواصل المهني والالتزام بالحدود غير السريرية — مع التوصية بالإحالة إلى مختص طبي أو نفسي مؤهل عند الحاجة.",
  },
  {
    number: "04",
    en: "Points-Based Top-3 Matching",
    ar: "المواءمة بنظام النقاط (أفضل ٣ مستشارين)",
    descEn:
      "Rather than leaving you to browse a directory alone, our matching team scores advisors against your stated priorities, language, format and goals to present a Top-3 advisor shortlist.",
    descAr:
      "بدلاً من تركك تبحث في دليل مفتوح، يقيّم فريق المواءمة المستشارين وفق أولوياتك المعلنة ولغتك وصيغة الجلسات لتقديم قائمة بأفضل 3 مستشارين.",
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
                fontSize: isAr ? "1.05rem" : "1rem",
                color: "var(--brand-sage-pale)",
                lineHeight: isAr ? 2 : 1.8,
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
                {t("Independent professionals, coordinated through Awakened", "مختصون مستقلون، بتنسيق عبر أوايكند")}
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
