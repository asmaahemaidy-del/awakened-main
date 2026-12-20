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

const EXPERTISE_CATEGORIES = [
  {
    code: "Category A",
    codeAr: "الفئة أ",
    en: "Focused Expertise",
    ar: "التخصص المركّز",
    defEn: "Professionals whose practice is primarily concentrated in one clearly defined area of expertise.",
    defAr: "مختصون تتركز ممارستهم المهنية بصورة أساسية في مجال تخصص واحد محدد بوضوح.",
    examplesEn: [
      "Career coaching and professional development",
      "Personal growth and confidence",
      "Fitness and lifestyle guidance",
      "Parenting and family guidance",
      "Leadership coaching",
      "Communication and interpersonal development",
    ],
    examplesAr: [
      "التوجيه المهني والتطوير الوظيفي",
      "النمو الشخصي وبناء الثقة",
      "إرشاد اللياقة ونمط الحياة",
      "التوجيه الأسري والوالدية",
      "توجيه القيادات",
      "تطوير التواصل والمهارات الشخصية",
    ],
    positioningEn: "Dedicated professional guidance within a clearly defined area.",
    positioningAr: "إرشاد مهني متخصّص ضمن نطاق واضح ومحدد.",
    suitabilityEn: "Individuals seeking support with a specific objective, challenge or development area.",
    suitabilityAr: "الأفراد الباحثون عن دعم لهدف محدد أو تحدٍّ واضح أو مجال تطوير معيّن.",
  },
  {
    code: "Category B",
    codeAr: "الفئة ب",
    en: "Integrated Expertise",
    ar: "الخبرة المتكاملة",
    defEn: "Professionals whose qualifications and demonstrated practice cover multiple complementary areas, supporting clients with interconnected personal or professional objectives.",
    defAr: "مختصون تغطي مؤهلاتهم وممارستهم الفعلية عدة مجالات متكاملة، لدعم العملاء ذوي الأهداف الشخصية والمهنية المترابطة.",
    examplesEn: [
      "Career development and personal growth",
      "Leadership, communication and emotional intelligence",
      "Lifestyle, wellbeing and personal development",
      "Family guidance and personal development",
      "Leadership development and organisational wellbeing",
    ],
    examplesAr: [
      "التطوير المهني والنمو الشخصي",
      "القيادة والتواصل والذكاء العاطفي",
      "نمط الحياة والعافية والتطوير الشخصي",
      "التوجيه الأسري والتطوير الشخصي",
      "تطوير القيادة والعافية المؤسسية",
    ],
    positioningEn: "An integrated approach that considers the relationship between different aspects of an individual’s personal or professional life.",
    positioningAr: "منهجية متكاملة تراعي الترابط بين مختلف جوانب حياة الفرد الشخصية والمهنية.",
    suitabilityEn: "Individuals whose objectives span multiple connected areas and benefit from cross-disciplinary experience.",
    suitabilityAr: "الأفراد الذين ترتبط أهدافهم بأكثر من مجال متداخل ويستفيدون من خبرة متعددة التخصصات.",
  },
];

