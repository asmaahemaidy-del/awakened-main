import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { useLanguage } from "../i18n/LanguageContext";
import { trackButtonEvent } from "../lib/analytics";

function LangSwitcher({ dark = true }) {
  const { lang, setLang } = useLanguage();
  const base = {
    fontFamily: "var(--font-sans)",
    fontSize: "0.7rem",
    letterSpacing: "0.12em",
    cursor: "pointer",
    background: "none",
    border: "none",
    padding: "2px 6px",
    lineHeight: 1,
    transition: "color 0.3s",
  };
  const activeColor = dark ? "#C9A84C" : "#1A2B1C";
  const inactiveColor = dark ? "var(--brand-sage-pale)" : "#3D5C42";
  const dividerColor = dark ? "var(--brand-sage-light)" : "#3D5C42";
  return (
    <div
      className="flex items-center gap-0"
      role="group"
      aria-label="Language selection"
      style={{ userSelect: "none" }}
    >
      <button
        type="button"
        onClick={() => {
          setLang("en");
          trackButtonEvent("language_switch", { label: "EN" });
        }}
        aria-pressed={lang === "en"}
        aria-label="Switch to English"
        style={{
          ...base,
          color: lang === "en" ? activeColor : inactiveColor,
          fontWeight: lang === "en" ? 600 : 400,
          textTransform: "uppercase",
        }}
      >
        EN
      </button>
      <span style={{ color: dividerColor, fontSize: "0.6rem", lineHeight: 1 }}>|</span>
      <button
        type="button"
        onClick={() => {
          setLang("ar");
          trackButtonEvent("language_switch", { label: "AR" });
        }}
        aria-pressed={lang === "ar"}
        aria-label="Switch to Arabic"
        style={{
          ...base,
          fontFamily: "var(--font-arabic)",
          fontSize: "0.82rem",
          letterSpacing: 0,
          color: lang === "ar" ? activeColor : inactiveColor,
          fontWeight: lang === "ar" ? 600 : 400,
        }}
      >
        ع
      </button>
    </div>
  );
}

