import { useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../i18n/LanguageContext";
import { PhoneInputWithCountry } from "./PhoneInputWithCountry";

export function RetreatEnquiryModal({ retreatEn, retreatAr, onClose }) {
  const { t, lang } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const fontHead = isAr ? "var(--font-arabic)" : "var(--font-heading)";
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dates: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const set = (k) => (v) =>
    setForm((f) => ({
      ...f,
      [k]: v,
    }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (e.target.website?.value) {
      setSubmitted(true);
      return;
    }
    setSubmitting(true);
    try {
      const adminApiBase =
        import.meta.env.VITE_ADMIN_API_URL ||
        "https://awakened-admin.vercel.app";
      const messageContent = [
        form.message,
        form.dates ? `Preferred dates: ${form.dates}` : null,
      ]
        .filter(Boolean)
        .join("\n\n");

      await fetch(`${adminApiBase}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: form.name,
          email: form.email,
          phone: form.phone || undefined,
          inquiry_type: "general",
          subject: "Home Enquiry Modal",
          message: messageContent || undefined,
          source_page: "/",
          referrer: document.referrer || undefined,
        }),
      });
    } catch (err) {
      console.error("[Awakened] Home inquiry submission error:", err);
    }
    fetch("/api/enquiry/reply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        interest: "Home Page Enquiry",
        message: form.message || undefined,
      }),
    }).catch(() => {});
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputDir = isAr ? "rtl" : "ltr";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "var(--brand-forest-overlay)",
        backdropFilter: "blur(6px)",
      }}
      onClick={onClose}
    >
      <div
        data-aw-anim=""
        className="relative w-full max-w-lg overflow-y-auto"
        style={{
          background: "var(--brand-cream)",
          maxHeight: "90vh",
          animation: "aw-modal-in 0.35s ease-out both",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-8 pt-8 pb-6"
          style={{
            borderBottom: "1px solid var(--brand-cream-warm)",
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.65rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "var(--brand-sage)",
                  marginBottom: 4,
                }}
              >
                {t("Retreat Enquiry", "استفسار رحلة عافية")}
              </p>
              <h3
                style={{
                  fontFamily: fontHead,
                  fontSize: "1.4rem",
                  color: "var(--brand-forest)",
                  fontStyle: "italic",
                }}
              >
                {t(retreatEn, retreatAr)}
              </h3>
            </div>
            <button
              onClick={onClose}
              aria-label={t("Close", "إغلاق")}
              style={{
                color: "var(--brand-sage)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "1.4rem",
                lineHeight: 1,
                marginTop: 2,
              }}
            >
              ×
            </button>
          </div>
        </div>
        <div className="px-8 py-7">
          {submitted ? (
            <div className="py-6 text-center">
              <div
                className="w-10 h-px mx-auto mb-6"
                style={{
                  background: "var(--brand-sage-mid)",
                }}
              />
              <p
                style={{
                  fontFamily: fontHead,
                  fontSize: "1.5rem",
                  color: "var(--brand-forest)",
                  fontStyle: "italic",
                  marginBottom: 8,
                }}
              >
                {t("Thank you", "شكرًا لك")}
              </p>
              <p
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.88rem",
                  color: "var(--brand-forest-mid)",
                  lineHeight: 1.7,
                }}
              >
                {t("We'll be in touch within 48 hours.", "سنتواصل معك خلال 48 ساعة.")}
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <input
                type="text"
                name="website"
                autoComplete="off"
                tabIndex={-1}
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
              />
              <input
                required
                aria-label={t("Full name", "الاسم الكامل")}
                placeholder={t("Full name", "الاسم الكامل")}
                value={form.name}
                onChange={(e) => set("name")(e.target.value)}
                style={{
                  fontFamily: fontBody,
                  background: "var(--brand-cream)",
                  color: "var(--brand-forest)",
                  border: "1px solid var(--brand-cream-warm)",
                  outline: "none",
                  fontSize: "0.88rem",
                  lineHeight: 1.6,
                  width: "100%",
                  padding: "0.75rem 0.9rem",
                  borderRadius: 0,
                  direction: inputDir,
                }}
              />
              <input
                required
                type="email"
                aria-label={t("Email address", "البريد الإلكتروني")}
                placeholder={t("Email address", "البريد الإلكتروني")}
                value={form.email}
                onChange={(e) => set("email")(e.target.value)}
                style={{
                  fontFamily: fontBody,
                  background: "var(--brand-cream)",
                  color: "var(--brand-forest)",
                  border: "1px solid var(--brand-cream-warm)",
                  outline: "none",
                  fontSize: "0.88rem",
                  lineHeight: 1.6,
                  width: "100%",
                  padding: "0.75rem 0.9rem",
                  borderRadius: 0,
                  direction: inputDir,
                }}
              />
              <PhoneInputWithCountry
                value={form.phone}
                onChange={(val) => set("phone")(val)}
                placeholder={t("Phone / WhatsApp", "الهاتف / واتساب")}
                variant="cream"
              />
              <input
                aria-label={t("Preferred dates (if known)", "التواريخ المفضلة (إن عُرفت)")}
                placeholder={t("Preferred dates (if known)", "التواريخ المفضلة (إن عُرفت)")}
                value={form.dates}
                onChange={(e) => set("dates")(e.target.value)}
                style={{
                  fontFamily: fontBody,
                  background: "var(--brand-cream)",
                  color: "var(--brand-forest)",
                  border: "1px solid var(--brand-cream-warm)",
                  outline: "none",
                  fontSize: "0.88rem",
                  lineHeight: 1.6,
                  width: "100%",
                  padding: "0.75rem 0.9rem",
                  borderRadius: 0,
                  direction: inputDir,
                }}
              />
              <textarea
                rows={3}
                aria-label={t("Additional notes", "ملاحظات إضافية")}
                placeholder={t("Anything else we should know?", "أي شيء آخر يجب أن نعرفه؟")}
                value={form.message}
                onChange={(e) => set("message")(e.target.value)}
                style={{
                  fontFamily: fontBody,
                  background: "var(--brand-cream)",
                  color: "var(--brand-forest)",
                  border: "1px solid var(--brand-cream-warm)",
                  outline: "none",
                  fontSize: "0.88rem",
                  lineHeight: 1.6,
                  width: "100%",
                  padding: "0.75rem 0.9rem",
                  borderRadius: 0,
                  direction: inputDir,
                  resize: "vertical",
                }}
              />
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, textAlign: "start" }}>
                <input
                  type="checkbox"
                  id="home-enquiry-consent"
                  required
                  style={{ marginTop: 4, accentColor: "var(--brand-sage)", flexShrink: 0, cursor: "pointer" }}
                />
                <label
                  htmlFor="home-enquiry-consent"
                  style={{
                    fontFamily: fontBody,
                    fontSize: isAr ? "0.8rem" : "0.74rem",
                    color: "var(--brand-forest-mid)",
                    lineHeight: 1.6,
                    cursor: "pointer",
                    userSelect: "none",
                  }}
                >
                  {isAr ? (
                    <>
                      لقد قرأت وأوافق على{" "}
                      <Link to="/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--brand-forest)", textDecoration: "underline", fontWeight: 600 }}>
                        سياسة الخصوصية
                      </Link>{" "}
                      و{" "}
                      <Link to="/terms" target="_blank" rel="noopener noreferrer" style={{ color: "var(--brand-forest)", textDecoration: "underline", fontWeight: 600 }}>
                        الشروط والأحكام
                      </Link>
                      .
                    </>
                  ) : (
                    <>
                      I have read and agree to the{" "}
                      <Link to="/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--brand-forest)", textDecoration: "underline", fontWeight: 600 }}>
                        Privacy Policy
                      </Link>{" "}
                      and{" "}
                      <Link to="/terms" target="_blank" rel="noopener noreferrer" style={{ color: "var(--brand-forest)", textDecoration: "underline", fontWeight: 600 }}>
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
                style={{
                  fontFamily: fontBody,
                  fontSize: "0.7rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  background: "var(--brand-forest)",
                  color: "var(--brand-gold)",
                  border: "none",
                  padding: "14px 32px",
                  cursor: submitting ? "wait" : "pointer",
                  opacity: submitting ? 0.7 : 1,
                  transition: "opacity 0.3s",
                }}
              >
                {submitting ? t("Sending…", "جارٍ الإرسال…") : t("Send Enquiry", "إرسال الاستفسار")}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