const STANDING_TIERS = [
  {
    level: "Level 1",
    levelAr: "المستوى ١",
    en: "Established Network Professional",
    ar: "مختص معتمد في الشبكة",
    criteriaEn: [
      "Relevant qualifications or recognised professional training",
      "Clearly defined non-clinical professional scope",
      "Demonstrated practical experience",
      "Appropriate professional references or evidence of practice",
      "Full alignment with Awakened's ethical and confidentiality standards",
    ],
    criteriaAr: [
      "مؤهلات ذات صلة أو تدريب مهني معترف به",
      "نطاق ممارسة غير سريري محدد بوضوح",
      "خبرة عملية مثبتة",
      "توصيات مهنية موثقة أو إثبات للممارسة",
      "التزام كامل بمعايير أوايكند الأخلاقية وضوابط السرية",
    ],
  },
  {
    level: "Level 2",
    levelAr: "المستوى ٢",
    en: "Advanced Specialist",
    ar: "مختص متقدّم",
    criteriaEn: [
      "Substantial depth of experience in the relevant field",
      "Additional specialist qualifications, training or certifications",
      "Demonstrated experience with complex or specialised client needs",
      "Strong professional references or an established practice",
      "Clear differentiation in the specialist service offered",
    ],
    criteriaAr: [
      "خبرة عملية عميقة وممتدة في المجال المعني",
      "مؤهلات أو تدريبات أو اعتمادات تخصصية إضافية",
      "خبرة مثبتة في التعامل مع متطلبات عملاء متخصصة أو أكثر تعقيداً",
      "توصيات مهنية قوية أو ممارسة مهنية راسخة",
      "تميّز واضح في الخدمة التخصصية المقدّمة",
    ],
  },
  {
    level: "Level 3",
    levelAr: "المستوى ٣",
    en: "Signature Professional",
    ar: "مختص نخبة (Signature)",
    criteriaEn: [
      "Significant and demonstrable senior professional experience",
      "Established reputation or recognised domain expertise",
      "Strong, verifiable professional track record",
      "Relevant specialist credentials and continuing professional development",
      "Documented professional justification and formal approval by Awakened (never awarded on fees or visibility alone)",
    ],
    criteriaAr: [
      "خبرة مهنية واسعة وموثقة على مستوى متقدم",
      "سمعة مهنية راسخة أو خبرة معترف بها في التخصص",
      "سجل مهني قوي قابل للتحقق",
      "اعتمادات تخصصية وتطوير مهني مستمر",
      "اعتماد رسمي ومبرر مهني موثق من أوايكند (لا يُمنح بناءً على الرسوم أو الظهور الإعلامي)",
    ],
  },
];

