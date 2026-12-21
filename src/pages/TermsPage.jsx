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
              "Awakened for Consultations and Reservations W.L.L., CR 241070, Doha, Qatar operates as an advisory, professional matching, and experience coordination company. Coaching sessions and specialist partner services are delivered by vetted independent professionals or partner providers coordinated through Awakened under clear scope and service agreements.",
              "تعمل شركة أوايكند للاستشارات والحجوزات ذ.م.م (سجل تجاري 241070، الدوحة، قطر) كشركة استشارات عافية ومواءمة مهنية وتنسيق تجارب. وتُقدَّم جلسات التوجيه وخدمات الشركاء من قِبَل مختصين مستقلين معتمدين أو مزوّدين شركاء يتم التنسيق معهم عبر أوايكند وفق اتفاقيات واضحة."
            )}
          </p>

          {/* 2 */}
          <h2 style={h2Style}>{t("2. What We Provide — Non-Medical Disclaimer", "٢. ما نقدّمه — إخلاء مسؤولية غير طبي")}</h2>
          <p style={pStyle}>
            {t(
              "Coaching, wellbeing advisory, individual and group retreats, and corporate programmes aimed at personal development, leadership resilience, and lifestyle goals. We are not a medical, psychological, or psychiatric service and do not diagnose or treat conditions. Please keep seeing your doctor and do not stop or change medical treatment because of a session. In an emergency, please call 999 or your local emergency number.",
              "التدريب والإرشاد في مجال العافية، ورحلات العافية والرفاهية الفردية والجماعية، والبرامج المؤسسية، بهدف التطوير الشخصي وتعزيز مرونة القيادة وتحقيق أهداف نمط الحياة. لسنا جهة تقدّم خدمات طبية أو علاجًا نفسيًا أو طبًّا نفسيًا، ولا نشخّص الحالات ولا نعالجها. يرجى مواصلة استشارة طبيبكم وعدم إيقاف العلاج الطبي أو تغييره بسبب أي جلسة. وفي حالات الطوارئ اتصلوا على 999 أو رقم الطوارئ المحلي."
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
              "Guided by our unified five-step methodology (Assess, Match, Propose, Coordinate & Execute, Review & Follow Up), individual coaching follows four simple client steps: (1) a complimentary 15-minute discovery call (informational only); (2) a paid 90-minute Coaching Needs Assessment (QAR 1,250); (3) personalised professional matching where Awakened provides up to three suitable independent professional recommendations based on suitability, professional experience, expertise and your requirements—never price or commission alone (with your right to accept a match, request another suitable match, or decline without pressure); and (4) your Coaching Journey through individual 60-minute sessions (from QAR 600) or a structured 4-session or 8-session coaching plan. Awakened coordinates the process and follow-up, while independent professionals deliver their contracted coaching sessions. We cannot guarantee a particular professional or any specific individual outcome.",
              "وفق منهجيتنا الموحدة من خمس خطوات (التقييم، المواءمة، العرض، التنسيق والتنفيذ، المراجعة والمتابعة)، يتبع التوجيه الفردي أربع خطوات بسيطة للعميل: (١) مكالمة استكشافية مجانية لمدة ١٥ دقيقة (تعريفية فقط)؛ (٢) جلسة تقييم احتياجات مدفوعة لمدة ٩٠ دقيقة (١٬٢٥٠ ر.ق)؛ (٣) المواءمة المهنية حيث ترشّح أوايكند حتى ثلاثة مختصين مستقلين بناءً على الملاءمة والخبرة المهنية والتخصص ومتطلباتك الفردية—وليس السعر وحده (مع حقك في القبول أو طلب بديل أو الرفض دون ضغط)؛ و(٤) رحلة التوجيه عبر جلسات فردية لمدة ٦٠ دقيقة (ابتداءً من ٦٠٠ ر.ق) أو خطة منظمة من ٤ أو ٨ جلسات. تتولى أوايكند التنسيق والمتابعة، بينما يقدّم المختصون المستقلون جلسات التوجيه المتعاقد عليها. ولا يمكننا ضمان مختص بعينه أو نتيجة بعينها."
            )}
          </p>

          {/* 5 */}
          <h2 style={h2Style}>{t("5. Consent, Documentation & Non-Recording Default", "٥. الموافقة والتوثيق وعدم التسجيل كأصل عام")}</h2>
          <p style={pStyle}>
            {t(
              "Before the assessment or programme begins, you review and accept our Service Agreement and Privacy Policy. Coaching sessions are not routinely recorded. Session continuity uses a concise Coach Session Report (broad focus and agreed next steps, without transcripts or sensitive personal over-detail), a client-facing Personal Coaching Action Plan, client feedback confirmation, and a separate restricted Incident/Safeguarding record if ever needed. If recording is ever genuinely necessary for a specific legitimate purpose, separate explicit consent is requested with access, retention, and deletion details, and a non-recorded alternative is always offered. Optional research or marketing consents do not affect access to services.",
              "قبل بدء التقييم أو البرنامج، تراجعون وتقبلون اتفاقية الخدمة وسياسة الخصوصية. لا تُسجَّل جلسات التوجيه بشكل روتيني، بل يعتمد التوثيق على تقرير جلسة مختصر للمدرب، وخطة عمل شخصية للعميل بعد كل جلسة، وتأكيد استلام من العميل، وسجل منفصل ومقيّد للحوادث أو الشكاوى أو السلامة عند الحاجة فقط. وإذا دعت ضرورة مشروعة محددة إلى التسجيل، يُطلب إذن صريح منفصل مع توفير بديل غير مسجَّل دائماً. ولا تؤثر الموافقات الاختيارية للبحث أو التسويق على حصولكم على الخدمة."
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
              "All prices and payments are denominated in Qatari Riyals (QAR). Any USD amount displayed is an indicative conversion for convenience only. The applicable QAR price is the contractual amount payable. Where indicative USD conversions are shown, they use an approximate reference rate (1 USD ≈ 3.64 QAR) for convenience only. The 90-minute Coaching Needs Assessment is priced at QAR 1,250 (~$343 USD indicative) as a distinct initial assessment service. Following matching, individual 60-minute coaching sessions start from QAR 600, and structured 4-session or 8-session coaching plans are quoted specifically in QAR according to the selected professional's agreed rate and confirmed in writing prior to commitment or payment. Curated retreats and custom programmes are quoted individually in QAR prior to booking or payment. Awakened curates and coordinates retreat experiences with selected venues and independent service providers. Accommodation arrangements and payments are made directly with the relevant accommodation provider unless an alternative arrangement is expressly confirmed and legally authorised. Every quote separates Awakened's coordination fees from third-party accommodation charges and identifies the payment recipient prior to commitment. Payment for Awakened services is required in advance via our authorized payment gateway SkipCash, major debit or credit cards, or approved corporate bank wire transfer. All cancellations and refund requests follow our Refund Policy (subject to applicable Qatari consumer law).",
              "تُحدَّد جميع الأسعار والمدفوعات بالريال القطري (QAR). وأي مبلغ يُعرض بالدولار الأمريكي هو تحويل تقديري استرشادي لأغراض التيسير فقط، ويكون السعر المعتمد بالريال القطري هو المبلغ التعاقدي المستحق للدفع (بسعر مرجعي تقريبي ١ دولار ≈ ٣.٦٤ ر.ق للتيسير فقط). يبلغ رسم جلسة تقييم احتياجات التوجيه (٩٠ دقيقة) ١٬٢٥٠ ر.ق (~٣٤٣ دولار تقديري) كخدمة تقييم أولية مستقلة. وبعد المواءمة، تبدأ جلسات التوجيه الفردية (٦٠ دقيقة) من ٦٠٠ ر.ق، وتُسعَّر خطط التوجيه من ٤ أو ٨ جلسات تحديداً بالريال القطري وفق رسوم المختص المختار وتُؤكَّد كتابياً قبل الالتزام أو الدفع. وتُعرض الرحلات المختارة والبرامج المخصصة بعروض أسعار بالريال القطري قبل أي حجز أو دفع. تتولى أوايكند تصميم تجارب الرحلات وتنسيقها مع المواقع المختارة ومقدمي الخدمات المستقلين، وتُجرى ترتيبات وسداد الإقامة الفندقية مباشرة مع مزود الإقامة المعني ما لم يُؤكَّد ترتيب بديل صراحةً وبشكل مرخَّص قانونياً، مع فصل أتعاب أوايكند عن رسوم الإقامة وتحديد الجهة المستلمة قبل أي التزام. يُسدد الدفع لخدمات أوايكند مسبقاً عبر بوابة الدفع المعتمدة سكيب كاش (SkipCash)، أو البطاقات البنكية الرئيسية، أو التحويل البنكي المؤسسي المعتمد. وتخضع جميع طلبات الإلغاء والاسترداد لسياسة الاسترداد الخاصة بنا."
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
                "Corporate fees, retainer rates, and any agreed programme deposits set out in the applicable SOW are denominated in Qatari Riyals (QAR), unless Awakened explicitly approves a different contractual currency arrangement in writing. Any USD equivalent shown is indicative only. Quotations distinguish assessment/design fees, programme management and coordination, agreed employee coverage/access, expected delivery volume, additional location/shift/language/logistical requirements, and optional expansion rates—never automatically billing un-targeted total headcount. For corporate retreats, quotations clearly separate Awakened's coordination & facilitation fees from hotel accommodation and third-party venue charges, which are contracted and settled directly with the provider unless expressly confirmed otherwise and legally authorised. Invoices are issued in accordance with agreed milestone terms.",
                "تُحدَّد أتعاب البرامج المؤسسية بالريال القطري (QAR) وفق وثيقة نطاق العمل، وأي معادل بالدولار الأمريكي هو قيمة تقديرية استرشادية فقط. وتفصل عروض الأسعار بين رسوم التقييم والتصميم، وإدارة البرنامج وتنسيقه، ومكوّن التغطية المستهدف المتفق عليه، وحجم التنفيذ المتوقع، ومتطلبات المواقع والنوبات واللغات واللوجستيات، وخيارات التوسع الاختيارية — دون فرض تسعير تلقائي على إجمالي موظفي المؤسسة غير المشمولين بالنطاق. وفي الرحلات المؤسسية، تفصل العروض بوضوح أتعاب التنسيق من أوايكند عن رسوم الإقامة الفندقية والأطراف الثالثة التي تُسدد مباشرة للمزود ما لم يُؤكَّد خلاف ذلك قانونياً."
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
                "Corporate engagements and corporate retreats are governed first by the executed Statement of Work (SOW). Written notice of at least thirty (30) calendar days is required to reschedule a corporate workshop or retreat. Rescheduling requests received fewer than 30 days prior to the start date, or corporate cancellations, follow the signed SOW and may incur pass-through costs for disclosed non-recoverable third-party commitments (such as partner venue hire, specialised catering, or accommodation). Where an SOW is silent on a point, our general Refund Policy applies.",
                "تخضع البرامج والرحلات المؤسسية أولاً لوثيقة نطاق العمل (SOW) الموقعة. ويلزم تقديم إشعار كتابي قبل ثلاثين (30) يوماً تقويمياً على الأقل لإعادة جدولة أي ورشة عمل أو رحلة مؤسسية. والطلبات المقدمة خلال أقل من 30 يوماً أو حالات الإلغاء المؤسسي تخضع لوثيقة نطاق العمل الموقعة وقد تشمل التكاليف غير المستردة المُفصح عنها للأطراف الثالثة. وإذا خلت وثيقة نطاق العمل من نص خاص، تسري سياسة الاسترداد العامة."
              )}
            </li>
            <li style={liStyle}>
              <strong>{t("g. Non-Solicitation of Advisors (Subject to Legal Review): ", "ز. حظر الاستقطاب المباشر للمستشارين (يخضع للمراجعة القانونية): ")}</strong>
              {t(
                "During the term of any corporate engagement and for twelve (12) months following its completion, the client organization agrees not to directly or indirectly solicit, contract, or hire any Awakened advisor, coach, or practitioner outside of arrangements facilitated through Awakened, without our express prior written consent. This restraint clause remains subject to formal enforceability review under applicable Qatari commercial law.",
                "تتعهد المؤسسة العميل خلال فترة سريان أي تعاقد مؤسسي ولمدة اثني عشر (12) شهرًا من انتهائه بعدم التعاقد أو استقطاب أو توظيف أي مستشار أو مدرب أو ممارس تابع لأوايكند بشكل مباشر أو غير مباشر خارج نطاق التعاقدات المنظمة عبر أوايكند، دون موافقة كتابية مسبقة وصريحة منا. وتخضع صلاحية ونفاذ هذا البند للمراجعة القانونية وفق القوانين القطرية المطبقة."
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
          <h2 style={h2Style}>{t("11. Limitation of Liability", "١١. تحديد المسؤولية")}</h2>
          <p style={pStyle}>
            {t(
              <>
                To the fullest extent permitted by Qatari law, Awakened is not liable for indirect or consequential loss, loss of profit, or for outcomes that depend on your own choices and actions. Our total liability for any claim relating to a service is limited to the amount paid for that specific service. Nothing here excludes or limits liability that cannot lawfully be excluded under Qatar law, including liability for fraud, gross negligence, or wilful misconduct.
              </>,
              <>
                إلى أقصى حد يسمح به القانون القطري، لا تتحمل أوايكند المسؤولية عن الخسائر غير المباشرة أو التبعية أو خسارة الأرباح، ولا عن النتائج التي تتوقف على اختياراتكم وأفعالكم، وتقتصر مسؤوليتنا الإجمالية عن أي مطالبة تتعلق بخدمة ما على المبلغ المدفوع مقابل تلك الخدمة تحديداً. ولا يستثني أي شيء هنا ولا يحدّ من المسؤولية التي لا يجوز قانونًا استثناؤها، بما في ذلك المسؤولية عن الاحتيال أو الإهمال الجسيم أو سوء السلوك المتعمد.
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
          <h2 style={h2Style}>{t("14. Governing Law & Dispute Resolution", "١٤. القانون الواجب التطبيق وتسوية النزاعات")}</h2>
          <p style={pStyle}>
            {t(
              <>
                The laws of the State of Qatar apply to these terms and the competent courts of Doha have exclusive jurisdiction.
              </>,
              <>
                تسري قوانين دولة قطر على هذه الشروط، وتختص المحاكم المختصة في الدوحة حصريًا بنظر أي نزاع ناشئ عنها.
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
