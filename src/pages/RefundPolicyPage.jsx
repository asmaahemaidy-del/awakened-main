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
          <h2 style={h2Style}>{t("B2. Subsequent Advisory Sessions", "ب2. الجلسات الاستشارية اللاحقة")}</h2>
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
                "Structured 4-session and 8-session coaching plans are quoted in QAR after matching based on your chosen independent professional's agreed rate, with final total QAR pricing, validity terms, and cancellation rules confirmed in writing prior to payment.",
                "تُسعَّر خطط التوجيه المكونة من ٤ جلسات أو ٨ جلسات بالريال القطري بعد المواءمة استناداً إلى رسوم المختص المستقل المختار، مع تأكيد السعر الإجمالي ومدة الصلاحية وشروط الإلغاء كتابياً قبل الدفع."
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                <>Within 14 days of purchase, if no session has been used: full refund.</>,
                <>خلال 14 يومًا من الشراء، إذا لم تُستخدم أي جلسة: استرداد كامل.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "After your first session: you may request a refund of unused sessions in your coaching plan; any refundable balance is calculated as the QAR plan total paid minus completed sessions at the confirmed single-session rate disclosed in your written confirmation (subject to applicable Qatar legal review).",
                "بعد جلستكم الأولى: يمكنكم طلب استرداد الجلسات غير المستخدمة في خطة التوجيه؛ ويُحتسب الرصيد القابل للاسترداد بخصم الجلسات المنفذة بسعر الجلسة الفردية المؤكَّد في تأكيد الخطة من المبلغ المدفوع بالريال القطري (مع مراعاة المراجعة القانونية في قطر)."
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "Expired sessions are not refundable. If Awakened or your matched professional cancels a session and cannot reschedule before expiry, the coaching plan is extended or unused sessions refunded.",
                "الجلسات المنتهية الصلاحية غير قابلة للاسترداد. وإذا ألغينا جلسة ولم نتمكن من إعادة جدولتها قبل انتهاء الصلاحية، تُمدَّد خطة التوجيه أو يُسترد رصيد الجلسات المتبقية."
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "You may switch advisor once at no charge, and keep your remaining sessions.",
                "يمكنكم تغيير المستشار مرة واحدة دون رسوم، مع الاحتفاظ بجلساتكم المتبقية."
              )}
            </li>
          </ul>

          {/* B5 */}
          <h2 style={h2Style}>{t("B5. Retreats and Events", "ب5. رحلات العافية والرفاهية والفعاليات")}</h2>
          <div style={{ overflowX: "auto", marginBottom: 20 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid rgba(35, 62, 49, 0.12)", borderRadius: 4 }}>
              <thead>
                <tr>
                  <th style={tableHeaderStyle}>{t("When You Cancel", "عند الإلغاء")}</th>
                  <th style={tableHeaderStyle}>{t("Refund Amount", "الاسترداد")}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tableCellStyle}>
                    {t(
                      <>More than 60 days before the start</>,
                      <>قبل بدء رحلة العافية والرفاهية بأكثر من 60 يومًا</>
                    )}
                  </td>
                  <td style={tableCellStyle}>
                    {t(
                      <>For Awakened retreat coordination &amp; programme fees paid to Awakened: refundable less any specifically agreed and pre-disclosed non-recoverable third-party costs (any applicable booking deposit terms are confirmed in writing before payment and remain subject to formal Qatar legal review). Direct hotel accommodation payments remain subject to the hotel provider&rsquo;s own cancellation terms.</>,
                      <>لرسوم التنسيق والبرنامج المدفوعة لأوايكند: تُسترد مخصوماً منها أي تكاليف غير مستردة لأطراف ثالثة متفق عليها ومُفصح عنها مسبقاً تحديداً (وتُؤكَّد أي شروط عربون حجز كتابياً قبل الدفع وتخضع للمراجعة القانونية في قطر). أما مدفوعات الإقامة الفندقية المباشرة فتخضع لشروط الإلغاء الخاصة بمزود الفندق.</>
                    )}
                  </td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>
                    {t(
                      <>Between 30–60 days before start</>,
                      <>قبل موعد رحلة العافية والرفاهية بـ 30–60 يومًا</>
                    )}
                  </td>
                  <td style={tableCellStyle}>
                    {t(
                      <>50% refund of Awakened programme fees paid (subject to any specifically disclosed non-recoverable third-party costs; direct hotel payments follow the hotel provider&rsquo;s policy).</>,
                      <>استرداد 50% من رسوم برنامج أوايكند المدفوعة (مع مراعاة أي تكاليف غير مستردة لأطراف ثالثة مُفصح عنها، وتخضع دفعات الفندق المباشرة لسياسة الفندق).</>
                    )}
                  </td>
                </tr>
                <tr>
                  <td style={tableCellStyle}>
                    {t(
                      <>Fewer than 30 days before start, or no-show</>,
                      <>قبل أقل من 30 يومًا، أو عدم الحضور</>
                    )}
                  </td>
                  <td style={tableCellStyle}>
                    {t(
                      <>Non-refundable; you may transfer your programme place to another eligible participant with 7 days&rsquo; prior written notice (subject to partner venue/facilitator confirmation).</>,
                      <>غير مسترد؛ ويجوز لكم نقل مقعدكم في البرنامج إلى مشارك مؤهل آخر بإشعار كتابي قبل 7 أيام على الأقل (رهن تأكيد الموقع الشريك).</>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>
            {t(
              <>
                <strong>Payment recipient, accommodation settlement &amp; pre-booking disclosures:</strong> Awakened curates and coordinates retreat experiences with selected venues and independent service providers. Accommodation arrangements and payments are made directly with the relevant accommodation provider unless an alternative arrangement is expressly confirmed and legally authorised. Prior to any booking commitment, Awakened discloses in writing: (a) Awakened&rsquo;s QAR programme/coordination fees separated from hotel accommodation and third-party charges, (b) the exact payment recipient and refund processor for each charge, (c) any disclosed deposit terms and non-recoverable third-party costs (subject to Qatar legal review), and (d) separate cancellation deadlines for Awakened vs. external hospitality providers. For eligible refunds on sums paid directly to Awakened, Awakened processes refunds within 5–14 business days via SkipCash / original method. Leaving a retreat early does not entitle you to a refund.
              </>,
              <>
                <strong>الجهة المستلمة للدفع وسداد الإقامة والإفصاح المسبق:</strong> تتولى أوايكند تصميم تجارب الرحلات وتنسيقها مع المواقع المختارة ومقدمي الخدمات المستقلين، وتُجرى ترتيبات وسداد الإقامة الفندقية مباشرة مع مزود الإقامة المعني ما لم يُؤكَّد ترتيب بديل صراحةً وبشكل مرخَّص قانونياً. وقبل أي التزام، تفصح أوايكند كتابياً عن: (أ) أتعاب برنامج أوايكند بالريال القطري منفصلةً عن رسوم الإقامة والأطراف الثالثة، (ب) الجهة المستلمة ومعالج الاسترداد لكل رسوم، (ج) أي شروط عربون أو تكاليف غير مستردة لأطراف ثالثة، و(د) مواعيد الإلغاء لكل طرف. وتعالج أوايكند المبالغ المستحقة للاسترداد مما دُفع لها خلال 5–14 يوم عمل عبر وسيلة الدفع الأصلية. ولا تمنح المغادرة المبكرة حقاً في الاسترداد.
              </>
            )}
          </p>

          {/* B6 */}
          <h2 style={h2Style}>{t("B6. Community Memberships (Forthcoming — Waitlist / Enquiry Only)", "ب6. عضويات المجتمع (قريباً — قائمة انتظار / استفسار فقط)")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Community membership offerings are currently forthcoming and available by waitlist or enquiry only — no automated recurring membership billing is active on the website. Full membership pricing, billing frequency, and 7-day cancellation terms will be published and confirmed in writing prior to launching paid recurring memberships.
              </>,
              <>
                عضويات المجتمع قيد الإطلاق القادم ومتاحة حالياً لقائمة الانتظار أو الاستفسار فقط — ولا يوجد حالياً دفع متكرر آلي مفعّل عبر الموقع. سيتم نشر تفاصيل التسعير والفوترة وشروط الإلغاء بإشعار 7 أيام وتأكيدها كتابياً قبل تفعيل الاشتراكات المدفوعة.
              </>
            )}
          </p>

          {/* B7 */}
          <h2 style={h2Style}>{t("B7. Corporate Programmes, Corporate Retreats & Signed SOW", "ب7. البرامج والرحلات المؤسسية وعلاقتها بوثيقة نطاق العمل (SOW)")}</h2>
          <p style={pStyle}>
            {t(
              "Corporate programmes and corporate retreats are governed first by the executed Corporate Agreement / Statement of Work (SOW), which separates Awakened's programme/coordination fees from third-party hotel accommodation and direct venue charges, and defines milestone billing, 30-day rescheduling notice, and non-recoverable third-party venue costs. Only where an executed SOW is silent on a cancellation or refund point does this general Refund Policy apply (B5 for retreats and B3 for sessions).",
              "تخضع البرامج والرحلات المؤسسية أولاً للاتفاقية المؤسسية المكتوبة / وثيقة نطاق العمل (SOW) الموقعة، التي تفصل أتعاب أوايكند عن رسوم الإقامة الفندقية والمواقع المباشرة، وتحدد مراحل الفوترة وإشعار إعادة الجدولة (30 يوماً) والتزامات الأطراف الثالثة. ولا تُطبق سياسة الاسترداد العامة هذه (ب5 للرحلات وب3 للجلسات) إلا في المسائل التي لم تنص عليها وثيقة نطاق العمل."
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