const SELECTION_CRITERIA = [
  {
    number: "01",
    en: "10-Point Verification Before Listing",
    ar: "التحقق الشامل قبل الإدراج (١٠ ضوابط)",
    descEn:
      "Before admission, Awakened verifies identity, qualifications, areas of competence, independent references, applicable licensing and insurance, ethical boundaries, agreed fees and cancellation terms, confidentiality rules, and explicit permission to list credentials.",
    descAr:
      "قبل قبول أي مختص، تتحقق أوايكند من الهوية، والمؤهلات، ونطاق الكفاءة، والتوصيات المستقلة، والتراخيص والتأمين عند الاقتضاء، والحدود الأخلاقية، والرسوم المتفق عليها، وضوابط السرية، وإذن عرض الملف المهني.",
  },
  {
    number: "02",
    en: "Structured Standing & Periodic Review",
    ar: "تقييم الجدارة والمراجعة الدورية",
    descEn:
      "Standing across Level 1, 2 and 3 is assessed separately from expertise breadth using a structured weighted framework covering credentials, depth of experience, track record, references, client suitability, ethical conduct and differentiation — reviewed periodically.",
    descAr:
      "يُقيَّم المستوى المهني بشكل مستقل عن اتساع التخصص وفق مصفوفة موزونة تشمل المؤهلات، وسنوات الخبرة، والسجل المهني، والتوصيات، وملاءمة الأسلوب، والأخلاقيات، والتميّز — مع مراجعة دورية مستمرة.",
  },
  {
    number: "03",
    en: "Ethical Standards & Non-Clinical Boundaries",
    ar: "المعايير الأخلاقية والحدود غير السريرية",
    descEn:
      "Independent specialists agree to strict confidentiality, respectful non-judgemental conduct, non-routine recording rules, and clear non-clinical coaching scope — recommending referral to a qualified medical or mental health professional where appropriate.",
    descAr:
      "يلتزم المختصون المستقلون بالسرية، والسلوك المهني، وقواعد عدم التسجيل الروتيني، والالتزام بنطاق التوجيه غير السريري — مع التوصية بالإحالة لمختص طبي أو نفسي مؤهل متى لزم ذلك.",
  },
  {
    number: "04",
    en: "Client-First Matching (Never Price Alone)",
    ar: "المواءمة وفق مصلحة العميل (وليس السعر وحده)",
    descEn:
      "Following your 90-minute assessment, Awakened prepares a Top-3 shortlist based on your goals, required Focused or Integrated expertise, qualifications, communication style, availability and budget. We never recommend the highest-priced professional automatically, and clients remain free to accept or decline any match.",
    descAr:
      "عقب جلسة التقييم (90 دقيقة)، تعد أوايكند قائمة بأفضل 3 مستشارين بناءً على أهدافك، ونوع الخبرة المطلوبة، والمؤهلات، وأسلوب التواصل، والتوافر، والميزانية. ولا نرشح الأعلى سعراً تلقائياً، ولك حرية قبول أو رفض أي ترشيح.",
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
        title={t(
          "Our Network | Focused, Integrated & Signature Professionals | Awakened Qatar",
          "شبكتنا المهنية | التخصص المركّز والخبرة المتكاملة ومختصو النخبة | أوايكند قطر",
        )}
        description={t(
          "Curated professional network classified by Focused vs. Integrated Expertise and Established, Advanced Specialist & Signature standing tiers. Different expertise, one Awakened standard.",
          "شبكة مهنية مختارة تُصنَّف وفق التخصص المركّز والخبرة المتكاملة وثلاثة مستويات مهنية معتمدة. تخصصات متنوعة ومعيار واحد من أوايكند.",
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
              className="max-w-2xl mx-auto mb-6"
              style={{
                fontFamily: fontBody,
                fontSize: isAr ? "1.12rem" : "1.08rem",
                color: "var(--brand-sage-pale)",
                lineHeight: isAr ? 2 : 1.85,
              }}
            >
              {t(team.body.en, team.body.ar)}
            </p>
            <p
              className="max-w-xl mx-auto mb-10"
              style={{
                fontFamily: fontHead,
                fontSize: isAr ? "1.15rem" : "1.22rem",
                fontStyle: isAr ? "normal" : "italic",
                color: "var(--brand-gold)",
                lineHeight: 1.6,
              }}
            >
              {t(
                "Different expertise. Different approaches. One Awakened standard of professionalism and personalised support.",
                "تخصصات متنوعة. أساليب متعددة. معيار واحد من أوايكند للاحترافية والدعم المخصّص.",
              )}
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
            <div className="mt-6 p-6" style={{ background: "#FFFFFF", border: "1px solid var(--brand-border-subtle)" }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs tracking-[0.18em] uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                    {t("Verified Profile Disclosure Standard", "معيار عرض الملفات عند النشر")}
                  </p>
                  <p className="text-xs m-0" style={{ fontFamily: fontBody, color: "var(--brand-forest-mid)", lineHeight: 1.75 }}>
                    {t(
                      "Once practitioner onboarding and explicit permission are completed, every verified profile displays: name (with permission), professional biography, verified qualifications & credentials, areas of expertise (Focused or Integrated), relevant experience, professional approach, available formats & location, applicable QAR session fee (where approved), and verification status.",
                      "بعد إتمام التحقق والحصول على الإذن الصريح، يعرض كل ملف مهني معتمد: الاسم (بإذن المختص)، النبذة المهنية، المؤهلات والاعتمادات الموثقة، مجالات الخبرة (المركّزة أو المتكاملة)، الخبرة العملية، الأسلوب المهني، الصيغ والمواقع المتاحة، رسوم الجلسة المعتمدة بالريال (حيثما يُصرَّح بها)، وحالة التحقق.",
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-xs tracking-[0.18em] uppercase font-semibold mb-2" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                    {t("Four Clear Status Distinctions", "التمييز الواضح لحالات العضوية الأربع")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { en: "Verified Network Professional", ar: "مختص شبكة معتمد" },
                      { en: "Advanced Specialist", ar: "مختص متقدّم" },
                      { en: "Signature Professional", ar: "مختص نخبة (Signature)" },
                      { en: "Potential Partner / Pending Verification", ar: "شريك محتمل / قيد التحقق" },
                    ].map((st) => (
                      <span
                        key={st.en}
                        className="px-3 py-1.5 text-xs font-medium"
                        style={{ background: "var(--brand-cream)", border: "1px solid var(--brand-border-subtle)", fontFamily: fontBody, color: "var(--brand-forest)" }}
                      >
                        {t(st.en, st.ar)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* EXPERTISE CLASSIFICATION: FOCUSED VS INTEGRATED */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <p className="text-xs tracking-[0.24em] uppercase mb-2 font-semibold" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                {t("Expertise Classification", "تصنيف مجالات الخبرة")}
              </p>
              <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.7rem, 3vw, 2.3rem)", color: "var(--brand-forest)", fontWeight: 400, marginBottom: 10 }}>
                {t("Focused Expertise vs. Integrated Expertise", "التخصص المركّز مقابل الخبرة المتكاملة")}
              </h2>
              <p className="max-w-2xl mx-auto" style={{ fontFamily: fontBody, fontSize: "0.92rem", color: "var(--brand-forest-mid)", lineHeight: 1.75 }}>
                {t(
                  "We distinguish practitioners working in one clearly defined discipline from those qualified across complementary disciplines — so clients are matched to the depth or breadth their goals genuinely require.",
                  "نميّز بين المختصين في مجال واحد محدد بوضوح، والمختصين المؤهلين عبر مجالات متكاملة — لنوائم كل عميل مع العمق أو التكامل الذي تتطلبه أهدافه فعلاً.",
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
              {EXPERTISE_CATEGORIES.map((cat) => (
                <div key={cat.code} className="p-7 flex flex-col justify-between" style={{ background: "var(--brand-cream-warm)", border: "1px solid var(--brand-border-subtle)" }}>
                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase font-semibold mb-1.5" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                      {t(cat.code, cat.codeAr)}
                    </p>
                    <h3 className="mb-3" style={{ fontFamily: fontHead, fontSize: "1.35rem", color: "var(--brand-forest)", fontWeight: 600 }}>
                      {t(cat.en, cat.ar)}
                    </h3>
                    <p className="mb-4" style={{ fontFamily: fontBody, fontSize: "0.9rem", color: "var(--brand-forest-mid)", lineHeight: 1.7 }}>
                      {t(cat.defEn, cat.defAr)}
                    </p>
                    <ul className="flex flex-col gap-1.5 mb-5">
                      {(isAr ? cat.examplesAr : cat.examplesEn).map((ex, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs" style={{ fontFamily: fontBody, color: "var(--brand-forest)", lineHeight: 1.6 }}>
                          <span style={{ color: "var(--brand-gold-dark)", fontWeight: 700 }}>—</span>
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4" style={{ borderTop: "1px solid var(--brand-border-subtle)" }}>
                    <p className="text-xs mb-1" style={{ fontFamily: fontBody, color: "var(--brand-forest)", lineHeight: 1.6 }}>
                      <strong>{t("Positioning: ", "التموضع: ")}</strong>
                      {t(cat.positioningEn, cat.positioningAr)}
                    </p>
                    <p className="text-xs m-0" style={{ fontFamily: fontBody, color: "var(--brand-forest-mid)", lineHeight: 1.6 }}>
                      <strong>{t("Best suited for: ", "مناسب لـ: ")}</strong>
                      {t(cat.suitabilityEn, cat.suitabilityAr)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs max-w-3xl mx-auto" style={{ fontFamily: fontBody, color: "#2E4A32", lineHeight: 1.75 }}>
              {t(
                "Note: A professional is classified under Integrated Expertise only when their formal qualifications, training and demonstrated experience verify every area offered — never from a general list of interests. Expertise breadth alone never determines pricing.",
                "ملاحظة: لا يُصنَّف المختص ضمن «الخبرة المتكاملة» إلا عندما تثبت مؤهلاته وتدريبه وخبرته العملية كافة المجالات المطروحة، ولا يُحتسب اتساع التخصصات وحده معياراً لتحديد السعر.",
              )}
            </p>
          </div>

          {/* PROFESSIONAL STANDING LEVELS */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <p className="text-xs tracking-[0.24em] uppercase mb-2 font-semibold" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                {t("Professional Standing Tiers", "مستويات التصنيف المهني")}
              </p>
              <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.7rem, 3vw, 2.3rem)", color: "var(--brand-forest)", fontWeight: 400, marginBottom: 10 }}>
                {t("Three Verified Standing Levels", "ثلاثة مستويات مهنية معتمدة")}
              </h2>
              <p className="max-w-2xl mx-auto" style={{ fontFamily: fontBody, fontSize: "0.92rem", color: "var(--brand-forest-mid)", lineHeight: 1.75 }}>
                {t(
                  "Professional standing reflects verified credentials, depth of experience and track record — assessed separately from expertise breadth and applied respectfully without judging personal worth. Signature Professional is an additional positioning distinction that can apply to either Focused Expertise or Integrated Expertise (never implying a focused specialist is less capable).",
                  "يعكس المستوى المهني المؤهلات الموثقة وعمق الخبرة والسجل العملي — ويُقيَّم بشكل مستقل عن نطاق التخصص ويُطبَّق باحترام وموضوعية. ويُمثّل «مختص النخبة» تصنيفاً إضافياً ينطبق على المختصين في التخصص المركّز أو الخبرة المتكاملة دون الانتقاص من التخصص المنفرد.",
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {STANDING_TIERS.map((tier, idx) => (
                <div
                  key={tier.level}
                  className="p-7 flex flex-col justify-between"
                  style={{
                    background: idx === 2 ? "#1A2B1C" : "var(--brand-cream-warm)",
                    border: idx === 2 ? "1px solid var(--brand-gold)" : "1px solid var(--brand-border-subtle)",
                  }}
                >
                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase font-semibold mb-1.5" style={{ fontFamily: fontBody, color: idx === 2 ? "var(--brand-gold)" : "var(--brand-gold-dark)" }}>
                      {t(tier.level, tier.levelAr)}
                    </p>
                    <h3 className="mb-4" style={{ fontFamily: fontHead, fontSize: "1.28rem", color: idx === 2 ? "var(--brand-cream)" : "var(--brand-forest)", fontWeight: 600 }}>
                      {t(tier.en, tier.ar)}
                    </h3>
                    <ul className="flex flex-col gap-2 m-0">
                      {(isAr ? tier.criteriaAr : tier.criteriaEn).map((c, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2 text-xs" style={{ fontFamily: fontBody, color: idx === 2 ? "var(--brand-sage-pale)" : "var(--brand-forest-mid)", lineHeight: 1.65 }}>
                          <span style={{ color: "var(--brand-gold)", fontWeight: 700 }}>—</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link
                to="/book#sessions"
                className="inline-block px-6 py-2.5 text-xs tracking-[0.15em] uppercase font-semibold no-underline"
                style={{ fontFamily: fontBody, border: "1px solid var(--brand-forest)", color: "var(--brand-forest)" }}
              >
                {t("View Indicative 60-Min QAR Rate Bands →", "عرض النطاقات الاسترشادية لأسعار الجلسات ←")}
              </Link>
            </div>
          </div>

          {/* LONG-TERM MENTORING MODEL */}
          <div className="mb-16 p-8 md:p-10" style={{ background: "var(--brand-cream-warm)", border: "1px solid var(--brand-gold)" }}>
            <div className="text-center mb-8">
              <p className="text-xs tracking-[0.24em] uppercase mb-2 font-semibold" style={{ fontFamily: fontBody, color: "var(--brand-gold-dark)" }}>
                {t("Long-Term Mentoring Model · 6–12+ Months", "نموذج الإرشاد طويل الأمد · ٦–١٢+ شهراً")}
              </p>
              <h2 style={{ fontFamily: fontHead, fontSize: "clamp(1.65rem, 3vw, 2.25rem)", color: "var(--brand-forest)", fontWeight: 400, marginBottom: 10 }}>
                {t("Who Can Serve as a Long-Term Mentor", "من يحق له العمل كمرشد طويل الأمد (Mentor)")}
              </h2>
              <p className="max-w-2xl mx-auto" style={{ fontFamily: fontBody, fontSize: "0.92rem", color: "var(--brand-forest-mid)", lineHeight: 1.75 }}>
                {t(
                  "For individuals and corporate leaders seeking sustained multi-quarter accompaniment rather than short-term goal coaching, long-term mentors are vetted specifically for tenure, boundary maturity and multi-month continuity.",
                  "للأفراد والقادة الباحثين عن مرافقة تطويرية مستدامة لعدة أرباع سنوية بدلاً من الجلسات قصيرة المدى، يُؤهَّل المرشدون طويلو الأمد بناءً على عمق الخبرة ونضج الحدود المهنية واستمرارية التفرغ.",
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {[
                {
                  titleEn: "Eligible Network Tiers",
                  titleAr: "المستويات المؤهلة للإرشاد الممتد",
                  bodyEn: "Normally drawn from Level 2 (Advanced Specialists) and Level 3 (Signature Professionals) across Focused or verified Integrated tracks. Level 1 practitioners require documented Awakened approval and structured quality check-ins.",
                  bodyAr: "يُختارون عادةً من المستوى ٢ (مختص متقدّم) والمستوى ٣ (مختص نخبة) في التخصص المركّز أو المتكامل. ولا يشارك المستوى ١ إلا بموافقة موثقة ومتابعة جودة منظمة.",
                },
                {
                  titleEn: "Mandatory Readiness Criteria",
                  titleAr: "معايير الجاهزية الإلزامية",
                  bodyEn: "Verified sustained real-world tenure, proven ability to uphold non-clinical boundaries over extended periods without fostering dependency, active continuing professional development (CPD), and predictable multi-month availability.",
                  bodyAr: "خبرة عملية ممتدة وموثقة، وقدرة مثبتة على ضبط الحدود غير السريرية ومنع الاعتمادية، وتطوير مهني مستمر، والتزام بتوافر منتظم على مدى أشهر متعددة.",
                },
                {
                  titleEn: "Structured Cadence & Autonomy",
                  titleAr: "إيقاع منظم واستقلالية تامة",
                  bodyEn: "Follows bi-weekly or monthly 60-minute sessions with evolving Personal Action Plans and mandatory 3- or 6-month progress checkpoints — leaving clients and organisations free to pause, adjust, rematch or conclude without lock-in.",
                  bodyAr: "جلسات نصف شهرية أو شهرية (٦٠ دقيقة) مع تحديث خطط العمل الشخصية ونقاط مراجعة كل ٣ أو ٦ أشهر — بحرية تامة للعميل أو المؤسسة في التعديل أو التغيير أو الإنهاء دون قيد.",
                },
              ].map((card) => (
                <div key={card.titleEn} className="p-6" style={{ background: "#FFFFFF", border: "1px solid var(--brand-border-subtle)" }}>
                  <h3 className="mb-2.5" style={{ fontFamily: fontHead, fontSize: "1.18rem", color: "var(--brand-forest)", fontWeight: 600 }}>
                    {t(card.titleEn, card.titleAr)}
                  </h3>
                  <p className="m-0" style={{ fontFamily: fontBody, fontSize: "0.86rem", color: "var(--brand-forest-mid)", lineHeight: 1.75 }}>
                    {t(card.bodyEn, card.bodyAr)}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-center text-xs m-0" style={{ fontFamily: fontBody, color: "#2E4A32", lineHeight: 1.7 }}>
              {t(
                "Long-term mentoring can be arranged via our Immersive (11+assessment) track, bespoke multi-month QAR mentoring retainers confirmed upfront upon match, or Corporate Leadership Allocations.",
                "يُنسَّق الإرشاد طويل الأمد عبر باقة المكثفة (١١ جلسة + التقييم) أو اتفاقيات مرافقة متعددة الأشهر بالريال القطري تُحدَّد قبل الالتزام، أو ضمن مخصصات القيادات للمؤسسات.",
              )}
            </p>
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
