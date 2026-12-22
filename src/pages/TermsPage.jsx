import { useLanguage } from "../i18n/LanguageContext";
import { Seo } from "../components/Seo";

export function TermsPage() {
  const { t, isAr } = useLanguage();

  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";

  const h2Style = {
    fontFamily: fontHead,
    fontStyle: isAr ? "normal" : "italic",
    fontSize: "1.35rem",
    color: "var(--brand-forest)",
    marginTop: 36,
    marginBottom: 12,
  };

  const pStyle = {
    fontFamily: fontBody,
    fontSize: isAr ? "1.02rem" : "1rem",
    color: "#2E4A32",
    lineHeight: isAr ? 2 : 1.78,
    marginBottom: 16,
  };

  const liStyle = {
    fontFamily: fontBody,
    fontSize: isAr ? "1.02rem" : "1rem",
    color: "#2E4A32",
    lineHeight: isAr ? 2 : 1.78,
    marginBottom: 10,
  };

  return (
    <>
      <Seo
        path="/terms"
        title="Terms of Service"
        titleAr="شروط الخدمة"
        description="Terms of service governing corporate wellbeing advisory, individual coaching coordination, curated retreats, QAR pricing, and payments for Awakened for Consultations and Reservations."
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
            {t("Terms of Service", "شروط الخدمة")}
          </h1>
          <p style={{ ...pStyle, fontSize: "0.82rem", color: "#7A5C1E", marginBottom: 32 }}>
            {t(
              "Effective date: 18 November 2026 · Version 1.0 (First Published Version)",
              "تاريخ السريان: 18 نوفمبر 2026 · الإصدار 1.0 (النسخة الأولى المنشورة)"
            )}
          </p>

          {/* 1 */}
          <h2 style={h2Style}>{t("1. Who Provides & Coordinates the Services", "١. الجهة المنسّقة والمقدِّمة للخدمات")}</h2>
          <p style={pStyle}>
            {t(
              "Awakened for Consultations and Reservations W.L.L., Commercial Registration No. 241070, Doha, Qatar operates under its registered business consultancy and reservation activities (activity codes 702090 and 799019) as a non-clinical advisory, coaching matching, and experience reservation/coordination company. Awakened is not a medical or psychological clinic, employment/recruitment agency (7810), educational institution (8550), or packaged tour operator (7912). Coaching sessions and specialist partner services are delivered by vetted independent professionals or partner providers coordinated through Awakened under clear scope and service agreements.",
              "تعمل شركة أوايكند للاستشارات والحجوزات ذ.م.م (سجل تجاري رقم 241070، الدوحة، قطر) ضمن أنشطتها المسجلة للاستشارات الإدارية وخدمات الحجز (رمزا النشاط 702090 و799019) كشركة استشارات غير سريرية ومواءمة للتوجيه وحجز وتنسيق التجارب. وليست أوايكند عيادة طبية أو نفسية، ولا مكتب توظيف/تسييب (7810)، ولا مؤسسة تعليمية (8550)، ولا منظم باقات سياحية (7912). وتُقدَّم جلسات التوجيه وخدمات الشركاء من قِبَل مختصين مستقلين معتمدين أو مزوّدين شركاء يتم التنسيق معهم عبر أوايكند وفق اتفاقيات واضحة."
            )}
          </p>

          {/* 2 */}
          <h2 style={h2Style}>{t("2. What We Provide — Non-Medical Disclaimer", "٢. ما نقدّمه — إخلاء مسؤولية غير طبي")}</h2>
          <p style={pStyle}>
            {t(
              "Non-clinical coaching, question-based coaching needs assessments, wellbeing advisory (including matching with health & wellness, lifestyle, career, leadership, or family coaches), individual and group retreats, and corporate programmes aimed at personal development, leadership resilience, and lifestyle habits. Every assessment and coaching engagement is strictly coaching only — no therapy, counselling, medical diagnosis, or clinical treatment is intended or provided, and we do not solicit or collect Special Nature clinical or prescription records. Please keep seeing your licensed healthcare practitioner and do not stop or change medical treatment because of an assessment or session. In an emergency, please call 999 or your local emergency number.",
              "توجيه غير سريري، وتقييم احتياجات للتوجيه يعتمد على نظام نقاط لتحديد الأولويات، واستشارات عافية (بما في ذلك المواءمة مع مدربي الصحة والعافية ونمط الحياة والمهنة والقيادة والأسرة)، ورحلات عافية، وبرامج مؤسسية للتطوير الشخصي وتعزيز العادات الصحية ونمط الحياة. ويقتصر التقييم والتوجيه حصراً على التوجيه (Coaching) فقط دون قصد أو تقديم أي علاج نفسي أو طبي أو تشخيص سريري، كما لا نطلب ولا نجمع بيانات طبية أو صحية ذات طبيعة خاصة. يرجى مواصلة استشارة طبيبكم المختص المرخّص وعدم إيقاف العلاج الطبي أو تغييره، وفي حالات الطوارئ اتصلوا على 999."
            )}
          </p>

          {/* 3 */}
          <h2 style={h2Style}>{t("3. Eligibility", "٣. الأهلية")}</h2>
          <p style={pStyle}>
            {t(
              "You must be 18 years of age or older to purchase or use our individual services. Corporate services may be contracted by authorized legal representatives on behalf of incorporated entities, government bodies, or institutions.",
              "يجب أن يبلغ عمركم 18 عامًا أو أكثر للاستفادة من خدماتنا الفردية أو شرائها. ويجوز التعاقد على الخدمات المؤسسية من قبل المفوضين قانوناً نيابة عن الشركات المسجلة أو الهيئات الحكومية أو المؤسسات."
            )}
          </p>

          {/* 4 */}
          <h2 style={h2Style}>{t("4. How It Works (Individual Coaching & Professional Matching)", "٤. كيف تعمل الخدمة (التوجيه الفردي والمواءمة المهنية)")}</h2>
          <p style={pStyle}>
            {t(
              "Guided by our unified five-step methodology (Assess, Match, Propose, Coordinate & Execute, Review & Follow Up), individual coaching follows four simple client steps: (1) a complimentary 15-minute discovery call (informational only); (2) a paid 90-minute non-clinical Coaching Needs Assessment (QAR 1,250) using a structured, question-based scoring model where lowest-scoring life and wellbeing domains highlight coaching priorities strictly for non-clinical matching (no therapy, diagnosis, or medical treatment); (3) personalised professional matching where Awakened provides up to three suitable independent professional recommendations (which may include qualified non-clinical health and wellness coaches as well as career, leadership, personal-growth, or family coaches) based on your assessment scores, verified identity/credentials/references, experience, expertise and individual requirements—never price or commission alone (with your right to accept a match, request one complimentary rematch, or decline without pressure); and (4) your Coaching Journey through individual 60-minute sessions (from QAR 600) or a structured 4-session or 8-session coaching plan. Awakened verifies practitioner credentials at onboarding and coordinates scheduling and complaint resolution, while independent professionals deliver their contracted coaching sessions under their own professional responsibility. We cannot guarantee any specific individual outcome.",
              "وفق منهجيتنا الموحدة من خمس خطوات (التقييم، المواءمة، العرض، التنسيق والتنفيذ، المراجعة والمتابعة)، يتبع التوجيه الفردي أربع خطوات بسيطة للعميل: (١) مكالمة استكشافية مجانية لمدة ١٥ دقيقة (تعريفية فقط)؛ (٢) جلسة تقييم احتياجات غير سريرية مدفوعة لمدة ٩٠ دقيقة (١٬٢٥٠ ر.ق) تعتمد على أسئلة منظمة بنظام نقاط لتحديد المجالات الأقل درجة وأولويات التوجيه للمواءمة فقط (دون علاج نفسي أو طبي أو تشخيص)؛ (٣) المواءمة المهنية حيث ترشّح أوايكند حتى ثلاثة مختصين مستقلين (قد يشملون مدربي صحة وعافية غير سريريين أو مدربي مهنة وقيادة وأسرة ونمو شخصي) بناءً على نتائج النقاط والتحقق من الهوية والمؤهلات والتوصيات والخبرة والتخصص—وليس السعر وحده (مع حقك في القبول أو طلب إعادة مطابقة واحدة مجاناً أو الرفض دون ضغط)؛ و(٤) رحلة التوجيه عبر جلسات فردية لمدة ٦٠ دقيقة (ابتداءً من ٦٠٠ ر.ق) أو خطة منظمة من ٤ أو ٨ جلسات. تتحقق أوايكند من اعتمادات المختصين عند الانضمام وتنسّق الجدولة ومعالجة الشكاوى، بينما يقدّم المختصون المستقلون جلسات التوجيه ضمن نطاق مسؤوليتهم المهنية، دون ضمان نتيجة فردية محددة."
            )}
          </p>

          {/* 5 */}
          <h2 style={h2Style}>{t("5. Consent, Documentation & Non-Recording Default", "٥. الموافقة والتوثيق وعدم التسجيل كأصل عام")}</h2>
          <p style={pStyle}>
            {t(
              "Before the assessment or programme begins, you review and accept our Service Agreement and Privacy Policy. Coaching sessions are not routinely recorded. Session continuity uses a concise Coach Session Report (broad focus and agreed next steps, without transcripts or sensitive medical/clinical data), a client-facing Personal Coaching Action Plan, client feedback confirmation, and a separate restricted Incident/Safeguarding record if ever needed. If recording is ever genuinely necessary for a specific legitimate purpose, separate explicit consent is requested with access, retention, and deletion details, and a non-recorded alternative is always offered. Optional research or marketing consents do not affect access to services.",
              "قبل بدء التقييم أو البرنامج، تراجعون وتقبلون اتفاقية الخدمة وسياسة الخصوصية. لا تُسجَّل جلسات التوجيه بشكل روتيني، بل يعتمد التوثيق على تقرير جلسة مختصر للمدرب (دون تفريغ نصي أو بيانات طبية)، وخطة عمل شخصية للعميل بعد كل جلسة، وتأكيد استلام من العميل، وسجل منفصل ومقيّد للحوادث أو الشكاوى أو السلامة عند الحاجة فقط. وإذا دعت ضرورة مشروعة محددة إلى التسجيل، يُطلب إذن صريح منفصل مع توفير بديل غير مسجَّل دائماً. ولا تؤثر الموافقات الاختيارية للبحث أو التسويق على حصولكم على الخدمة."
            )}
          </p>

          {/* 6 */}
          <h2 style={h2Style}>
            {t(
              "6. Prices, Contractual Currency (QAR), Retreats & Payment",
              "٦. الأسعار وعملة التعاقد (الريال القطري) والرحلات والدفع"
            )}
          </h2>
          <p style={pStyle}>
            {t(
              "All prices and payments are denominated in Qatari Riyals (QAR). Any USD amount displayed is an indicative conversion for convenience only. The applicable QAR price is the contractual amount payable. Where indicative USD conversions are shown, they use an approximate reference rate (1 USD ≈ 3.64 QAR) for convenience only. The 90-minute Coaching Needs Assessment is priced at QAR 1,250 (~$343 USD indicative) as a distinct initial assessment service. Following matching, individual 60-minute coaching sessions start from QAR 600, and structured 4-session or 8-session coaching plans are quoted specifically in QAR according to the selected professional's agreed rate and confirmed in writing prior to commitment or payment. Under Commercial Registration No. 241070 (activity 799019), Awakened reserves and sells reserved participant spots for curated retreats and experiences and may offer optional hotel/venue reservation facilitation—while upholding every client's full right to book and pay accommodation or venues independently on their own rather than enforcing bundled packages. Every quote separates Awakened's reserved-spot/coordination fees from third-party hotel or venue charges and identifies each payment recipient prior to commitment. Payment for Awakened services is required in advance via our authorized payment gateway SkipCash, major debit or credit cards, or approved corporate bank wire transfer. All cancellations and refund requests follow our Refund Policy (subject to applicable Qatari consumer law).",
              "تُحدَّد جميع الأسعار والمدفوعات بالريال القطري (QAR). وأي مبلغ يُعرض بالدولار الأمريكي هو تحويل تقديري استرشادي لأغراض التيسير فقط، ويكون السعر المعتمد بالريال القطري هو المبلغ التعاقدي المستحق للدفع (بسعر مرجعي تقريبي ١ دولار ≈ ٣.٦٤ ر.ق للتيسير فقط). يبلغ رسم جلسة تقييم احتياجات التوجيه (٩٠ دقيقة) ١٬٢٥٠ ر.ق (~٣٤٣ دولار تقديري) كخدمة تقييم أولية مستقلة. وبعد المواءمة، تبدأ جلسات التوجيه الفردية (٦٠ دقيقة) من ٦٠٠ ر.ق، وتُسعَّر خطط التوجيه من ٤ أو ٨ جلسات تحديداً بالريال القطري وفق رسوم المختص المختار وتُؤكَّد كتابياً قبل الالتزام أو الدفع. وبموجب السجل التجاري رقم 241070 (نشاط خدمات الحجز 799019)، توفّر أوايكند حجز مقاعد المشاركين في الرحلات والتجارب المختارة مع خيار تسهيل حجز الفندق أو الموقع—مع احتفاظ كل عميل بكامل حقه في حجز وسداد الإقامة أو الموقع بنفسه مباشرة دون فرض باقات مجمّعة. ويفصل كل عرض رسوم أوايكند عن رسوم الفنادق والمواقع ويحدد الجهة المستلمة قبل أي التزام. يُسدد الدفع لخدمات أوايكند مسبقاً عبر سكيب كاش (SkipCash)، أو البطاقات البنكية الرئيسية، أو التحويل البنكي المؤسسي المعتمد. وتخضع جميع طلبات الإلغاء والاسترداد لسياسة الاسترداد الخاصة بنا (بما يتوافق مع قانون حماية المستهلك القطري)."
            )}
          </p>

          {/* 7 */}
          <h2 style={h2Style}>
            {t("7. Corporate & Institutional Services", "٧. خدمات الشركات والمؤسسات")}
          </h2>
          <p style={pStyle}>
            {t(
              "Awakened delivers tailored corporate wellbeing advisory, executive coaching, leadership resilience programmes, workplace wellness workshops, and off-site corporate retreats for businesses, government entities, and institutions. All corporate engagements are governed by the following provisions:",
              "تقدم أوايكند برامج استشارية مؤسسية مخصصة في مجال العافية، والتدريب التنفيذي، وبرامج تعزيز مرونة القيادة، وورش عمل رفاهية بيئة العمل، ورحلات العافية والرفاهية المؤسسية خارج مقرات العمل للشركات والجهات الحكومية والمؤسسات. وتخضع جميع التعاقدات المؤسسية للأحكام الآتية:"
            )}
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px" }}>
            <li style={liStyle}>
              <strong>{t("a. Scope, Workforce Sizing & Statements of Work (SOW): ", "أ. النطاق وحجم القوى العاملة وعقود الخدمات (SOW): ")}</strong>
              {t(
                "Total employee headcount indicates organisational scale and complexity, whereas commercial scope is anchored in the agreed Workforce & Programme Scope Summary within each executed Proposal or Statement of Work (SOW)—specifying eligible employees, targeted employees, expected participants, included locations and departments, delivery formats, activity count and frequency, and any exclusions or phased rollout. Any expansion (such as adding pilot expansions, extra departments or locations, broader employee access, or additional workshops) must be agreed, scoped, and priced in writing prior to delivery.",
                "يحدّد إجمالي عدد الموظفين حجم المؤسسة وتعقيدها، بينما يُحدَّد النطاق التجاري والتعاقدي في ملخص حجم القوى العاملة ونطاق البرنامج ضمن كل مقترح أو وثيقة نطاق عمل (SOW)، والذي يبيّن الموظفين المؤهلين والمستهدفين والمشاركة المتوقعة والمواقع والإدارات وصيغ التنفيذ وعدد الأنشطة وتكرارها وأي استثناءات أو مراحل. ويتطلب أي توسع (مثل إضافة إدارات أو مواقع أو توسيع الوصول أو زيادة الورش) اتفاقاً وتسعيراً كتابياً مسبقاً قبل التنفيذ."
              )}
            </li>
            <li style={liStyle}>
              <strong>{t("b. Corporate Pricing & Invoicing: ", "ب. التسعير المؤسسي والفوترة: ")}</strong>
              {t(
                "Corporate fees, retainer rates, and any agreed programme deposits set out in the applicable SOW are denominated in Qatari Riyals (QAR), unless Awakened explicitly approves a different contractual currency arrangement in writing. Any USD equivalent shown is indicative only. Quotations distinguish assessment/design fees, programme management and coordination, agreed employee coverage/access, expected delivery volume, additional location/shift/language/logistical requirements, and optional expansion rates—never automatically billing un-targeted total headcount. For corporate retreats, quotations clearly separate Awakened's reserved-programme & coordination fees from venue/hotel charges (preserving the client organisation's right to contract venues/hotels directly or request optional reservation facilitation under activity 799019). Invoices are issued in accordance with agreed milestone terms.",
                "تُحدَّد أتعاب البرامج المؤسسية بالريال القطري (QAR) وفق وثيقة نطاق العمل، وأي معادل بالدولار الأمريكي هو قيمة تقديرية استرشادية فقط. وتفصل عروض الأسعار بين رسوم التقييم والتصميم، وإدارة البرنامج وتنسيقه، ومكوّن التغطية المستهدف المتفق عليه، وحجم التنفيذ المتوقع، ومتطلبات المواقع والنوبات واللغات واللوجستيات، وخيارات التوسع الاختيارية — دون فرض تسعير تلقائي على إجمالي موظفي المؤسسة غير المشمولين بالنطاق. وفي الرحلات المؤسسية، تفصل العروض بوضوح رسوم البرنامج والتنسيق من أوايكند عن رسوم الموقع والفندق (مع احتفاظ المؤسسة بحق التعاقد المباشر مع الفندق/الموقع أو طلب تسهيل الحجز ضمن نشاط 799019)."
              )}
            </li>
            <li style={liStyle}>
              <strong>{t("c. Corporate Payment, Scoping & Deposit Terms: ", "ج. شروط الدفع والتقييم والودائع المؤسسية: ")}</strong>
              {t(
                "Initial corporate enquiries and scoping discussions do not require an upfront payment or deposit. Where a paid corporate needs assessment, planning fee, or deposit is agreed for a specific programme, its exact amount, purpose, payment due date, crediting arrangement, and cancellation or refund treatment will be stated explicitly in the approved Corporate Proposal or Statement of Work (SOW) before any payment is made.",
                "لا تتطلب الاستفسارات المؤسسية الأولية ومناقشات تحديد النطاق دفع أي مبلغ مسبق أو وديعة. وفي حال الاتفاق على رسم تقييم مدفوع أو رسم تخطيط أو وديعة لبرنامج محدد، يُنص صراحةً في المقترح المؤسسي المعتمد أو وثيقة نطاق العمل (SOW) قبل السداد على المبلغ والغرض وموعد الاستحقاق وآلية الخصم وأثر الإلغاء أو الاسترداد."
              )}
            </li>
            <li style={liStyle}>
              <strong>{t("d. Dual Confidentiality & Employee Coaching Privacy: ", "د. السرية المزدوجة وخصوصية تدريب الموظفين: ")}</strong>
              {t(
                "Awakened maintains strict institutional confidentiality regarding client corporate strategy, operations, and proprietary culture, and never requests employee-level health information for commercial sizing. Concurrently, individual coaching sessions conducted with corporate employees, managers, or executives remain strictly confidential between the coach and the participant without disclosing personal notes, assessments, or disclosures to corporate management. Corporate sponsors receive only aggregate, anonymized reporting above minimum reporting-group thresholds—distinguishing eligible, targeted, registered, unique participating, and completing employees.",
                "تلتزم أوايكند بسرية مؤسسية صارمة تجاه استراتيجية المؤسسة العميل وعملياتها وثقافتها الداخلية، ولا تطلب أبداً معلومات صحية على مستوى الموظف الفرد لتقدير حجم البرنامج تجارياً. وفي الوقت ذاته، تظل جلسات التدريب والإرشاد الفردية للموظفين والمديرين التنفيذيين سرية تماماً ومحمية بين المشارك ومستشاره دون أي إفصاح عن ملاحظات شخصية أو تقييمات فردية لإدارة المؤسسة. وتقتصر التقارير المقدمة للجهة الراعية على تقارير مجمّعة مجهولة الهوية وفق حدود التجميع الدنيا، مع التفريق بين الموظفين المؤهلين والمستهدفين والمسجلين والمشاركين الفريدين والمتمّين للبرنامج."
              )}
            </li>
            <li style={liStyle}>
              <strong>{t("e. Participant Attendance & Substitution: ", "هـ. حضور المشاركين واستبدالهم: ")}</strong>
              {t(
                "The client organization is responsible for ensuring registered participants are released to attend scheduled sessions. Substitutions of participants for group workshops or retreats may be requested in writing at least seven (7) days in advance and are subject to operational feasibility and matching requirements.",
                "تتحمل المؤسسة المتعاقدة مسؤولية تفرغ الموظفين المسجلين وتمكينهم من حضور الجلسات المقررة في مواعيدها. ويجوز طلب استبدال المشاركين في ورش العمل الجماعية أو رحلات العافية كتابيًا قبل موعد الفعالية بسبعة (7) أيام على الأقل، ويكون ذلك خاضعًا للإمكانية التشغيلية ومتطلبات المواءمة."
              )}
            </li>
            <li style={liStyle}>
              <strong>{t("f. Corporate Rescheduling & Cancellation: ", "و. إعادة الجدولة والإلغاء المؤسسي: ")}</strong>
              {t(
                "Corporate engagements and corporate retreats are governed first by the executed Statement of Work (SOW), including agreed notice periods (such as 30 calendar days' written notice where specified), programme suspension, partial delivery valuation, and any explicitly disclosed payment, cancellation, or external venue/catering settlement terms agreed prior to commitment. Where an executed SOW does not address a commercial point, applicable Qatari Commercial and Civil Code provisions govern (rather than individual consumer rules).",
                "تخضع البرامج والرحلات المؤسسية أولاً لوثيقة نطاق العمل (SOW) الموقعة، بما في ذلك مدد الإشعار المتفق عليها (مثل 30 يوماً تقويمياً حيثما يُنص عليها)، وتعليق البرنامج، واحتساب التنفيذ الجزئي، وأي شروط دفع أو إلغاء أو تسوية التزامات خارجية مُفصح عنها ومتفق عليها كتابياً قبل الالتزام. وإذا خلت وثيقة نطاق العمل من نص خاص، تسري أحكام القانون التجاري والمدني القطري المطبقة (بدلاً من أحكام المستهلك الفردي)."
              )}
            </li>
            <li style={liStyle}>
              <strong>{t("g. Non-Solicitation of Introduced Advisors (SOW-Specific & Subject to Legal Review): ", "ز. حظر الاستقطاب المباشر للمستشارين المعنيين (حسب وثيقة نطاق العمل ويخضع للمراجعة القانونية): ")}</strong>
              {t(
                "Where expressly agreed in an executed Corporate Statement of Work (SOW), during the SOW term and for twelve (12) months following completion, the client organization agrees not to directly or indirectly solicit, contract, or engage within Qatar (or for the scoped employee cohort) any independent advisor, coach, or facilitator specifically introduced to or delivering services under that SOW outside arrangements facilitated through Awakened, unless agreed otherwise in writing (including via an agreed SOW commercial release fee). Any post-contractual restraint remains subject to applicable Qatari commercial and civil law.",
                "حيثما يُنص عليه صراحةً في وثيقة نطاق العمل (SOW) الموقعة، تتعهد المؤسسة العميل خلال مدة الوثيقة ولمدة اثني عشر (12) شهرًا من انتهائها بعدم استقطاب أو التعاقد بشكل مباشر أو غير مباشر داخل قطر (أو للفئة المستهدفة بالبرنامج) مع أي مستشار أو مدرب أو ميسّر مستقل تم تقديمه إليها أو قدّم خدمات لها بموجب تلك الوثيقة خارج نطاق التعاقدات المنظمة عبر أوايكند، ما لم يُتفق كتابياً على خلاف ذلك (بما في ذلك رسم الإعفاء التجاري المتفق عليه في الوثيقة). ويخضع نفاذ أي قيد بعد التعاقد لأحكام القانون التجاري والمدني القطري."
              )}
            </li>
          </ul>

          {/* 8 */}
          <h2 style={h2Style}>{t("8. Your Responsibilities", "٨. مسؤولياتكم")}</h2>
          <p style={pStyle}>
            {t(
              "You agree to provide accurate information, attend scheduled sessions on time, treat advisors respectfully, and refrain from recording, copying, or sharing sessions or materials without our explicit prior written permission.",
              "تقديم معلومات دقيقة، والحضور في الموعد المحدد، ومعاملة المستشارين باحترام، وعدم تسجيل الجلسات أو نسخ المواد أو مشاركتها دون إذن كتابي مسبق منا."
            )}
          </p>

          {/* 9 */}
          <h2 style={h2Style}>{t("9. Confidentiality", "٩. السرية")}</h2>
          <p style={pStyle}>
            {t(
              "We handle personal information with discretion as set out in our Privacy Policy, sharing information only with your consent and as needed to coordinate your support, and never passing individual coaching details to employers. Awakened does not promise absolute confidentiality: narrow legal and safety exceptions apply where disclosure is required by Qatari law or court order or where there is a serious, imminent risk to life or safety.",
              "نتعامل مع معلوماتكم الشخصية بتقدير وفق سياسة الخصوصية، ولا نشاركها إلا بموافقتكم وبالقدر اللازم لتنسيق دعمكم، ولا نمرر تفاصيل التوجيه الفردي لجهات العمل. ولا تعد أوايكند بسرية مطلقة، حيث تنطبق استثناءات قانونية وأمنية محددة متى فرض القانون القطري أو أمر قضائي الإفصاح أو عند وجود خطر جسيم وداهم على الحياة أو السلامة."
            )}
          </p>

          {/* 10 */}
          <h2 style={h2Style}>{t("10. Intellectual Property", "١٠. الملكية الفكرية")}</h2>
          <p style={pStyle}>
            {t(
              "Awakened’s methodology, assessments, materials, guides, and brand belong solely to us. Individual clients receive a personal, non-transferable right to use materials solely for their own personal development. Corporate clients receive an internal, non-exclusive license for participating employees only, with no right of commercial redistribution or public broadcast.",
              "منهجية أوايكند وتقييمها ومواردها وعلامتها التجارية مملوكة لنا. ويحصل العملاء الأفراد على حق شخصي غير قابل للتحويل في استخدام المواد لتطويرهم الذاتي فقط. ويحصل العملاء من الشركات على ترخيص داخلي غير حصري للموظفين المشاركين فقط، دون أي حق في إعادة التوزيع التجاري أو النشر العام."
            )}
          </p>

          {/* 11 */}
          <h2 style={h2Style}>{t("11. Limitation of Liability & Third-Party Responsibilities", "١١. تحديد المسؤولية ومسؤوليات الأطراف الثالثة")}</h2>
          <p style={pStyle}>
            {t(
              <>
                To the fullest extent permitted by Qatari law: (a) for consumer bookings, nothing in these terms excludes or limits any mandatory statutory protection under Qatar Consumer Protection Law (Law No. 8 of 2008), nor excludes liability for personal harm, fraud, gross negligence, or wilful misconduct where exclusion is prohibited by Qatar law; (b) subject thereto, Awakened is not liable for indirect or consequential loss, loss of profit, outcomes depending on your personal choices, or the independent operational, accommodation, catering, or hospitality acts of external hotels and venues where clients contract or stay directly with those providers; and (c) for corporate engagements, aggregate B2B liability is governed by and capped at the fees paid under the applicable executed Statement of Work (or the fee paid for the specific service where no SOW applies).
              </>,
              <>
                إلى أقصى حد يسمح به القانون القطري: (أ) في تعاملات المستهلكين الأفراد، لا يستثني أي نص في هذه الشروط أو يحدّ من أي حقوق نظامية إلزامية بموجب قانون حماية المستهلك القطري (القانون رقم ٨ لسنة ٢٠٠٨)، ولا يعفي من المسؤولية عن الضرر الشخصي أو الاحتيال أو الإهمال الجسيم أو سوء السلوك المتعمد متى حظر القانون ذلك؛ (ب) ومع مراعاة ما سبق، لا تتحمل أوايكند المسؤولية عن الخسائر غير المباشرة أو التبعية أو النتائج المتوقفة على اختياراتكم الشخصية، ولا عن التشغيل الفعلي أو خدمات الضيافة والإقامة والتموين التي يقدّمها الفندق أو الموقع المستقل متى تعاقد العميل أو أقام لديه؛ و(ج) في التعاقدات المؤسسية، تخضع المسؤولية الإجمالية للحد المتفق عليه بما لا يتجاوز الأتعاب المدفوعة بموجب وثيقة نطاق العمل (SOW) الموقعة (أو المبلغ المدفوع للخدمة المحددة).
              </>
            )}
          </p>

          {/* 12 */}
          <h2 style={h2Style}>{t("12. Changes to Services or Terms", "١٢. تعديل الخدمات أو الشروط")}</h2>
          <p style={pStyle}>
            {t(
              "We may update these terms from time to time. The version in force at the time of purchase or contract execution applies to that engagement.",
              "يجوز لنا تحديث هذه الشروط من حين لآخر. وتسري على كل عملية شراء أو تعاقد النسخة السارية وقت الشراء أو إبرام العقد."
            )}
          </p>

          {/* 13 */}
          <h2 style={h2Style}>{t("13. Force Majeure", "١٣. القوة القاهرة")}</h2>
          <p style={pStyle}>
            {t(
              "Neither party is liable for delays or failure to perform caused by events beyond reasonable control (such as extreme weather, natural disasters, epidemics, or government restrictions), and we will reschedule or refund according to our Refund Policy and corporate SOW.",
              "لا يتحمل أي من الطرفين المسؤولية عن التأخير أو عدم التنفيذ الناتج عن أحداث خارجة عن السيطرة المعقولة (كالظروف الجوية القاهرة أو الكوارث الطبيعية أو الأوبئة أو القيود الحكومية)، وسنعيد الجدولة أو نسترد وفق سياسة الاسترداد وعقد نطاق العمل."
            )}
          </p>

          {/* 14 */}
          <h2 style={h2Style}>{t("14. Governing Law, Consumer Recourse & Dispute Resolution", "١٤. القانون الواجب التطبيق وحماية المستهلك وتسوية النزاعات")}</h2>
          <p style={pStyle}>
            {t(
              <>
                The laws of the State of Qatar apply to these terms. We encourage contacting us first to resolve any concern amicably; however, nothing here restricts a consumer's statutory right to escalate complaints to the Ministry of Commerce and Industry (MOCI) Consumer Protection Department under Law No. 8 of 2008, alongside the competent courts of Doha. These terms are published in Arabic and English; where Qatari statutory consumer filings require an official Arabic version, the Arabic text prevails as required by law.
              </>,
              <>
                تسري قوانين دولة قطر على هذه الشروط. نرحب بتواصلكم معنا أولاً لتسوية أي ملاحظة ودياً؛ ولا يقيّد أي نص هنا حق المستهلك النظامي في التقدم بشكوى لدى إدارة حماية المستهلك في وزارة التجارة والصناعة وفق القانون رقم ٨ لسنة ٢٠٠٨، إلى جانب اختصاص المحاكم المختصة في الدوحة. وتُنشر هذه الشروط باللغتين العربية والإنجليزية، ويُعتد بالنص العربي متى اقتضت إجراءات حماية المستهلك أو المحاكم القطرية ذلك نظاماً.
              </>
            )}
          </p>

          {/* 15 */}
          <h2 style={h2Style}>{t("15. Contact", "١٥. للتواصل")}</h2>
          <p style={pStyle}>
            <strong>{t("Awakened for Consultations and Reservations W.L.L.", "شركة أوايكند للاستشارات والحجوزات ذ.م.م")}</strong>
            <br />
            {t(
              "Commercial Registration No. 241070",
              "سجل تجاري رقم 241070"
            )}
            <br />
            {t(
              "Zone 53, Street 627, Building 23, 2nd Floor, Office 1, Doha, Qatar",
              "المنطقة 53، الشارع 627، المبنى 23، الطابق الثاني، المكتب 1، الدوحة، قطر"
            )}
            <br />
            <a href="mailto:info@gotawakened.com" style={{ color: "var(--brand-forest)", fontWeight: "bold" }}>
              info@gotawakened.com
            </a>
            <br />
            <a
              href="tel:+97477106177"
              dir="ltr"
              style={{
                color: "var(--brand-forest)",
                fontWeight: "bold",
                direction: "ltr",
                unicodeBidi: "isolate",
                display: "inline-block",
              }}
            >
              <bdi dir="ltr">+974 7710 6177</bdi>
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
