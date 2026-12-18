import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { Seo } from "../components/Seo";
import { useLanguage } from "../i18n/LanguageContext";
import { LeafSilhouette } from "../components/LeafSilhouette";
import { PhoneInputWithCountry } from "../components/PhoneInputWithCountry";
import { submitLead, trackButtonEvent } from "../lib/analytics";

function Reveal({ children, delay = 0, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-50px",
  });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        y: 22,
      }}
      animate={
        inView
          ? {
              opacity: 1,
              y: 0,
            }
          : {
              opacity: 0,
              y: 22,
            }
      }
      transition={{
        duration: 0.7,
        delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}

function SageLine({ className }) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-60px",
  });
  const { lang } = useLanguage();
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        className="h-px bg-[#6B9970]"
        initial={{
          scaleX: 0,
        }}
        animate={
          inView
            ? {
                scaleX: 1,
              }
            : {
                scaleX: 0,
              }
        }
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        style={{
          transformOrigin: lang === "ar" ? "right" : "left",
        }}
      />
    </div>
  );
}

function BiBlock({
  en,
  ar,
  size = "0.95rem",
  enColor = "#2E4A32",
  arColor = "#4A6B4E",
  lineHeight = 1.85,
  className = "",
}) {
  const { t, lang } = useLanguage();
  const color = lang === "ar" ? arColor : enColor;
  return (
    <div className={`flex flex-col items-center gap-2 text-center ${className}`}>
      <p
        style={{
          fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans)",
          fontSize: size,
          color,
          lineHeight,
          fontWeight: lang === "ar" ? 500 : 400,
        }}
      >
        {t(en, ar)}
      </p>
    </div>
  );
}

function Field({
  id,
  label,
  labelAr,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  textarea,
}) {
  const { lang } = useLanguage();
  const fontBody = lang === "ar" ? "var(--font-arabic)" : "var(--font-sans)";
  const inputStyle = {
    fontFamily: fontBody,
    background: "#FDFAF5",
    color: "#1A2B1C",
    border: "1px solid #C0B8A8",
    outline: "none",
    fontSize: "0.92rem",
    padding: "0.85rem 1rem",
    borderRadius: 0,
    width: "100%",
    resize: "none",
  };
  const displayLabel = lang === "ar" ? labelAr : label;
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs tracking-[0.15em] uppercase"
        style={{
          fontFamily: fontBody,
          color: "#2E4A32",
        }}
      >
        {displayLabel}
        {required && (
          <span
            style={{
              color: "var(--brand-gold)",
            }}
          >
            {" *"}
          </span>
        )}
      </label>
      {textarea ? (
        <textarea
          id={id}
          rows={5}
          value={value}
          required={required}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          style={inputStyle}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          required={required}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          style={inputStyle}
        />
      )}
    </div>
  );
}

