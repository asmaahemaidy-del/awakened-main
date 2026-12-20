import { Suspense, lazy, useCallback, useState } from "react";
import { Link, useNavigate } from "react-router";
import { home } from "../content/home";
import { FIVE_STEP_PROCESS, MEDICAL_DISCLAIMER, PRIVACY_STATEMENT } from "../content/shared";
import { Seo } from "../components/Seo";
import { LOGO_URL, OG_IMAGE, SITE_URL } from "../lib/site";
import { useLanguage } from "../i18n/LanguageContext";
import { LeafSilhouette } from "../components/LeafSilhouette";
import { AmbientOrb, Reveal, SageLine } from "../components/MotionPrimitives";

const RetreatEnquiryModal = lazy(() =>
  import("../components/RetreatEnquiryModal").then((m) => ({ default: m.RetreatEnquiryModal })),
);

const EVENT_SLIDES = [
  {
    en: {
      name: '"The Art of Rest" Masterclass',
      location: "Doha",
      date: "March 2027",
      desc: "A practical masterclass on restorative rest, daily rhythm, and sustainable personal habits — beyond sleep alone.",
    },
    ar: {
      name: 'ماستركلاس "فن الراحة"',
      location: "الدوحة",
      date: "مارس ٢٠٢٧",
      desc: "ماستركلاس عملي حول الراحة التجددية والإيقاع اليومي والعادات الشخصية المستدامة — إلى ما هو أبعد من النوم وحده.",
    },
  },
  {
    en: {
      name: '"Stillness in Motion" Weekend Retreat',
      location: "Qatar (Partner Venue)",
      date: "22–23 January 2027",
      desc: "A 2-day curated experience in movement, breathwork, and mindful presence. Limited to 8 participants — enquire for availability.",
    },
    ar: {
      name: 'رحلة نهاية الأسبوع "السكون في الحركة"',
      location: "قطر (موقع شريك)",
      date: "٢٢–٢٣ يناير ٢٠٢٧",
      desc: "تجربة مختارة لمدة يومين في الحركة والتنفس الواعي والحضور الذهني. محدودة لـ ٨ مشاركين — استفسر عن التوافر.",
    },
  },
  {
    en: {
      name: "Leadership & Longevity Workshop",
      location: "Doha",
      date: "February 2027",
      desc: "Sustainable vitality and energy management for senior leaders.",
    },
    ar: {
      name: "ورشة القيادة والاستدامة الشخصية",
      location: "الدوحة",
      date: "فبراير ٢٠٢٧",
      desc: "الأداء المستدام وإدارة الطاقة والحيوية طويلة الأمد للقادة التنفيذيين.",
    },
  },
  {
    en: {
      name: "Curated Book Club",
      location: "Doha",
      date: "Monthly",
      desc: "A curated reading community for those who think thoughtfully about how they live and lead.",
    },
    ar: {
      name: "نادي الكتاب المختار",
      location: "الدوحة",
      date: "شهريًا",
      desc: "مجتمع قراءة منتقى لمن يفكرون بعمق في أسلوب حياتهم وقيادتهم.",
    },
  },
];

