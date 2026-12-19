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
          <h2 style={h2Style}>{t("B1. Coaching Needs & Matching Session (Paid Primary Session)", "ب1. جلسة تحديد الاحتياجات والمواءمة (الجلسة الأولى المدفوعة)")}</h2>
          <ul style={{ ...pStyle, paddingLeft: isAr ? 0 : 20, paddingRight: isAr ? 20 : 0 }}>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Reschedule or cancel at least 24 hours before:</strong> free rescheduling, or a full refund.</>,
                <><strong>إعادة الجدولة أو الإلغاء قبل 24 ساعة على الأقل:</strong> إعادة جدولة مجانية، أو استرداد كامل للمبلغ.</>
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                <><strong>Package Credit (Core &amp; Immersive):</strong> If you purchase a standalone 90-minute Coaching Needs Assessment (QAR 1,250) and later enrol in a Core or Immersive package, the QAR 1,250 assessment fee is credited in full toward that package. Starter already bundles 1 assessment and 2 coaching sessions as an introductory 3-appointment package (assessment credit does not apply separately to Starter).</>,
                <><strong>رصيد التقييم (للباقة الأساسية والمكثفة):</strong> عند شراء جلسة تقييم الاحتياجات (٩٠ دقيقة · ١٬٢٥٠ ر.ق) منفردةً ثم الاشتراك لاحقاً في الباقة الأساسية (Core) أو المكثفة (Immersive)، يُخصم رسم التقييم كاملاً من قيمة الباقة. أما باقة البداية (Starter) فتتضمن أصلاً جلسة تقييم واحدة وجلستي توجيه (٣ مواعيد).</>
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
                "After the matching session has taken place: the fee is not refundable, because the personalised needs evaluation and advisor matching work has been delivered. If you are not fully satisfied with your advisor match, we will re-match you once at no additional charge.",
                "بعد انعقاد جلسة المواءمة: لا يُسترد المبلغ، نظراً لتقديم خدمة تقييم الاحتياجات والمواءمة الاستشارية المخصصة بالفعل. وإذا رغبتم في مواءمة بديلة، فسنعيد مطابقتكم بمستشار آخر مرة واحدة دون أي رسوم إضافية."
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
            <li style={{ marginBottom: 10 }}>
              {t(
                "After the assessment has taken place: the fee is not refundable, because the assessment and matching work has been delivered. If you are not satisfied with your matches, we will re-match you once at no charge.",
                "بعد إجراء التقييم: لا يُسترد الرسم، لأن عمل التقييم والمطابقة قد قُدِّم بالفعل. وإذا لم ترضوا عن المطابقات المقترحة، فسنعيد مطابقتكم مرة واحدة دون رسوم إضافية."
              )}
            </li>
          </ul>

          {/* B3 */}
          <h2 style={h2Style}>{t("B3. Follow-Up Single Sessions & Long-Term Mentoring", "ب3. جلسات المتابعة الفردية والإرشاد طويل الأمد")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Where follow-up 60-minute single sessions or structured Long-Term Mentoring (6–12+ months with eligible Advanced Specialist or Signature mentors) are arranged after your Coaching Needs Assessment and advisor match, their individual QAR rate (aligned to the matched professional’s Standing tier and Expertise classification), session duration, and mentoring checkpoint cadence are confirmed in writing prior to booking. Clients remain free to pause, switch mentor once at no charge, or conclude future unbooked/unused mentoring sessions with standard 24-hour notice. The same cancellation rules as B2 apply to scheduled sessions: at least 24 hours’ notice to reschedule or cancel in full; 50% refund between 4–24 hours; non-refundable under 4 hours or for no-shows; and sessions cancelled by Awakened are rescheduled or refunded in full.
              </>,
              <>
                عند ترتيب جلسات متابعة فردية (٦٠ دقيقة) أو مسار إرشاد طويل الأمد (٦–١٢+ شهراً مع مرشدين معتمدين من المستويات المتقدمة أو النخبة) بعد جلسة تقييم الاحتياجات والمواءمة، يُؤكَّد سعرها بالريال القطري (وفق المستوى المهني وتصنيف الخبرة) ومدتها وإيقاع المراجعات الدورية كتابياً قبل الحجز. ويبقى العميل حراً في الإيقاف المؤقت أو تغيير المرشد مرة واحدة دون رسوم أو إنهاء الجلسات المستقبلية غير المستخدمة وفق الشروط الموضحة. وتسري على الجلسات المجدولة قواعد ب2: إشعار قبل 24 ساعة على الأقل لإعادة الجدولة أو الاسترداد الكامل؛ استرداد 50% بين 4 و24 ساعة؛ غير مستردة لأقل من 4 ساعات أو عدم الحضور؛ والجلسات الملغاة من قِبل أوايكند تُعاد جدولتها أو يُسترد ثمنها بالكامل.
              </>
            )}
          </p>

          {/* B4 */}
          <h2 style={h2Style}>{t("B4. Packages", "ب4. الباقات")}</h2>
          <ul style={{ ...pStyle, paddingLeft: isAr ? 0 : 20, paddingRight: isAr ? 20 : 0 }}>
            <li style={{ marginBottom: 10 }}>
              {t(
                "Packages apply across our network standing tiers (Established, Advanced Specialist, and Signature — e.g., Signature Premium Starter QAR 4,150, Premium Core QAR 8,250, and Premium Immersive QAR 16,250, each bundling 1 Awakened Needs Assessment plus 2, 5, or 11 coach-delivered 60-minute sessions) and are valid for 4 months from purchase.",
                "تُطرح الباقات عبر مستويات الشبكة المهنية (المختص المعتمد، والمختص المتقدّم، ومختص النخبة — مثل باقات النخبة: البداية المميزة ٤٬١٥٠ ر.ق والأساسية المميزة ٨٬٢٥٠ ر.ق والمكثفة المميزة ١٦٬٢٥٠ ر.ق، وتتضمن كل منها جلسة تقييم واحدة بالإضافة إلى ٢ أو ٥ أو ١١ جلسة توجيه مدتها ٦٠ دقيقة)، وتظل صالحة لمدة 4 أشهر من تاريخ الشراء."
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
                "After your first session: you may ask for a refund of unused sessions. We calculate it as the price paid minus the used sessions at the standard single-session price, so the package discount applies only to sessions you actually received.",
                "بعد جلستكم الأولى: يمكنكم طلب استرداد الجلسات غير المستخدمة. نحسبه بخصم الجلسات المستخدمة بسعر الجلسة الفردية المعتاد من المبلغ المدفوع، بحيث يسري خصم الباقة على الجلسات التي حصلتم عليها فقط."
              )}
            </li>
            <li style={{ marginBottom: 10 }}>
              {t(
                "Expired sessions are not refundable. If we cancel a session and cannot reschedule before expiry, the package is extended or refunded.",
                "الجلسات المنتهية الصلاحية غير قابلة للاسترداد. وإذا ألغينا جلسة ولم نتمكن من إعادة جدولتها قبل انتهاء الصلاحية، تُمدَّد الباقة أو يُسترد ثمنها."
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
                      <>The refundable amount is the amount paid, less the disclosed 20% non-refundable planning deposit (covering retreat curation, partner coordination and reservation administration) and any specifically disclosed non-recoverable third-party costs, subject to the applicable cancellation period and terms.</>,
                      <>المبلغ القابل للاسترداد هو المبلغ المدفوع، مخصوماً منه عربون التخطيط غير المسترد المُفصح عنه بنسبة 20% (والذي يغطي إعداد البرنامج والتنسيق مع الشركاء وإدارة الحجوزات) وأي تكاليف غير مستردة لأطراف ثالثة مُفصح عنها تحديداً قبل الحجز، وذلك وفقاً لفترة الإلغاء وشروطه المطبقة.</>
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
                      <>50% refund of amount paid (subject to any specifically disclosed non-recoverable third-party costs exceeding that balance).</>,
                      <>استرداد 50% من المبلغ المدفوع (مع مراعاة أي تكاليف غير مستردة لأطراف ثالثة مُفصح عنها قبل الحجز).</>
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
                      <>Non-refundable; you may transfer your place to another eligible participant with 7 days’ prior written notice (subject to partner venue/facilitator confirmation).</>,
                      <>غير مسترد؛ ويجوز لكم نقل مقعدكم إلى مشارك مؤهل آخر بإشعار كتابي قبل 7 أيام على الأقل (رهن تأكيد الموقع الشريك).</>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>
            {t(
              <>
                <strong>Payment recipient, deposit scope &amp; pre-booking disclosures:</strong> Prior to booking confirmation, Awakened discloses in writing: (a) total QAR price, (b) the 20% planning deposit amount and what it covers, (c) specifically disclosed non-recoverable third-party venue or catering costs, (d) refund eligibility and cancellation deadlines, and (e) whether funds are paid to Awakened (in which case Awakened processes eligible refunds within 5–14 business days via SkipCash / original method) or paid directly to an external hospitality partner (in which case that partner’s disclosed refund processing applies). If Awakened cancels or changes the date, you may transfer to the new date or receive a full refund of sums paid to Awakened. Leaving a retreat early does not entitle you to a refund.
              </>,
              <>
                <strong>الجهة المستلمة للدفع ونطاق العربون والإفصاح المسبق:</strong> قبل تأكيد الحجز، تفصح أوايكند كتابياً عن: (أ) السعر الإجمالي بالريال القطري، (ب) قيمة عربون التخطيط (20%) وما يغطيه، (ج) أي تكاليف غير مستردة لأطراف ثالثة، (د) أهلية الاسترداد ومواعيد الإلغاء، و(هـ) ما إذا كانت المدفوعات تُسدَّد لأوايكند (حيث تعالج أوايكند الاسترداد المستحق خلال 5–14 يوم عمل عبر وسيلة الدفع الأصلية) أو مباشرة لموقع ضيافة شريك. وإذا ألغت أوايكند الرحلة أو غيّرت موعدها، يحق لكم الانتقال للموعد الجديد أو استرداد ما دفعتموه لأوايكند بالكامل. ولا تمنح المغادرة المبكرة للرحلة حقاً في الاسترداد.
              </>
            )}
          </p>

          {/* B6 */}
          <h2 style={h2Style}>{t("B6. Memberships and Recurring Payments", "ب6. العضويات والمدفوعات المتكررة")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Membership payments recur through SkipCash on the date shown at checkout. You may cancel any time, effective from the next billing date, with 7 days’ notice. We do not refund a billing period already started. If a payment fails, we will contact you and may pause access.
              </>,
              <>
                تتكرر مدفوعات العضوية عبر سكيب كاش في التاريخ المعروض عند الدفع. يمكنكم الإلغاء في أي وقت، ويسري الإلغاء من تاريخ الفوترة التالي، بإشعار قبل 7 أيام. ولا نسترد فترة فوترة بدأت بالفعل. وإذا فشلت عملية دفع، فسنتواصل معكم وقد نوقف الوصول مؤقتًا.
              </>
            )}
          </p>

          {/* B7 */}
          <h2 style={h2Style}>{t("B7. Corporate Programmes & Relationship to Signed SOW", "ب7. البرامج المؤسسية وعلاقتها بوثيقة نطاق العمل (SOW)")}</h2>
          <p style={pStyle}>
            {t(
              "Corporate programmes and corporate retreats are governed first by the executed Corporate Agreement / Statement of Work (SOW), which defines milestone billing, 30-day rescheduling notice, planning deposit allocation, and non-recoverable third-party venue costs. Only where an executed SOW is silent on a cancellation or refund point does this general Refund Policy apply (B5 for retreats and B3 for sessions).",
              "تخضع البرامج والرحلات المؤسسية أولاً للاتفاقية المؤسسية المكتوبة / وثيقة نطاق العمل (SOW) الموقعة، التي تحدد مراحل الفوترة وإشعار إعادة الجدولة (30 يوماً) وتخصيص عربون التخطيط والتزامات الأطراف الثالثة. ولا تُطبق سياسة الاسترداد العامة هذه (ب5 للرحلات وب3 للجلسات) إلا في المسائل التي لم تنص عليها وثيقة نطاق العمل."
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
          <h2 style={h2Style}>{t("B10. Dispute Resolution", "ب10. في حال الخلاف")}</h2>
          <p style={pStyle}>
            {t(
              <>
                Please contact us first so we can resolve any issue amicably. If we cannot reach an agreement, you may contact the Ministry of Commerce and Industry’s Consumer Protection Department or the competent courts.
              </>,
              <>
                يرجى التواصل معنا أولًا لنحل الأمر وديًا. وإذا تعذّر ذلك، يمكنكم التواصل مع إدارة حماية المستهلك في وزارة التجارة والصناعة أو مع المحاكم المختصة.
              </>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