const partners = [
  {
    number: "01",
    en: "Wellness Professionals & Coaches",
    ar: "المختصون والمستشارون في العافية",
    descEn:
      "For clients seeking personal coaching or lifestyle support — across self-development, habits, career, family, or movement — we coordinate with vetted independent professionals reviewed for qualifications, experience, and ethical practice.",
    descAr:
      "للعملاء الباحثين عن توجيه شخصي أو دعم لنمط الحياة — في التطوير الذاتي أو العادات أو المسار المهني أو الأسرة أو الحركة — ننسّق مع مختصين مستقلين مراجَعين من حيث المؤهلات والخبرة والممارسة الأخلاقية.",
    qualities: [
      {
        en: "Independent vetted professionals (not Awakened employees)",
        ar: "مختصون مستقلون معتمدون (وليسوا موظفين لدى أوايكند)",
      },
      {
        en: "Non-clinical coaching, sleep routines & sustainable performance",
        ar: "توجيه غير سريري لروتين النوم والأداء المستدام",
      },
      {
        en: "Matched per engagement to client goals & language preferences",
        ar: "تُجرى المواءمة حسب متطلبات كل عميل وتفضيلات اللغة",
      },
    ],
  },
  {
    number: "02",
    en: "Hospitality & Retreat Venues",
    ar: "شركاء الضيافة ومواقع الرحلات",
    descEn:
      "Our curated retreat and event experiences are hosted at selected venues reviewed for privacy, quality, and operational suitability. Venue partnerships are confirmed according to the requirements of each private, small-group, or corporate engagement.",
    descAr:
      "تُقام رحلاتنا وفعالياتنا المختارة في مواقع ضيافة منتقاة تُراجع من حيث الخصوصية والجودة والملاءمة التشغيلية، وتُفعَّل الشراكات حسب احتياجات كل برنامج خاص أو جماعي أو مؤسسي.",
    qualities: [
      {
        en: "Selected venues and hospitality properties in Qatar and internationally",
        ar: "مواقع ومنشآت ضيافة مختارة في قطر ودولياً",
      },
      {
        en: "Independent site safety, accommodation & venue operations",
        ar: "تشغيل مستقل للمرافق والإقامة وسلامة الموقع",
      },
      {
        en: "Coordinated end-to-end by Awakened",
        ar: "تنسيق شامل للبرنامج عبر أوايكند",
      },
    ],
  },
  {
    number: "03",
    en: "Nutrition, Catering & Meal Preparation Partners",
    ar: "شركاء التغذية والتموين وإعداد الوجبات",
    descEn:
      "Where healthy food or structured meal options support a retreat, corporate workshop, or individual routine, Awakened coordinates with external meal-preparation and catering companies selected per engagement.",
    descAr:
      "عند الحاجة إلى خيارات غذائية صحية أو وجبات منظمة في الرحلات أو برامج الشركات أو للأفراد، تنسّق أوايكند مع شركات خارجية لإعداد الوجبات والتموين حسب متطلبات كل طلب.",
    qualities: [
      {
        en: "Healthy food and meal subscription options via external partners",
        ar: "خيارات طعام صحي واشتراكات وجبات عبر شركاء خارجيين",
      },
      {
        en: "Aligned with disclosed participant dietary requirements",
        ar: "متوافقة مع المتطلبات الغذائية المُفصح عنها للمشاركين",
      },
      {
        en: "Prepared and licensed independently by each catering provider",
        ar: "إعداد وترخيص مستقل من قِبل كل مزوّد تموين",
      },
    ],
  },
  {
    number: "04",
    en: "Corporate & Organisational Partners",
    ar: "الشركاء المؤسسيون والتنظيميون",
    descEn:
      "We collaborate with businesses, institutions, and corporate health/HR leaders in Qatar and worldwide to design scoped corporate wellbeing programmes, workshops, and leadership retreats.",
    descAr:
      "نتعاون مع الشركات والمؤسسات وقيادات الموارد البشرية والعافية في قطر وحول العالم لتصميم برامج عافية مؤسسية وورش عمل ورحلات قيادية محددة النطاق.",
    qualities: [
      {
        en: "Scoped corporate proposals & formal Statements of Work (SOW)",
        ar: "مقترحات مؤسسية مخصصة ووثائق نطاق عمل رسمية",
      },
      {
        en: "Strict confidentiality firewall with aggregated reporting only",
        ar: "فصل تام للسرية مع تقارير إجمالية فقط دون أي بيانات فردية",
      },
      {
        en: "Tailored multi-month and annual wellbeing coordination",
        ar: "تنسيق برامج ممتدة وسنوية للعافية المؤسسية",
      },
    ],
  },
];

