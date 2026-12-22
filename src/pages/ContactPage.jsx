import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { PRIVACY_STATEMENT } from "../content/shared";
import { Seo } from "../components/Seo";
import { submitLead, trackButtonEvent } from "../lib/analytics";
import { useLanguage } from "../i18n/LanguageContext";
import { PhoneInputWithCountry } from "../components/PhoneInputWithCountry";

function Reveal({ children, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

const JOURNEY_TABS = [
  {
    key: "corporate",
    en: "Corporate Enquiry",
    ar: "استفسار مؤسسي",
    crmLabel: "Corporate",
    descEn: "Step 01 (Assess): Employee wellbeing, leadership support, organisational programmes or corporate retreats.",
    descAr: "الخطوة ٠١ (التقييم): رفاهية الموظفين، دعم القيادة، البرامج المؤسسية، أو رحلات العافية للشركات.",
  },
  {
    key: "coaching",
    en: "Private Consultation",
    ar: "استشارة خاصة (الأفراد)",
    crmLabel: "Individual Coaching",
    descEn: "Step 01 (Assess): Request a free 15-minute discovery call or ask about our 90-minute Coaching Needs Assessment & matching.",
    descAr: "الخطوة ٠١ (التقييم): اطلب مكالمة استكشافية مجانية (15 دقيقة) أو استفسر عن جلسة تقييم الاحتياجات والمواءمة (90 دقيقة).",
  },
  {
    key: "retreat",
    en: "Retreat & Experience",
    ar: "الرحلات والتجارب",
    crmLabel: "Retreat/Experience",
    descEn: "Step 01 (Assess): Enquire about private retreats, small-group cohorts, or curated workshops & experiences.",
    descAr: "الخطوة ٠١ (التقييم): استفسر عن الرحلات الخاصة أو الجماعية أو الفعاليات وورش العمل المختارة.",
  },
];

export function ContactPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState("coaching");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";

  const [corpForm, setCorpForm] = useState({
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
    programmeType: "Annual Partnership",
    areasOfInterest: "Employee Wellbeing & Leadership Coaching",
    budgetRange: "",
    timeframe: "",
    sourceOfEnquiry: "",
    objectives: "",
    language: "en",
  });

  const [coachForm, setCoachForm] = useState({
    name: "",
    email: "",
    phone: "",
    language: "en",
    step: "Free 15-Minute Discovery Call (Informational)",
    focusArea: "Self & Personal Development",
    preferredMethod: "Online Video Call",
    message: "",
  });

  const [retreatForm, setRetreatForm] = useState({
    name: "",
    email: "",
    phone: "",
    language: "en",
    retreatType: "Small-Group Curated Retreat",
    destination: "Qatar",
    preferredDates: "",
    participants: "1–2 guests",
    budgetRange: "",
    message: "",
  });

  useEffect(() => {
    const cat = (searchParams.get("category") || searchParams.get("interest") || "").toLowerCase();
    if (cat.includes("corp") || cat.includes("org")) setActiveCategory("corporate");
    else if (cat.includes("retreat") || cat.includes("event")) setActiveCategory("retreat");
    else if (cat.includes("coach") || cat.includes("consult") || cat.includes("discovery") || cat.includes("matching")) {
      setActiveCategory("coaching");
    }
  }, [searchParams]);

  const handleCategorySwitch = (key) => {
    setActiveCategory(key);
    setSubmitted(false);
    setSearchParams({ category: key });
    trackButtonEvent("contact_journey_tab", { category: key });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (e.target.website?.value) {
      setSubmitted(true);
      return;
    }
    setSubmitting(true);
    try {
      if (activeCategory === "corporate") {
        await submitLead({
          category: "corporate",
          name: corpForm.name,
          email: corpForm.email,
          phone: corpForm.phone,
          organisation: corpForm.organisation,
          subject: `Corporate Enquiry — ${corpForm.organisation || corpForm.name}`,
          message: [
            `Organisation: ${corpForm.organisation}`,
            `Role: ${corpForm.role}`,
            corpForm.industry ? `Industry: ${corpForm.industry}` : null,
            corpForm.location ? `Locations / Departments: ${corpForm.location}` : null,
            corpForm.orgSize ? `Total Workforce (Scale): ${corpForm.orgSize}` : null,
            corpForm.targetedEmployees ? `Eligible / Targeted Employees: ${corpForm.targetedEmployees}` : null,
            corpForm.participants ? `Expected Participants: ${corpForm.participants}` : null,
            `Programme Type: ${corpForm.programmeType}`,
            corpForm.areasOfInterest ? `Areas of Interest: ${corpForm.areasOfInterest}` : null,
            corpForm.budgetRange ? `Indicative Budget (QAR): ${corpForm.budgetRange}` : null,
            corpForm.timeframe ? `Timeframe: ${corpForm.timeframe}` : null,
            corpForm.sourceOfEnquiry ? `Source of Enquiry: ${corpForm.sourceOfEnquiry}` : null,
            corpForm.objectives,
          ]
            .filter(Boolean)
            .join("\n"),
          preferredContact: corpForm.language,
          sourcePage: "/contact?category=corporate",
          language: lang,
          extraFields: {
            jobtitle: corpForm.role,
            industry: corpForm.industry,
            city: corpForm.location,
            org_size: corpForm.orgSize,
            targeted_employees: corpForm.targetedEmployees,
            participants_count: corpForm.participants,
            programme_type: corpForm.programmeType,
            areas_of_interest: corpForm.areasOfInterest,
            budget_range: corpForm.budgetRange,
            timeframe: corpForm.timeframe,
            enquiry_source: corpForm.sourceOfEnquiry,
          },
        });
      } else if (activeCategory === "coaching") {
        await submitLead({
          category: "coaching",
          name: coachForm.name,
          email: coachForm.email,
          phone: coachForm.phone,
          subject: `Private Consultation — ${coachForm.step}`,
          message: [
            `Step: ${coachForm.step}`,
            `Focus Area: ${coachForm.focusArea}`,
            `Preferred Consultation Method: ${coachForm.preferredMethod}`,
            coachForm.message,
          ]
            .filter(Boolean)
            .join("\n"),
          preferredContact: `${coachForm.preferredMethod} (${coachForm.language})`,
          sourcePage: "/contact?category=coaching",
          language: lang,
          extraFields: {
            consultation_step: coachForm.step,
            coaching_area: coachForm.focusArea,
            preferred_method: coachForm.preferredMethod,
          },
        });
      } else {
        await submitLead({
          category: "retreat",
          name: retreatForm.name,
          email: retreatForm.email,
          phone: retreatForm.phone,
          subject: `Retreat / Experience Enquiry — ${retreatForm.retreatType}`,
          message: [
            `Format: ${retreatForm.retreatType}`,
            retreatForm.destination ? `Destination Preference: ${retreatForm.destination}` : null,
            retreatForm.preferredDates ? `Preferred Dates: ${retreatForm.preferredDates}` : null,
            `Participants: ${retreatForm.participants}`,
            retreatForm.budgetRange ? `Budget Range: ${retreatForm.budgetRange}` : null,
            retreatForm.message,
          ]
            .filter(Boolean)
            .join("\n"),
          preferredContact: retreatForm.language,
          sourcePage: "/contact?category=retreat",
          language: lang,
          extraFields: {
            retreat_type: retreatForm.retreatType,
            destination: retreatForm.destination,
            preferred_dates: retreatForm.preferredDates,
            budget_range: retreatForm.budgetRange,
          },
        });
      }
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    fontFamily: fontBody,
    background: "#FFFFFF",
    color: "#1A2B1C",
    border: "1px solid #D6CFC4",
    outline: "none",
    fontSize: isAr ? "0.95rem" : "0.92rem",
    lineHeight: 1.6,
    padding: "0.8rem 1rem",
    width: "100%",
  };

  const fieldLabelStyle = {
    fontFamily: fontBody,
    fontSize: isAr ? "0.82rem" : "0.7rem",
    letterSpacing: isAr ? "0.02em" : "0.14em",
    textTransform: isAr ? "none" : "uppercase",
    color: "#2E4A32",
    fontWeight: 600,
    display: "block",
    marginBottom: 6,
  };

  const activeTabInfo = JOURNEY_TABS.find((tItem) => tItem.key === activeCategory) || JOURNEY_TABS[1];

  return (
    <div style={{ direction: isAr ? "rtl" : "ltr" }}>
      <Seo
        path="/contact"
        title={t("Contact | Corporate & Private Consultations | Awakened Qatar", "تواصل معنا | الاستفسارات المؤسسية والاستشارات الخاصة | أوايكند قطر")}
        description={t(
          "Submit a Corporate Enquiry, Request a Private Consultation, or enquire about Curated Retreats & Experiences with Awakened in Qatar and worldwide.",
          "أرسل استفساراً مؤسسياً، أو اطلب استشارة خاصة للأفراد، أو استفسر عن الرحلات والتجارب المختارة مع أوايكند في قطر وحول العالم.",
        )}
      />

      <section id="top" className="relative pt-44 pb-20 overflow-hidden" style={{ background: "#1A2B1C", scrollMarginTop: "80px" }}>
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.28em] uppercase mb-4" style={{ fontFamily: fontBody, color: "#C9A84C" }}>
              {t("Get in Touch", "تواصل معنا")}
            </p>
            <h1
              style={{
                fontFamily: fontHead,
                fontSize: "clamp(2.4rem, 5.5vw, 4.4rem)",
                color: "#F5F1EA",
                fontWeight: 400,
                lineHeight: 1.12,
                marginBottom: 18,
              }}
            >
              {t("Start the right conversation", "ابدأ المحادثة المناسبة")}
            </h1>
            <p className="max-w-2xl mx-auto mb-8" style={{ fontFamily: fontBody, fontSize: "0.98rem", color: "#C8D8C4", lineHeight: 1.8 }}>
              {t(
                "Select your journey below — Corporate Enquiry, Private Consultation (Individual Coaching), or Retreat & Experience Enquiry — so your request routes directly to the right team.",
                "اختر المسار المناسب أدناه — استفسار مؤسسي، أو استشارة خاصة للأفراد، أو استفسار الرحلات والتجارب — لتصل رسالتك مباشرة إلى الفريق المختص.",
              )}
            </p>
            <a
              href="https://wa.me/97477106177?text=Hello%20Awakened%2C%20I%20would%20like%20to%20speak%20with%20your%20team"
              target="_blank"
              rel="noopener noreferrer"
              data-ga-event="contact_whatsapp_cta"
              data-ga-category="contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-[0.14em] uppercase font-semibold no-underline"
              style={{ fontFamily: fontBody, border: "1px solid #25D366", color: "#25D366" }}
            >
              {lang === "ar" ? (
                <>
                  تواصل عبر واتساب (<bdi dir="ltr" style={{ direction: "ltr", unicodeBidi: "isolate" }}>+974 7710 6177</bdi>)
                </>
              ) : (
                <>
                  Chat via WhatsApp (<bdi dir="ltr" style={{ direction: "ltr", unicodeBidi: "isolate" }}>+974 7710 6177</bdi>)
                </>
              )}
            </a>
          </Reveal>
        </div>
      </section>

      <section className="py-16 px-6 sm:px-10" style={{ background: "#FAF7F2" }}>
        <div className="max-w-5xl mx-auto">
          {/* SEPARATE JOURNEY SELECTOR */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {JOURNEY_TABS.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleCategorySwitch(tab.key)}
                  className="p-5 text-start transition-all cursor-pointer"
                  style={{
                    background: active ? "#1A2B1C" : "#FFFFFF",
                    color: active ? "#FAF7F2" : "#1A2B1C",
                    border: active ? "1px solid #C9A84C" : "1px solid #D6CFC4",
                  }}
                >
                  <p
                    className="text-xs tracking-[0.16em] uppercase font-semibold mb-1.5"
                    style={{ fontFamily: fontBody, color: active ? "#C9A84C" : "#4A7A50" }}
                  >
                    {tab.crmLabel}
                  </p>
                  <p style={{ fontFamily: fontHead, fontSize: "1.2rem", marginBottom: 6 }}>
                    {t(tab.en, tab.ar)}
                  </p>
                  <p style={{ fontFamily: fontBody, fontSize: "0.8rem", color: active ? "#D4E7CF" : "#4A6B4E", lineHeight: 1.6, margin: 0 }}>
                    {t(tab.descEn, tab.descAr)}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="p-6" style={{ background: "#EDE8DF", borderInlineStart: "2px solid #6B9970" }}>
                <p className="text-xs tracking-[0.2em] uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                  {t(PRIVACY_STATEMENT.title.en, PRIVACY_STATEMENT.title.ar)}
                </p>
                <p style={{ fontFamily: fontBody, fontSize: "0.84rem", color: "#2E4A32", lineHeight: 1.75, margin: 0 }}>
                  {t(PRIVACY_STATEMENT.text.en, PRIVACY_STATEMENT.text.ar)}
                </p>
              </div>
              <div className="p-6" style={{ background: "#FFFFFF", border: "1px solid #D6CFC4" }}>
                <p className="text-xs uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "#2E4A32" }}>
                  {t("Direct Details", "بيانات التواصل المباشر")}
                </p>
                <p style={{ fontFamily: fontBody, fontSize: "0.86rem", color: "#1A2B1C", margin: "0 0 6px" }}>info@gotawakened.com</p>
                <p style={{ fontFamily: fontBody, fontSize: "0.86rem", color: "#1A2B1C", margin: "0 0 6px" }}>
                  <a
                    href="tel:+97477106177"
                    dir="ltr"
                    style={{ color: "#1A2B1C", textDecoration: "none", direction: "ltr", unicodeBidi: "isolate", display: "inline-block" }}
                  >
                    <bdi dir="ltr">+974 7710 6177</bdi>
                  </a>
                </p>
                <p style={{ fontFamily: fontBody, fontSize: "0.78rem", color: "#4A6B4E", margin: 0 }}>
                  CR 241070 · Doha, Qatar
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 p-8" style={{ background: "#FFFFFF", border: "1px solid #D6CFC4" }}>
              {submitted ? (
                <div className="py-12 text-center">
                  <h2 style={{ fontFamily: fontHead, fontSize: "2rem", color: "#1A2B1C", marginBottom: 12 }}>
                    {t("Thank you — enquiry received", "شكراً لك — تم استلام طلبك")}
                  </h2>
                  <p style={{ fontFamily: fontBody, fontSize: "0.95rem", color: "#2E4A32", lineHeight: 1.8 }}>
                    {t(
                      `Your ${activeTabInfo.crmLabel} enquiry has been logged with our team. We will reply discreetly within 24 hours.`,
                      `تم تسجيل طلبكم ضمن فئة (${activeTabInfo.ar}). سيتواصل معكم فريقنا بتقدير وسرية خلال 24 ساعة.`,
                    )}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <input type="text" name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />

                  <p className="text-xs tracking-[0.2em] uppercase font-semibold" style={{ fontFamily: fontBody, color: "#4A7A50", margin: 0 }}>
                    {t(activeTabInfo.en, activeTabInfo.ar)}
                  </p>

                  {activeCategory === "corporate" && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Organisation *", "اسم المؤسسة *")}</label>
                          <input required value={corpForm.organisation} onChange={(e) => setCorpForm((f) => ({ ...f, organisation: e.target.value }))} style={inputStyle} />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Contact Name *", "اسم جهة الاتصال *")}</label>
                          <input required value={corpForm.name} onChange={(e) => setCorpForm((f) => ({ ...f, name: e.target.value }))} style={inputStyle} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Role / Designation *", "المسمى الوظيفي *")}</label>
                          <input required value={corpForm.role} onChange={(e) => setCorpForm((f) => ({ ...f, role: e.target.value }))} style={inputStyle} />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Work Email *", "البريد الإلكتروني *")}</label>
                          <input type="email" required value={corpForm.email} onChange={(e) => setCorpForm((f) => ({ ...f, email: e.target.value }))} style={inputStyle} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Phone / WhatsApp", "الهاتف / واتساب")}</label>
                          <PhoneInputWithCountry value={corpForm.phone} onChange={(val) => setCorpForm((f) => ({ ...f, phone: val }))} variant="light" />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Total Workforce (Org Scale — Optional)", "إجمالي القوى العاملة (حجم المؤسسة — اختياري)")}</label>
                          <input value={corpForm.orgSize} onChange={(e) => setCorpForm((f) => ({ ...f, orgSize: e.target.value }))} placeholder={t("e.g. 2,000 employees", "مثال: ٢٬٠٠٠ موظف")} style={inputStyle} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Industry Sector", "القطاع")}</label>
                          <input value={corpForm.industry} onChange={(e) => setCorpForm((f) => ({ ...f, industry: e.target.value }))} placeholder={t("e.g. Energy, Finance, Education, Aviation", "مثال: الطاقة، البنوك، التعليم")} style={inputStyle} />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Locations & Departments", "المواقع والإدارات")}</label>
                          <input value={corpForm.location} onChange={(e) => setCorpForm((f) => ({ ...f, location: e.target.value }))} placeholder={t("e.g. Doha HQ, 2 departments", "مثال: الدوحة، إدارتان")} style={inputStyle} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Eligible / Targeted Employees", "الموظفون المؤهلون / المستهدفون")}</label>
                          <input value={corpForm.targetedEmployees} onChange={(e) => setCorpForm((f) => ({ ...f, targetedEmployees: e.target.value }))} placeholder={t("e.g. 400 targeted (of 1,500 eligible)", "مثال: ٤٠٠ مستهدف (من ١٬٥٠٠ مؤهل)")} style={inputStyle} />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Expected Participants", "المشاركون المتوقعون")}</label>
                          <input value={corpForm.participants} onChange={(e) => setCorpForm((f) => ({ ...f, participants: e.target.value }))} placeholder={t("e.g. 250 expected", "مثال: ٢٥٠ متوقعاً")} style={inputStyle} />
                        </div>
                      </div>
                      <div>
                        <label style={fieldLabelStyle}>{t("Areas of Interest", "مجالات الاهتمام")}</label>
                        <input value={corpForm.areasOfInterest} onChange={(e) => setCorpForm((f) => ({ ...f, areasOfInterest: e.target.value }))} placeholder={t("Workshops, Coaching, Retreats...", "ورش العمل، التوجيه، الرحلات...")} style={inputStyle} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Programme Type", "نوع البرنامج")}</label>
                          <select value={corpForm.programmeType} onChange={(e) => setCorpForm((f) => ({ ...f, programmeType: e.target.value }))} style={inputStyle}>
                            <option value="Employee Wellbeing">{t("Employee Wellbeing", "رفاهية الموظفين")}</option>
                            <option value="Leadership Wellbeing">{t("Leadership Wellbeing", "رفاهية القيادة")}</option>
                            <option value="Organisational Programmes">{t("Organisational Programmes", "البرامج المؤسسية")}</option>
                            <option value="Corporate Retreats">{t("Corporate Retreats", "رحلات العافية المؤسسية")}</option>
                            <option value="Annual Partnership">{t("Annual Partnership", "الشراكة السنوية")}</option>
                          </select>
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Timeframe", "الإطار الزمني")}</label>
                          <input value={corpForm.timeframe} onChange={(e) => setCorpForm((f) => ({ ...f, timeframe: e.target.value }))} placeholder={t("e.g. Q1 2027", "مثال: الربع الأول ٢٠٢٧")} style={inputStyle} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Indicative Budget Range (QAR — Optional)", "النطاق التقديري للميزانية (ريال قطري — اختياري)")}</label>
                          <select value={corpForm.budgetRange} onChange={(e) => setCorpForm((f) => ({ ...f, budgetRange: e.target.value }))} style={inputStyle}>
                            <option value="">{t("To be scoped via proposal", "يُحدد حسب العرض")}</option>
                            <option value="Under QAR 25,000">{t("Under QAR 25,000", "أقل من ٢٥٬٠٠٠ ر.ق")}</option>
                            <option value="QAR 25,000 – 75,000">{t("QAR 25,000 – 75,000", "٢٥٬٠٠٠ – ٧٥٬٠٠٠ ر.ق")}</option>
                            <option value="QAR 75,000 – 150,000">{t("QAR 75,000 – 150,000", "٧٥٬٠٠٠ – ١٥٠٬٠٠٠ ر.ق")}</option>
                            <option value="QAR 150,000+ (Annual Partnership)">{t("QAR 150,000+ (Annual Partnership)", "١٥٠٬٠٠٠+ ر.ق (شراكة سنوية)")}</option>
                          </select>
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("How did you hear about Awakened?", "كيف تعرفتم على أوايكند؟")}</label>
                          <select value={corpForm.sourceOfEnquiry} onChange={(e) => setCorpForm((f) => ({ ...f, sourceOfEnquiry: e.target.value }))} style={inputStyle}>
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
                        <label style={fieldLabelStyle}>{t("Objectives (Do not include identifiable employee health data) *", "الأهداف (يرجى عدم تضمين بيانات صحية لموظفين محددي الهوية) *")}</label>
                        <textarea rows={4} required value={corpForm.objectives} onChange={(e) => setCorpForm((f) => ({ ...f, objectives: e.target.value }))} style={{ ...inputStyle, resize: "vertical" }} />
                      </div>
                    </>
                  )}

                  {activeCategory === "coaching" && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Full Name / Preferred Identifier *", "الاسم الكامل أو المعرّف المفضل *")}</label>
                          <input required value={coachForm.name} onChange={(e) => setCoachForm((f) => ({ ...f, name: e.target.value }))} style={inputStyle} />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Email Address *", "البريد الإلكتروني *")}</label>
                          <input type="email" required value={coachForm.email} onChange={(e) => setCoachForm((f) => ({ ...f, email: e.target.value }))} style={inputStyle} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Phone / WhatsApp", "الهاتف / واتساب")}</label>
                          <PhoneInputWithCountry value={coachForm.phone} onChange={(val) => setCoachForm((f) => ({ ...f, phone: val }))} variant="light" />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Preferred Consultation Method", "طريقة التواصل المفضلة")}</label>
                          <select value={coachForm.preferredMethod} onChange={(e) => setCoachForm((f) => ({ ...f, preferredMethod: e.target.value }))} style={inputStyle}>
                            <option value="Online Video Call">{t("Online Video Call", "مكالمة فيديو عبر الإنترنت")}</option>
                            <option value="Phone Call">{t("Phone Call", "مكالمة هاتفية")}</option>
                            <option value="WhatsApp">{t("WhatsApp", "واتساب")}</option>
                            <option value="In Person (Doha)">{t("In Person (Doha)", "حضورياً (الدوحة)")}</option>
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Consultation Step", "الخطوة المطلوبة")}</label>
                          <select value={coachForm.step} onChange={(e) => setCoachForm((f) => ({ ...f, step: e.target.value }))} style={inputStyle}>
                            <option value="Free 15-Minute Discovery Call (Informational)">{t("Free 15-Minute Discovery Call (Informational)", "مكالمة استكشافية مجانية (١٥ دقيقة)")}</option>
                            <option value="Paid 90-Minute Coaching Needs Assessment & Matching">{t("90-Minute Coaching Needs Assessment & Matching", "تقييم احتياجات التوجيه والمواءمة (٩٠ دقيقة)")}</option>
                          </select>
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Primary Focus Area", "مجال التركيز")}</label>
                          <select value={coachForm.focusArea} onChange={(e) => setCoachForm((f) => ({ ...f, focusArea: e.target.value }))} style={inputStyle}>
                            <option value="Self & Personal Development">{t("Self & Personal Development", "الذات والتطور الشخصي")}</option>
                            <option value="Health & Daily Habits">{t("Health & Daily Habits", "الصحة والعادات اليومية")}</option>
                            <option value="Career & Purpose">{t("Career & Purpose", "المسار المهني والهدف")}</option>
                            <option value="Parent & Family Guidance">{t("Parent & Family Guidance", "توجيه الوالدين والأسرة")}</option>
                            <option value="Movement & Fitness">{t("Movement & Fitness", "الحركة واللياقة")}</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label style={fieldLabelStyle}>{t("What would you like support with? (Do not share sensitive health or clinical details)", "بمَ تود أن ندعمك؟ (يرجى عدم مشاركة تفاصيل صحية أو طبية حساسة)")}</label>
                        <textarea rows={4} value={coachForm.message} onChange={(e) => setCoachForm((f) => ({ ...f, message: e.target.value }))} style={{ ...inputStyle, resize: "vertical" }} />
                      </div>
                    </>
                  )}

                  {activeCategory === "retreat" && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Full Name *", "الاسم الكامل *")}</label>
                          <input required value={retreatForm.name} onChange={(e) => setRetreatForm((f) => ({ ...f, name: e.target.value }))} style={inputStyle} />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Email Address *", "البريد الإلكتروني *")}</label>
                          <input type="email" required value={retreatForm.email} onChange={(e) => setRetreatForm((f) => ({ ...f, email: e.target.value }))} style={inputStyle} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Phone / WhatsApp", "الهاتف / واتساب")}</label>
                          <PhoneInputWithCountry value={retreatForm.phone} onChange={(val) => setRetreatForm((f) => ({ ...f, phone: val }))} variant="light" />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Experience / Retreat Format", "صيغة الرحلة أو الفعالية")}</label>
                          <select value={retreatForm.retreatType} onChange={(e) => setRetreatForm((f) => ({ ...f, retreatType: e.target.value }))} style={inputStyle}>
                            <option value="Small-Group Curated Retreat">{t("Small-Group Curated Retreat", "رحلة عافية جماعية محدودة")}</option>
                            <option value="Private Curated Retreat">{t("Private Curated Retreat", "رحلة عافية خاصة")}</option>
                            <option value="Stillness in Motion (22–23 Jan 2027)">{t("Stillness in Motion (22–23 Jan 2027)", "السكون في الحركة (٢٢–٢٣ يناير ٢٠٢٧)")}</option>
                            <option value="Leadership & Longevity (Feb 2027)">{t("Leadership & Longevity (Feb 2027)", "القيادة والاستدامة (فبراير ٢٠٢٧)")}</option>
                            <option value="The Art of Rest (March 2027)">{t("The Art of Rest (March 2027)", "فن الراحة (مارس ٢٠٢٧)")}</option>
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Destination Preference", "الوجهة المفضلة")}</label>
                          <input value={retreatForm.destination} onChange={(e) => setRetreatForm((f) => ({ ...f, destination: e.target.value }))} placeholder={t("e.g. Qatar, GCC, Europe", "مثال: قطر، الخليج، أو دولياً")} style={inputStyle} />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Preferred Dates", "التواريخ المفضلة")}</label>
                          <input value={retreatForm.preferredDates} onChange={(e) => setRetreatForm((f) => ({ ...f, preferredDates: e.target.value }))} placeholder={t("e.g. Q1 2027", "مثال: الربع الأول ٢٠٢٧")} style={inputStyle} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label style={fieldLabelStyle}>{t("Participants", "عدد المشاركين")}</label>
                          <input value={retreatForm.participants} onChange={(e) => setRetreatForm((f) => ({ ...f, participants: e.target.value }))} style={inputStyle} />
                        </div>
                        <div>
                          <label style={fieldLabelStyle}>{t("Budget Range (Optional)", "الميزانية التقديرية (اختياري)")}</label>
                          <input value={retreatForm.budgetRange} onChange={(e) => setRetreatForm((f) => ({ ...f, budgetRange: e.target.value }))} placeholder={t("e.g. QAR 5,000–15,000 / custom", "مثال: ٥٬٠٠٠–١٥٬٠٠٠ ر.ق")} style={inputStyle} />
                        </div>
                      </div>
                      <div>
                        <label style={fieldLabelStyle}>{t("Notes & Preferences (do not share sensitive medical history)", "ملاحظات وتفضيلات (يرجى عدم مشاركة تفاصيل طبية حساسة)")}</label>
                        <textarea rows={4} value={retreatForm.message} onChange={(e) => setRetreatForm((f) => ({ ...f, message: e.target.value }))} style={{ ...inputStyle, resize: "vertical" }} />
                      </div>
                    </>
                  )}

                  <div className="flex items-start gap-2.5">
                    <input type="checkbox" id="contact-consent" required style={{ marginTop: 4, accentColor: "#1A2B1C", flexShrink: 0 }} />
                    <label htmlFor="contact-consent" style={{ fontFamily: fontBody, fontSize: "0.86rem", color: "#2E4A32", lineHeight: 1.65, cursor: "pointer" }}>
                      {t("I consent to Awakened contacting me regarding this enquiry, and I agree to the ", "أوافق على تواصل أوايكند معي بخصوص هذا الطلب، وأوافق على ")}
                      <Link to="/privacy" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                        {t("Privacy Policy", "سياسة الخصوصية")}
                      </Link>{" "}
                      {t("and ", "و")}
                      <Link to="/terms" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                        {t("Terms of Service", "شروط الخدمة")}
                      </Link>
                      .
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    data-ga-event={`contact_submit_${activeCategory}`}
                    data-ga-category="contact_form"
                    className="px-10 py-3.5 text-xs tracking-[0.18em] uppercase font-semibold border-none cursor-pointer self-start"
                    style={{ fontFamily: fontBody, background: "#1A2B1C", color: "#C9A84C" }}
                  >
                    {submitting ? t("Sending…", "جارٍ الإرسال…") : t("Submit Enquiry", "إرسال الطلب")}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
