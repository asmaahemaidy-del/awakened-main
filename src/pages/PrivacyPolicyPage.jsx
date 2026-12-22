import { useLanguage } from "../i18n/LanguageContext";
import { Seo } from "../components/Seo";

export function PrivacyPolicyPage() {
  const { t, isAr } = useLanguage();

  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";

  const h2Style = {
    fontFamily: fontHead,
    fontStyle: isAr ? "normal" : "italic",
    fontSize: "1.35rem",
    color: "var(--brand-forest)",
    marginTop: 40,
    marginBottom: 14,
  };

  const pStyle = {
    fontFamily: fontBody,
    fontSize: isAr ? "1.02rem" : "1rem",
    color: "#2E4A32",
    lineHeight: isAr ? 2 : 1.78,
    marginBottom: 16,
  };

  const tableHeaderStyle = {
    background: "rgba(35, 62, 49, 0.08)",
    color: "var(--brand-forest)",
    fontFamily: fontHead,
    fontWeight: "bold",
    padding: "10px 14px",
    borderBottom: "1px solid rgba(35, 62, 49, 0.15)",
    textAlign: isAr ? "right" : "left",
    fontSize: isAr ? "0.9rem" : "0.85rem",
  };

  const tableCellStyle = {
    padding: "10px 14px",
    borderBottom: "1px solid rgba(35, 62, 49, 0.08)",
    fontFamily: fontBody,
    fontSize: isAr ? "0.88rem" : "0.85rem",
    color: "#2E4A32",
    verticalAlign: "top",
    lineHeight: 1.6,
  };

  return (
    <>
      <Seo
        path="/privacy"
        title="Privacy & Data Protection Policy"
        titleAr="سياسة الخصوصية وحماية البيانات"
        description="How Awakened for Consultations and Reservations collects, uses, and protects your personal data in accordance with Qatar Law No. 13 of 2016."
      />
      <section
        style={{
          background: "var(--brand-cream)",
          minHeight: "100vh",
          paddingTop: 100,
          paddingBottom: 80,
        }}
      >
        <div
          style={{
            maxWidth: 860,
            margin: "0 auto",
            padding: "0 24px",
            direction: isAr ? "rtl" : "ltr",
          }}
        >
          {/* PAGE TITLE & META */}
          <h1
            style={{
              fontFamily: fontHead,
              fontStyle: isAr ? "normal" : "italic",
              fontSize: "2.1rem",
              color: "var(--brand-forest)",
              marginBottom: 8,
            }}
          >
            {t("Privacy Policy", "سياسة الخصوصية وحماية البيانات")}
          </h1>
          <p style={{ ...pStyle, fontSize: "0.82rem", color: "#7A5C1E", marginBottom: 32 }}>
            {t(
              "Effective date: 18 November 2026 · Version 1.0 (First Published Version)",
              "تاريخ السريان: 18 نوفمبر 2026 · الإصدار 1.0 (النسخة الأولى المنشورة)"
            )}
          </p>

          {/* A1 */}
          <h2 style={h2Style}>{t("A1. Who We Are", "أ1. من نحن")}</h2>
          <p style={pStyle}>
            {t(
              "Awakened for Consultations and Reservations W.L.L. (“Awakened”, “we”, “us”), Commercial Registration No. 241070, Zone 53, Street 627, Building 23, 2nd Floor, Office 1, Doha, State of Qatar, is the controller of your personal data.",
              "شركة أوايكند للاستشارات والحجوزات ذ.م.م («أوايكند»، «نحن»)، سجل تجاري رقم 241070، المنطقة 53، الشارع 627، المبنى 23، الطابق الثاني، المكتب 1، الدوحة، دولة قطر، هي المتحكّم في بياناتكم الشخصية."
            )}
          </p>
          <p style={pStyle}>
            {t(
              <>
                Contact: <a href="mailto:info@gotawakened.com" style={{ color: "var(--brand-forest)", fontWeight: "bold" }}>info@gotawakened.com</a> ·{" "}
                <a href="tel:+97477106177" dir="ltr" style={{ color: "var(--brand-forest)", fontWeight: "bold", direction: "ltr", unicodeBidi: "isolate", display: "inline-block" }}><bdi dir="ltr">+974 7710 6177</bdi></a> (Data Protection & General Inquiries).
              </>,
              <>
                للتواصل: <a href="mailto:info@gotawakened.com" style={{ color: "var(--brand-forest)", fontWeight: "bold" }}>info@gotawakened.com</a> ·{" "}
                <a href="tel:+97477106177" dir="ltr" style={{ color: "var(--brand-forest)", fontWeight: "bold", direction: "ltr", unicodeBidi: "isolate", display: "inline-block" }}><bdi dir="ltr">+974 7710 6177</bdi></a> (حماية البيانات والاستفسارات العامة).
              </>
            )}
          </p>
          <p style={pStyle}>
            {t(
              "This policy applies to our website gotawakened.com, our booking and assessment forms, our sessions, retreats and events, and our social media accounts. It follows Qatar’s Personal Data Privacy Protection Law (Law No. 13 of 2016). If you are not in Qatar, local rules that apply to you may add to your rights.",
              "تسري هذه السياسة على موقعنا gotawakened.com ونماذج الحجز والتقييم والجلسات الاستشارية ورحلات العافية والرفاهية والفعاليات وحساباتنا على وسائل التواصل الاجتماعي. وهي تتبع قانون حماية خصوصية البيانات الشخصية القطري (القانون رقم 13 لسنة 2016). وإذا كنتم خارج قطر، فقد تمنحكم القواعد المحلية المطبقة عليكم حقوقًا إضافية."
            )}
          </p>

          {/* A2 */}
          <h2 style={h2Style}>{t("A2. What We Collect", "أ2. ما الذي نجمعه")}</h2>
          <div style={{ overflowX: "auto", marginBottom: 20 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid rgba(35, 62, 49, 0.12)", borderRadius: 4 }}>
              <thead>
                <tr>
                  <th style={tableHeaderStyle}>{t("Category", "الفئة")}</th>
                  <th style={tableHeaderStyle}>{t("Examples", "أمثلة")}</th>
                  <th style={tableHeaderStyle}>{t("When We Collect It", "متى نجمعها")}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Contact details", "بيانات الاتصال")}</strong></td>
                  <td style={tableCellStyle}>{t("Name, preferred name, email, phone, language", "الاسم، الاسم المفضل، البريد الإلكتروني، الهاتف، اللغة")}</td>
                  <td style={tableCellStyle}>{t("Enquiries, bookings, forms", "الاستفسارات والحجوزات والنماذج")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Booking and account data", "بيانات الحجز والحساب")}</strong></td>
                  <td style={tableCellStyle}>{t("Discovery call, assessment and coaching session times, written QAR quotation or plan confirmation, and matched independent professional selection", "مواعيد المكالمة الاستكشافية والتقييم وجلسات التوجيه، وعرض السعر المكتوب أو تأكيد الخطة، والمختص المستقل المختار")}</td>
                  <td style={tableCellStyle}>{t("Booking", "عند الحجز")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Website enquiries & booking forms", "الاستفسارات ونماذج الحجز عبر الموقع")}</strong></td>
                  <td style={tableCellStyle}>{t("Contact/company details, service category, high-level non-clinical goals, and explicit consent flags only (public forms filter out sensitive health fields)", "بيانات الاتصال/الشركة، وفئة الخدمة، والأهداف العامة غير الطبية، وخيارات الموافقة فقط (لا تجمع النماذج العامة بيانات صحية حساسة)")}</td>
                  <td style={tableCellStyle}>{t("Enquiries & booking modal", "عند إرسال الاستفسار أو الحجز")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Assessment & coaching scoring answers (non-clinical)", "تقييم الاحتياجات ونظام النقاط للتوجيه (غير سريري)")}</strong></td>
                  <td style={tableCellStyle}>{t("Question-based coaching scores across wellbeing and lifestyle domains (lowest-scoring domains identify coaching priorities to match with suitable coaches, including health & wellness coaches — non-clinical only)", "إجابات استبيان بنظام نقاط عبر مجالات العافية ونمط الحياة (تحدد المجالات الأقل درجة أولويات المواءمة مع المدرب المناسب، بما في ذلك مدربي الصحة والعافية — غير سريري فقط)")}</td>
                  <td style={tableCellStyle}>{t("During scheduled 90-min Coaching Needs Assessment", "أثناء جلسة تقييم احتياجات التوجيه المجدولة")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Medical, therapy & clinical records (not collected)", "السجلات الطبية والعلاجية (غير مطلوبة ولا تُجمع)")}</strong></td>
                  <td style={tableCellStyle}>{t("Awakened's scoring assessment and coaching matching (including health & wellness coaching) are strictly coaching-only — no medical diagnoses, therapy, treatment records, medications, or Special Nature clinical data are requested or collected (Qatar Law No. 8 of 1991 & Law No. 13 of 2016 Art. 16 safeguard).", "يقتصر نظام النقاط والمواءمة (بما في ذلك مدربو الصحة والعافية) على التوجيه فقط — ولا تطلب أوايكند ولا تجمع تشخيصات طبية أو علاجاً نفسياً أو أدوية أو سجلات سريرية ذات طبيعة خاصة (القانون ٨ لسنة ١٩٩١ والمادة ١٦ من القانون ١٣ لسنة ٢٠١٦).")}</td>
                  <td style={tableCellStyle}>{t("Excluded — keep medical/clinical care solely with your licensed healthcare provider", "مستبعدة — تبقى الرعاية الطبية لدى طبيبكم المختص المرخّص فقط")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Session documentation", "توثيق الجلسات")}</strong></td>
                  <td style={tableCellStyle}>{t("Personal Coaching Action Plans, Confidential Coach Session Reports, client session confirmations, and separate restricted incident/safeguarding records where applicable (coaching sessions are not routinely recorded)", "خطط العمل الشخصية، وتقارير الجلسات السرية للمدرب، وتأكيدات العميل، وسجلات الحوادث أو السلامة المقيّدة عند الاقتضاء (لا تُسجَّل الجلسات بشكل روتيني)")}</td>
                  <td style={tableCellStyle}>{t("Sessions, per service agreement & consent", "أثناء الجلسات، وفق اتفاقية الخدمة والموافقة")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Payment records", "سجلات الدفع")}</strong></td>
                  <td style={tableCellStyle}>{t("Amount, date, reference, payment status. We never see or store your card number. Card payments are handled by our payment provider, SkipCash.", "المبلغ والتاريخ والمرجع وحالة الدفع. لا نرى رقم بطاقتكم ولا نخزّنه. تتم معالجة مدفوعات البطاقات عبر مزوّد الدفع لدينا، سكيب كاش (SkipCash).")}</td>
                  <td style={tableCellStyle}>{t("Payment", "عند الدفع")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Website data & analytics status", "بيانات الموقع وحالة التحليلات")}</strong></td>
                  <td style={tableCellStyle}>
                    {t(
                      "Essential hosting/routing logs and local browser storage for language and cookie-banner preferences. Google Analytics (GA4), Meta Pixel, and HubSpot CRM integrations are currently inactive in the live deployment. If optional tracking is configured in the future, scripts are coded to load only after explicit cookie consent and outside /book, /checkout, /payment, and /invoice routes, subject to pre-launch technical verification.",
                      "سجلات الاستضافة والتوجيه الأساسية وتخزين المتصفح المحلي لتفضيلات اللغة وإشعار الكوكيز. أما تكاملات Google Analytics وMeta Pixel وHubSpot CRM فليست مفعّلة حالياً في النشر الحي. وفي حال تفعيل أدوات قياس اختيارية مستقبلاً، فهي مهيّأة برمجياً للعمل فقط بعد موافقتكم الصريحة على الكوكيز وبعيداً عن صفحات الحجز والدفع والفواتير، مع إخضاع الحجب للتحقق الفني المسبق قبل التفعيل."
                    )}
                  </td>
                  <td style={tableCellStyle}>{t("During browsing (essential storage only currently active)", "أثناء التصفح (التخزين الأساسي فقط مفعّل حالياً)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Corporate workforce sizing & aggregated reporting", "مؤشرات حجم القوى العاملة وتقارير الشركات المجمّعة")}</strong></td>
                  <td style={tableCellStyle}>{t("Aggregated total, eligible, targeted, registered, unique participating, and completing headcounts, plus locations/departments (never employee-level health info for commercial sizing)", "الأعداد الإجمالية للموظفين وإجمالي المؤهلين والمستهدفين والمسجلين والمشاركين الفريدين والمتمّين والمواقع/الإدارات (دون طلب معلومات صحية فردية لتقدير النطاق التجاري)")}</td>
                  <td style={tableCellStyle}>{t("Corporate scoping & aggregated programme reporting", "عند تحديد نطاق الشركات وإعداد التقارير المجمّعة")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Messages", "المراسلات")}</strong></td>
                  <td style={tableCellStyle}>{t("Emails, WhatsApp and social media messages", "رسائل البريد الإلكتروني ورسائل واتساب ووسائل التواصل الاجتماعي")}</td>
                  <td style={tableCellStyle}>{t("When you contact us", "عند تواصلكم معنا")}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ ...pStyle, background: "rgba(35, 62, 49, 0.05)", padding: 12, borderRadius: 4, borderLeft: isAr ? "none" : "3px solid var(--brand-forest)", borderRight: isAr ? "3px solid var(--brand-forest)" : "none" }}>
            {t(
              "⚠️ Please do not submit sensitive medical, health, clinical, or diagnostic details through website enquiry, booking, contact, email, WhatsApp, or social-media forms. Website forms collect contact and coordination details only; relevant wellbeing context is discussed confidentially during your scheduled consultation or assessment once separate explicit consent is recorded.",
              "⚠️ يرجى عدم إرسال تفاصيل طبية أو صحية أو تشخيصية حساسة عبر نماذج الاستفسار أو الحجز أو التواصل على الموقع أو البريد الإلكتروني أو واتساب أو وسائل التواصل الاجتماعي. تجمع نماذج الموقع بيانات الاتصال والتنسيق فقط، وتُناقش أي اعتبارات صحية ذات صلة بشكل سري خلال جلستكم المجدولة بعد تسجيل موافقتكم الصريحة المنفصلة."
            )}
          </p>

          {/* A3 */}
          <h2 style={h2Style}>{t("A3. Why We Use Your Data", "أ3. لماذا نستخدم بياناتكم")}</h2>
          <div style={{ overflowX: "auto", marginBottom: 20 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid rgba(35, 62, 49, 0.12)", borderRadius: 4 }}>
              <thead>
                <tr>
                  <th style={tableHeaderStyle}>{t("Purpose", "الغرض")}</th>
                  <th style={tableHeaderStyle}>{t("Data", "البيانات")}</th>
                  <th style={tableHeaderStyle}>{t("Legal Basis", "الأساس")}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tableCellStyle}>{t("Answer enquiries and run the free 15-minute call", "الرد على الاستفسارات وإجراء المكالمة التعريفية المجانية (15 دقيقة)")}</td>
                  <td style={tableCellStyle}>{t("Contact, messages", "بيانات الاتصال والرسائل")}</td>
                  <td style={tableCellStyle}>{t("Your request; our legitimate interest", "طلبكم؛ ومصلحتنا المشروعة")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Deliver the needs assessment, match you with advisors and provide sessions", "تقديم جلسة تقييم الاحتياجات ومطابقتكم مع المستشارين وتقديم الجلسات")}</td>
                  <td style={tableCellStyle}>{t("Contact, assessment, session records", "بيانات الاتصال والتقييم وسجلات الجلسات")}</td>
                  <td style={tableCellStyle}>{t("Contract; your consent", "العقد؛ وموافقتكم")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Process payments and keep accounting records", "معالجة المدفوعات والاحتفاظ بالسجلات المحاسبية")}</td>
                  <td style={tableCellStyle}>{t("Payment records", "سجلات الدفع")}</td>
                  <td style={tableCellStyle}>{t("Contract; legal obligations", "العقد؛ والالتزامات القانونية")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Document sessions proportionately (Personal Coaching Action Plans, Coach Session Reports, and client confirmations)", "توثيق الجلسات بشكل متناسب (خطط العمل الشخصية وتقارير الجلسات وتأكيدات العميل)")}</td>
                  <td style={tableCellStyle}>{t("Client-facing action plans and internal session reports", "خطط العمل وتقارير الجلسات الداخلية")}</td>
                  <td style={tableCellStyle}>{t("Contract; legitimate interests in service continuity & quality", "العقد؛ ومصلحة مشروعة في استمرارية الخدمة وجودتها")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Exceptional session recording (only where genuinely necessary for a specific legitimate purpose)", "التسجيل الاستثنائي للجلسة (عند الضرورة الحقيقية لغرض مشروع محدد فقط)")}</td>
                  <td style={tableCellStyle}>{t("Audio/video recording (never routine; non-recorded session always offered)", "تسجيل صوتي/مرئي (ليس روتينياً؛ ويتوفر دائماً خيار غير مسجَّل)")}</td>
                  <td style={tableCellStyle}>{t("Your separate, explicit opt-in consent", "موافقتكم الصريحة المنفصلة والاختيارية")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Non-clinical coaching coordination and suitability matching", "تنسيق التوجيه غير السريري والمواءمة وفق الملاءمة")}</td>
                  <td style={tableCellStyle}>{t("Non-clinical goals, coaching preferences, and schedule compatibility (no Special Nature health records)", "الأهداف غير السريرية وتفضيلات التوجيه وملاءمة المواعيد (دون سجلات صحية ذات طبيعة خاصة)")}</td>
                  <td style={tableCellStyle}>
                    {t(
                      <>Contract and consent, within non-clinical boundaries (Law No. 8 of 1991 &amp; Law No. 13 of 2016)</>,
                      <>العقد والموافقة ضمن الحدود غير السريرية (القانون ٨ لسنة ١٩٩١ والقانون ١٣ لسنة ٢٠١٦)</>
                    )}
                  </td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Research and service improvement, without identifiers", "البحث وتحسين الخدمة، دون أي معرّفات")}</td>
                  <td style={tableCellStyle}>{t("De-identified assessment answers and high-level service insights (no coaching transcripts)", "إجابات التقييم ورؤى الخدمة العامة بعد إزالة هوية أصحابها (دون أي تفريغ نصي للجلسات)")}</td>
                  <td style={tableCellStyle}>{t("Your separate, optional consent (independent of coaching access)", "موافقتكم الاختيارية المنفصلة (مستقلة عن الحصول على الخدمة)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Marketing messages", "الرسائل التسويقية")}</td>
                  <td style={tableCellStyle}>{t("Contact details", "بيانات الاتصال")}</td>
                  <td style={tableCellStyle}>{t("Your separate, optional consent", "موافقتكم الاختيارية المنفصلة")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Security, preventing fraud, legal claims and obligations", "الأمن ومنع الاحتيال والمطالبات القانونية والالتزامات")}</td>
                  <td style={tableCellStyle}>{t("Various", "متنوعة")}</td>
                  <td style={tableCellStyle}>{t("Legal obligations; legitimate interests", "الالتزامات القانونية؛ والمصالح المشروعة")}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>
            {t(
              "We do not sell your data, coaching sessions are not routinely audio- or video-recorded, no automatic transcription is performed, and we never use session records for marketing or social media or share individual coaching notes or action plans with employers. Google Analytics, Meta Pixel, and HubSpot tracking integrations are currently inactive in the live deployment; if any optional tracking is configured in the future, it will operate only in accordance with explicit cookie consent requirements (and subject to technical verification of blocking outside permitted routes).",
              "لا نبيع بياناتكم، ولا تُسجَّل جلسات التوجيه صوتياً أو مرئياً بشكل روتيني، ولا يُجرى أي تفريغ نصي آلي، ولا نستخدم سجلات الجلسات إطلاقاً للتسويق أو وسائل التواصل الاجتماعي ولا نشارك ملاحظات التوجيه أو خطط العمل الفردية مع جهات العمل. كما أن أدوات القياس والتتبع الاختيارية (Google Analytics وMeta Pixel وHubSpot) غير مفعّلة حالياً في النشر الحي، وفي حال تفعيلها مستقبلاً فلن تعمل إلا وفق متطلبات الموافقة الصريحة وبعد التحقق الفني المسبق من آليات الحجب."
            )}
          </p>

          {/* A4 */}
          <h2 style={h2Style}>{t("A4. Session Documentation & Exceptional Recording Policy", "أ4. توثيق الجلسات وسياسة التسجيل الاستثنائي")}</h2>
          <p style={pStyle}>
            {t(
              "Coaching sessions are not routinely audio- or video-recorded, and ordinary coaching documentation is never a transcript. Instead, Awakened operates a proportionate three-tier documentation structure designed around client privacy and continuity: (1) a client-facing Personal Coaching Action Plan shared after each session (agreed objectives, key takeaways, actions, responsibilities, target dates, and next-session focus) with an opportunity to confirm receipt or raise feedback; (2) an internal Confidential Coach Session Report completed by the independent coach (client reference code, coach reference, date, duration, attendance, broad focus, agreed objectives, general progress notes, and next steps — avoiding unnecessary intimate details, subjective diagnoses, or verbatim transcripts); and (3) a separate, strictly restricted Incident, Complaint & Safeguarding Record held apart from ordinary coaching notes if a complaint, safety issue, conduct concern, or dispute arises. No report or action plan is represented as guaranteeing legal protection.",
              "لا تُسجَّل جلسات التوجيه صوتياً أو مرئياً بشكل روتيني، ولا يُعد توثيق الجلسات تفريغاً نصياً للحوار. وبدلاً من ذلك، تطبق أوايكند نظام توثيق متدرجاً من ثلاثة مستويات: (1) خطة عمل شخصية للعميل تُرسل بعد كل جلسة (الأهداف المتفق عليها، والملخصات الرئيسية، والإجراءات، والمسؤوليات، والمواعيد المستهدفة، والترتيبات القادمة) مع إمكانية تأكيد الاستلام وتقديم الملاحظات؛ (2) تقرير جلسة سري داخلي يُعدّه المستشار المستقل (رمز العميل، ومرجع المستشار، والتاريخ، والمدة، والحضور، والمحور العام، والأهداف، وملاحظات التقدم العامة، والخطوات التالية — مع تجنّب التفاصيل الشخصية غير الضرورية أو التشخيصات الذاتية أو التفريغ النصي)؛ و(3) سجل منفصل ومقيّد الوصول للحوادث والشكاوى والسلامة يُحفظ بعيداً عن ملاحظات التوجيه العادية عند نشوء شكوى أو مسألة سلامة أو سلوك مهني أو نزاع. ولا يُعد أي تقرير أو خطة عمل ضماناً للحماية القانونية."
            )}
          </p>
          <p style={pStyle}>
            {t(
              "Recording exceptions & distinct consents: Awakened clearly separates (a) service and general non-clinical data-processing consent, (b) optional research consent, (c) optional marketing consent, and (d) exceptional recording consent. Awakened does not request Special Nature health or clinical records (Law No. 13 of 2016 Art. 16). Where recording is ever genuinely necessary for a specific legitimate purpose, separate, purpose-specific, optional opt-in consent is requested beforehand explaining who may access it and when it will be deleted, with a non-recorded alternative always offered. Routine recording is never a condition of receiving coaching.",
              "الاستثناءات الخاصة بالتسجيل وفصل الموافقات: تفصل أوايكند بوضوح بين (أ) موافقة الخدمة ومعالجة البيانات العامة غير السريرية، و(ب) الموافقة الاختيارية للبحث، و(ج) الموافقة الاختيارية للتسويق، و(د) الموافقة الاستثنائية للتسجيل. ولا تطلب أوايكند سجلات طبية أو بيانات صحية ذات طبيعة خاصة (المادة ١٦ من القانون ١٣ لسنة ٢٠١٦). وفي الحالات النادرة التي تكون فيها الحاجة إلى التسجيل ضرورية لغرض مشروع محدد، تُطلب موافقة صريحة منفصلة واختيارية توضّح الغرض والوصول وتاريخ الحذف مع توفير بديل غير مسجَّل دائماً."
            )}
          </p>

          {/* A5 */}
          <h2 style={h2Style}>{t("A5. Non-Clinical Coaching Scope, Clinical Data Exclusion & Research", "أ5. نطاق التوجيه غير السريري واستبعاد السجلات الطبية والبحث")}</h2>
          <p style={pStyle}>
            {t(
              "Awakened uses a non-clinical, question-based coaching scoring assessment solely to identify your lowest-scoring priority domains and match you with an appropriate independent coach (including non-clinical health & wellness, lifestyle, career, leadership, or family coaches). Coaching only is provided — no medical treatment, clinical therapy, or psychological diagnosis is intended or delivered. We do not solicit, collect, store, or process Special Nature medical diagnoses, clinical records, or prescription histories through our website or scoring assessments; share medical considerations solely with a licensed healthcare professional (MoPH). We never share client information with employers, family members, or insurers.",
              "تستخدم أوايكند تقييماً غير سريري يعتمد على أسئلة بنظام نقاط لتحديد المجالات الأقل درجة لديكم ومطابقتكم مع المدرب المستقل الأنسب (بما في ذلك مدربي الصحة والعافية غير السريريين أو مدربي نمط الحياة والمهنة والقيادة والأسرة). ويُقدَّم التوجيه فقط دون قصد أو تقديم أي علاج طبي أو نفسي أو تشخيص سريري. ولا نطلب أو نجمع أو نخزّن تشخيصات طبية أو سجلات سريرية أو تاريخ أدوية عبر الموقع أو استبيان النقاط؛ وتبقى الاعتبارات الطبية لدى طبيبكم المرخّص فقط. ولا نشارك بياناتكم مع أصحاب العمل أو أفراد الأسرة أو شركات التأمين."
            )}
          </p>
          <p style={pStyle}>
            {t(
              "Research is separate, optional, and independent of consent to receive coaching. If you opt in, we may use de-identified information from your assessment and high-level service insights (never audio/video recordings or session transcripts) only after removing identifiers: name, contact details, coded email, voice and image, exact dates, places, employers, and any unique detail. Results are grouped so no one can be singled out, we will not try to re-identify anyone, and we never use session records for marketing or social media. Declining research participation has zero effect on your access to services. You can withdraw any time; we stop using your data from then on, though data already de-identified and combined into aggregate results cannot be traced back or removed.",
              "البحث اختياري ومنفصل ومستقل تماماً عن الموافقة على تلقي التوجيه. وإذا اخترتم المشاركة، فقد نستخدم معلومات من تقييمكم ورؤى خدمة عامة بعد إزالة الهوية بالكامل (دون أي تسجيلات صوتية أو مرئية أو نصوص جلسات) وبعد حذف الاسم وبيانات الاتصال والبريد المرمّز والتواريخ الدقيقة والأماكن وجهات العمل وأي تفصيل مميز. ولا نستخدم سجلات الجلسات إطلاقاً في التسويق أو وسائل التواصل الاجتماعي. ورفض المشاركة في البحث لا يؤثر نهائياً على حصولكم على الخدمة. ويمكنكم سحب موافقتكم في أي وقت لنتوقف عن استخدام بياناتكم مستقبلاً."
            )}
          </p>

          {/* A6 */}
          <h2 style={h2Style}>{t("A6. Coded Email Privacy Measure", "أ6. البريد الإلكتروني المرمّز كإجراء خصوصية")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Clients may be issued a coded email address hosted on Microsoft 365 as a practical confidentiality measure to keep session scheduling and neutral correspondence separate from your regular inbox, without sensitive health details in subject lines. A coded email address is a privacy safeguard — not complete anonymity — because Awakened maintains a restricted internal mapping between your code and identity solely for coordination, billing, and safeguarding (formal access-logging coverage remains subject to technical verification). For corporate programmes, employers receive aggregated participation and programme feedback only; individual coaching discussions, personal action plans, and confidential session notes are not disclosed to employers without an appropriate lawful basis and the individual’s explicit authorization.
              </>,
              <>
                قد يُخصَّص للعميل عنوان بريد إلكتروني مرمّز مستضاف على Microsoft 365 كإجراء عملي لتعزيز الخصوصية وفصل مراسلات الجدولة المحايدة عن بريدكم اليومي دون ذكر أي تفاصيل صحية في العناوين. ويُعد البريد المرمّز تدبيراً للخصوصية وليس إخفاءً كاملاً للهوية، حيث تحتفظ أوايكند بربط داخلي مقيّد بين الرمز وهويتكم لأغراض التنسيق والفوترة والسلامة فقط (ويخضع نطاق تسجيل الدخول الفني للتحقق التقني المستمر). وفي البرامج المؤسسية، تتلقى جهة العمل تقارير مشاركة وتقييمات إجمالية فقط؛ ولا تُكشف مناقشات التوجيه الفردي أو خطط العمل الشخصية أو ملاحظات الجلسات السرية لجهة العمل دون أساس قانوني مناسب وتفويض صريح من الفرد.
              </>
            )}
          </p>

          {/* A7 */}
          <h2 style={h2Style}>{t("A7. Who We Share Data With", "أ7. مع من نشارك البيانات")}</h2>
          <ul style={{ ...pStyle, paddingLeft: isAr ? 0 : 20, paddingRight: isAr ? 20 : 0 }}>
            <li style={{ marginBottom: 10 }}>
              <strong>{t("Within Awakened & Matched Professionals: ", "داخل أوايكند والمختصون المستقلون: ")}</strong>
              {t("Your matched independent coach/advisor receives only the information needed to deliver your coaching safely; authorised coordination staff manage matching, billing, and restricted safeguarding/complaint records separately.", "يتلقى المستشار المستقل المطابَق معكم المعلومات اللازمة لتقديم التوجيه بأمان فقط؛ ويدير فريق التنسيق المختص إجراءات المواءمة والفوترة وسجلات الشكاوى والسلامة المقيّدة بشكل منفصل.")}
            </li>
            <li style={{ marginBottom: 10 }}>
              <strong>{t("Retreat & Catering Partners: ", "شركاء الرحلات والضيافة: ")}</strong>
              {t("When you enquire about or confirm a curated retreat or partner meal-prep option, relevant booking or dietary details are shared with partner venues or catering providers only as needed to coordinate your requested arrangement.", "عند الاستفسار عن رحلة عافية أو خيار وجبات شريكة أو تأكيده، تُشارك بيانات الحجز أو التفضيلات الغذائية ذات الصلة مع الشركاء بالقدر اللازم لتنفيذ الترتيب المطلوب فقط.")}
            </li>
            <li style={{ marginBottom: 10 }}>
              <strong>{t("Service providers (processors): ", "مزوّدو الخدمات (معالجو البيانات): ")}</strong>
              {t(
                "Active configured providers: SkipCash (card payments; we never receive your card number), Awakened Admin on Vercel infrastructure (enquiry and booking routing), Resend (transactional invoices and enquiry confirmations), WhatsApp Business (where you initiate WhatsApp contact), and Microsoft 365 (operational business email and scheduled video meetings). Optional third-party tools referenced in code (HubSpot CRM, Google Analytics, and Meta Pixel) are not currently configured or active in the live deployment; if ever enabled, analytics and Pixel scripts load only with your explicit cookie consent and never on checkout, payment, or invoice pages.",
                "المزوّدون المفعّلون حالياً: سكيب كاش (SkipCash لمعالجة مدفوعات البطاقات دون استلام رقم بطاقتكم)؛ ونظام Awakened Admin على بنية Vercel (إدارة الاستفسارات والحجوزات)؛ وResend (رسائل التأكيد والفواتير)؛ وWhatsApp Business (عند تواصلكم عبر واتساب)؛ وMicrosoft 365 (البريد المؤسسي والاجتماعات المجدولة). أما التكاملات الاختيارية المهيّأة برمجياً (HubSpot وGoogle Analytics وMeta Pixel) فليست مفعّلة حالياً في النشر الحي، وفي حال تفعيلها مستقبلاً فلن تعمل أدوات القياس إلا بموافقتكم الصريحة على الكوكيز وبعيداً عن صفحات الدفع والفواتير."
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              <strong>{t("Legal and regulatory: ", "الجهات القانونية والرقابية: ")}</strong>
              {t("Lawyers, courts, and authorities where required by law.", "المحامون والمحاكم والجهات المختصة، حيث يقتضي القانون.")}
            </li>
            <li style={{ marginBottom: 10 }}>
              <strong>{t("Emergencies: ", "حالات الطوارئ: ")}</strong>
              {t("Where there is a serious risk to your life or someone else’s safety, including a child.", "عند وجود خطر جسيم على حياتكم أو على سلامة شخص آخر، بما في ذلك الأطفال.")}
            </li>
          </ul>

          {/* A8 */}
          <h2 style={h2Style}>{t("A8. Transfers Outside Qatar", "أ8. النقل خارج قطر")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Our active operational and technical service providers (including Microsoft 365, Vercel/Awakened Admin infrastructure, Resend, SkipCash, and WhatsApp Business) may process or store data outside the State of Qatar. Formal cross-border transfer assessments, data-processing addenda (DPAs), and applicable statutory safeguards under Qatar Law No. 13 of 2016 remain subject to ongoing technical verification and Qatar legal review. As noted in A2 and A3, optional third-party analytics/Pixel scripts are currently inactive in the live deployment and will not be enabled without prior consent controls and technical verification.
              </>,
              <>
                قد تعالج الجهات المزوّدة المفعّلة (مثل Microsoft 365 وبنية Vercel وResend وSkipCash وWhatsApp Business) البيانات أو تخزّنها خارج دولة قطر. وتخضع تقييمات النقل عبر الحدود واتفاقيات معالجة البيانات والضمانات النظامية وفق القانون رقم 13 لسنة 2016 للتحقق الفني والمراجعة القانونية المستمرة في قطر. وكما ورد في أ2 وأ3، فإن أدوات التحليل والتتبع الاختيارية غير مفعّلة حالياً في النشر الحي ولن تُفعَّل دون ضوابط موافقة وتحقق فني مسبق.
              </>
            )}
          </p>

          {/* A9 */}
          <h2 style={h2Style}>{t("A9. How Long We Keep Data", "أ9. مدة الاحتفاظ بالبيانات")}</h2>
          <p style={pStyle}>
            {t(
              "Retention periods are governed by Awakened’s internal Personal Data Retention & Secure Disposal framework and remain pending formal Qatar legal confirmation of exact statutory periods and engineering implementation of automated deletion schedules (currently managed via manual administrative review). We do not intend to keep personal data longer than necessary for the purpose collected or statutory requirements.",
              "تخضع مدد الاحتفاظ لإطار أوايكند الداخلي للاحتفاظ بالبيانات الشخصية والإتلاف الآمن، وتظل بانتظار التأكيد القانوني الرسمي في قطر للمدد النظامية الدقيقة واستكمال أتمتة جداول الحذف برمجياً (تُدار حالياً عبر المراجعة الإدارية اليدوية). ولا نحتفظ بالبيانات الشخصية مدة أطول مما يلزم لتحقيق الغرض أو المتطلبات النظامية."
            )}
          </p>
          <div style={{ overflowX: "auto", marginBottom: 20 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid rgba(35, 62, 49, 0.12)", borderRadius: 4 }}>
              <thead>
                <tr>
                  <th style={tableHeaderStyle}>{t("Record Category", "فئة السجل")}</th>
                  <th style={tableHeaderStyle}>{t("Retention Approach & Status", "سياسة الاحتفاظ والحالة")}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tableCellStyle}>{t("Unconverted enquiries", "الاستفسارات التي لم تتحول إلى عملاء")}</td>
                  <td style={tableCellStyle}>{t("Pending Qatar legal confirmation & automated purge schedule (manual periodic review when no longer needed)", "بانتظار التأكيد القانوني في قطر وجدولة الحذف الآلي (مراجعة يدوية دورية عند انتفاء الحاجة)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Client intake and consent records", "استمارات استلام العميل والموافقة")}</td>
                  <td style={tableCellStyle}>{t("Pending Qatar legal confirmation of exact retention period (held for service accountability & statutory review)", "بانتظار التأكيد القانوني في قطر للمدة الدقيقة (تُحفظ للتحقق من الموافقة والمتطلبات النظامية)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Personal Coaching Action Plans (client-facing)", "خطط العمل الشخصية للتوجيه (للعميل)")}</td>
                  <td style={tableCellStyle}>{t("Pending Qatar legal confirmation of exact retention period & disposal workflow", "بانتظار التأكيد القانوني في قطر للمدة الدقيقة وآلية الإتلاف")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Confidential Coach Session Reports (internal)", "تقارير جلسات التوجيه السرية (الداخلية)")}</td>
                  <td style={tableCellStyle}>{t("Pending Qatar legal confirmation of exact retention period (held separately from action plans & excluded from employers)", "بانتظار التأكيد القانوني في قطر للمدة الدقيقة (تُحفظ منفصلة عن خطط العمل وممنوعة عن جهات العمل)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Incident, complaint & safeguarding reports", "تقارير الحوادث والشكاوى وسلامة المستفيدين")}</td>
                  <td style={tableCellStyle}>{t("Restricted-access storage pending resolution and Qatar legal confirmation of statutory retention", "تُحفظ في نطاق وصول مقيّد لحين الإغلاق والتأكيد القانوني للمدة النظامية في قطر")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Payment and accounting records", "سجلات الدفع والمحاسبة")}</td>
                  <td style={tableCellStyle}>{t("Applicable Qatari commercial & tax statutory retention (Pending Qatar legal confirmation of exact statutory period)", "وفق المدد النظامية التجارية والضريبية المطبقة في قطر (بانتظار التأكيد القانوني للمدة الدقيقة)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Exceptional recordings (only where separately consented)", "التسجيلات الاستثنائية (عند الموافقة الصريحة المنفصلة فقط)")}</td>
                  <td style={tableCellStyle}>{t("Retained only per the specific written consent notice and manually deleted by the disclosed deletion date (routine sessions are never recorded)", "تُحفظ فقط وفق إشعار الموافقة المكتوب وتُحذف يدوياً في التاريخ المحدد (لا توجد تسجيلات روتينية)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Professional network credentials & verification records", "بيانات واعتمادات المختصين وسجلات التحقق في الشبكة المهنية")}</td>
                  <td style={tableCellStyle}>{t("Active network review schedule plus post-engagement period (Pending Qatar legal confirmation)", "جدول مراجعة دوري طوال العضوية بالإضافة إلى مدة ما بعد التعاقد (بانتظار التأكيد القانوني في قطر)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Corporate programme contracts & aggregate records", "عقود وتقارير البرامج المؤسسية المجمّعة")}</td>
                  <td style={tableCellStyle}>{t("Contractual SOW term & statutory retention (Pending Qatar legal confirmation; contains no individual coaching notes)", "طوال مدة العقد والالتزام النظامي (بانتظار التأكيد القانوني في قطر؛ دون أي ملاحظات فردية)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Retreat participant logistics & consent records", "سجلات وموافقات مشاركي الرحلات")}</td>
                  <td style={tableCellStyle}>{t("Contractual & legal retention (Pending Qatar legal confirmation & manual deletion of non-essential dietary notes after retreat close)", "المدة التعاقدية والقانونية (بانتظار التأكيد القانوني في قطر والحذف اليدوي للتفضيلات الغذائية غير الضرورية بعد انتهاء الرحلة)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Marketing contact & de-identified research summaries", "بيانات التسويق وملخصات البحث مجهولة الهوية")}</td>
                  <td style={tableCellStyle}>{t("Marketing kept until unsubscribe request is processed; de-identified aggregate summaries cannot identify any individual", "بيانات التسويق حتى معالجة طلب إلغاء الاشتراك؛ وتُحفظ الملخصات مجهولة الهوية لعدم إمكانية ربطها بأي فرد")}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* A10 */}
          <h2 style={h2Style}>{t("A10. Technical & Organisational Safeguards", "أ10. الضوابط الأمنية والتنظيمية")}</h2>
          <p style={pStyle}>
            {t(
              "Website connections use HTTPS/TLS transport security, card numbers are handled exclusively by SkipCash (never seen or stored by Awakened), administrative status changes write internal audit entries, and analytics/advertising scripts do not load without consent or on checkout, payment, or invoice pages. Automated retention purging, full view-access logging, formal data-processor addenda (DPAs), and breach-notification workflows remain pending technical verification and Qatar legal review.",
              "تُحمى اتصالات الموقع ببروتوكول HTTPS/TLS، وتُعالج أرقام البطاقات حصرياً عبر SkipCash دون أن تطلع عليها أوايكند أو تحفظها، وتُسجَّل تعديلات الحالات الإدارية في سجل تدقيق داخلي، ولا تُحمَّل أدوات التحليل أو الإعلانات دون موافقة أو في صفحات الدفع والفواتير. وتبقى أتمتة الحذف الدوري، وتغطية سجلات الاطلاع الكاملة، واتفاقيات معالجي البيانات، وإجراءات الإخطار بالخرق قيد التحقق الفني والمراجعة القانونية في قطر."
            )}
          </p>

          {/* A11 */}
          <h2 style={h2Style}>{t("A11. Your Rights", "أ11. حقوقكم")}</h2>
          <p style={pStyle}>
            {t(
              <>
                You may ask to access, correct, or delete your personal data, restrict or object to certain processing, and withdraw consent at any time where applicable. We reply within 30 days. Declining or withdrawing any optional recording, research, or marketing request never affects your access to coaching (non-recorded sessions remain the standard default). Because Awakened operates strictly outside clinical care and does not collect Special Nature medical records, any clinical needs fall outside Awakened's scope. To exercise rights or raise a privacy or safeguarding complaint, contact <a href="mailto:info@gotawakened.com" style={{ color: "var(--brand-forest)", fontWeight: "bold" }}>info@gotawakened.com</a>. You may also lodge a complaint with the National Cyber Governance and Assurance Affairs (NCGAA) / National Cyber Security Agency in Qatar.
              </>,
              <>
                يحق لكم طلب الاطلاع على بياناتكم وتصحيحها أو حذفها، وتقييد بعض الاستخدامات أو الاعتراض عليها، وسحب الموافقة في أي وقت متى كان ذلك منطبقاً. نرد خلال 30 يوماً. ولا يؤثر رفض أي تسجيل اختياري أو بحث أو تسويق أو سحبه على استمرار جلسات التوجيه (فعدم التسجيل هو الأصل المعتمد). ونظراً لعمل أوايكند خارج النطاق السريري وعدم جمعها سجلات صحية ذات طبيعة خاصة، تظل أي احتياجات طبية خارج نطاق خدمات أوايكند. لممارسة حقوقكم أو تقديم شكوى تتعلق بالخصوصية أو السلامة، تواصلوا عبر: <a href="mailto:info@gotawakened.com" style={{ color: "var(--brand-forest)", fontWeight: "bold" }}>info@gotawakened.com</a>. كما يحق لكم التقدم بشكوى لدى الوكالة الوطنية للأمن السيبراني / الجهة المختصة بحماية البيانات في دولة قطر.
              </>
            )}
          </p>

          {/* A12 */}
          <h2 style={h2Style}>{t("A12. Cookies, Children, and Changes", "أ12. ملفات تعريف الارتباط والأطفال والتعديلات")}</h2>
          <p style={pStyle}>
            {t(
              "Our website currently uses only essential browser storage for site functionality and recording your cookie-banner choice. Optional analytics and advertising measurement integrations (Google Analytics and Meta Pixel) are currently inactive in the live deployment; if configured in the future, they will operate only where permitted by explicit cookie consent and verified technical controls. You can accept or decline optional cookies in the cookie banner. Our services are for people aged 18 and over; we do not knowingly collect data from children. We will publish policy updates here and, where required, request renewed consent.",
              "يستخدم موقعنا حالياً التخزين الأساسي للمتصفح لوظائف التشغيل وحفظ اختياركم في إشعار الكوكيز فقط. وتُعد تكاملات التحليلات وقياس الإعلانات الاختيارية (Google Analytics وMeta Pixel) غير مفعّلة حالياً في النشر الحي، وفي حال تفعيلها مستقبلاً فلن تعمل إلا وفق الموافقة الصريحة والضوابط الفنية المتحقَّق منها. يمكنكم قبول الكوكيز الاختيارية أو رفضها في شريط الموافقة. خدماتنا مخصصة لمن بلغ 18 عاماً فأكثر، ولا نجمع عن قصد بيانات من الأطفال."
            )}
          </p>
        </div>
      </section>
    </>
  );
}