const networkDistinctions = [
  {
    labelEn: "01 · Confirmed Partners",
    labelAr: "٠١ · الشركاء المعتمدون",
    bodyEn: "Named partner logos or public case collaborations appear here only after a formal agreement and explicit publication permission are completed.",
    bodyAr: "لا تُعرض أسماء أو شعارات الشركاء إلا بعد إبرام اتفاقية رسمية والحصول على موافقة خطية صريحة بالنشر.",
  },
  {
    labelEn: "02 · Independent Network Professionals",
    labelAr: "٠٢ · المختصون المستقلون في الشبكة",
    bodyEn: "Vetted coaches and workshop specialists operate independently under their own qualifications and licences — coordinated by Awakened rather than employed as clinical staff.",
    bodyAr: "يعمل المستشارون ومقدّمو الورش باستقلال تام تحت مؤهلاتهم وتراخيصهم الخاصة، وتنسّق أوايكند المواءمة دون أن يكونوا موظفين سريريين.",
  },
  {
    labelEn: "03 · Illustrative Network Profiles",
    labelAr: "٠٣ · ملفات الشبكة التوضيحية",
    bodyEn: "Anonymized examples on our Network page illustrate typical advisory specialisms only and are never presented as named endorsements or contracted profiles.",
    bodyAr: "الأمثلة مجهولة الهوية في صفحة شبكتنا هي توضيح للتخصصات المتاحة فقط ولا تُقدَّم كملفات متعاقدين فعليين.",
  },
  {
    labelEn: "04 · Prospective Partner Engagement",
    labelAr: "٠٤ · بناء الشراكات الجديدة",
    bodyEn: "Awakened develops relationships with qualified providers as required for specific client programmes, retreats, and catering requests.",
    bodyAr: "تبني أوايكند شراكاتها مع المزوّدين المؤهلين وفق متطلبات كل برنامج مؤسسي أو رحلة أو خدمة تغذية.",
  },
];

const partnerTypes = [
  {
    en: "Meal-Prep & Catering Partners",
    ar: "شركاء إعداد الوجبات والتموين",
  },
  {
    en: "Hospitality & Venues",
    ar: "الضيافة والأماكن",
  },
  {
    en: "Specialist Practitioner",
    ar: "ممارس متخصص",
  },
  {
    en: "Corporate & Organisational",
    ar: "مؤسسي وتنظيمي",
  },
  {
    en: "Other",
    ar: "أخرى",
  },
];