export function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, t } = useLanguage();
  const isAr = lang === "ar";

  const mainLinks = [
    { href: "/", en: "Home", ar: "الرئيسية" },
    { href: "/about", en: "About Awakened", ar: "عن أوايكند" },
    { href: "/organizations", en: "Corporate Wellness", ar: "العافية المؤسسية" },
    { href: "/individuals", en: "Personal Coaching", ar: "التوجيه الفردي" },
    { href: "/retreats", en: "Retreats & Experiences", ar: "الرحلات والتجارب" },
    { href: "/experts", en: "Our Network", ar: "شبكتنا المهنية" },
    { href: "/contact", en: "Contact", ar: "تواصل معنا" },
  ];

  const moreDropItems = [
    { href: "/services", en: "All Services", ar: "جميع الخدمات" },
    { href: "/events", en: "Events", ar: "الفعاليات" },
    { href: "/community", en: "Community", ar: "المجتمع" },
    { href: "/library", en: "Library & Publications", ar: "المكتبة والإصدارات" },
    { href: "/partners", en: "Partners", ar: "الشركاء" },
    { href: "/book", en: "Pricing & Booking", ar: "الأسعار والحجز" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1120) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const headerIsDark = true;
  const headerBg = scrolled
    ? "var(--brand-forest-overlay-deep)"
    : "var(--brand-forest-overlay-dark)";
  const headerBorderBottom = "1px solid var(--brand-gold-border)";

  const isActive = (href) => {
    const path = href.split("#")[0].split("?")[0];
    return location.pathname === path || (path !== "/" && location.pathname.startsWith(path));
  };

  const isMoreActive = moreDropItems.some((i) => isActive(i.href));
  const navTextColor = (active) => (active ? "var(--brand-sage-light)" : "var(--brand-sage-pale)");

  const labelStyle = {
    fontFamily: isAr ? "var(--font-arabic)" : "var(--font-sans)",
    fontSize: isAr ? "0.75rem" : "0.56rem",
    letterSpacing: isAr ? 0 : "0.1em",
    textTransform: isAr ? "none" : "uppercase",
    fontWeight: isAr ? 600 : 400,
  };

  const underlineStyle = (active) => ({
    position: "absolute",
    bottom: -4,
    height: 1,
    width: active ? "100%" : "0%",
    insetInlineStart: 0,
    background: "var(--brand-sage-light)",
    transition: "width 0.5s ease",
  });

  const flatLinkStyle = (active) => ({
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    transition: "color 0.3s",
    color: navTextColor(active),
    textDecoration: "none",
    whiteSpace: "nowrap",
  });

  return (
    <>
      <style>{`
        #hdr-desktop { display: none !important; }
        #hdr-mobile  { display: flex !important; }
        #hdr-drawer  { display: block; }
        @media (min-width: 1120px) {
          #hdr-desktop { display: flex !important; }
          #hdr-mobile  { display: none !important; }
          #hdr-drawer  { display: none !important; }
        }
        .nav-link:hover { color: #FFFFFF !important; }
        .nav-link:hover .nav-underline { width: 100% !important; }
        .drop-item:hover { background: var(--brand-forest-light) !important; }
        .drop-item:hover span { color: #FFFFFF !important; }
        .mob-sub-label { white-space: normal; word-break: break-word; text-align: start; line-height: 1.4; }
        .mob-svc-sub:hover { background: var(--brand-forest-light) !important; }
        html[lang="ar"] #hdr-mobile,
        html[dir="rtl"] #hdr-mobile {
          direction: ltr !important;
        }
      `}</style>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1e3,
          background: headerBg,
          borderBottom: headerBorderBottom,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          transition: "background 0.7s ease, border-color 0.7s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: "0 20px",
            position: "relative",
          }}
        >
          <div
            id="hdr-desktop"
            style={{
              height: 70,
              alignItems: "center",
              justifyContent: "space-between",
              flexDirection: isAr ? "row-reverse" : "row",
              gap: 12,
            }}
          >
            <Link to="/" aria-label="Awakened — Home" style={{ flexShrink: 0 }}>
              <img
                src="/images/logo-header-320.webp"
                srcSet="/images/logo-header-256.webp 256w, /images/logo-header-320.webp 320w, /images/logo-header-640.webp 640w"
                sizes="132px"
                width={132}
                height={42}
                decoding="async"
                alt="Awakened for Consultations and Reservations"
                style={{
                  height: 42,
                  width: "auto",
                  aspectRatio: "1024 / 323",
                  objectFit: "contain",
                  filter: "drop-shadow(0 0 10px rgba(201,168,76,0.22))",
                  transition: "filter 0.5s ease",
                }}
              />
            </Link>

            <nav
              aria-label="Main navigation"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "clamp(8px, 0.95vw, 16px)",
                flex: 1,
                justifyContent: "center",
                flexDirection: isAr ? "row-reverse" : "row",
                flexWrap: "nowrap",
                overflow: "visible",
              }}
            >
              {mainLinks.map((item) => (
                <Link key={item.href} to={item.href} className="nav-link" style={flatLinkStyle(isActive(item.href))}>
                  <span style={labelStyle}>{t(item.en, item.ar)}</span>
                  <span className="nav-underline" style={underlineStyle(isActive(item.href))} />
                </Link>
              ))}

              <div
                style={{ position: "relative" }}
                onMouseEnter={() => setMoreDropdownOpen(true)}
                onMouseLeave={() => setMoreDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setMoreDropdownOpen((v) => !v)}
                  aria-expanded={moreDropdownOpen}
                  className="nav-link"
                  style={{
                    ...flatLinkStyle(isMoreActive),
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  <span style={{ ...labelStyle, display: "flex", alignItems: "center", gap: 4 }}>
                    {t("More", "المزيد")}
                    <svg
                      width="9"
                      height="9"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        transition: "transform 0.25s",
                        transform: moreDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                        opacity: 0.7,
                      }}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                  <span className="nav-underline" style={underlineStyle(isMoreActive)} />
                </button>
                {moreDropdownOpen && (
                  <div
                    style={{
                      position: "absolute",
                      top: "calc(100% + 12px)",
                      left: "50%",
                      transform: "translateX(-50%)",
                      minWidth: 210,
                      background: "var(--brand-forest)",
                      border: "1px solid var(--brand-gold-border)",
                      boxShadow: "0 16px 40px var(--brand-forest-overlay-dark)",
                      zIndex: 2e3,
                      padding: "6px 0",
                      borderRadius: 4,
                    }}
                  >
                    {moreDropItems.map((s, i) => (
                      <Link
                        key={s.href}
                        to={s.href}
                        onClick={() => setMoreDropdownOpen(false)}
                        className="drop-item"
                        style={{
                          display: "block",
                          padding: "11px 24px",
                          textDecoration: "none",
                          textAlign: "center",
                          borderBottom:
                            i < moreDropItems.length - 1 ? "1px solid var(--brand-border-faint)" : "none",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: isAr ? "var(--font-arabic)" : "var(--font-sans)",
                            fontSize: isAr ? "0.85rem" : "0.7rem",
                            letterSpacing: isAr ? 0 : "0.1em",
                            textTransform: isAr ? "none" : "uppercase",
                            fontWeight: isAr ? 500 : 400,
                            color: isActive(s.href) ? "var(--brand-gold)" : "var(--brand-sage-light)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {t(s.en, s.ar)}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            <div
              style={{
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexDirection: isAr ? "row-reverse" : "row",
              }}
            >
              <Link
                to="/contact?category=corporate"
                data-ga-event="header_corporate_enquiry"
                data-ga-category="header"
                style={{
                  padding: "7px 12px",
                  background: "var(--brand-gold)",
                  color: "var(--brand-forest)",
                  fontFamily: isAr ? "var(--font-arabic)" : "var(--font-sans)",
                  fontSize: isAr ? "0.75rem" : "0.55rem",
                  letterSpacing: isAr ? 0 : "0.1em",
                  textTransform: isAr ? "none" : "uppercase",
                  fontWeight: 600,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  border: "1px solid var(--brand-gold)",
                  transition: "opacity 0.25s",
                }}
              >
                {t("Corporate Enquiry", "استفسار مؤسسي")}
              </Link>
              <Link
                to="/contact?category=coaching"
                data-ga-event="header_private_consultation"
                data-ga-category="header"
                style={{
                  padding: "7px 12px",
                  background: "transparent",
                  color: "var(--brand-gold)",
                  fontFamily: isAr ? "var(--font-arabic)" : "var(--font-sans)",
                  fontSize: isAr ? "0.75rem" : "0.55rem",
                  letterSpacing: isAr ? 0 : "0.1em",
                  textTransform: isAr ? "none" : "uppercase",
                  fontWeight: 600,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  border: "1px solid var(--brand-gold)",
                  transition: "background 0.25s, color 0.25s",
                }}
              >
                {t("Request a Private Consultation", "طلب استشارة خاصة")}
              </Link>
              <LangSwitcher dark={headerIsDark} />
            </div>
          </div>

          <div
            id="hdr-mobile"
            style={{
              height: 64,
              alignItems: "center",
              justifyContent: "space-between",
              direction: "ltr",
              position: "relative",
            }}
          >
            {isAr ? (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: 10, zIndex: 1 }}>
                  <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMobileMenuOpen}
                    className="hamburger-btn"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 42,
                      height: 42,
                      borderRadius: 6,
                      flexShrink: 0,
                      background: "var(--brand-gold-bg)",
                      border: "1px solid var(--brand-gold-border)",
                      color: "var(--brand-gold)",
                      cursor: "pointer",
                      transition: "background 0.2s, border-color 0.2s",
                    }}
                  >
                    {isMobileMenuOpen ? (
                      <X size={20} strokeWidth={1.8} />
                    ) : (
                      <span style={{ fontSize: "1.35rem", lineHeight: 1, fontFamily: "sans-serif" }}>☰</span>
                    )}
                  </button>
                  <LangSwitcher dark={headerIsDark} />
                </div>
                <Link to="/" aria-label="Awakened — Home" style={{ flexShrink: 0, zIndex: 1 }}>
                  <img
                    src="/images/logo-header-256.webp"
                    srcSet="/images/logo-header-256.webp 256w, /images/logo-header-320.webp 320w, /images/logo-header-640.webp 640w"
                    sizes="127px"
                    width={127}
                    height={40}
                    decoding="async"
                    alt="Awakened for Consultations and Reservations"
                    style={{
                      height: 40,
                      width: "auto",
                      aspectRatio: "1024 / 323",
                      objectFit: "contain",
                      filter: "drop-shadow(0 0 10px rgba(201,168,76,0.22))",
                      transition: "filter 0.5s ease",
                    }}
                  />
                </Link>
              </>
            ) : (
              <>
                <Link to="/" aria-label="Awakened — Home" style={{ flexShrink: 0, zIndex: 1 }}>
                  <img
                    src="/images/logo-header-256.webp"
                    srcSet="/images/logo-header-256.webp 256w, /images/logo-header-320.webp 320w, /images/logo-header-640.webp 640w"
                    sizes="127px"
                    width={127}
                    height={40}
                    decoding="async"
                    alt="Awakened for Consultations and Reservations"
                    style={{
                      height: 40,
                      width: "auto",
                      aspectRatio: "1024 / 323",
                      objectFit: "contain",
                      filter: "drop-shadow(0 0 10px rgba(201,168,76,0.22))",
                      transition: "filter 0.5s ease",
                    }}
                  />
                </Link>
                <div style={{ display: "flex", alignItems: "center", gap: 10, zIndex: 1 }}>
                  <LangSwitcher dark={headerIsDark} />
                  <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMobileMenuOpen}
                    className="hamburger-btn"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 42,
                      height: 42,
                      borderRadius: 6,
                      flexShrink: 0,
                      background: "var(--brand-gold-bg)",
                      border: "1px solid var(--brand-gold-border)",
                      color: "var(--brand-gold)",
                      cursor: "pointer",
                      transition: "background 0.2s, border-color 0.2s",
                    }}
                  >
                    {isMobileMenuOpen ? (
                      <X size={20} strokeWidth={1.8} />
                    ) : (
                      <span style={{ fontSize: "1.35rem", lineHeight: 1, fontFamily: "sans-serif" }}>☰</span>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>

          {isMobileMenuOpen && (
            <div
              id="hdr-drawer"
              style={{
                position: "absolute",
                top: "100%",
                left: -20,
                right: -20,
                background: "var(--brand-forest-overlay-deep)",
                borderTop: "1px solid var(--brand-gold-border)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                maxHeight: "calc(100dvh - 64px)",
                overflowY: "auto",
                direction: isAr ? "rtl" : "ltr",
                zIndex: 200,
              }}
            >
              <nav aria-label="Mobile navigation" style={{ display: "flex", flexDirection: "column" }}>
                {mainLinks.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "15px 24px",
                      textDecoration: "none",
                      borderBottom: "1px solid var(--brand-forest-mid)",
                      color: isActive(item.href) ? "var(--brand-gold)" : "var(--brand-cream)",
                      transition: "color 0.15s",
                    }}
                  >
                    <span
                      className="mob-sub-label"
                      style={{
                        fontFamily: isAr ? "var(--font-arabic)" : "var(--font-sans)",
                        fontSize: isAr ? "1rem" : "0.72rem",
                        letterSpacing: isAr ? 0 : "0.18em",
                        textTransform: isAr ? "none" : "uppercase",
                        fontWeight: isAr ? 600 : 500,
                      }}
                    >
                      {t(item.en, item.ar)}
                    </span>
                  </Link>
                ))}

                <div style={{ borderBottom: "1px solid var(--brand-forest-mid)" }}>
                  <button
                    type="button"
                    onClick={() => setMobileMoreOpen((prev) => !prev)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                      padding: "15px 24px",
                      background: "transparent",
                      border: "none",
                      color: isMoreActive ? "var(--brand-gold)" : "var(--brand-cream)",
                      cursor: "pointer",
                      transition: "color 0.15s",
                    }}
                  >
                    <span
                      className="mob-sub-label"
                      style={{
                        fontFamily: isAr ? "var(--font-arabic)" : "var(--font-sans)",
                        fontSize: isAr ? "1rem" : "0.72rem",
                        letterSpacing: isAr ? 0 : "0.18em",
                        textTransform: isAr ? "none" : "uppercase",
                        fontWeight: isAr ? 600 : 500,
                      }}
                    >
                      {t("More", "المزيد")}
                    </span>
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        transition: "transform 0.25s",
                        transform: mobileMoreOpen ? "rotate(180deg)" : "rotate(0deg)",
                        opacity: 0.7,
                        flexShrink: 0,
                      }}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  {mobileMoreOpen && (
                    <div style={{ background: "var(--brand-forest-overlay-dark)" }}>
                      {moreDropItems.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="mob-svc-sub"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            padding: "13px 24px",
                            textDecoration: "none",
                            borderTop: "1px solid var(--brand-border-faint)",
                            color: isActive(item.href) ? "var(--brand-gold)" : "var(--brand-sage-light)",
                            transition: "color 0.15s",
                          }}
                        >
                          <span
                            className="mob-sub-label"
                            style={{
                              fontFamily: isAr ? "var(--font-arabic)" : "var(--font-sans)",
                              fontSize: isAr ? "0.9rem" : "0.65rem",
                              letterSpacing: isAr ? 0 : "0.15em",
                              textTransform: isAr ? "none" : "uppercase",
                              fontWeight: isAr ? 500 : 400,
                            }}
                          >
                            {t(item.en, item.ar)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    padding: "20px 24px",
                    borderTop: "1px solid var(--brand-gold-border)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <Link
                    to="/contact?category=corporate"
                    data-ga-event="mobile_corporate_enquiry"
                    data-ga-category="header"
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      display: "block",
                      textAlign: "center",
                      background: "var(--brand-gold)",
                      color: "var(--brand-forest)",
                      padding: "13px 24px",
                      borderRadius: 4,
                      fontFamily: isAr ? "var(--font-arabic)" : "var(--font-sans)",
                      fontSize: isAr ? "0.95rem" : "0.68rem",
                      letterSpacing: isAr ? 0 : "0.16em",
                      textTransform: isAr ? "none" : "uppercase",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    {t("Corporate Enquiry", "استفسار مؤسسي")}
                  </Link>
                  <Link
                    to="/contact?category=coaching"
                    data-ga-event="mobile_private_consultation"
                    data-ga-category="header"
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      display: "block",
                      textAlign: "center",
                      border: "1px solid var(--brand-gold)",
                      padding: "13px 24px",
                      borderRadius: 4,
                      fontFamily: isAr ? "var(--font-arabic)" : "var(--font-sans)",
                      fontSize: isAr ? "0.95rem" : "0.68rem",
                      letterSpacing: isAr ? 0 : "0.16em",
                      textTransform: isAr ? "none" : "uppercase",
                      color: "var(--brand-gold)",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    {t("Request a Private Consultation", "طلب استشارة خاصة")}
                  </Link>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