export function HomePage() {
  const { lang, t } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";
  const navigate = useNavigate();
  const [retreatModal, setRetreatModal] = useState(null);
  const [eventIdx, setEventIdx] = useState(0);
  const openRetreat = useCallback(
    (en, ar) =>
      setRetreatModal({
        en,
        ar,
      }),
    [],
  );
  const site = SITE_URL;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        name: "Awakened",
        url: `${site}/`,
      },
      {
        "@type": "Organization",
        "@id": `${site}/#organization`,
        name: "Awakened for Consultations and Reservations",
        alternateName: ["Awakened", "أوايكند للاستشارات والحجوزات"],
        url: `${site}/`,
        logo: LOGO_URL,
        image: OG_IMAGE,
        email: "info@gotawakened.com",
        telephone: "+974 7710 6177",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Zone 53, Street 627, Building 23, 2nd Floor, Office 1",
          addressLocality: "Doha",
          addressCountry: "QA",
        },
        areaServed: "Worldwide",
      },
      {
        "@type": "WebPage",
        "@id": `${site}/#webpage`,
        url: `${site}/`,
        isPartOf: {
          "@id": `${site}/#website`,
        },
        about: {
          "@id": `${site}/#organization`,
        },
        datePublished: "2025-01-01",
        dateModified: "2026-09-01",
      },
    ],
  };
  return (
    <>
      <Seo
        path="/"
        title={t(
          "Awakened Qatar | Corporate Wellness, Coaching & Retreats.",
          "أوايكند قطر | العافية المؤسسية والتوجيه الفردي والرحلات.",
        )}
        description={t(
          "Awakened is a Qatar-based wellness advisory company offering corporate wellbeing programmes, confidential coaching and curated wellness retreats in Qatar and worldwide.",
          "أوايكند شركة استشارات عافية مقرها قطر، تقدم برامج العافية المؤسسية، والتوجيه الفردي السري، ورحلات العافية المختارة في قطر وحول العالم.",
        )}
        jsonLd={jsonLd}
      />
      {retreatModal && (
        <Suspense fallback={null}>
          <RetreatEnquiryModal
            retreatEn={retreatModal.en}
            retreatAr={retreatModal.ar}
            onClose={() => setRetreatModal(null)}
          />
        </Suspense>
      )}
      <div
        style={{
          direction: isAr ? "rtl" : "ltr",
        }}
      >
        <section
          style={{
            position: "relative",
            background: "var(--brand-forest)",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          <div
            data-aw-anim=""
            className="absolute pointer-events-none opacity-[0.06]"
            style={{
              top: "-5%",
              right: isAr ? "auto" : "8%",
              left: isAr ? "8%" : "auto",
              animation: "aw-float-leaf-a 20s ease-in-out infinite",
              willChange: "transform",
            }}
          >
            <LeafSilhouette variant="ginkgo" size={360} color="var(--brand-gold)" />
          </div>
          <div
            data-aw-anim=""
            className="absolute pointer-events-none opacity-[0.05]"
            style={{
              bottom: "8%",
              right: isAr ? "12%" : "auto",
              left: isAr ? "auto" : "12%",
              animation: "aw-float-leaf-b 24s ease-in-out 3s infinite",
              willChange: "transform",
            }}
          >
            <LeafSilhouette variant="ginkgo" size={300} color="var(--brand-sage-light)" />
          </div>
          <div
            style={{
              maxWidth: 900,
              margin: "0 auto",
              padding: "140px 24px 100px",
              position: "relative",
              zIndex: 1,
              textAlign: "center",
            }}
          >
            <div
              style={{
                marginBottom: 48,
              }}
            >
              <img
                src="/images/logo-bilingual-640.webp"
                srcSet="/images/logo-bilingual-320.webp 320w, /images/logo-bilingual-480.webp 480w, /images/logo-bilingual-640.webp 640w, /images/logo-bilingual-1024.webp 1024w"
                sizes="(max-width: 458px) 90vw, 412px"
                width={412}
                height={380}
                fetchPriority="high"
                decoding="sync"
                alt="Awakened for Consultations and Reservations"
                style={{
                  width: "min(412px, 90vw)",
                  height: "auto",
                  maxHeight: 380,
                  aspectRatio: "1024 / 944",
                  objectFit: "contain",
                  margin: "0 auto",
                  display: "block",
                  filter: "drop-shadow(0 0 24px var(--brand-gold-border))",
                }}
              />
            </div>
            <p
              data-aw-anim=""
              style={{
                fontFamily: fontBody,
                fontSize: isAr ? "0.85rem" : "0.65rem",
                letterSpacing: isAr ? 0 : "0.28em",
                textTransform: isAr ? "none" : "uppercase",
                color: "var(--brand-gold)",
                marginBottom: 24,
                fontWeight: isAr ? 500 : 400,
                animation: "aw-fade-in 0.7s ease-out 0.15s both",
              }}
            >
              {t(
                "Wellness Advisory, Professional Matching & Curated Experiences",
                "استشارات العافية، المواءمة المهنية والتجارب المختارة",
              )}
            </p>
            <h1
              data-aw-anim=""
              style={{
                fontFamily: fontHead,
                fontSize: isAr ? "clamp(2.2rem,6vw,4rem)" : "clamp(2.6rem,6vw,4.4rem)",
                fontWeight: 400,
                color: "#FFFFFF",
                lineHeight: isAr ? 1.45 : 1.1,
                marginBottom: 24,
                whiteSpace: "pre-line",
                animation: "aw-fade-up 0.8s ease-out 0.25s both",
              }}
            >
              {t("Wellbeing Begins With the Right Support.", "تبدأ العافية بالدعم الصحيح.")}
            </h1>
            <p
              data-aw-anim=""
              style={{
                fontFamily: fontBody,
                fontSize: isAr ? "1.1rem" : "1.05rem",
                color: "var(--brand-sage-pale)",
                lineHeight: isAr ? 2 : 1.75,
                maxWidth: 660,
                margin: "0 auto 40px",
                animation: "aw-fade-up 0.7s ease-out 0.4s both",
              }}
            >
              {t(
                "We connect individuals and organizations with the right wellness professionals, tailored wellbeing programmes and carefully curated experiences, in Qatar and worldwide.",
                "نربط الأفراد والمؤسسات بالمختصين المناسبين في العافية، وبرامج الرفاهية المصممة بعناية، والتجارب المختارة في قطر وحول العالم.",
              )}
            </p>
            <div
              data-aw-anim=""
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                flexWrap: "wrap",
                animation: "aw-fade-up 0.7s ease-out 0.55s both",
              }}
            >
                <Link
                  to="/organizations#corporate-proposal"
                  data-ga-event="hero_corporate_enquiry"
                  data-ga-category="home_hero"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    background: "var(--brand-gold)",
                    padding: "14px 32px",
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.9rem" : "0.7rem",
                    letterSpacing: isAr ? 0 : "0.16em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-forest)",
                    textDecoration: "none",
                    fontWeight: isAr ? 600 : 600,
                    transition: "opacity 0.3s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {t("Request a Corporate Proposal", "طلب عرض عمل مؤسسي")}
                </Link>
              <Link
                to="/contact?category=coaching"
                data-ga-event="hero_private_consultation"
                data-ga-category="home_hero"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  border: "1px solid var(--brand-sage-mid)",
                  padding: "14px 32px",
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.9rem" : "0.7rem",
                  letterSpacing: isAr ? 0 : "0.16em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-sage-pale)",
                  textDecoration: "none",
                  transition: "border-color 0.3s, color 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--brand-sage-light)";
                  e.currentTarget.style.color = "#FFFFFF";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--brand-sage-mid)";
                  e.currentTarget.style.color = "var(--brand-sage-pale)";
                }}
              >
                {t("Request a Private Consultation", "طلب استشارة خاصة")}
              </Link>
            </div>
            <div
              data-aw-anim=""
              style={{
                marginTop: 64,
                animation: "aw-fade-in 0.8s ease-out 0.9s both",
              }}
            >
              <div
                data-aw-anim=""
                style={{
                  width: 1,
                  height: 48,
                  background: "var(--brand-sage-mid)",
                  margin: "0 auto",
                  opacity: 0.5,
                  animation: "aw-scroll-bob 2s ease-in-out infinite",
                }}
              />
            </div>
          </div>
        </section>
        {/* TRUTHFUL METRICS / SOCIAL PROOF ALTERNATIVE */}
        <section
          style={{
            background: "var(--brand-cream)",
            padding: "56px 24px",
            borderBottom: "1px solid var(--brand-cream-warm)",
            direction: isAr ? "rtl" : "ltr",
          }}
        >
          <div
            style={{
              maxWidth: 1080,
              margin: "0 auto",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "20px",
                textAlign: "center",
              }}
            >
              {[
                {
                  metricEn: "15-Min",
                  metricAr: "١٥ دقيقة",
                  labelEn: "Free discovery call",
                  labelAr: "مكالمة استكشافية مجانية",
                  subEn: "Informational intro with no commitment",
                  subAr: "مكالمة تعريفية أولية دون التزام",
                },
                {
                  metricEn: "Top-3",
                  metricAr: "أفضل ٣",
                  labelEn: "Top-3 advisor shortlist",
                  labelAr: "قائمة بأفضل ٣ مستشارين",
                  subEn: "Matched to your stated priorities",
                  subAr: "مواءمة مدروسة وفق أولوياتك المعلنة",
                },
                {
                  metricEn: "8–12 Max",
                  metricAr: "٨–١٢ بحد أقصى",
                  labelEn: "8–12 max per retreat",
                  labelAr: "٨–١٢ بحد أقصى لكل رحلة",
                  subEn: "Small, uncrowded, curated settings",
                  subAr: "تجارب هادئة وغير مزدحمة مختارة بعناية",
                },
                {
                  metricEn: "Doha · Global",
                  metricAr: "الدوحة · عالمياً",
                  labelEn: "Virtual & In-Person Support",
                  labelAr: "دعم حضوري وعبر الإنترنت",
                  subEn: "Serving clients in Qatar and worldwide",
                  subAr: "نخدم العملاء في قطر وجميع أنحاء العالم",
                },
              ].map((item, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div
                    style={{
                      background: "var(--brand-cream-warm)",
                      border: "1px solid var(--brand-border-subtle)",
                      padding: "28px 18px",
                      borderRadius: "4px",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: fontHead,
                        fontSize: "1.9rem",
                        color: "var(--brand-forest)",
                        fontWeight: 600,
                        fontStyle: isAr ? "normal" : "italic",
                        marginBottom: "4px",
                      }}
                    >
                      {isAr ? item.metricAr : item.metricEn}
                    </p>
                    <p
                      style={{
                        fontFamily: fontBody,
                        fontSize: isAr ? "0.92rem" : "0.75rem",
                        letterSpacing: isAr ? 0 : "0.15em",
                        textTransform: isAr ? "none" : "uppercase",
                        color: "var(--brand-gold-dark)",
                        fontWeight: 600,
                        marginBottom: "6px",
                      }}
                    >
                      {isAr ? item.labelAr : item.labelEn}
                    </p>
                    <p
                      style={{
                        fontFamily: fontBody,
                        fontSize: isAr ? "0.85rem" : "0.75rem",
                        color: "var(--brand-forest-mid)",
                        lineHeight: 1.5,
                        margin: 0,
                      }}
                    >
                      {isAr ? item.subAr : item.subEn}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          style={{
            background: "var(--brand-cream-warm)",
            padding: "80px 24px",
            borderTop: "1px solid var(--brand-cream-mid)",
          }}
        >
          <div
            style={{
              maxWidth: 720,
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.62rem",
                  letterSpacing: isAr ? 0 : "0.32em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  marginBottom: 16,
                }}
              >
                {t("Confidentiality & Discretion", "السرية والخصوصية")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.4rem,3.5vw,2rem)" : "clamp(1.6rem,3.5vw,2.2rem)",
                  fontWeight: 400,
                  color: "var(--brand-forest)",
                  lineHeight: isAr ? 1.5 : 1.2,
                  marginBottom: 16,
                  fontStyle: isAr ? "normal" : "italic",
                }}
              >
                {t(PRIVACY_STATEMENT.title.en, PRIVACY_STATEMENT.title.ar)}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.95rem" : "0.9rem",
                  color: "var(--brand-forest-mid)",
                  lineHeight: isAr ? 2 : 1.8,
                }}
              >
                {t(PRIVACY_STATEMENT.text.en, PRIVACY_STATEMENT.text.ar)}
              </p>
            </Reveal>
          </div>
        </section>
        <section
          style={{
            background: "var(--brand-cream)",
            padding: "80px 24px",
          }}
        >
          <div
            style={{
              maxWidth: 700,
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.62rem",
                  letterSpacing: isAr ? 0 : "0.32em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  marginBottom: 20,
                }}
              >
                {t("Our Philosophy", "فلسفتنا")}
              </p>
              <SageLine className="w-12 mx-auto mb-8" />
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.8rem,4.5vw,3rem)" : "clamp(2rem,4.5vw,3.2rem)",
                  fontWeight: 400,
                  color: "var(--brand-forest)",
                  lineHeight: isAr ? 1.5 : 1.15,
                  marginBottom: 24,
                  fontStyle: isAr ? "normal" : "italic",
                }}
              >
                {t("The right support, matched to your reality", "الدعم المناسب، بما يلائم واقعك")}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "1.05rem" : "1rem",
                  color: "var(--brand-forest-mid)",
                  lineHeight: isAr ? 2.1 : 1.8,
                  marginBottom: 16,
                }}
              >
                {t(
                  "Work, daily habits, relationships and personal goals rarely sit in separate boxes. Instead of offering generic programmes, Awakened focuses on careful assessment, professional matching and structured coordination.",
                  "نادراً ما تنفصل ضغوط العمل والعادات اليومية والعلاقات والأهداف الشخصية عن بعضها. وبدلاً من تقديم قوالب جاهزة، تركّز أوايكند على التقييم الدقيق والمواءمة المهنية والتنسيق المنظّم.",
                )}
              </p>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "1.05rem" : "1rem",
                  color: "var(--brand-forest-mid)",
                  lineHeight: isAr ? 2.1 : 1.8,
                }}
              >
                {t(
                  "Whether supporting an organisation's workforce, matching an individual with a vetted coach, or coordinating a curated retreat, we connect people with practical guidance they can sustain.",
                  "سواء في دعم فرق العمل بالمؤسسات، أو مواءمة الأفراد مع مستشارين معتمدين، أو تنسيق رحلات العافية المختارة، نربط الناس بإرشاد عملي مستدام.",
                )}
              </p>
            </Reveal>
          </div>
        </section>
        <section
          style={{
            background: "var(--brand-forest)",
            padding: "96px 24px",
          }}
        >
          <div
            style={{
              maxWidth: 1e3,
              margin: "0 auto",
            }}
          >
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.62rem",
                  letterSpacing: isAr ? 0 : "0.32em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold)",
                  textAlign: "center",
                  marginBottom: 16,
                }}
              >
                {t("Who We Support", "من ندعم")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,4vw,2.6rem)" : "clamp(1.8rem,4vw,2.8rem)",
                  fontWeight: 400,
                  color: "var(--brand-cream)",
                  textAlign: "center",
                  lineHeight: isAr ? 1.5 : 1.2,
                  marginBottom: 56,
                  fontStyle: isAr ? "normal" : "italic",
                }}
              >
                {t("Wherever you are, we meet you there", "أينما كنت، نلتقيك هناك")}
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
              {home.WHO_WE_SUPPORT.map((card, i) => {
                const c = isAr ? card.ar : card.en;
                return (
                  <Reveal key={card.id} delay={i * 0.1}>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        height: "100%",
                        padding: "36px 28px",
                        border: card.id === "corporate" ? "1.5px solid var(--brand-gold)" : "1px solid var(--brand-border-subtle)",
                        background: card.id === "corporate" ? "rgba(201,168,76,0.08)" : "var(--brand-overlay-card)",
                        transition: "border-color 0.3s, transform 0.3s",
                      }}
                    >
                      <div style={{ marginBottom: 16 }}>
                        <LeafSilhouette variant="ginkgo" size={28} color="var(--brand-sage-light)" />
                      </div>
                      <p
                        style={{
                          fontFamily: fontBody,
                          fontSize: isAr ? "0.78rem" : "0.62rem",
                          letterSpacing: isAr ? 0 : "0.2em",
                          textTransform: isAr ? "none" : "uppercase",
                          color: "var(--brand-gold)",
                          marginBottom: 10,
                          fontWeight: isAr ? 500 : 400,
                        }}
                      >
                        {c.label}
                      </p>
                      <h3
                        style={{
                          fontFamily: fontHead,
                          fontSize: isAr ? "1.2rem" : "1.15rem",
                          fontWeight: 400,
                          color: "var(--brand-cream)",
                          lineHeight: isAr ? 1.6 : 1.3,
                          marginBottom: 12,
                        }}
                      >
                        {c.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: fontBody,
                          fontSize: isAr ? "0.9rem" : "0.85rem",
                          color: "var(--brand-sage-pale)",
                          lineHeight: isAr ? 2 : 1.7,
                          marginBottom: 24,
                          flex: 1,
                        }}
                      >
                        {c.desc}
                      </p>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                        <Link
                          to={card.ctaHref}
                          data-ga-event={`who_we_support_${card.id}`}
                          data-ga-category="home_divisions"
                          style={{
                            fontFamily: fontBody,
                            fontSize: isAr ? "0.85rem" : "0.68rem",
                            letterSpacing: isAr ? 0 : "0.14em",
                            textTransform: isAr ? "none" : "uppercase",
                            color: "var(--brand-forest)",
                            background: "var(--brand-gold)",
                            padding: "10px 18px",
                            textDecoration: "none",
                            fontWeight: 600,
                          }}
                        >
                          {c.cta}
                        </Link>
                        <Link
                          to={card.href}
                          style={{
                            fontFamily: fontBody,
                            fontSize: isAr ? "0.82rem" : "0.68rem",
                            letterSpacing: isAr ? 0 : "0.15em",
                            textTransform: isAr ? "none" : "uppercase",
                            color: "var(--brand-sage-light)",
                            borderBottom: "1px solid var(--brand-sage-mid)",
                            paddingBottom: 2,
                            textDecoration: "none",
                          }}
                        >
                          {t("Learn more", "اعرف المزيد")}
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
        <section
          style={{
            background: "var(--brand-cream-warm)",
            padding: "96px 24px",
          }}
        >
          <div
            style={{
              maxWidth: 1000,
              margin: "0 auto",
            }}
          >
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.62rem",
                  letterSpacing: isAr ? 0 : "0.32em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  textAlign: "center",
                  marginBottom: 16,
                }}
              >
                {t("Primary Focus · Corporate Wellness", "التركيز الرئيسي · العافية المؤسسية")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,4vw,2.6rem)" : "clamp(1.8rem,4vw,2.8rem)",
                  fontWeight: 400,
                  color: "var(--brand-forest)",
                  textAlign: "center",
                  lineHeight: isAr ? 1.5 : 1.2,
                  marginBottom: 12,
                  fontStyle: isAr ? "normal" : "italic",
                }}
              >
                {t("Strategic Workplace Wellbeing Coordination", "شراكة استراتيجية لتنسيق العافية المؤسسية")}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.98rem" : "0.96rem",
                  color: "var(--brand-forest-mid)",
                  textAlign: "center",
                  lineHeight: isAr ? 2 : 1.75,
                  maxWidth: 680,
                  margin: "0 auto 40px",
                }}
              >
                {t(
                  "Awakened partners with HR and leadership teams across four core pillars — Employee Wellbeing, Leadership & Executive Coaching, Organisational Programmes, and Off-Site Retreats — backed by periodic aggregated reporting only.",
                  "تتعاون أوايكند مع فرق الموارد البشرية والقيادات عبر أربعة محاور — رفاهية الموظفين، وتوجيه القيادات التنفيذية، والبرامج المؤسسية الممتدة، ورحلات الشركات — مع تقارير مشاركة إجمالية فقط دون كشف بيانات الأفراد.",
                )}
              </p>
            </Reveal>

            <div
              style={{
                background: "var(--brand-forest)",
                padding: "32px 28px",
                marginBottom: 48,
                border: "1px solid var(--brand-gold)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
                direction: isAr ? "rtl" : "ltr",
              }}
            >
              <div style={{ flex: "1 1 420px" }}>
                <p style={{ fontFamily: fontBody, fontSize: "0.75rem", letterSpacing: isAr ? 0 : "0.2em", textTransform: isAr ? "none" : "uppercase", color: "var(--brand-gold)", marginBottom: 8 }}>
                  {t("How We Match & Vet Our Network", "كيف نختار ونوائم شبكتنا المهنية")}
                </p>
                <h3 style={{ fontFamily: fontHead, fontSize: "1.45rem", color: "var(--brand-cream)", fontWeight: 400, marginBottom: 10 }}>
                  {t("Focused, Integrated & Signature Professionals — Matched to You", "التخصص المركّز والخبرة المتكاملة ومختصو النخبة — مواءمة مخصّصة لاحتياجاتك")}
                </h3>
                <p style={{ fontFamily: fontBody, fontSize: "0.92rem", color: "var(--brand-sage-pale)", lineHeight: 1.75, marginBottom: 8 }}>
                  {t(
                    "For individual coaching and corporate engagements, Awakened connects you with vetted independent professionals across Focused expertise in one defined discipline, Integrated expertise across complementary areas, and established Signature Professionals. Different expertise. Different approaches. One Awakened standard of professionalism and personalised support.",
                    "تربط أوايكند الأفراد والمؤسسات بمختصين مستقلين معتمدين عبر التخصص المركّز في مجال محدد، والخبرة المتكاملة عبر مجالات متداخلة، والوصول إلى مختصي النخبة المعتمدين. تخصصات متنوعة، وأساليب متعددة، ومعيار واحد من أوايكند للاحترافية والدعم المخصّص.",
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/organizations#corporate-proposal"
                  className="px-6 py-3 text-xs tracking-[0.14em] uppercase font-semibold no-underline"
                  style={{ fontFamily: fontBody, background: "var(--brand-gold)", color: "var(--brand-forest)" }}
                >
                  {t("Request a Corporate Proposal", "طلب عرض عمل مؤسسي")}
                </Link>
                <Link
                  to="/experts"
                  className="px-5 py-3 text-xs tracking-[0.14em] uppercase font-semibold no-underline"
                  style={{ fontFamily: fontBody, border: "1px solid var(--brand-sage-mid)", color: "var(--brand-cream)" }}
                >
                  {t("Our Network Standards", "معايير شبكتنا")}
                </Link>
              </div>
            </div>

            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.65rem",
                  letterSpacing: isAr ? 0 : "0.26em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  marginBottom: 8,
                }}
              >
                {t("One Clear Five-Step Framework", "مسار موحّد من خمس خطوات")}
              </p>
              <h3 style={{ fontFamily: fontHead, fontSize: "1.6rem", color: "var(--brand-forest)", fontWeight: 400 }}>
                {t("How Every Engagement Progresses", "كيف تسير رحلة العمل في جميع خدماتنا")}
              </h3>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
                gap: 16,
                direction: isAr ? "rtl" : "ltr",
              }}
            >
              {FIVE_STEP_PROCESS.map((s, i) => (
                <Reveal key={s.step} delay={i * 0.06}>
                  <div
                    style={{
                      padding: "22px 18px",
                      height: "100%",
                      background: "var(--brand-cream-mid)",
                      border: "1px solid var(--brand-border-subtle)",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: fontHead,
                        fontSize: "1.2rem",
                        fontStyle: isAr ? "normal" : "italic",
                        color: "var(--brand-gold-dark)",
                        marginBottom: 6,
                      }}
                    >
                      {s.step} · {isAr ? s.ar : s.en}
                    </p>
                    <p
                      style={{
                        fontFamily: fontBody,
                        fontSize: isAr ? "0.88rem" : "0.8rem",
                        color: "var(--brand-forest-mid)",
                        lineHeight: isAr ? 1.85 : 1.6,
                        margin: 0,
                      }}
                    >
                      {isAr ? s.arDesc : s.enDesc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section
          style={{
            background: "var(--brand-forest)",
            padding: "96px 24px",
          }}
        >
          <div
            style={{
              maxWidth: 760,
              margin: "0 auto",
            }}
          >
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.62rem",
                  letterSpacing: isAr ? 0 : "0.32em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold)",
                  textAlign: "center",
                  marginBottom: 16,
                }}
              >
                {t("FAQ", "أسئلة شائعة")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,4vw,2.6rem)" : "clamp(1.8rem,4vw,2.8rem)",
                  fontWeight: 400,
                  color: "var(--brand-cream)",
                  textAlign: "center",
                  lineHeight: isAr ? 1.5 : 1.2,
                  marginBottom: 64,
                  fontStyle: isAr ? "normal" : "italic",
                }}
              >
                {t("Common Questions", "أسئلة متكررة")}
              </h2>
            </Reveal>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 0,
                direction: isAr ? "rtl" : "ltr",
              }}
            >
              {[
                {
                  q: {
                    en: "What does Awakened offer?",
                    ar: "ماذا تقدم أوايكند؟",
                  },
                  a: {
                    en: "Awakened is a wellness advisory, professional matching and curated experiences company. We deliver three core divisions: Corporate Wellness & Employee Wellbeing (our primary division), Confidential Individual Coaching & Matching, and Curated Retreats & Experiences in Qatar and worldwide.",
                    ar: "أوايكند شركة لاستشارات العافية والمواءمة المهنية والتجارب المختارة. نعمل عبر ثلاثة أقسام رئيسية: العافية المؤسسية ورفاهية الموظفين (قسمنا الرئيسي)، والتوجيه الفردي السري والمواءمة، ورحلات العافية والتجارب المختارة في قطر وحول العالم.",
                  },
                },
                {
                  q: {
                    en: "How is Awakened different from a regular life coach or therapist?",
                    ar: "كيف تختلف أوايكند عن مدرب الحياة العادي أو المعالج النفسي؟",
                  },
                  a: {
                    en: "Awakened provides structured wellness advisory, professional matching and lifestyle support. Unlike therapy or clinical care, we focus on personal development, wellbeing habits and forward-looking coaching. Every advisor in our professional network is vetted for qualifications, experience and ethical practice.",
                    ar: "تقدم أوايكند استشارات عافية منظمة ومواءمة مهنية ودعماً لنمط الحياة. وعلى خلاف العلاج النفسي أو الرعاية السريرية، نركّز على التطور الشخصي وعادات العافية والتوجيه المستقبلي. ويخضع كل مستشار في شبكتنا المهنية للمراجعة من حيث المؤهلات والخبرة والممارسة الأخلاقية.",
                  },
                },
                {
                  q: {
                    en: "Who are Awakened's programmes and coaching for?",
                    ar: "لمن تُوجَّه برامج أوايكند وجلساتها الاستشارية؟",
                  },
                  a: {
                    en: "We support organisations investing in employee and leadership wellbeing, as well as individuals seeking confidential coaching and curated retreat experiences in Qatar and internationally.",
                    ar: "ندعم المؤسسات التي تستثمر في رفاهية الموظفين والقيادات، إلى جانب الأفراد الباحثين عن التوجيه السري وتجارب الرحلات المختارة في قطر وحول العالم.",
                  },
                },
                {
                  q: {
                    en: "Is Awakened coaching a substitute for therapy or medical care?",
                    ar: "هل يُغني تدريب أوايكند عن العلاج النفسي أو الرعاية الطبية؟",
                  },
                  a: {
                    en: "No. Awakened coaching and wellbeing services support personal development, wellbeing and lifestyle goals. They are not a substitute for medical, psychological, psychiatric or emergency care. If you are managing a clinical condition, please continue working with your qualified healthcare provider.",
                    ar: "لا. صُمِّمت خدمات التوجيه والعافية في أوايكند لدعم التطوير الشخصي والرفاهية وأهداف نمط الحياة، وليست بديلاً عن الرعاية الطبية أو النفسية أو الطارئة. إذا كنت تتعامل مع حالة سريرية، يرجى مواصلة المتابعة مع مقدم الرعاية الصحية المؤهل.",
                  },
                },
                {
                  q: {
                    en: "How does the private advisory process work?",
                    ar: "كيف تسير عملية الاستشارة الخاصة؟",
                  },
                  a: {
                    en: "It follows our five-step process (Assess → Match → Propose → Coordinate & Execute → Review & Follow Up): begin with a complimentary 15-minute discovery call (informational only), complete our structured intake and paid 90-minute Coaching Needs Assessment (QAR 1,250), receive a matched shortlist and clear QAR proposal, proceed with coordinated sessions delivered by independent professionals, and complete review follow-ups at your pace.",
                    ar: "يتبع مسارنا الموحد من خمس خطوات (التقييم ← المواءمة ← العرض ← التنسيق والتنفيذ ← المراجعة والمتابعة): تبدأ بمكالمة استكشافية مجانية (١٥ دقيقة — تعريفية فقط)، ثم تكمل استمارة التقييم وجلسة تقييم احتياجات التوجيه المدفوعة (٩٠ دقيقة — ١٬٢٥٠ ر.ق)، وتستلم قائمة الترشيح وعرضاً واضحاً بالريال القطري، ثم تتابع الجلسات المنسّقة مع مختصين مستقلين والمراجعة الدورية بإيقاعك الخاص.",
                  },
                },
              ].map((item, i, arr) => (
                <Reveal key={i} delay={i * 0.07}>
                  <div
                    style={{
                      borderTop: "1px solid var(--brand-border-subtle)",
                      borderBottom:
                        i === arr.length - 1 ? "1px solid var(--brand-border-subtle)" : "none",
                      padding: "36px 0",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: fontHead,
                        fontSize: isAr ? "1.1rem" : "1.05rem",
                        fontWeight: isAr ? 600 : 400,
                        color: "var(--brand-cream)",
                        lineHeight: isAr ? 1.6 : 1.35,
                        marginBottom: 16,
                        fontStyle: isAr ? "normal" : "italic",
                      }}
                    >
                      {isAr ? item.q.ar : item.q.en}
                    </h3>
                    <p
                      style={{
                        fontFamily: fontBody,
                        fontSize: isAr ? "0.92rem" : "0.88rem",
                        color: "var(--brand-sage-pale)",
                        lineHeight: isAr ? 2 : 1.75,
                        maxWidth: 640,
                      }}
                    >
                      {isAr ? item.a.ar : item.a.en}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Concise Medical Disclaimer Banner */}
            <div
              style={{
                marginTop: 48,
                padding: "16px 20px",
                background: "rgba(201,168,76,0.08)",
                border: "1px solid rgba(201,168,76,0.25)",
                borderRadius: 4,
                textAlign: "center",
                direction: isAr ? "rtl" : "ltr",
              }}
            >
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.85rem" : "0.78rem",
                  color: "var(--brand-sage-pale)",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {t(MEDICAL_DISCLAIMER.en, MEDICAL_DISCLAIMER.ar)}
              </p>
            </div>
          </div>
        </section>
        <section
          style={{
            background: "var(--brand-forest)",
            padding: "96px 24px",
            borderTop: "1px solid var(--brand-forest-mid)",
          }}
        >
          <div
            style={{
              maxWidth: 900,
              margin: "0 auto",
            }}
          >
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.62rem",
                  letterSpacing: isAr ? 0 : "0.32em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold)",
                  textAlign: "center",
                  marginBottom: 16,
                }}
              >
                {t("What's Coming", "ما هو قادم")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,4vw,2.6rem)" : "clamp(1.8rem,4vw,2.8rem)",
                  fontWeight: 400,
                  color: "var(--brand-cream)",
                  textAlign: "center",
                  lineHeight: isAr ? 1.5 : 1.2,
                  marginBottom: 48,
                  fontStyle: isAr ? "normal" : "italic",
                }}
              >
                {t("Upcoming Retreats", "رحلات العافية والرفاهية القادمة")}
              </h2>
            </Reveal>
            {home.RETREAT_SLIDES.map((r, i) => {
              const c = isAr ? r.ar : r.en;
              return (
                <Reveal key={i} delay={i * 0.1}>
                  <div
                    style={{
                      border: "1px solid var(--brand-border-subtle)",
                      padding: "40px 36px",
                      marginBottom: 24,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 24,
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        direction: isAr ? "rtl" : "ltr",
                      }}
                    >
                      <div
                        style={{
                          flex: "1 1 300px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            gap: 16,
                            marginBottom: 16,
                            flexWrap: "wrap",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: fontBody,
                              fontSize: isAr ? "0.78rem" : "0.65rem",
                              letterSpacing: isAr ? 0 : "0.18em",
                              textTransform: isAr ? "none" : "uppercase",
                              color: "var(--brand-gold)",
                              fontWeight: isAr ? 500 : 400,
                            }}
                          >
                            {c.date}
                          </span>
                          <span
                            style={{
                              fontFamily: fontBody,
                              fontSize: isAr ? "0.78rem" : "0.65rem",
                              letterSpacing: isAr ? 0 : "0.18em",
                              textTransform: isAr ? "none" : "uppercase",
                              color: "var(--brand-sage-pale)",
                              fontWeight: isAr ? 500 : 400,
                            }}
                          >
                            {c.location}
                          </span>
                          <span
                            style={{
                              fontFamily: fontBody,
                              fontSize: isAr ? "0.78rem" : "0.65rem",
                              letterSpacing: isAr ? 0 : "0.18em",
                              textTransform: isAr ? "none" : "uppercase",
                              color: "var(--brand-sage-pale)",
                              fontWeight: isAr ? 500 : 400,
                            }}
                          >
                            {c.spots}
                          </span>
                        </div>
                        <h3
                          style={{
                            fontFamily: fontHead,
                            fontSize: isAr ? "1.4rem" : "1.5rem",
                            fontWeight: 400,
                            color: "var(--brand-cream)",
                            fontStyle: isAr ? "normal" : "italic",
                            lineHeight: isAr ? 1.6 : 1.3,
                            marginBottom: 12,
                          }}
                        >
                          {c.name}
                        </h3>
                        <p
                          style={{
                            fontFamily: fontBody,
                            fontSize: isAr ? "0.92rem" : "0.88rem",
                            color: "var(--brand-sage-pale)",
                            lineHeight: isAr ? 2 : 1.7,
                          }}
                        >
                          {c.desc}
                        </p>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 12,
                          flexShrink: 0,
                        }}
                      >
                        <button
                          onClick={() => openRetreat(r.en.name, r.ar.name)}
                          style={{
                            fontFamily: fontBody,
                            fontSize: isAr ? "0.85rem" : "0.68rem",
                            letterSpacing: isAr ? 0 : "0.16em",
                            textTransform: isAr ? "none" : "uppercase",
                            border: "1px solid var(--brand-gold)",
                            padding: "12px 24px",
                            color: "var(--brand-gold)",
                            background: "transparent",
                            cursor: "pointer",
                            transition: "background 0.3s, color 0.3s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "var(--brand-gold)";
                            e.currentTarget.style.color = "var(--brand-forest)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = "var(--brand-gold)";
                          }}
                        >
                          {t("Enquire", "استفسر")}
                        </button>
                        <Link
                          to="/retreats"
                          style={{
                            fontFamily: fontBody,
                            fontSize: isAr ? "0.82rem" : "0.65rem",
                            letterSpacing: isAr ? 0 : "0.15em",
                            textTransform: isAr ? "none" : "uppercase",
                            color: "var(--brand-sage-light)",
                            textDecoration: "none",
                            textAlign: "center",
                          }}
                        >
                          {t("All retreats", "جميع رحلات العافية والرفاهية")}
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>
        <section
          style={{
            background: "var(--brand-cream)",
            padding: "96px 24px",
          }}
        >
          <div
            style={{
              maxWidth: 900,
              margin: "0 auto",
            }}
          >
            <Reveal>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "0.82rem" : "0.62rem",
                  letterSpacing: isAr ? 0 : "0.32em",
                  textTransform: isAr ? "none" : "uppercase",
                  color: "var(--brand-gold-dark)",
                  textAlign: "center",
                  marginBottom: 16,
                }}
              >
                {t("Upcoming Events", "الفعاليات القادمة")}
              </p>
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.6rem,4vw,2.6rem)" : "clamp(1.8rem,4vw,2.8rem)",
                  fontWeight: 400,
                  color: "var(--brand-forest)",
                  textAlign: "center",
                  lineHeight: isAr ? 1.5 : 1.2,
                  marginBottom: 48,
                  fontStyle: isAr ? "normal" : "italic",
                }}
              >
                {t("Events & Workshops", "الفعاليات وورش العمل")}
              </h2>
            </Reveal>
            <div
              style={{
                display: "flex",
                gap: 8,
                justifyContent: "center",
                flexWrap: "wrap",
                marginBottom: 32,
                direction: isAr ? "rtl" : "ltr",
              }}
            >
              {EVENT_SLIDES.map((e, i) => {
                const c = isAr ? e.ar : e.en;
                return (
                  <button
                    key={i}
                    onClick={() => setEventIdx(i)}
                    style={{
                      fontFamily: fontBody,
                      fontSize: isAr ? "0.82rem" : "0.65rem",
                      letterSpacing: isAr ? 0 : "0.15em",
                      textTransform: isAr ? "none" : "uppercase",
                      padding: "8px 16px",
                      border: "1px solid",
                      borderColor:
                        eventIdx === i ? "var(--brand-forest)" : "var(--brand-border-subtle)",
                      background: eventIdx === i ? "var(--brand-forest)" : "transparent",
                      color: eventIdx === i ? "var(--brand-cream)" : "var(--brand-forest-mid)",
                      cursor: "pointer",
                      transition: "all 0.3s",
                    }}
                  >
                    {c.date}
                  </button>
                );
              })}
            </div>
            <Reveal key={eventIdx}>
              <div
                style={{
                  border: "1px solid var(--brand-border-subtle)",
                  padding: "40px 36px",
                  direction: isAr ? "rtl" : "ltr",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: 16,
                    marginBottom: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontFamily: fontBody,
                      fontSize: isAr ? "0.78rem" : "0.65rem",
                      letterSpacing: isAr ? 0 : "0.18em",
                      textTransform: isAr ? "none" : "uppercase",
                      color: "var(--brand-sage)",
                      fontWeight: isAr ? 500 : 400,
                    }}
                  >
                    {isAr ? EVENT_SLIDES[eventIdx].ar.date : EVENT_SLIDES[eventIdx].en.date}
                  </span>
                  <span
                    style={{
                      fontFamily: fontBody,
                      fontSize: isAr ? "0.78rem" : "0.65rem",
                      letterSpacing: isAr ? 0 : "0.18em",
                      textTransform: isAr ? "none" : "uppercase",
                      color: "var(--brand-sage)",
                      fontWeight: isAr ? 500 : 400,
                    }}
                  >
                    {isAr ? EVENT_SLIDES[eventIdx].ar.location : EVENT_SLIDES[eventIdx].en.location}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: fontHead,
                    fontSize: isAr ? "1.5rem" : "1.6rem",
                    fontWeight: 400,
                    color: "var(--brand-forest)",
                    fontStyle: isAr ? "normal" : "italic",
                    lineHeight: isAr ? 1.6 : 1.3,
                    marginBottom: 12,
                  }}
                >
                  {isAr ? EVENT_SLIDES[eventIdx].ar.name : EVENT_SLIDES[eventIdx].en.name}
                </h3>
                <p
                  style={{
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.95rem" : "0.9rem",
                    color: "var(--brand-forest-mid)",
                    lineHeight: isAr ? 2 : 1.7,
                    marginBottom: 24,
                  }}
                >
                  {isAr ? EVENT_SLIDES[eventIdx].ar.desc : EVENT_SLIDES[eventIdx].en.desc}
                </p>
                <Link
                  to="/events"
                  style={{
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.85rem" : "0.68rem",
                    letterSpacing: isAr ? 0 : "0.16em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-sage)",
                    textDecoration: "none",
                    borderBottom: "1px solid var(--brand-sage-mid)",
                    paddingBottom: 2,
                  }}
                >
                  {t("View all events", "عرض جميع الفعاليات")}
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
        <section
          style={{
            background: "var(--brand-forest)",
            padding: "96px 24px",
            borderTop: "1px solid var(--brand-forest-mid)",
          }}
        >
          <div
            style={{
              maxWidth: 780,
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <Reveal>
              <SageLine className="w-12 mx-auto mb-10" />
              <h2
                style={{
                  fontFamily: fontHead,
                  fontSize: isAr ? "clamp(1.8rem,4.5vw,3rem)" : "clamp(2rem,4.5vw,3.2rem)",
                  fontWeight: 400,
                  color: "var(--brand-cream)",
                  lineHeight: isAr ? 1.5 : 1.15,
                  marginBottom: 20,
                  fontStyle: isAr ? "normal" : "italic",
                }}
              >
                {t("Start with a conversation", "ابدأ بمحادثة")}
              </h2>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: isAr ? "1.05rem" : "1rem",
                  color: "var(--brand-sage-pale)",
                  lineHeight: isAr ? 2 : 1.75,
                  maxWidth: 560,
                  margin: "0 auto 36px",
                }}
              >
                {t(
                  "Whether for your organisation, individual coaching, or a curated retreat, tell us what you are looking for and our team will respond with discretion.",
                  "سواء لمؤسستك أو للتوجيه الفردي أو لرحلة عافية مختارة، أخبرنا عما تبحث عنه وسيتواصل معك فريقنا بتقدير وسرية.",
                )}
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <Link
                  to="/organizations#corporate-proposal"
                  data-ga-event="bottom_corporate_enquiry"
                  data-ga-category="home_bottom"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    background: "var(--brand-gold)",
                    padding: "14px 28px",
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.9rem" : "0.7rem",
                    letterSpacing: isAr ? 0 : "0.16em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-forest)",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "opacity 0.3s",
                  }}
                >
                  {t("Request a Corporate Proposal", "طلب عرض عمل مؤسسي")}
                </Link>
                <Link
                  to="/contact?category=coaching"
                  data-ga-event="bottom_private_consultation"
                  data-ga-category="home_bottom"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    border: "1px solid var(--brand-gold)",
                    padding: "14px 28px",
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.9rem" : "0.7rem",
                    letterSpacing: isAr ? 0 : "0.16em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-gold)",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "opacity 0.3s",
                  }}
                >
                  {t("Request a Private Consultation", "طلب استشارة خاصة")}
                </Link>
                <Link
                  to="/retreats"
                  data-ga-event="bottom_retreat_enquiry"
                  data-ga-category="home_bottom"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    border: "1px solid var(--brand-sage-mid)",
                    padding: "14px 28px",
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.9rem" : "0.7rem",
                    letterSpacing: isAr ? 0 : "0.16em",
                    textTransform: isAr ? "none" : "uppercase",
                    color: "var(--brand-sage-pale)",
                    textDecoration: "none",
                    fontWeight: 500,
                    transition: "opacity 0.3s",
                  }}
                >
                  {t("Explore Curated Retreats", "استكشف الرحلات المختارة")}
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </>
  );
}
