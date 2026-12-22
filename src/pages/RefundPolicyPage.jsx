import { useLanguage } from "../i18n/LanguageContext";
import { Seo } from "../components/Seo";

export function RefundPolicyPage() {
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
        path="/refund-policy"
        title="Refund & Cancellation Policy"
        titleAr="سياسة الاسترداد والإلغاء"
        description="Refund and cancellation policies for Awakened retreats, sessions, and packages under Qatar Consumer Protection Law No. 8 of 2008."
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
            {t("Refund & Cancellation Policy", "سياسة الاسترداد والإلغاء")}
          </h1>
          <p style={{ ...pStyle, fontSize: "0.82rem", color: "#7A5C1E", marginBottom: 24 }}>
            {t(
              "Effective date: 18 November 2026 · Version 1.0 (First Published Version)",
              "تاريخ السريان: 18 نوفمبر 2026 · الإصدار 1.0 (النسخة الأولى المنشورة)"
            )}
          </p>

          <p style={pStyle}>
            {t(
              "All prices and payments are denominated in Qatari Riyals (QAR). Any USD amount displayed is an indicative conversion for convenience only. The applicable QAR price is the contractual amount payable. Prices are shown before you pay. Payments to Awakened are processed by SkipCash (or approved corporate bank transfer), and refunds for sums paid to Awakened go back to the original payment method. Nothing here limits your rights under Qatar’s Consumer Protection Law (Law No. 8 of 2008) and its executive regulations.",
              "تُحدَّد جميع الأسعار والمدفوعات بالريال القطري (QAR). وأي مبلغ يُعرض بالدولار الأمريكي هو تحويل تقديري لأغراض التيسير فقط، ويكون السعر المعتمد بالريال القطري هو المبلغ التعاقدي المستحق للدفع. وتُعرض الأسعار قبل الدفع. تُعالج المدفوعات الموجهة لأوايكند عبر سكيب كاش (أو التحويل البنكي المؤسسي المعتمد)، وتُرد المبالغ المستردة عن المبالغ المدفوعة لأوايكند إلى وسيلة الدفع الأصلية. ولا يقيّد أي شيء هنا حقوقكم بموجب قانون حماية المستهلك القطري (القانون رقم 8 لسنة 2008) ولائحته التنفيذية."
            )}
          </p>

          {/* B1 */}
          <h2 style={h2Style}>{t("B1. Coaching Needs & Matching Assessment (Paid Primary Assessment)", "ب1. جلسة تقييم احتياجات التوجيه والمواءمة (التقييم الأولي المدفوع)")}</h2>
          <ul style={{ ...pStyle, paddingLeft: isAr ? 0 : 20, paddingRight: isAr ? 20 : 0 }}>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Reschedule or cancel at least 24 hours before:</strong> free rescheduling, or a full refund.</>,
                <><strong>إعادة الجدولة أو الإلغاء قبل 24 ساعة على الأقل:</strong> إعادة جدولة مجانية، أو استرداد كامل للمبلغ.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Less than 24 hours, or no-show:</strong> 50% refunded if you cancel more than 4 hours before the assessment; non-refundable if cancelled less than 4 hours before or for a no-show.</>,
                <><strong>أقل من 24 ساعة، أو عدم الحضور:</strong> يُسترد 50% عند الإلغاء قبل الموعد بأكثر من 4 ساعات؛ ولا يُسترد عند الإلغاء بأقل من 4 ساعات أو عدم الحضور.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Assessment Independence:</strong> Your 90-minute Coaching Needs Assessment (QAR 1,250) is an independent paid evaluation and matching service prior to ongoing coaching, not an advance deposit toward coach sessions, unless explicitly confirmed in writing in an approved offer.</>,
                <><strong>استقلالية رسم التقييم:</strong> تُعد جلسة تقييم الاحتياجات (٩٠ دقيقة · ١٬٢٥٠ ر.ق) خدمة تقييم ومواءمة مستقلة مدفوعة تسبق الجلسات اللاحقة، وليست دفعة مقدمة لجلسات المدرب ما لم يُنص على خلاف ذلك كتابياً في عرض معتمد.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "If Awakened cancels or reschedules: you choose a new time or a full refund.",
                "إذا ألغت أوايكند الجلسة أو أعادت جدولتها: تختارون موعدًا جديدًا أو استردادًا كاملًا."
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "After the assessment has taken place: the fee is not refundable, because the personalised needs evaluation and matching work has been delivered. If you are not satisfied with your recommended matches, we will re-match you once at no additional charge.",
                "بعد إجراء التقييم: لا يُسترد المبلغ، نظراً لتقديم خدمة تقييم الاحتياجات والمواءمة الاستشارية المخصصة بالفعل. وإذا لم ترضوا عن الترشيحات المقترحة، فسنعيد مطابقتكم مرة واحدة دون أي رسوم إضافية."
              )}
            </li>
          </ul>

          {/* B2 */}
          <h2 style={h2Style}>{t("B2. Subsequent Advisory Sessions (Post-Assessment)", "ب2. الجلسات الاستشارية اللاحقة (بعد التقييم)")}</h2>
          <p style={pStyle}>
            {t(
              "Applies solely to subsequent advisory sessions scheduled after your initial Coaching Needs Assessment and professional matching (for the initial QAR 1,250 assessment, see B1 above).",
              "يسري هذا البند حصراً على الجلسات الاستشارية اللاحقة المجدولة بعد جلسة تقييم الاحتياجات والمواءمة (للتقييم الأولي بقيمة ١٬٢٥٠ ر.ق، يرجى مراجعة البند ب1 أعلاه)."
            )}
          </p>
          <ul style={{ ...pStyle, paddingLeft: isAr ? 0 : 20, paddingRight: isAr ? 20 : 0 }}>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Reschedule or cancel at least 24 hours before:</strong> free rescheduling, or a full refund.</>,
                <><strong>إعادة الجدولة أو الإلغاء قبل 24 ساعة على الأقل:</strong> إعادة جدولة مجانية، أو استرداد كامل للمبلغ.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Less than 24 hours, or no-show:</strong> 50% refunded if you cancel more than 4 hours before the session. If you cancel less than 4 hours before, or do not attend, the fee is not refunded.</>,
                <><strong>أقل من 24 ساعة، أو عدم الحضور:</strong> يُسترد 50% إذا ألغيتم قبل موعد الجلسة بأكثر من 4 ساعات. وإذا ألغيتم قبل الموعد بأقل من 4 ساعات، أو لم تحضروا، فلا يُسترد الرسم.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "If Awakened cancels or reschedules: you choose a new time or a full refund.",
                "إذا ألغت أوايكند الجلسة أو أعادت جدولتها: تختارون موعدًا جديدًا أو استردادًا كاملًا."
              )}
            </li>
          </ul>

          {/* B3 */}
          <h2 style={h2Style}>{t("B3. Individual Coaching Sessions (From QAR 600 / 60 min)", "ب3. جلسات التوجيه الفردية (ابتداءً من ٦٠٠ ر.ق / ٦٠ دقيقة)")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Where individual 60-minute coaching sessions (starting from QAR 600) are arranged following your Coaching Needs Assessment and professional match, the exact QAR rate, session duration, and independent provider terms are confirmed in writing prior to booking and payment. The same cancellation rules as B2 apply to scheduled sessions: at least 24 hours’ notice to reschedule or cancel in full; 50% refund between 4–24 hours; non-refundable under 4 hours or for no-shows; and sessions cancelled by Awakened or the matched professional are rescheduled or refunded in full.
              </>,
              <>
                عند ترتيب جلسات توجيه فردية (٦٠ دقيقة · ابتداءً من ٦٠٠ ر.ق) بعد جلسة تقييم الاحتياجات والمواءمة، يُؤكَّد السعر الدقيق بالريال القطري ومدة الجلسة وشروط المختص المستقل كتابياً قبل الحجز والدفع. وتسري على الجلسات المجدولة قواعد ب2: إشعار قبل 24 ساعة على الأقل لإعادة الجدولة أو الاسترداد الكامل؛ استرداد 50% بين 4 و24 ساعة؛ غير مستردة لأقل من 4 ساعات أو عدم الحضور؛ والجلسات الملغاة من قِبل أوايكند أو المختص تُعاد جدولتها أو يُسترد ثمنها بالكامل.
              </>
            )}
          </p>

          {/* B4 */}
          <h2 style={h2Style}>{t("B4. Coaching Plans (4-Session & 8-Session Plans)", "ب4. خطط التوجيه المنظّمة (خطة ٤ جلسات وخطة ٨ جلسات)")}</h2>
          <ul style={{ ...pStyle, paddingLeft: isAr ? 0 : 20, paddingRight: isAr ? 20 : 0 }}>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Pre-Purchase Written Disclosures:</strong> Structured 4-session and 8-session coaching plans cover subsequent coaching sessions after matching and are quoted in QAR based on your chosen independent professional's agreed rate. The confirmed QAR plan total, plan validity period, pre-purchase single-session reference rate, client-requested extension rules, and cancellation terms are disclosed in writing before payment. The QAR 1,250 Needs Assessment remains a separate initial service governed by B1.</>,
                <><strong>الإفصاح الكتابي قبل الدفع:</strong> تغطي خطتا ٤ جلسات و٨ جلسات الجلسات اللاحقة بعد المواءمة وتُسعَّر بالريال القطري وفق رسوم المختص المستقل المختار. ويُفصح كتابياً قبل الدفع عن السعر الإجمالي للخطة بالريال القطري، ومدة الصلاحية، والسعر المرجعي للجلسة الفردية قبل الشراء، وشروط طلبات التمديد، وشروط الإلغاء. وتبقى جلسة التقييم بقيمة ١٬٢٥٠ ر.ق خدمة أولية مستقلة خاضعة للبند ب1.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Proposed Cooling-Off &amp; Mid-Plan Refund Structure (Pending Legal Review — Not an Approved Statutory or Final Contractual Entitlement):</strong> All cooling-off windows, calculation formulas, and time limits below are <em>proposed terms pending formal confirmation by qualified Qatar legal counsel</em> under Law No. 8 of 2008 and do not waive mandatory consumer rights: (a) <strong>Plan where no session has been delivered:</strong> within 14 calendar days from written plan confirmation and payment where zero sessions have taken place, a full QAR refund is proposed; (b) <strong>Plan where one or more sessions have been delivered during the proposed 14-day period:</strong> if one or more coaching sessions are delivered within those 14 days at the client's request, any proposed unused-balance refund is calculated from the QAR plan total paid minus delivered sessions at the pre-purchase single-session reference rate (how immediate delivery inside 14 days interacts with cooling-off cancellation remains pending Qatar legal confirmation); (c) <strong>Plan where sessions have been delivered after the proposed 14-day period:</strong> unused sessions remain redeemable within the confirmed plan validity window, and any exceptional refund request is proposed to be calculated using the same pre-disclosed single-session reference deduction rule, subject to Qatar legal approval.</>,
                <><strong>آلية التراجع والاسترداد المقترحة (قيد المراجعة القانونية في قطر — ولا تُعد حقاً نظامياً معتمداً أو استحقاقاً تعاقدياً نهائياً قبل التأكيد):</strong> تظل جميع مدد التراجع ومعادلات الاحتساب أدناه <em>شروطاً مقترحة خاضعة للتأكيد الرسمي من مستشار قانوني مرخص في قطر</em> وفق القانون رقم ٨ لسنة ٢٠٠٨ دون المساس بالحقوق الإلزامية للمستهلك: (أ) <strong>في حال عدم تنفيذ أي جلسة:</strong> يُقترح منح استرداد كامل بالريال القطري خلال ١٤ يوماً تقويمياً من التأكيد الكتابي والدفع إذا لم تُعقد أي جلسة؛ (ب) <strong>في حال تنفيذ جلسة أو أكثر خلال فترة الـ ١٤ يوماً المقترحة:</strong> إذا عُقدت جلسة أو أكثر خلالها بناءً على طلب العميل، يُقترح احتساب أي استرداد للرصيد غير المستخدم بخصم الجلسات المنفذة بالسعر المرجعي للجلسة الفردية المُفصح عنه قبل الشراء من إجمالي قيمة الخطة المدفوعة (وتبقى تفاصيل التداخل مع مهلة الـ ١٤ يوماً قيد التأكيد القانوني في قطر)؛ (ج) <strong>في حال تنفيذ جلسات بعد انتهاء فترة الـ ١٤ يوماً المقترحة:</strong> تبقى الجلسات غير المستخدمة متاحة للاستفادة ضمن مدة صلاحية الخطة المعتمدة، وتخضع أي تسوية استرداد استثنائية لنفس قاعدة الخصم بالسعر المرجعي المُفصح عنه مسبقاً رهناً بالاعتماد القانوني.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Plan Validity &amp; Client-Requested Extensions (Pending Legal Review):</strong> Confirmed plan validity periods apply from the written start date. Where a client requests a validity extension and Awakened approves it in writing under the applicable plan terms, an extension applies solely to the scheduling period for remaining undelivered sessions and does not extend, restart, or revive any proposed refund or cooling-off eligibility period unless expressly confirmed otherwise in writing.</>,
                <><strong>مدة صلاحية الخطة وطلبات التمديد من العميل (قيد المراجعة القانونية):</strong> تسري مدة الصلاحية المعتمدة من تاريخ البدء المكتوب. وإذا طلب العميل تمديد مدة الصلاحية ووافقت أوايكند كتابياً وفق شروط الخطة، يقتصر التمديد على مهلة جدولة الجلسات المتبقية غير المنفذة ولا يمدد أو يعيد تشغيل أي مهلة مقترحة للاسترداد أو التراجع ما لم يُتفق كتابياً على خلاف ذلك صراحةً.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Cancellations or Inability to Deliver by Awakened or the Assigned Professional:</strong> Where Awakened or your matched independent professional cancels a scheduled session or cannot deliver remaining unused sessions before plan expiry, Awakened offers proposed remedies comprising coordinated rescheduling, matching with a suitable alternative independent professional at no additional matching fee, an agreed plan validity extension, or an eligible QAR refund for undelivered sessions.</>,
                <><strong>الإلغاء أو تعذّر التنفيذ من قِبَل أوايكند أو المختص المعيَّن:</strong> إذا ألغت أوايكند أو المختص المستقل المعيَّن جلسة مجدولة أو تعذّر إكمال الجلسات المتبقية قبل انتهاء الصلاحية، توفّر أوايكند الحلول المقترحة التالية: إعادة الجدولة المنسّقة، أو المواءمة مع مختص مستقل بديل ملائم دون رسوم مواءمة إضافية، أو تمديداً متفقاً عليه لصلاحية الخطة، أو استرداداً مستحقاً بالريال القطري للجلسات غير المنفذة.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "Advisor switch requests: Subject to remaining plan validity and written plan rules, you may request one advisor switch at no additional matching fee to carry forward your remaining unused sessions.",
                "طلبات تغيير المستشار: وفقاً لمدة الصلاحية المتبقية وشروط الخطة المكتوبة، يمكنكم طلب تغيير المستشار مرة واحدة دون رسوم مواءمة إضافية مع نقل جلساتكم المتبقية غير المستخدمة."
              )}
            </li>
          </ul>

          {/* B5 */}
          <h2 style={h2Style}>{t("B5. Retreats and Events", "ب5. رحلات العافية والرفاهية والفعاليات")}</h2>
          <p style={pStyle}>
            {t(
              <>
                <strong>General Framework &amp; Separate Hotel Payments:</strong> Awakened curates and coordinates retreat experiences with selected venues and independent service providers. Accommodation arrangements and payments are made directly with the relevant accommodation provider unless an alternative arrangement is expressly confirmed and legally authorised. Applicable payment, cancellation and refund terms will be provided in writing with your confirmed itinerary and quotation before any booking commitment.
              </>,
              <>
                <strong>الإطار العام وسداد الإقامة المباشر:</strong> تتولى أوايكند تصميم تجارب الرحلات وتنسيقها مع المواقع المختارة ومقدمي الخدمات المستقلين، وتُجرى ترتيبات وسداد الإقامة الفندقية مباشرة مع مزود الإقامة المعني ما لم يُؤكَّد ترتيب بديل صراحةً وبشكل مرخَّص قانونياً. وتُقدَّم شروط الدفع والإلغاء والاسترداد المطبقة كتابياً مع البرنامج المؤكد وعرض السعر قبل أي التزام بالحجز.
              </>
            )}
          </p>
          <ul style={{ ...pStyle, paddingLeft: isAr ? 0 : 20, paddingRight: isAr ? 20 : 0 }}>
            <li style={{ marginBottom: 10 }}>
              {t(
                "Pre-commitment disclosures: Every written retreat or event quotation separates Awakened's QAR programme and coordination fees from hotel accommodation and third-party provider charges, identifies the exact payment recipient for each fee, and sets out the applicable cancellation deadlines before any payment is taken.",
                "الإفصاح المسبق قبل الالتزام: يفصل كل عرض سعر مكتوب بين أتعاب أوايكند بالريال القطري ورسوم الإقامة والأطراف الثالثة، ويحدد الجهة المستلمة ومواعيد الإلغاء لكل طرف قبل أي سداد."
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "Hotel & independent provider terms: Direct hotel accommodation payments and other external provider services booked directly with a supplier remain subject to that provider's own disclosed booking and cancellation terms.",
                "شروط الفنادق والمزودين المستقلين: تخضع دفعات الإقامة الفندقية المباشرة وأي خدمات متعاقد عليها مباشرة مع مزود خارجي لشروط الإلغاء المعتمدة لدى ذلك المزود."
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "Deposits & third-party supplier commitments (Subject to Legal Review): Awakened does not apply an automatic fixed deposit percentage or automatically treat third-party costs as non-refundable. Where a specific deposit or pass-through deduction for committed external supplier charges applies to an itinerary, it is proposed in writing before commitment only where permitted under Qatar Consumer Protection Law (Law No. 8 of 2008) and approved by qualified Qatar legal counsel.",
                "الودائع والتزامات الأطراف الثالثة (تخضع للمراجعة القانونية): لا تفرض أوايكند نسبة عربون ثابتة تلقائياً ولا تعتبر جميع تكاليف الأطراف الثالثة غير مستردة تلقائياً. ولا يُطبق أي شرط عربون أو خصم لالتزامات موردين خارجيين إلا عند النص عليه كتابياً ومسبقاً قبل الالتزام وبما يتوافق مع قانون حماية المستهلك القطري واعتماد المستشار القانوني."
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "Processing & Awakened cancellations: For eligible refunds on sums paid directly to Awakened, refunds are issued via the original payment method within 5–14 business days. If Awakened cancels or reschedules an event or retreat coordination, you may choose a full refund of Awakened fees paid or transfer to an agreed new date.",
                "المعالجة وإلغاء أوايكند: تُرد المبالغ المستحقة مما دُفع مباشرة لأوايكند عبر وسيلة الدفع الأصلية خلال 5–14 يوم عمل. وإذا ألغت أوايكند فعالية أو أعادت جدولتها، يمكنكم اختيار الاسترداد الكامل أو الانتقال إلى موعد بديل متفق عليه."
              )}
            </li>
          </ul>

          {/* B6 */}
          <h2 style={h2Style}>{t("B6. Community Memberships & Curated Book Club (Coming Soon — Waitlist Only)", "ب6. عضويات المجتمع ونادي الكتاب المختار (قريباً — قائمة انتظار فقط)")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Community membership tiers and the Curated Book Club are currently marked as <strong>Coming Soon — Join the Waitlist</strong> and are not open for paid registration. No automated recurring membership billing or active QAR membership fee is currently offered on the website. Applicable QAR pricing, schedule, and cancellation/refund terms will be published and confirmed in writing prior to opening any paid registration.
              </>,
              <>
                تُصنَّف عضويات المجتمع ونادي الكتاب المختار حالياً كخدمات <strong>قريباً — انضم لقائمة الانتظار</strong> وليست مفتوحة للتسجيل المدفوع. ولا يوجد حالياً دفع متكرر آلي أو رسوم عضوية مفعّلة على الموقع، وسيتم نشر الأسعار بالريال القطري وشروط الإلغاء والاسترداد وتأكيدها كتابياً قبل فتح التسجيل المدفوع.
              </>
            )}
          </p>

          {/* B7 */}
          <h2 style={h2Style}>{t("B7. Corporate Programmes, Corporate Retreats & Signed SOW", "ب7. البرامج والرحلات المؤسسية وعلاقتها بوثيقة نطاق العمل (SOW)")}</h2>
          <p style={pStyle}>
            {t(
              "Initial corporate enquiries and scoping discussions require no upfront payment or deposit. Executed Corporate Agreements / Statements of Work (SOW) govern first—separating Awakened's programme/coordination fees from third-party hotel accommodation and direct venue charges, and defining milestone billing, rescheduling notice, and any explicitly agreed deposit or third-party cost terms. Only where an executed SOW is silent on a point does this general Refund Policy apply (B5 for retreats and B2/B3 for sessions).",
              "لا تتطلب الاستفسارات المؤسسية الأولية ومناقشات تحديد النطاق أي دفع مسبق أو وديعة. وتخضع الاتفاقيات المؤسسية ووثائق نطاق العمل (SOW) الموقعة أولاً لأحكامها—مع فصل أتعاب أوايكند عن رسوم الإقامة والمواقع المباشرة، وتحديد الفوترة ومواعيد إعادة الجدولة وأي شروط متفق عليها. ولا تُطبق سياسة الاسترداد العامة هذه (ب5 للرحلات وب2/ب3 للجلسات) إلا عند خلو الوثيقة من نص خاص."
            )}
          </p>

          {/* B8 */}
          <h2 style={h2Style}>{t("B8. Mistakes and Duplicate Charges", "ب8. الأخطاء والرسوم المكررة")}</h2>
          <p style={pStyle}>
            {t(
              <>
                If you are charged twice, charged the wrong amount, or we fail to deliver what you paid for, we will refund the difference in full within 5 business days of confirming it.
              </>,
              <>
                إذا خُصم منكم مبلغ مرتين، أو خُصم مبلغ خاطئ، أو أخفقنا في تقديم ما دفعتم ثمنه، فسنرد الفرق كاملًا خلال 5 أيام عمل من تأكيد ذلك.
              </>
            )}
          </p>

          {/* B9 */}
          <h2 style={h2Style}>{t("B9. How to Request a Refund", "ب9. كيفية طلب الاسترداد")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Email <a href="mailto:info@gotawakened.com" style={{ color: "var(--brand-forest)", fontWeight: "bold" }}>info@gotawakened.com</a> with your name (or your client code), the date of payment, and the details of your request. We reply within 5 business days. Approved refunds are issued through SkipCash and appear within 5–14 business days, depending on your bank. Partial refunds are possible.
              </>,
              <>
                راسلونا على <a href="mailto:info@gotawakened.com" style={{ color: "var(--brand-forest)", fontWeight: "bold" }}>info@gotawakened.com</a> مع ذكر اسمكم (أو رمز العميل الخاص بكم) وتاريخ الدفع وتفاصيل طلبكم. نرد خلال 5 أيام عمل. تُصرف المبالغ المستردة المعتمدة عبر سكيب كاش وتظهر خلال 5–14 يوم عمل، حسب البنك الخاص بكم. والاسترداد الجزئي ممكن.
              </>
            )}
          </p>

          {/* B10 */}
          <h2 style={h2Style}>{t("B10. Dispute Resolution & Legal Review Note", "ب10. تسوية النزاعات وملاحظة المراجعة القانونية")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Please contact us first so we can resolve any issue amicably. If we cannot reach an agreement, you may contact the Ministry of Commerce and Industry’s Consumer Protection Department or the competent courts. Provisions relating to any agreed booking deposits, retreat cancellation deductions, third-party provider liabilities, and pro-rata refund adjustments remain subject to formal confirmation under Qatar Consumer Protection Law (Law No. 8 of 2008) by qualified Qatar legal counsel.
              </>,
              <>
                يرجى التواصل معنا أولًا لنحل الأمر وديًا. وإذا تعذّر ذلك، يمكنكم التواصل مع إدارة حماية المستهلك في وزارة التجارة والصناعة أو مع المحاكم المختصة. وتخضع الأحكام المتعلقة بعرابين التخطيط غير المستردة، وخصومات إلغاء الرحلات، ومسؤوليات الأطراف الثالثة، وشروط الاسترداد للمراجعة والاعتماد الرسمي من قِبل مستشار قانوني مرخص في قطر وفق قانون حماية المستهلك (القانون رقم 8 لسنة 2008).
              </>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
