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
                  <td style={tableCellStyle}>{t("Call and session times, package, advisor", "مواعيد المكالمات والجلسات، الباقة، المستشار")}</td>
                  <td style={tableCellStyle}>{t("Booking", "عند الحجز")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Assessment answers", "إجابات التقييم")}</strong></td>
                  <td style={tableCellStyle}>{t("Priorities, goals, preferences, wellbeing scales", "الأولويات، الأهداف، التفضيلات، مقاييس العافية")}</td>
                  <td style={tableCellStyle}>{t("Needs assessment", "جلسة تقييم الاحتياجات")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}><strong>{t("Health information (special nature)", "المعلومات الصحية (بيانات ذات طبيعة خاصة)")}</strong></td>
                  <td style={tableCellStyle}>{t("Health conditions, treatments, medications you choose to share", "الحالات الصحية والعلاجات والأدوية التي تختارون مشاركتها")}</td>
                  <td style={tableCellStyle}>{t("Assessment and sessions, only with your explicit consent", "التقييم والجلسات، وبموافقتكم الصريحة فقط")}</td>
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
                  <td style={tableCellStyle}><strong>{t("Website data", "بيانات الموقع")}</strong></td>
                  <td style={tableCellStyle}>
                    {t(
                      "Device, pages visited, cookies (with Google Analytics and Meta Pixel only if you accept analytics and marketing cookies)",
                      "الجهاز، الصفحات التي تمت زيارتها، ملفات تعريف الارتباط (عبر أدوات التحليلات فقط في حال قبول ملفات الارتباط غير الأساسية)"
                    )}
                  </td>
                  <td style={tableCellStyle}>{t("During browsing", "أثناء التصفح")}</td>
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
              "⚠️ Please do not send health details in emails, social media messages, or comments. Share them only in the secure assessment form, after you have read and accepted the consent.",
              "⚠️ يرجى عدم إرسال تفاصيل صحية عبر البريد الإلكتروني أو رسائل وسائل التواصل أو التعليقات. شاركوها فقط في نموذج التقييم الآمن، بعد قراءة الموافقة وقبولها."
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
                  <td style={tableCellStyle}>{t("Process health information so your advisor can coach you safely", "معالجة المعلومات الصحية ليتمكن مستشاركم من تدريبكم بأمان")}</td>
                  <td style={tableCellStyle}>{t("Health information", "المعلومات الصحية")}</td>
                  <td style={tableCellStyle}>
                    {t(
                      <>Your explicit consent, in compliance with Law No. 13 of 2016</>,
                      <>موافقتكم الصريحة، التزاماً بأحكام القانون رقم 13 لسنة 2016</>
                    )}
                  </td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Research and service improvement, without identifiers", "البحث وتحسين الخدمة، دون أي معرّفات")}</td>
                  <td style={tableCellStyle}>{t("De-identified assessment answers and notes or transcripts", "إجابات التقييم والملاحظات أو النصوص المفرّغة بعد إزالة هوية أصحابها")}</td>
                  <td style={tableCellStyle}>{t("Your optional, separate consent", "موافقتكم الاختيارية المنفصلة")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Marketing messages", "الرسائل التسويقية")}</td>
                  <td style={tableCellStyle}>{t("Contact", "بيانات الاتصال")}</td>
                  <td style={tableCellStyle}>{t("Your optional, separate consent", "موافقتكم الاختيارية المنفصلة")}</td>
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
              "We do not sell your data, coaching sessions are not routinely recorded, and we never use session records for marketing or social media. Analytics tools run only if you accept non-essential cookies, and never on assessment, consent, or booking-confirmation pages.",
              "لا نبيع بياناتكم، ولا تُسجَّل جلسات التوجيه بشكل روتيني، ولا نستخدم سجلات الجلسات إطلاقاً في التسويق أو وسائل التواصل الاجتماعي. ولا تعمل أدوات التحليلات إلا إذا قبلتم ملفات تعريف الارتباط غير الأساسية، ولا تعمل أبدًا في صفحات التقييم أو الموافقة أو تأكيد الحجز."
            )}
          </p>

          {/* A4 */}
          <h2 style={h2Style}>{t("A4. Session Documentation & Exceptional Recording Policy", "أ4. توثيق الجلسات وسياسة التسجيل الاستثنائي")}</h2>
          <p style={pStyle}>
            {t(
              "Coaching sessions are not routinely recorded. Instead, Awakened operates a proportionate three-tier documentation structure designed around client privacy and continuity: (1) a client-facing Personal Coaching Action Plan shared after each session (agreed objectives, key takeaways, actions, responsibilities, target dates, and next-session focus) with an opportunity to confirm receipt or raise feedback; (2) an internal Confidential Coach Session Report completed by the independent coach (client reference code, coach reference, date, duration, attendance, broad focus, agreed objectives, general progress notes, and next steps — avoiding unnecessary personal details, subjective diagnoses, or verbatim transcripts); and (3) a separate, strictly restricted Incident, Complaint & Safeguarding Record held apart from ordinary coaching notes if a complaint, safety issue, conduct concern, or dispute arises. No report or action plan is represented as guaranteeing legal protection.",
              "لا تُسجَّل جلسات التوجيه بشكل روتيني. وبدلاً من ذلك، تطبق أوايكند نظام توثيق متدرجاً ومتناسباً يوازن بين خصوصية العميل واستمرارية الخدمة: (1) خطة عمل شخصية للعميل تُرسل بعد كل جلسة (الأهداف المتفق عليها، والملخصات الرئيسية، والإجراءات، والمسؤوليات، والمواعيد المستهدفة، والترتيبات القادمة) مع إمكانية تأكيد الاستلام وتقديم الملاحظات؛ (2) تقرير جلسة سري داخلي يُعدّه المستشار المستقل (رمز العميل، ومرجع المستشار، والتاريخ، والمدة، والحضور، والمحور العام، والأهداف، وملاحظات التقدم العامة، والخطوات التالية — مع تجنّب التفاصيل الشخصية غير الضرورية أو التشخيصات الذاتية أو النصوص الحرفية)؛ و(3) سجل منفصل ومقيّد الوصول للحوادث والشكاوى والسلامة يُحفظ بعيداً عن ملاحظات التوجيه العادية عند نشوء شكوى أو مسألة سلامة أو سلوك مهني أو نزاع. ولا يُعد أي تقرير أو خطة عمل ضماناً للحماية القانونية."
            )}
          </p>
          <p style={pStyle}>
            {t(
              "Recording exceptions: Where recording is genuinely necessary for a specific legitimate purpose, Awakened obtains separate, explicit opt-in consent beforehand, explaining the purpose, who may access the recording, and retention/deletion arrangements, while always offering a non-recorded alternative. Routine recording is never a condition of receiving coaching.",
              "الاستثناءات الخاصة بالتسجيل: في الحالات النادرة التي تكون فيها الحاجة إلى التسجيل ضرورية لغرض مشروع محدد، تطلب أوايكند موافقة صريحة منفصلة ومسبقة توضّح الغرض والجهات المصرح لها بالوصول وإجراءات الحفظ والحذف، مع توفير بديل غير مسجَّل دائماً. ولا يُشترط التسجيل الروتيني إطلاقاً للحصول على خدمات التوجيه."
            )}
          </p>

          {/* A5 */}
          <h2 style={h2Style}>{t("A5. Health Information and Research", "أ5. المعلومات الصحية والبحث")}</h2>
          <p style={pStyle}>
            {t(
              "Health information is highly sensitive. You decide what to share, and you may skip any question. We use it only to coach you safely and to match you with an appropriate advisor. We do not share it with employers, family members, or insurers, and we contact your healthcare providers only if you ask us in writing.",
              "المعلومات الصحية شديدة الحساسية. أنتم من يقرر ما تشاركونه، ويمكنكم تخطي أي سؤال. لا نستخدمها إلا لتدريبكم بأمان ولمطابقتكم مع المستشار المناسب. ولا نشاركها مع أصحاب العمل أو أفراد الأسرة أو شركات التأمين، ولا نتواصل مع مقدمي الرعاية الصحية لديكم إلا إذا طلبتم ذلك كتابةً."
            )}
          </p>
          <p style={pStyle}>
            {t(
              "Research is optional. If you agree, we may use information from your assessment and from session notes or transcripts, including health conditions and treatments you shared, only after removing identifiers: name, contact details, coded email, voice and image (audio and video are never used), exact dates, places, employers, and any unique detail. Results are grouped so no one can be singled out, we will not try to re-identify anyone, and publications contain summaries or statistics only. Saying no has no effect on your service. You can withdraw any time; we stop using your data from then on, but data already de-identified and combined into results cannot be traced back and so cannot be removed from them.",
              "البحث اختياري. إذا وافقتم، فقد نستخدم معلومات من تقييمكم ومن ملاحظات الجلسات أو نصوصها المفرّغة، بما في ذلك الحالات الصحية والعلاجات التي شاركتموها، وذلك فقط بعد إزالة المعرّفات: الاسم وبيانات الاتصال والبريد الإلكتروني المرمّز والصوت والصورة (لا يُستخدم الصوت ولا الفيديو أبدًا) والتواريخ الدقيقة والأماكن وجهات العمل وأي تفصيل فريد. تُجمَّع النتائج بحيث لا يمكن تمييز أي شخص، ولن نحاول إعادة تحديد هوية أحد، ولا تتضمن المنشورات إلا ملخصات أو إحصاءات. رفضكم لا يؤثر في خدمتكم. ويمكنكم سحب موافقتكم في أي وقت؛ فنتوقف عن استخدام بياناتكم من ذلك الحين، غير أن البيانات التي أُزيلت هويتها وجُمعت في نتائج لا يمكن تتبعها إليكم، ولذلك لا يمكن إزالتها منها."
            )}
          </p>

          {/* A6 */}
          <h2 style={h2Style}>{t("A6. Coded Email Privacy Measure", "أ6. البريد الإلكتروني المرمّز كإجراء خصوصية")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Clients may be issued a coded email address hosted on Microsoft 365 as a practical confidentiality measure to keep session scheduling and neutral correspondence separate from your regular inbox, without sensitive health details in subject lines. A coded email address is a privacy safeguard — not complete anonymity — because Awakened maintains a restricted, access-logged mapping between your code and identity solely for coordination, billing, and safeguarding. For corporate programmes, employers receive aggregated participation and programme feedback only; individual coaching discussions, personal action plans, and confidential session notes are not disclosed to employers without an appropriate lawful basis and the individual’s explicit authorization.
              </>,
              <>
                قد يُخصَّص للعميل عنوان بريد إلكتروني مرمّز مستضاف على Microsoft 365 كإجراء عملي لتعزيز الخصوصية وفصل مراسلات الجدولة المحايدة عن بريدكم اليومي دون ذكر أي تفاصيل صحية في العناوين. ويُعد البريد المرمّز تدبيراً للخصوصية وليس إخفاءً كاملاً للهوية، حيث تحتفظ أوايكند بربط مقيّد ومُسجَّل الدخول بين الرمز وهويتكم لأغراض التنسيق والفوترة والسلامة فقط. وفي البرامج المؤسسية، تتلقى جهة العمل تقارير مشاركة وتقييمات إجمالية فقط؛ ولا تُكشف مناقشات التوجيه الفردي أو خطط العمل الشخصية أو ملاحظات الجلسات السرية لجهة العمل دون أساس قانوني مناسب وتفويض صريح من الفرد.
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
                "SkipCash (card payments; we never receive your card number); Microsoft (Microsoft Teams / video meetings and Microsoft 365 for email and structured files); and Google (Google Analytics) and Meta (Meta Pixel) only if you accept non-essential cookies. Providers process data on our instructions under written agreements.",
                "سكيب كاش (SkipCash لمعالجة مدفوعات البطاقات دون استلام رقم بطاقتكم)؛ ومايكروسوفت (Microsoft Teams للاجتماعات وMicrosoft 365 للبريد والملفات)؛ وأدوات التحليلات فقط في حال موافقتكم على ملفات تعريف الارتباط. يعالج المزوّدون البيانات بتعليماتنا وبموجب اتفاقيات مكتوبة."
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
                Microsoft, Google, and Meta may store or process data outside Qatar. We transfer data only where there is a documented basis and safeguards that protect it to a comparable standard. We keep personal data away from analytics and advertising tools: they are not loaded on assessment, consent, or booking-confirmation pages, and run only after you accept cookies.
              </>,
              <>
                قد تخزّن مايكروسوفت وجوجل وميتا البيانات أو تعالجها خارج قطر. ولا ننقل البيانات إلا حيث يوجد أساس موثّق وضمانات تحميها بمستوى مماثل. ونُبقي البيانات الشخصية بعيدًا عن أدوات التحليلات والإعلانات: فلا تُحمَّل في صفحات التقييم أو الموافقة أو تأكيد الحجز، ولا تعمل إلا بعد قبولكم ملفات تعريف الارتباط.
              </>
            )}
          </p>

          {/* A9 */}
          <h2 style={h2Style}>{t("A9. How Long We Keep Data", "أ9. مدة الاحتفاظ بالبيانات")}</h2>
          <p style={pStyle}>
            {t(
              "The operational retention schedules below are working periods applied by Awakened and remain subject to final confirmation under applicable Qatari law.",
              "الجداول الزمنية أدناه هي مدد تشغيلية معتمدة لدى أوايكند وتخضع للتأكيد النهائي وفق القوانين القطرية المطبقة."
            )}
          </p>
          <div style={{ overflowX: "auto", marginBottom: 20 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid rgba(35, 62, 49, 0.12)", borderRadius: 4 }}>
              <thead>
                <tr>
                  <th style={tableHeaderStyle}>{t("Data", "البيانات")}</th>
                  <th style={tableHeaderStyle}>{t("Retention", "مدة الاحتفاظ")}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tableCellStyle}>{t("Enquiries that don’t become clients", "الاستفسارات التي لا تتحول إلى عملاء")}</td>
                  <td style={tableCellStyle}>{t("Up to 12 months", "حتى 12 شهراً")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Personal Coaching Action Plans & Coach Session Reports", "خطط العمل الشخصية وتقارير الجلسات")}</td>
                  <td style={tableCellStyle}>{t("Retained for continuity during engagement and operational review period (subject to legal confirmation)", "تُحفظ لاستمرارية الخدمة وفترة المراجعة التشغيلية (رهن التأكيد القانوني)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Restricted incident, complaint & safeguarding records", "سجلات الحوادث والشكاوى والسلامة المقيّدة")}</td>
                  <td style={tableCellStyle}>{t("Stored separately under restricted access for resolution and legal limitation periods", "تُحفظ بشكل منفصل ومقيّد الوصول حتى تمام المعالجة وطوال المدد النظامية")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Exceptional recordings (only where separately consented)", "التسجيلات الاستثنائية (عند الموافقة المنفصلة فقط)")}</td>
                  <td style={tableCellStyle}>{t("Per the specific written consent notice, then deleted (never retained routinely)", "وفق إشعار الموافقة المحدد ثم تُحذف (ولا تُحتفظ بشكل روتيني)")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Payment and accounting records", "سجلات الدفع والمحاسبة")}</td>
                  <td style={tableCellStyle}>{t("As required by law", "وفق ما يقتضيه القانون")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("Marketing contact", "بيانات الاتصال التسويقية")}</td>
                  <td style={tableCellStyle}>{t("Until you unsubscribe", "حتى إلغاء اشتراككم")}</td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>{t("De-identified research data", "بيانات البحث بعد إزالة الهوية")}</td>
                  <td style={tableCellStyle}>{t("Kept, as it cannot identify you", "تُحفظ، إذ لا يمكنها تحديد هويتكم")}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* A10 */}
          <h2 style={h2Style}>{t("A10. Security", "أ10. الأمن")}</h2>
          <p style={pStyle}>
            {t(
              "We use encryption, access controls with multi-factor login, activity logging, staff confidentiality undertakings, and regular reviews. We carry out data protection impact assessments for high-risk processing. If a breach is likely to cause serious damage, we will notify the authority and the people affected as the law requires.",
              "نستخدم التشفير وضوابط الوصول مع تسجيل الدخول متعدد العوامل وتسجيل الأنشطة وتعهدات السرية للموظفين ومراجعات دورية. ونجري تقييمات لأثر حماية البيانات للمعالجة عالية المخاطر. وإذا كان من المرجح أن يتسبب اختراق في ضرر جسيم، فسنُخطر الجهة المختصة والأشخاص المتضررين وفق ما يقتضيه القانون."
            )}
          </p>

          {/* A11 */}
          <h2 style={h2Style}>{t("A11. Your Rights", "أ11. حقوقكم")}</h2>
          <p style={pStyle}>
            {t(
              <>
                You may ask to access, correct, or delete your personal data, restrict or object to certain processing, and withdraw consent at any time where applicable. We reply within 30 days. Declining or withdrawing any optional recording request never affects your access to coaching (non-recorded sessions remain the standard default). If you withdraw consent for health-related information needed for safe matching, we will discuss non-health-based coaching options or respectful closure. To exercise rights or raise a privacy or safeguarding complaint, contact <a href="mailto:info@gotawakened.com" style={{ color: "var(--brand-forest)", fontWeight: "bold" }}>info@gotawakened.com</a>. You may also lodge a complaint with the National Cyber Governance and Assurance Affairs (NCGAA) / National Cyber Security Agency in Qatar.
              </>,
              <>
                يحق لكم طلب الاطلاع على بياناتكم وتصحيحها أو حذفها، وتقييد بعض الاستخدامات أو الاعتراض عليها، وسحب الموافقة في أي وقت متى كان ذلك منطبقاً. نرد خلال 30 يوماً. ولا يؤثر رفض أي تسجيل اختياري أو سحبه على استمرار جلسات التوجيه (فعدم التسجيل هو الأصل المعتمد). وإذا سحبتم موافقة معالجة المعلومات الصحية اللازمة للمواءمة الآمنة، نناقش معكم البدائل غير الصحية أو إنهاء الخدمة بشكل منظم. لممارسة حقوقكم أو تقديم شكوى تتعلق بالخصوصية أو السلامة، تواصلوا عبر: <a href="mailto:info@gotawakened.com" style={{ color: "var(--brand-forest)", fontWeight: "bold" }}>info@gotawakened.com</a>. كما يحق لكم التقدم بشكوى لدى الوكالة الوطنية للأمن السيبراني / الجهة المختصة بحماية البيانات في دولة قطر.
              </>
            )}
          </p>

          {/* A12 */}
          <h2 style={h2Style}>{t("A12. Cookies, Children, and Changes", "أ12. ملفات تعريف الارتباط والأطفال والتعديلات")}</h2>
          <p style={pStyle}>
            {t(
              "Our website uses cookies for essential functions and, only if you accept them, analytics and advertising measurement. You can accept or refuse non-essential cookies in the cookie banner. Our services are for people aged 18 and over; we do not knowingly collect data from children. We will publish changes here and, if they are significant, ask for your consent again.",
              "يستخدم موقعنا ملفات تعريف الارتباط للوظائف الأساسية، ولأدوات التحليلات وقياس الإعلانات فقط إذا قبلتموها. يمكنكم قبول ملفات تعريف الارتباط غير الأساسية أو رفضها في شريط الموافقة. خدماتنا مخصصة لمن بلغ 18 عامًا فأكثر، ولا نجمع عن قصد بيانات من الأطفال. سننشر أي تعديلات هنا، وإذا كانت جوهرية فسنطلب موافقتكم من جديد."
            )}
          </p>
        </div>
      </section>
    </>
  );
}
