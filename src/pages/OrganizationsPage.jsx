import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { organizations } from "../content/pages";
import { CORPORATE_PRIVACY_BOUNDARY, PRIVACY_STATEMENT } from "../content/shared";
import { Seo } from "../components/Seo";
import { SITE_URL } from "../lib/site";
import { submitLead, trackButtonEvent } from "../lib/analytics";
import { useLanguage } from "../i18n/LanguageContext";
import { LeafSilhouette } from "../components/LeafSilhouette";
import { PhoneInputWithCountry } from "../components/PhoneInputWithCountry";

function Reveal({ children, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-60px",
  });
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

const PROGRAMME_TYPES = [
  { value: "Employee Wellbeing", en: "Employee Wellbeing", ar: "رفاهية الموظفين" },
  { value: "Leadership Wellbeing", en: "Leadership Wellbeing", ar: "رفاهية القيادة" },
  { value: "Organisational Programmes", en: "Organisational Programmes", ar: "البرامج المؤسسية" },
  { value: "Corporate Retreats", en: "Corporate Retreats", ar: "رحلات العافية المؤسسية" },
  { value: "Annual Partnership", en: "Annual Partnership (Preferred)", ar: "الشراكة السنوية (المفضلة)" },
];

export function OrganizationsPage() {
  const { lang, t } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({
    organisation: "",
    name: "",
    role: "",
    email: "",
    phone: "",
    industry: "",
    location: "Doha, Qatar",
    orgSize: "",
    targetedEmployees: "",
    participants: "",
    deliveryFormat: "Hybrid (In-Person & Virtual)",
    shiftLanguages: "",
    programmeType: "Annual Partnership",
    budgetRange: "",
    timeframe: "",
    sourceOfEnquiry: "",
    objectives: "",
    isOfficialRepresentative: false,
  });

  const handleProposalSubmit = async (e) => {
    e.preventDefault();
    if (e.target.website?.value) {
      setSubmitted(true);
      return;
    }
    setSending(true);
    try {
      const compiledMessage = [
        `Organisation: ${form.organisation}`,
        `Contact & Role: ${form.name}${form.role ? ` — ${form.role}` : ""}`,
        form.industry ? `Industry: ${form.industry}` : null,
        form.location ? `Locations / Departments: ${form.location}` : null,
        form.orgSize ? `Total Workforce (Scale): ${form.orgSize}` : null,
        form.targetedEmployees ? `Eligible / Targeted Employees: ${form.targetedEmployees}` : null,
        form.participants ? `Expected Participants: ${form.participants}` : null,
        form.deliveryFormat ? `Preferred Delivery Format: ${form.deliveryFormat}` : null,
        form.shiftLanguages ? `Shift Patterns & Languages: ${form.shiftLanguages}` : null,
        `Programme Type: ${form.programmeType}`,
        form.budgetRange ? `Indicative Budget (QAR): ${form.budgetRange}` : null,
        form.timeframe ? `Timeframe: ${form.timeframe}` : null,
        form.sourceOfEnquiry ? `Source of Enquiry: ${form.sourceOfEnquiry}` : null,
        `Official Representative: ${form.isOfficialRepresentative ? "Yes" : "No"}`,
        form.objectives ? `Objectives:\n${form.objectives}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      await submitLead({
        category: "corporate",
        name: form.name,
        email: form.email,
        phone: form.phone,
        organisation: form.organisation,
        subject: `Corporate Proposal Request — ${form.organisation || form.name}`,
        message: compiledMessage,
        sourcePage: "/organizations",
        language: lang,
        extraFields: {
          jobtitle: form.role,
          industry: form.industry,
          city: form.location,
          org_size: form.orgSize,
          targeted_employees: form.targetedEmployees,
          participants_count: form.participants,
          delivery_format: form.deliveryFormat,
          shift_languages: form.shiftLanguages,
          programme_type: form.programmeType,
          budget_range: form.budgetRange,
          timeframe: form.timeframe,
          enquiry_source: form.sourceOfEnquiry,
        },
      });
      setSubmitted(true);
      setForm({
        organisation: "",
        name: "",
        role: "",
        email: "",
        phone: "",
        industry: "",
        location: "Doha, Qatar",
        orgSize: "",
        targetedEmployees: "",
        participants: "",
        deliveryFormat: "Hybrid (In-Person & Virtual)",
        shiftLanguages: "",
        programmeType: "Annual Partnership",
        budgetRange: "",
        timeframe: "",
        sourceOfEnquiry: "",
        objectives: "",
        isOfficialRepresentative: false,
      });
    } finally {
      setSending(false);
    }
  };

  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: organizations.FAQ.map((item) => ({
      "@type": "Question",
      name: item.en.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.en.a,
      },
    })),
  };

  const inputStyle = {
    background: "color-mix(in srgb, var(--brand-forest) 60%, transparent)",
    border: "1px solid color-mix(in srgb, var(--brand-gold) 28%, transparent)",
    padding: "11px 14px",
    fontFamily: fontBody,
    fontSize: "0.9rem",
    color: "var(--brand-cream)",
    outline: "none",
    width: "100%",
  };

  return (
    <>
      <Seo
        path="/organizations"
        title={t(
          "Corporate Wellness Qatar | Employee & Leadership Wellbeing | Awakened.",
          "العافية المؤسسية قطر | رفاهية الموظفين والقيادة | أوايكند.",
        )}
        description={t(
          "Corporate wellness and employee wellbeing solutions, leadership wellbeing, organisational programmes and corporate retreats in Qatar and worldwide.",
          "حلول العافية المؤسسية ورفاهية الموظفين، ورفاهية القيادة، والبرامج التنظيمية ورحلات العافية المؤسسية في قطر وحول العالم.",
        )}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            ...organizations.OFFERINGS.map((o) => ({
              "@type": "Service",
              name: o.en.title,
              description: o.en.desc,
              provider: { "@type": "Organization", name: "Awakened", url: `${SITE_URL}/` },
              areaServed: "Qatar and worldwide",
              url: `${SITE_URL}/organizations`,
            })),
            faqSchema,
          ],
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
                {t("Primary Division · For Organisations", "القسم الرئيسي · للمؤسسات")}
              </p>
              <h1
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(2rem,5vw,3.2rem)" : "clamp(2.2rem,5vw,3.6rem)",
                  fontWeight: 400,
                  color: "var(--brand-cream)",
                  lineHeight: isAr ? 1.5 : 1.15,
                  marginBottom: 18,
                }}
              >
                {t(
                  "Corporate Wellness & Employee Wellbeing Solutions.",
                  "حلول العافية المؤسسية ورفاهية الموظفين.",
                )}
              </h1>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "1.05rem" : "1rem",
                  color: "var(--brand-sage-pale)",
                  lineHeight: isAr ? 2 : 1.8,
                  maxWidth: 660,
                  margin: "0 auto 32px",
                }}
              >
                {t(
                  "Awakened helps organisations move from isolated wellbeing activities to considered, coordinated and professionally supported employee wellbeing programmes — scoped around your workforce realities in Qatar and worldwide.",
                  "تساعد أوايكند المؤسسات على الانتقال من أنشطة العافية المتفرقة إلى برامج مدروسة ومنسّقة ومدعومة مهنياً لرفاهية الموظفين — مصممة وفق واقع بيئة عملكم في قطر وحول العالم.",
                )}
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="#corporate-proposal"
                  data-ga-event="org_request_proposal"
                  data-ga-category="organizations_hero"
                  onClick={() => trackButtonEvent("org_request_proposal")}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    background: "var(--brand-gold)",
                    padding: "13px 32px",
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.9rem" : "0.7rem",
                    letterSpacing: isAr ? 0 : "0.18em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-forest)",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  {t("Request a Corporate Wellbeing Consultation", "طلب استشارة للعافية المؤسسية")}
                </a>
                <a
                  href="https://wa.me/97477106177?text=Hello%20Awakened%2C%20I%20would%20like%20to%20request%20a%20corporate%20wellness%20proposal"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ga-event="org_whatsapp_click"
                  data-ga-category="organizations_hero"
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
                    fontWeight: 600,
                  }}
                >
                  {t("WhatsApp Corporate Desk", "تواصل عبر واتساب للشركات")}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FOUR-CATEGORY STRUCTURE */}
        <section style={{ background: "var(--brand-cream)", padding: "80px 24px" }}>
          <div style={{ maxWidth: 960, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Four Core Pillars", "أربع فئات رئيسية")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,4vw,2.4rem)" : "clamp(1.8rem,4vw,2.6rem)",
                  fontWeight: 400,
                  color: "var(--brand-forest)",
                  textAlign: "center",
                  marginBottom: 48,
                }}
              >
                {t("What we deliver for organisations", "ما نقدمه للمؤسسات")}
              </h2>
            </Reveal>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: 24,
                direction: isAr ? "rtl" : "ltr",
              }}
            >
              {organizations.OFFERINGS.map((o, i) => {
                const content = isAr ? o.ar : o.en;
                return (
                  <Reveal key={o.id} delay={i * 0.08}>
                    <div
                      style={{
                        height: "100%",
                        padding: "32px 28px",
                        background: "var(--brand-cream-mid)",
                        border: "1px solid var(--brand-border-subtle)",
                      }}
                    >
                      <div style={{ marginBottom: 16 }}>
                        <LeafSilhouette variant="ginkgo" size={28} color="var(--brand-sage)" />
                      </div>
                      <h3
                        style={{
                          fontFamily: fontHead,
                          fontSize: isAr ? "1.15rem" : "1.15rem",
                          fontWeight: 600,
                          color: "var(--brand-forest)",
                          marginBottom: 12,
                          lineHeight: isAr ? 1.6 : 1.3,
                        }}
                      >
                        {content.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: fontBody,
                          fontSize: isAr ? "0.95rem" : "0.9rem",
                          color: "var(--brand-forest-mid)",
                          lineHeight: isAr ? 2 : 1.75,
                          marginBottom: 14,
                        }}
                      >
                        {content.desc}
                      </p>
                      {content.bullets && (
                        <ul className="flex flex-col gap-1.5" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                          {content.bullets.map((b, bi) => (
                            <li
                              key={bi}
                              className="flex items-start gap-2"
                              style={{ fontFamily: fontBody, fontSize: isAr ? "0.88rem" : "0.84rem", color: "var(--brand-forest)", lineHeight: 1.6 }}
                            >
                              <span style={{ color: "var(--brand-gold-dark)", fontWeight: 700 }}>·</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ILLUSTRATIVE PROGRAMME EXAMPLES */}
        <section style={{ background: "var(--brand-cream-mid)", padding: "76px 24px", borderTop: "1px solid var(--brand-border-subtle)" }}>
          <div style={{ maxWidth: 1020, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  textAlign: "center",
                  marginBottom: 10,
                }}
              >
                {t("Practical Programme Examples", "أمثلة تطبيقية للبرامج")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,3.6vw,2.3rem)" : "clamp(1.8rem,3.6vw,2.5rem)",
                  fontWeight: 400,
                  color: "var(--brand-forest)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Illustrative Corporate Programme Formats", "صيغ استرشادية لبرامج العافية المؤسسية")}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.95rem" : "0.9rem",
                  color: "var(--brand-forest-mid)",
                  textAlign: "center",
                  maxWidth: 660,
                  margin: "0 auto 40px",
                  lineHeight: 1.75,
                }}
              >
                {t(
                  "The formats below are illustrative engagement models showing how programmes can be structured — they do not represent existing client contracts or guaranteed outcomes.",
                  "الأمثلة التالية هي نماذج استرشادية توضّح كيفية هيكلة البرامج، ولا تمثّل عقوداً قائمة أو نتائج مضمونة.",
                )}
              </p>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" style={{ direction: isAr ? "rtl" : "ltr" }}>
              {organizations.PROGRAMME_EXAMPLES.map((ex, i) => (
                <Reveal key={ex.id} delay={i * 0.05}>
                  <div
                    className="p-6 h-full flex flex-col justify-between"
                    style={{ background: "var(--brand-cream)", border: "1px solid var(--brand-border-subtle)" }}
                  >
                    <div>
                      <p
                        className="text-xs uppercase font-semibold mb-2"
                        style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)", letterSpacing: isAr ? 0 : "0.14em" }}
                      >
                        {t(ex.tagEn, ex.tagAr)}
                      </p>
                      <h3 style={{ fontFamily: fontHead, fontSize: "1.22rem", fontWeight: 600, color: "var(--brand-forest)", marginBottom: 8 }}>
                        {t(ex.en, ex.ar)}
                      </h3>
                      <p style={{ fontFamily: fontBody, fontSize: isAr ? "0.9rem" : "0.86rem", color: "var(--brand-forest-mid)", lineHeight: 1.7, margin: 0 }}>
                        {t(ex.descEn, ex.descAr)}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* DELIVERY PROCESS */}
        <section style={{ background: "var(--brand-cream-warm)", padding: "76px 24px", borderTop: "1px solid var(--brand-cream-mid)" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Unified Five-Step Methodology", "المنهجية الموحدة من خمس خطوات")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.5rem,3.5vw,2.2rem)" : "clamp(1.7rem,3.5vw,2.4rem)",
                  fontWeight: 400,
                  color: "var(--brand-forest)",
                  textAlign: "center",
                  marginBottom: 40,
                }}
              >
                {t(
                  "Assess → Match → Propose → Coordinate & Execute → Review & Follow Up",
                  "التقييم ← المواءمة ← العرض ← التنسيق والتنفيذ ← المراجعة والمتابعة"
                )}
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {organizations.DELIVERY_PROCESS.map((stage, i) => (
                <Reveal key={stage.step} delay={i * 0.05}>
                  <div
                    style={{
                      padding: "22px 16px",
                      height: "100%",
                      background: "var(--brand-cream)",
                      border: "1px solid var(--brand-border-subtle)",
                    }}
                  >
                    <p style={{ fontFamily: fontHead, fontSize: "1.15rem", color: "var(--brand-gold-dark)", marginBottom: 6 }}>
                      {stage.step} · {t(stage.en, stage.ar)}
                    </p>
                    <p style={{ fontFamily: fontBody, fontSize: "0.82rem", color: "var(--brand-forest-mid)", lineHeight: 1.65, margin: 0 }}>
                      {t(stage.descEn, stage.descAr)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SAMPLE ANNUAL CORPORATE WELLBEING ROADMAP */}
        <section style={{ background: "var(--brand-cream)", padding: "80px 24px" }}>
          <div style={{ maxWidth: 1020, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  textAlign: "center",
                  marginBottom: 10,
                }}
              >
                {t("Sample Annual Structure", "نموذج سنوي استرشادي")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,3.6vw,2.3rem)" : "clamp(1.8rem,3.6vw,2.5rem)",
                  fontWeight: 400,
                  color: "var(--brand-forest)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Sample Annual Corporate Wellbeing Roadmap", "نموذج خارطة الطريق السنوية للعافية المؤسسية")}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.95rem" : "0.9rem",
                  color: "var(--brand-forest-mid)",
                  textAlign: "center",
                  maxWidth: 640,
                  margin: "0 auto 40px",
                  lineHeight: 1.75,
                }}
              >
                {t(
                  "An illustrative four-quarter rhythm showing how an organisation can pace workshops, leadership matching and aggregated reviews across a year.",
                  "مثال ربعي يوضّح كيفية تنظيم ورش العمل ومواءمة القيادات والمراجعات المجمّعة على مدار العام.",
                )}
              </p>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" style={{ direction: isAr ? "rtl" : "ltr" }}>
              {organizations.ANNUAL_ROADMAP.map((q, i) => (
                <Reveal key={q.quarter} delay={i * 0.06}>
                  <div className="p-6 h-full" style={{ background: "var(--brand-cream-mid)", border: "1px solid var(--brand-border-subtle)" }}>
                    <p style={{ fontFamily: fontHead, fontSize: "1.3rem", color: "var(--brand-gold-dark)", fontWeight: 600, marginBottom: 6 }}>
                      {q.quarter}
                    </p>
                    <h3 style={{ fontFamily: fontHead, fontSize: "1.15rem", fontWeight: 600, color: "var(--brand-forest)", marginBottom: 8 }}>
                      {t(q.en, q.ar)}
                    </h3>
                    <p style={{ fontFamily: fontBody, fontSize: isAr ? "0.88rem" : "0.86rem", color: "var(--brand-forest-mid)", lineHeight: 1.7, margin: 0 }}>
                      {t(q.descEn, q.descAr)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* OUTCOMES & DELIVERABLES (COMMERCIAL PACKAGES KEPT INTERNAL) */}
        <section style={{ background: "var(--brand-forest)", padding: "88px 24px" }}>
          <div style={{ maxWidth: 1020, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Programme Deliverables & Engagement Approach", "مخرجات البرنامج ومنهجية الشراكة")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,4vw,2.4rem)" : "clamp(1.8rem,4vw,2.6rem)",
                  fontWeight: 400,
                  color: "var(--brand-cream)",
                  textAlign: "center",
                  marginBottom: 14,
                }}
              >
                {t("What Every Corporate Programme Delivers", "ما يقدّمه كل برنامج عافية مؤسسي")}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.92rem",
                  color: "var(--brand-sage-pale)",
                  textAlign: "center",
                  maxWidth: 640,
                  margin: "0 auto 48px",
                  lineHeight: 1.75,
                }}
              >
                {t(
                  "Detailed programme options and QAR quotations are prepared privately after an initial consultation and organisational assessment. Every engagement is structured around clear deliverables.",
                  "تُعد خيارات البرامج التفصيلية وعروض الأسعار بالريال القطري بشكل خاص بعد الاستشارة الأولية وتقييم احتياجات المؤسسة، وفق مخرجات واضحة ومحددة.",
                )}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {organizations.DELIVERABLES.map((deliv, i) => (
                <Reveal key={deliv.id} delay={i * 0.08}>
                  <div
                    className="flex flex-col h-full p-8"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--brand-border-mid)",
                    }}
                  >
                    <p
                      className="text-xs tracking-[0.18em] uppercase mb-3 font-semibold"
                      style={{ fontFamily: fontBody, color: "var(--brand-gold)" }}
                    >
                      {t(deliv.badgeEn, deliv.badgeAr)}
                    </p>
                    <h3
                      className="mb-3"
                      style={{
                        fontFamily: fontHead,
                        fontSize: "1.45rem",
                        color: "var(--brand-cream)",
                        fontWeight: 400,
                      }}
                    >
                      {t(deliv.titleEn, deliv.titleAr)}
                    </h3>
                    <p
                      className="mb-5"
                      style={{
                        fontFamily: fontBody,
                        fontSize: "0.88rem",
                        color: "var(--brand-sage-pale)",
                        lineHeight: 1.75,
                      }}
                    >
                      {t(deliv.descEn, deliv.descAr)}
                    </p>
                    <ul className="flex flex-col gap-2.5 flex-1">
                      {deliv.items.map((it, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span style={{ color: "var(--brand-gold)", fontWeight: "bold" }}>—</span>
                          <span style={{ fontFamily: fontBody, fontSize: "0.82rem", color: "#E6EFE4", lineHeight: 1.65 }}>
                            {t(it.en, it.ar)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 text-center">
              <a
                href="#corporate-proposal"
                onClick={() => trackButtonEvent("org_deliverables_cta")}
                className="inline-block px-8 py-3.5 text-xs tracking-[0.16em] uppercase font-semibold no-underline"
                style={{
                  fontFamily: fontBody,
                  background: "var(--brand-gold)",
                  color: "var(--brand-forest)",
                }}
              >
                {t("Request a Corporate Wellbeing Consultation", "طلب استشارة للعافية المؤسسية")}
              </a>
            </div>

            {/* WORKFORCE SCALE & PROGRAMME SCOPING */}
            <Reveal delay={0.14}>
              <div
                className="mt-12 p-8"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid color-mix(in srgb, var(--brand-gold) 30%, transparent)",
                }}
              >
                <p
                  style={{
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.82rem" : "0.65rem",
                    letterSpacing: isAr ? 0 : "0.2em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-gold)",
                    marginBottom: 8,
                  }}
                >
                  {t(organizations.WORKFORCE_SCOPING.eyebrowEn, organizations.WORKFORCE_SCOPING.eyebrowAr)}
                </p>
                <h3
                  style={{
                    fontFamily: fontHead,
                    fontSize: isAr ? "1.35rem" : "1.5rem",
                    color: "var(--brand-cream)",
                    fontWeight: 400,
                    marginBottom: 10,
                  }}
                >
                  {t(organizations.WORKFORCE_SCOPING.titleEn, organizations.WORKFORCE_SCOPING.titleAr)}
                </h3>
                <p
                  style={{
                    fontFamily: fontBody,
                    fontSize: "0.9rem",
                    color: "var(--brand-sage-pale)",
                    lineHeight: 1.75,
                    marginBottom: 24,
                  }}
                >
                  {t(organizations.WORKFORCE_SCOPING.descEn, organizations.WORKFORCE_SCOPING.descAr)}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {organizations.WORKFORCE_SCOPING.measures.map((m) => (
                    <div
                      key={m.labelEn}
                      className="p-4"
                      style={{
                        background: "rgba(20, 31, 21, 0.55)",
                        border: "1px solid var(--brand-border-mid)",
                      }}
                    >
                      <p style={{ fontFamily: fontHead, fontSize: "1.05rem", color: "var(--brand-gold)", marginBottom: 6 }}>
                        {t(m.labelEn, m.labelAr)}
                      </p>
                      <p style={{ fontFamily: fontBody, fontSize: "0.82rem", color: "#E6EFE4", lineHeight: 1.6, margin: 0 }}>
                        {t(m.noteEn, m.noteAr)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONFIDENTIALITY & PRIVACY BLOCK */}
        <section style={{ background: "var(--brand-cream)", padding: "72px 24px", borderBottom: "1px solid var(--brand-cream-mid)" }}>
          <div style={{ maxWidth: 780, margin: "0 auto", textAlign: "center" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.65rem",
                  letterSpacing: isAr ? 0 : "0.24em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  marginBottom: 12,
                }}
              >
                {t("Corporate & Individual Confidentiality", "سرية المؤسسات والأفراد")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.5rem,3.5vw,2.1rem)" : "clamp(1.6rem,3.5vw,2.3rem)",
                  color: "var(--brand-forest)",
                  fontStyle: isAr ? "normal" : "italic",
                  marginBottom: 16,
                }}
              >
                {t(PRIVACY_STATEMENT.title.en, PRIVACY_STATEMENT.title.ar)}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.94rem",
                  color: "var(--brand-forest-mid)",
                  lineHeight: 1.85,
                  marginBottom: 18,
                }}
              >
                {t(PRIVACY_STATEMENT.text.en, PRIVACY_STATEMENT.text.ar)}
              </p>
              <div
                className="p-6 rounded text-start mb-6"
                style={{
                  background: "var(--brand-cream-warm)",
                  border: "1px solid var(--brand-border-subtle)",
                }}
              >
                <p
                  style={{
                    fontFamily: fontBody,
                    fontSize: "0.94rem",
                    color: "var(--brand-forest)",
                    fontWeight: 600,
                    margin: 0,
                    lineHeight: 1.8,
                  }}
                >
                  {t(CORPORATE_PRIVACY_BOUNDARY.en, CORPORATE_PRIVACY_BOUNDARY.ar)}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-start">
                <div className="p-6" style={{ background: "var(--brand-cream-mid)", border: "1px solid var(--brand-border-subtle)" }}>
                  <p className="text-xs uppercase font-semibold mb-3" style={{ fontFamily: fontBody, color: "#2E4A32", letterSpacing: isAr ? 0 : "0.14em" }}>
                    {t("What Corporate Clients May Receive", "ما تتلقاه الجهة المتعاقدة")}
                  </p>
                  <ul className="flex flex-col gap-2" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {(isAr ? organizations.REPORTING_BOUNDARIES.receiveAr : organizations.REPORTING_BOUNDARIES.receiveEn).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2" style={{ fontFamily: fontBody, fontSize: "0.88rem", color: "var(--brand-forest-mid)", lineHeight: 1.65 }}>
                        <span style={{ color: "#2E4A32", fontWeight: 700 }}>✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6" style={{ background: "var(--brand-cream-mid)", border: "1px solid var(--brand-border-subtle)" }}>
                  <p className="text-xs uppercase font-semibold mb-3" style={{ fontFamily: fontBody, color: "#7C5F1E", letterSpacing: isAr ? 0 : "0.14em" }}>
                    {t("Never Automatically Disclosed to Employers", "لا يُكشف لجهة العمل تلقائياً")}
                  </p>
                  <ul className="flex flex-col gap-2" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {(isAr ? organizations.REPORTING_BOUNDARIES.neverAr : organizations.REPORTING_BOUNDARIES.neverEn).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2" style={{ fontFamily: fontBody, fontSize: "0.88rem", color: "var(--brand-forest-mid)", lineHeight: 1.65 }}>
                        <span style={{ color: "#7C5F1E", fontWeight: 700 }}>—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ (ALL ANSWERS RENDERED IN STATIC HTML) */}
        <section style={{ background: "var(--brand-forest)", padding: "80px 24px" }}>
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.65rem",
                  letterSpacing: isAr ? 0 : "0.22em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold)",
                  textAlign: "center",
                  marginBottom: 16,
                }}
              >
                {t("FAQ", "الأسئلة الشائعة")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,4vw,2.4rem)" : "clamp(1.8rem,4vw,2.6rem)",
                  fontWeight: 400,
                  color: "var(--brand-cream)",
                  textAlign: "center",
                  marginBottom: 48,
                }}
              >
                {t("Questions About Corporate Wellbeing", "أسئلة حول الرفاهية المؤسسية")}
              </h2>
            </Reveal>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {organizations.FAQ.map((item, i) => {
                const isOpen = openFaq === i;
                const isLast = i === organizations.FAQ.length - 1;
                return (
                  <div
                    key={item.id}
                    style={{
                      borderTop: "1px solid var(--brand-forest-mid)",
                      borderBottom: isLast ? "1px solid var(--brand-forest-mid)" : "none",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: 16,
                        padding: "24px 0",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        textAlign: isAr ? "right" : "left",
                        flexDirection: isAr ? "row-reverse" : "row",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: fontHead,
                          fontSize: isAr ? "clamp(1rem,2.5vw,1.15rem)" : "clamp(0.95rem,2vw,1.05rem)",
                          fontWeight: 400,
                          fontStyle: isAr ? "normal" : "italic",
                          color: isOpen ? "var(--brand-gold)" : "var(--brand-cream)",
                          lineHeight: isAr ? 1.7 : 1.4,
                          flex: 1,
                        }}
                      >
                        {isAr ? item.ar.q : item.en.q}
                      </span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{
                          flexShrink: 0,
                          marginTop: 4,
                          color: isOpen ? "var(--brand-gold)" : "var(--brand-sage-pale)",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.35s ease, color 0.3s",
                        }}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                    <div style={{ display: isOpen ? "block" : "none" }}>
                      <p
                        style={{
                          fontFamily: fontBody,
                          fontSize: isAr ? "0.95rem" : "0.88rem",
                          color: "var(--brand-sage-pale)",
                          lineHeight: isAr ? 2 : 1.8,
                          paddingBottom: 24,
                          paddingInlineEnd: 32,
                          margin: 0,
                        }}
                      >
                        {isAr ? item.ar.a : item.en.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CORPORATE PROPOSAL FORM */}
        <section
          id="corporate-proposal"
          style={{
            background: "var(--brand-forest)",
            padding: "80px 24px 96px",
            borderTop: "1px solid var(--brand-forest-mid)",
            scrollMarginTop: 80,
          }}
        >
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.65rem",
                  letterSpacing: isAr ? 0 : "0.22em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Corporate Enquiry", "استفسار مؤسسي")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,3.5vw,2.2rem)" : "clamp(1.8rem,3.5vw,2.4rem)",
                  fontWeight: 400,
                  fontStyle: isAr ? "normal" : "italic",
                  color: "var(--brand-cream)",
                  textAlign: "center",
                  marginBottom: 12,
                }}
              >
                {t("Request a Corporate Proposal", "طلب عرض عمل مؤسسي")}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.9rem",
                  color: "var(--brand-sage-pale)",
                  textAlign: "center",
                  lineHeight: 1.75,
                  marginBottom: 36,
                }}
              >
                {t(
                  "Share your organisation's details and objectives. We prepare a scoped proposal prior to any commitment.",
                  "شاركنا تفاصيل مؤسستك وأهدافها. سنُعد عرض عمل مخصصاً قبل أي التزام.",
                )}
              </p>
            </Reveal>

            {submitted ? (
              <div
                className="p-10 text-center"
                style={{ border: "1px solid var(--brand-gold)", background: "rgba(255,255,255,0.03)" }}
              >
                <p style={{ fontFamily: fontHead, fontSize: "1.8rem", color: "var(--brand-cream)", marginBottom: 12 }}>
                  {t("Proposal request received", "تم استلام طلب العرض")}
                </p>
                <p style={{ fontFamily: fontBody, fontSize: "0.92rem", color: "var(--brand-sage-pale)", lineHeight: 1.8 }}>
                  {t(
                    "Thank you. Our corporate advisory team will review your requirements and follow up discreetly.",
                    "شكراً لكم. سيراجع فريقنا متطلباتكم ويتواصل معكم بتقدير وسرية.",
                  )}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleProposalSubmit}
                className="p-8 flex flex-col gap-5"
                style={{ border: "1px solid var(--brand-border-mid)", background: "rgba(255,255,255,0.03)" }}
              >
                <input
                  type="text"
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Organisation *", "اسم المؤسسة *")}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.organisation}
                      onChange={(e) => setForm((f) => ({ ...f, organisation: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Contact Name *", "اسم جهة الاتصال *")}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Role / Designation *", "المسمى الوظيفي *")}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.role}
                      onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Work Email *", "البريد الإلكتروني *")}
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Phone / WhatsApp", "الهاتف / واتساب")}
                    </label>
                    <PhoneInputWithCountry
                      value={form.phone}
                      onChange={(val) => setForm((f) => ({ ...f, phone: val }))}
                      variant="dark"
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Industry Sector", "القطاع")}
                    </label>
                    <input
                      type="text"
                      placeholder={t("e.g. Energy, Finance, Education", "مثال: الطاقة، البنوك، التعليم")}
                      value={form.industry}
                      onChange={(e) => setForm((f) => ({ ...f, industry: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Locations & Departments", "المواقع والإدارات")}
                    </label>
                    <input
                      type="text"
                      placeholder={t("e.g. Doha HQ, 2 departments", "مثال: الدوحة، إدارتان")}
                      value={form.location}
                      onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Total Workforce (Org Scale — Optional)", "إجمالي القوى العاملة (حجم المؤسسة — اختياري)")}
                    </label>
                    <input
                      type="text"
                      placeholder={t("e.g. 2,000 employees across group", "مثال: ٢٬٠٠٠ موظف إجمالاً")}
                      value={form.orgSize}
                      onChange={(e) => setForm((f) => ({ ...f, orgSize: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Eligible / Targeted Employees (Scope)", "الموظفون المؤهلون / المستهدفون (النطاق)")}
                    </label>
                    <input
                      type="text"
                      placeholder={t("e.g. 400 targeted (of 1,500 eligible)", "مثال: ٤٠٠ موظف مستهدف (من ١٬٥٠٠ مؤهل)")}
                      value={form.targetedEmployees}
                      onChange={(e) => setForm((f) => ({ ...f, targetedEmployees: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Expected Participants (Delivery Estimate)", "المشاركون المتوقعون (الطاقة المطلوبة)")}
                    </label>
                    <input
                      type="text"
                      placeholder={t("e.g. 250 expected participants", "مثال: ٢٥٠ مشاركاً متوقعاً")}
                      value={form.participants}
                      onChange={(e) => setForm((f) => ({ ...f, participants: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Preferred Delivery Format", "صيغة التنفيذ المفضلة")}
                    </label>
                    <select
                      value={form.deliveryFormat}
                      onChange={(e) => setForm((f) => ({ ...f, deliveryFormat: e.target.value }))}
                      style={{ ...inputStyle, background: "#141F15" }}
                    >
                      <option value="In-Person (Qatar)">{t("In-Person (Qatar)", "حضوري (قطر)")}</option>
                      <option value="Virtual / Remote">{t("Virtual / Remote", "عن بُعد / افتراضي")}</option>
                      <option value="Hybrid (In-Person & Virtual)">{t("Hybrid (In-Person & Virtual)", "مختلط (حضوري وعن بُعد)")}</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Shift Arrangements & Languages (Optional)", "نظام العمل / الورديات واللغات (اختياري)")}
                    </label>
                    <input
                      type="text"
                      placeholder={t("e.g. Office + rotational shifts · EN & AR", "مثال: دوام مكتبي + ورديات · العربية والإنجليزية")}
                      value={form.shiftLanguages}
                      onChange={(e) => setForm((f) => ({ ...f, shiftLanguages: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Preferred Timeframe", "الإطار الزمني المفضل")}
                    </label>
                    <input
                      type="text"
                      placeholder={t("e.g. Q1 2027", "مثال: الربع الأول ٢٠٢٧")}
                      value={form.timeframe}
                      onChange={(e) => setForm((f) => ({ ...f, timeframe: e.target.value }))}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Programme Type", "نوع البرنامج")}
                    </label>
                    <select
                      value={form.programmeType}
                      onChange={(e) => setForm((f) => ({ ...f, programmeType: e.target.value }))}
                      style={{ ...inputStyle, background: "#141F15" }}
                    >
                      {PROGRAMME_TYPES.map((pt) => (
                        <option key={pt.value} value={pt.value}>
                          {t(pt.en, pt.ar)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("Indicative Budget Range (QAR — Optional)", "الميزانية التقديرية (ريال قطري — اختياري)")}
                    </label>
                    <select
                      value={form.budgetRange}
                      onChange={(e) => setForm((f) => ({ ...f, budgetRange: e.target.value }))}
                      style={{ ...inputStyle, background: "#141F15" }}
                    >
                      <option value="">{t("To be scoped via proposal", "يُحدد حسب العرض")}</option>
                      <option value="Under QAR 25,000">{t("Under QAR 25,000", "أقل من ٢٥٬٠٠٠ ر.ق")}</option>
                      <option value="QAR 25,000 – 75,000">{t("QAR 25,000 – 75,000", "٢٥٬٠٠٠ – ٧٥٬٠٠٠ ر.ق")}</option>
                      <option value="QAR 75,000 – 150,000">{t("QAR 75,000 – 150,000", "٧٥٬٠٠٠ – ١٥٠٬٠٠٠ ر.ق")}</option>
                      <option value="QAR 150,000+ (Annual Partnership)">{t("QAR 150,000+ (Annual Partnership)", "١٥٠٬٠٠٠+ ر.ق (شراكة سنوية)")}</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                      {t("How did you hear about Awakened?", "كيف تعرفتم على أوايكند؟")}
                    </label>
                    <select
                      value={form.sourceOfEnquiry}
                      onChange={(e) => setForm((f) => ({ ...f, sourceOfEnquiry: e.target.value }))}
                      style={{ ...inputStyle, background: "#141F15" }}
                    >
                      <option value="">{t("Select (Optional)", "اختر (اختياري)")}</option>
                      <option value="Search Engine / Website">{t("Search Engine / Website", "محرك بحث / الموقع")}</option>
                      <option value="LinkedIn">{t("LinkedIn", "لينكدإن")}</option>
                      <option value="Direct Referral">{t("Direct Referral", "توصية مباشرة")}</option>
                      <option value="Event / Partner">{t("Event / Partner", "فعالية / شريك")}</option>
                      <option value="Other">{t("Other", "أخرى")}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontFamily: fontBody, fontSize: "0.72rem", color: "var(--brand-sage-pale)", marginBottom: 6 }}>
                    {t("Objectives & Context (Do not include identifiable employee health data) *", "الأهداف والسياق (يرجى عدم تضمين بيانات صحية لموظفين محددي الهوية) *")}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.objectives}
                    onChange={(e) => setForm((f) => ({ ...f, objectives: e.target.value }))}
                    placeholder={t(
                      "Share your goals, team needs, or whether you are interested in an annual partnership...",
                      "شاركنا أهدافكم أو احتياجات الفريق أو اهتمامكم بالشراكة السنوية...",
                    )}
                    style={{ ...inputStyle, resize: "vertical" }}
                  />
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={form.isOfficialRepresentative}
                    onChange={(e) => setForm((f) => ({ ...f, isOfficialRepresentative: e.target.checked }))}
                    style={{ marginTop: 3, width: 16, height: 16, accentColor: "var(--brand-gold)" }}
                  />
                  <span style={{ fontFamily: fontBody, fontSize: "0.82rem", color: "var(--brand-sage-pale)", lineHeight: 1.5 }}>
                    {t(
                      "I am representing my organisation officially for this corporate enquiry.",
                      "أمثل مؤسستي بشكل رسمي في هذا الاستفسار المؤسسي.",
                    )}
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={sending}
                  data-ga-event="corporate_proposal_submit"
                  data-ga-category="corporate_form"
                  style={{
                    marginTop: 6,
                    padding: "14px 32px",
                    cursor: sending ? "wait" : "pointer",
                    background: "var(--brand-gold)",
                    border: "none",
                    fontFamily: fontBody,
                    fontSize: "0.75rem",
                    letterSpacing: isAr ? 0 : "0.16em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-forest)",
                    fontWeight: 600,
                    alignSelf: isAr ? "flex-end" : "flex-start",
                  }}
                >
                  {sending ? t("Sending…", "جارٍ الإرسال…") : t("Request a Corporate Wellbeing Consultation", "طلب استشارة للعافية المؤسسية")}
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