function PartnerCard({ number, en, ar, descEn, descAr, qualities, delay = 0 }) {
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = lang === "ar" ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = lang === "ar" ? "var(--font-arabic)" : "var(--font-heading)";
  return (
    <Reveal delay={delay}>
      <div>
        <SageLine />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-14">
          <div className="lg:col-span-1">
            <p
              className="text-xs tracking-[0.2em]"
              style={{
                fontFamily: fontBody,
                color: "#3D6B44",
              }}
            >
              {number}
            </p>
          </div>
          <div className="lg:col-span-3 flex flex-col items-center text-center">
            <p
              style={{
                fontFamily: fontHead,
                fontSize: "clamp(1.3rem, 2vw, 1.75rem)",
                color: "#1A2B1C",
                lineHeight: 1.25,
                fontWeight: lang === "ar" ? 600 : 400,
              }}
            >
              {t(en, ar)}
            </p>
          </div>
          <div className="lg:col-span-8 flex flex-col items-center text-center">
            <BiBlock
              en={descEn}
              ar={descAr}
              size="0.95rem"
              enColor="#2E4A32"
              arColor="#4A6B4E"
              lineHeight={1.85}
            />
            <div className="mt-8 flex flex-col gap-4 w-full">
              {qualities.map((q, i) => (
                <div
                  key={i}
                  className="py-2 text-center"
                  style={{
                    borderTop: "1px solid #D6E0D8",
                  }}
                >
                  <p
                    className="text-sm"
                    style={{
                      fontFamily: fontBody,
                      color: "#2E4A32",
                    }}
                  >
                    {t(q.en, q.ar)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function PartnersPage() {
  const [form, setForm] = useState({
    name: "",
    organisation: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = lang === "ar" ? "var(--font-arabic)" : "var(--font-sans)";
  const set = (key) => (v) =>
    setForm((f) => ({
      ...f,
      [key]: v,
    }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (e.target.website?.value) {
      setSubmitted(true);
      return;
    }
    setSubmitting(true);
    try {
      trackButtonEvent("partner_enquiry_submit", {
        category: "Corporate",
        partner_type: form.type || "general",
      });
      await submitLead({
        category: "corporate",
        name: form.name,
        email: form.email,
        phone: form.phone,
        organisation: form.organisation,
        interest: `Partnership: ${form.type || "General"}`,
        subject: `Partnership Inquiry: ${form.organisation || form.type || "General"}`,
        message: [
          form.message,
          form.organisation ? `Organisation: ${form.organisation}` : null,
          form.type ? `Category: ${form.type}` : null,
        ]
          .filter(Boolean)
          .join("\n\n"),
        sourcePage: "/partners",
      });
    } catch (err) {
      console.error("[Awakened] Partner inquiry submission error:", err);
    }
    setSubmitting(false);
    setSubmitted(true);
  };
  return (
    <div
      style={{
        direction: lang === "ar" ? "rtl" : "ltr",
      }}
    >
      <Seo
        path="/partners"
        title={t("Trusted Partners — Awakened", "الشركاء الموثوقون — أوايكند")}
        description={t(
          "Awakened works with a curated network of trusted partners in nutrition, hospitality, specialist health, and corporate wellbeing — founded in Qatar, operating across the globe",
          "تعمل أوايكند مع شبكة مختارة من الشركاء الموثوقين في التغذية والضيافة والصحة المتخصصة ورفاهية المؤسسات.",
        )}
      />
      <section
        id="top"
        className="relative pt-44 pb-24 overflow-hidden"
        style={{
          background: "#F5F1EA",
          scrollMarginTop: "80px",
        }}
      >
        <motion.div
          className="absolute pointer-events-none opacity-[0.08]"
          style={{
            top: "-50px",
            right: isAr ? "auto" : "-30px",
            left: isAr ? "-30px" : "auto",
          }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <LeafSilhouette variant="ginkgo" size={380} color="#6B9970" />
        </motion.div>
        <div className="max-w-4xl mx-auto px-8 relative flex flex-col items-center text-center">
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            <p
              className="text-xs tracking-[0.3em] uppercase mb-6"
              style={{
                fontFamily: fontBody,
                color: "#2E4A32",
              }}
            >
              {t("Our Network", "شبكتنا")}
            </p>
            <h1
              style={{
                fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-heading)",
                fontSize: "clamp(2.8rem, 6vw, 5rem)",
                color: "#1A2B1C",
                fontWeight: 400,
                lineHeight: 1.1,
              }}
            >
              {t("Trusted Partners", "شركاؤنا الموثوقون")}
            </h1>
          </motion.div>
          <motion.div
            className="mt-10 max-w-2xl"
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: "easeOut",
            }}
          >
            <BiBlock
              en="Every partner in the Awakened network is selected with the same rigour we apply to our clients' wellbeing — aligned in values, dependable in quality, and committed to strict discretion."
              ar="كل شريك في شبكة أوايكند مختار بنفس الدقة التي نطبقها على عافية عملائنا — متوافق في القيم، وموثوق في الجودة، وملتزم بالسرية والخصوصية."
              size="1.05rem"
              enColor="#2E4A32"
              arColor="#4A6B4E"
              lineHeight={1.85}
            />
          </motion.div>
          <motion.div
            className="mt-10"
            initial={{
              opacity: 0,
              y: 16,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: "easeOut",
            }}
          >
            <button
              onClick={() => {
                const el = document.getElementById("partner-enquiry");
                if (el)
                  el.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                cursor: "pointer",
                background: "var(--brand-forest)",
                border: "1px solid var(--brand-forest)",
                padding: "14px 40px",
                fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-sans)",
                fontSize: lang === "ar" ? "0.9rem" : "0.7rem",
                letterSpacing: lang === "ar" ? 0 : "0.2em",
                textTransform: lang === "ar" ? "none" : "uppercase",
                color: "var(--brand-cream-warm)",
                transition: "background 0.4s, color 0.4s, border-color 0.4s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--brand-forest)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--brand-forest)";
                e.currentTarget.style.color = "var(--brand-cream-warm)";
              }}
            >
              {t("Partner With Us", "انضم إلى شبكتنا")}
            </button>
          </motion.div>
        </div>
      </section>
      <section
        className="py-16 px-8"
        style={{
          background: "#EDE8DF",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p
              className="text-xs tracking-[0.3em] uppercase text-center mb-3"
              style={{
                fontFamily: fontBody,
                color: "#2E4A32",
              }}
            >
              {t("Partner Transparency & Network Structure", "شفافية الشراكات وهيكل الشبكة")}
            </p>
            <p
              className="text-center max-w-2xl mx-auto mb-10 text-sm"
              style={{
                fontFamily: fontBody,
                color: "#2E4A32",
                lineHeight: 1.8,
              }}
            >
              {t(
                "Awakened develops relationships with selected independent professionals and service providers according to the requirements of each engagement. Partner names and brand assets are displayed only once formal publication permission is confirmed.",
                "تطوّر أوايكند علاقاتها مع مختصين مستقلين ومزوّدي خدمات مختارين وفق متطلبات كل برنامج أو رحلة. ولا تُنشر أسماء الشركاء أو شعاراتهم إلا بعد توثيق الموافقة الرسمية على النشر.",
              )}
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {networkDistinctions.map((item, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div
                  className="p-6 h-full flex flex-col justify-between"
                  style={{
                    background: "#FAF7F2",
                    border: "1px solid #D6CFC4",
                  }}
                >
                  <div>
                    <p
                      className="text-xs tracking-[0.12em] uppercase font-semibold mb-3"
                      style={{
                        fontFamily: fontBody,
                        color: "#7C5F1E",
                      }}
                    >
                      {t(item.labelEn, item.labelAr)}
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      style={{
                        fontFamily: fontBody,
                        color: "#2E4A32",
                        lineHeight: 1.75,
                      }}
                    >
                      {t(item.bodyEn, item.bodyAr)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section
        className="relative py-20"
        style={{
          background: "#F5F1EA",
        }}
      >
        <div className="max-w-7xl mx-auto px-8">
          {partners.map((p, i) => (
            <PartnerCard key={p.number} {...p} delay={i * 0.05} />
          ))}
          <SageLine className="mt-4" />
        </div>
      </section>
      <section
        id="partner-enquiry"
        className="relative py-28 overflow-hidden"
        style={{
          background: "#EDE8DF",
          scrollMarginTop: "80px",
        }}
      >
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-[0.05]"
          style={{
            background: "radial-gradient(ellipse at 50% 50%, #6B9970 0%, transparent 70%)",
          }}
        />
        <div className="max-w-5xl mx-auto px-8 relative">
          <div className="flex flex-col items-center text-center mb-16">
            <Reveal>
              <div
                className="w-8 h-px mb-8"
                style={{
                  background: "#6B9970",
                }}
              />
            </Reveal>
            <Reveal delay={0.05}>
              <p
                className="text-xs tracking-[0.25em] uppercase mb-4"
                style={{
                  fontFamily: fontBody,
                  color: "#2E4A32",
                }}
              >
                {t("Partner With Us", "انضم إلى شبكتنا")}
              </p>
              <h2
                style={{
                  fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-heading)",
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  color: "#1A2B1C",
                  fontWeight: 400,
                  lineHeight: 1.15,
                }}
              >
                {t("Become a Partner", "كن شريكًا")}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 max-w-xl">
                <BiBlock
                  en="If your organisation shares our commitment to quality, privacy, and responsible wellbeing support, we welcome a conversation. Complete the form and a member of our team will be in touch."
                  ar="إذا كانت مؤسستك تشاركنا التزامنا بالجودة والخصوصية والدعم المسؤول للعافية، فنرحب بالتواصل. أكمل النموذج وسيتواصل معك أحد أعضاء فريقنا."
                  size="0.9rem"
                  enColor="#2E4A32"
                  arColor="#4A6B4E"
                  lineHeight={1.85}
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-col items-center gap-4">
                <p
                  className="text-xs tracking-[0.2em] uppercase"
                  style={{
                    fontFamily: fontBody,
                    color: "#2E4A32",
                  }}
                >
                  {t("What We Look For", "ما نبحث عنه")}
                </p>
                <div className="flex flex-col gap-3 w-full max-w-sm">
                  {[
                    {
                      en: "Alignment in values and quality standards",
                      ar: "التوافق في القيم ومعايير الجودة",
                    },
                    {
                      en: "Commitment to client privacy and discretion",
                      ar: "الالتزام بخصوصية العميل والتحفظ",
                    },
                    {
                      en: "Excellence in your field",
                      ar: "التميز في مجالك",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="py-2 text-center"
                      style={{
                        borderTop: "1px solid #D6E0D8",
                      }}
                    >
                      <p
                        className="text-sm"
                        style={{
                          fontFamily: fontBody,
                          color: "#2E4A32",
                        }}
                      >
                        {t(item.en, item.ar)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
          <div className="max-w-2xl mx-auto">
            {submitted ? (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  ease: "easeOut",
                }}
                className="py-12 flex flex-col items-center text-center"
              >
                <div
                  className="w-12 h-px mb-10"
                  style={{
                    background: "#6B9970",
                  }}
                />
                <p
                  style={{
                    fontFamily: lang === "ar" ? "var(--font-arabic)" : "var(--font-heading)",
                    fontSize: "clamp(2rem, 3vw, 2.8rem)",
                    color: "#1A2B1C",
                    fontStyle: lang === "ar" ? "normal" : "italic",
                    fontWeight: 400,
                  }}
                >
                  {t("Thank you", "شكراً لك")}
                </p>
                <div className="mt-8">
                  <BiBlock
                    en="Your partnership enquiry has been received. A member of our team will review your submission and be in touch with you directly."
                    ar="تم استلام استفسار الشراكة. سيراجع أحد أعضاء فريقنا طلبك ويتواصل معك مباشرة."
                    size="0.95rem"
                    enColor="#2E4A32"
                    arColor="#4A6B4E"
                  />
                </div>
                <div
                  className="w-12 h-px mt-10"
                  style={{
                    background: "#6B9970",
                  }}
                />
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                {/* Honeypot — spam prevention */}
                <input
                  type="text"
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                />
                <Reveal delay={0.05}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field
                      id="p-name"
                      label="Your Name"
                      labelAr="اسمك"
                      required
                      value={form.name}
                      onChange={set("name")}
                      placeholder={t("Full name", "الاسم الكامل")}
                    />
                    <Field
                      id="p-org"
                      label="Organisation / Practice"
                      labelAr="المؤسسة / الممارسة"
                      required
                      value={form.organisation}
                      onChange={set("organisation")}
                      placeholder={t("Company or practice name", "اسم الشركة أو الممارسة")}
                    />
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field
                      id="p-email"
                      label="Email Address"
                      labelAr="البريد الإلكتروني"
                      type="email"
                      required
                      value={form.email}
                      onChange={set("email")}
                      placeholder="your@email.com"
                    />
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="p-phone"
                        className="text-xs tracking-[0.15em] uppercase"
                        style={{
                          fontFamily: fontBody,
                          color: "#2E4A32",
                          letterSpacing: isAr ? 0 : "0.15em",
                        }}
                      >
                        {isAr ? "الهاتف / واتساب" : "Phone / WhatsApp"}
                      </label>
                      <PhoneInputWithCountry
                        id="p-phone"
                        value={form.phone}
                        onChange={(val) => set("phone")({ target: { value: val } })}
                        placeholder="+974 ···"
                        variant="light"
                      />
                    </div>
                  </div>
                </Reveal>
                <Reveal delay={0.15}>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="p-type"
                      className="text-xs tracking-[0.15em] uppercase"
                      style={{
                        fontFamily: fontBody,
                        color: "#2E4A32",
                      }}
                    >
                      {t("Partnership Category", "فئة الشراكة")}{" "}
                      <span
                        style={{
                          color: "var(--brand-gold)",
                        }}
                      >
                        *
                      </span>
                    </label>
                    <select
                      id="p-type"
                      required
                      value={form.type}
                      onChange={(e) => set("type")(e.target.value)}
                      style={{
                        fontFamily: fontBody,
                        background: "#FDFAF5",
                        color: form.type ? "#1A2B1C" : "#4A7A50",
                        border: "1px solid #C0B8A8",
                        outline: "none",
                        fontSize: "0.92rem",
                        padding: "0.85rem 1rem",
                        borderRadius: 0,
                        width: "100%",
                        appearance: "none",
                        cursor: "pointer",
                      }}
                    >
                      <option value="" disabled>
                        {t("Select a category", "اختر فئة")}
                      </option>
                      {partnerTypes.map((pt) => (
                        <option key={pt.en} value={pt.en}>
                          {t(pt.en, pt.ar)}
                        </option>
                      ))}
                    </select>
                  </div>
                </Reveal>
                <Reveal delay={0.2}>
                  <Field
                    id="p-message"
                    label="Tell Us About Your Organisation"
                    labelAr="أخبرنا عن مؤسستك"
                    textarea
                    required
                    value={form.message}
                    onChange={set("message")}
                    placeholder={t(
                      "Briefly describe your services, values, and how you see a potential collaboration with Awakened…",
                      "صف بإيجاز خدماتك وقيمك وكيف ترى تعاونًا محتملًا مع أوايكند…",
                    )}
                  />
                </Reveal>
                <Reveal delay={0.25}>
                  <div
                    className="p-4"
                    style={{
                      background: "rgba(255,255,255,0.5)",
                      borderLeft: "2px solid #6B9970",
                    }}
                  >
                    <BiBlock
                      en="All partnership enquiries are reviewed carefully and handled with strict discretion."
                      ar="تُراجَع جميع استفسارات الشراكة بعناية وتُعامَل بخصوصية تامة."
                      size="0.8rem"
                      enColor="#2E4A32"
                      arColor="#4A6B4E"
                      lineHeight={1.7}
                    />
                  </div>
                </Reveal>
                <Reveal delay={0.3}>
                  <div className="flex items-start gap-2.5 my-2 text-start">
                    <input
                      type="checkbox"
                      id="partner-consent"
                      required
                      className="mt-1 cursor-pointer accent-[#4A7A50] shrink-0"
                    />
                    <label
                      htmlFor="partner-consent"
                      className="text-xs leading-relaxed cursor-pointer select-none"
                      style={{
                        fontFamily: fontBody,
                        color: "#3D5C42",
                      }}
                    >
                      {lang === "ar" ? (
                        <>
                          لقد قرأت وأوافق على{" "}
                          <Link to="/privacy" target="_blank" rel="noopener noreferrer" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                            سياسة الخصوصية
                          </Link>{" "}
                          و{" "}
                          <Link to="/terms" target="_blank" rel="noopener noreferrer" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                            الشروط والأحكام
                          </Link>
                          .
                        </>
                      ) : (
                        <>
                          I have read and agree to the{" "}
                          <Link to="/privacy" target="_blank" rel="noopener noreferrer" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                            Privacy Policy
                          </Link>{" "}
                          and{" "}
                          <Link to="/terms" target="_blank" rel="noopener noreferrer" className="underline font-semibold" style={{ color: "#1A2B1C" }}>
                            Terms & Conditions
                          </Link>
                          .
                        </>
                      )}
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center px-12 py-4 transition-all duration-500 self-start"
                    style={{
                      fontFamily: fontBody,
                      color: "#FFFFFF",
                      background: submitting ? "#8AAE8E" : "#4A7A50",
                      cursor: submitting ? "not-allowed" : "pointer",
                      border: "none",
                    }}
                    onMouseEnter={(e) => {
                      if (!submitting) {
                        e.currentTarget.style.background = "#3A6040";
                        e.currentTarget.style.boxShadow = "0 8px 30px rgba(74,122,80,0.3)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!submitting) {
                        e.currentTarget.style.background = "#4A7A50";
                        e.currentTarget.style.boxShadow = "none";
                      }
                    }}
                  >
                    <span className="text-xs tracking-[0.2em] uppercase">
                      {submitting
                        ? t("Sending…", "جارٍ الإرسال…")
                        : t("Submit Partnership Enquiry", "إرسال استفسار الشراكة")}
                    </span>
                  </button>
                </Reveal>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
