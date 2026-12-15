import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { forwardRef, useEffect, useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../i18n/LanguageContext";
import { isSensitiveRoute, loadConsentedTracking, trackButtonEvent } from "../lib/analytics";
import { cn } from "../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Button = forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(
        buttonVariants({
          variant,
          size,
          className,
        }),
      )}
      ref={ref}
      {...props}
    />
  );
});

Button.displayName = "Button";

const COOKIE_CONSENT_KEY = "c2_analytics_consent";
const COOKIE_CONSENT_EXPIRES_DAYS = 365;
const BANNER_RESET_KEY = "airo-banner-reset";

function initTracking() {
  if (typeof window === "undefined" || window.__SCC_INIT__) return;
  window.__SCC_INIT__ = true;
  window._signalsDataLayer = window._signalsDataLayer || [];

  const getSection = (el) => {
    if (el.closest("header")) return "header";
    if (el.closest("footer")) return "footer";
    if (el.closest("nav")) return "nav";
    if (el.closest("main")) return "main";
    return "page";
  };

  document.addEventListener(
    "click",
    (e) => {
      if (!window._allowCT || isSensitiveRoute()) return;
      const el = e.target?.closest('a, button, [role="button"]');
      if (!el) return;
      const explicitEvent = el.getAttribute("data-ga-event");
      const text = el.textContent?.trim()?.substring(0, 100) || "";
      const href = el.href || "";
      const type = el.tagName.toLowerCase() === "a" ? "link" : "button";
      let isExternal;
      if (href) {
        try {
          isExternal = new URL(href, location.origin).origin !== location.origin;
        } catch {}
      }
      trackButtonEvent(explicitEvent || "cta_click", {
        category: el.getAttribute("data-ga-category") || getSection(el),
        label: text || type,
        element_type: type,
        element_id: el.id || undefined,
        section: getSection(el),
        href: href || undefined,
        is_external: href ? isExternal : undefined,
      });
    },
    true,
  );
}

function CookieBanner() {
  const { lang, t } = useLanguage();
  const isAr = lang === "ar";
  const fontBody = isAr ? "var(--font-arabic)" : "var(--font-sans)";
  const [showBanner, setShowBanner] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const isEmbedded = typeof window !== "undefined" && window.parent !== window;
  const [hideForBuilderPreview, setHideForBuilderPreview] = useState(() => {
    if (!isEmbedded) return false;
    try {
      return sessionStorage.getItem(BANNER_RESET_KEY) !== "true";
    } catch {
      return true;
    }
  });

  useEffect(function checkConsent() {
    if (typeof window === "undefined") return;
    initTracking();
    const consentData = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consentData) {
      setShowBanner(true);
      setIsLoaded(true);
      return;
    }
    try {
      const consent = JSON.parse(consentData);
      const daysSinceConsent = (Date.now() - consent.timestamp) / (1e3 * 60 * 60 * 24);
      if (daysSinceConsent > COOKIE_CONSENT_EXPIRES_DAYS) {
        localStorage.removeItem(COOKIE_CONSENT_KEY);
        setShowBanner(true);
      } else {
        window._allowCT = Boolean(consent.analytics);
        if (window._allowCT) {
          loadConsentedTracking();
        }
      }
    } catch {
      localStorage.removeItem(COOKIE_CONSENT_KEY);
      setShowBanner(true);
    }
    setIsLoaded(true);
  }, []);

  function saveConsent(analytics) {
    localStorage.setItem(
      COOKIE_CONSENT_KEY,
      JSON.stringify({
        analytics,
        pixel: analytics,
        timestamp: Date.now(),
      }),
    );
    window._allowCT = analytics;
    if (analytics) {
      loadConsentedTracking();
    }
    window.dispatchEvent(
      new CustomEvent("cookie-consent-changed", {
        detail: {
          consented: analytics,
        },
      }),
    );
    setShowBanner(false);
  }

  function revokeConsent() {
    if (typeof window === "undefined") return;
    localStorage.removeItem(COOKIE_CONSENT_KEY);
    window._allowCT = false;
    window.dispatchEvent(
      new CustomEvent("cookie-consent-changed", {
        detail: {
          consented: false,
        },
      }),
    );
    setShowBanner(true);
  }

  useEffect(function exposeRevokeFunction() {
    if (typeof window === "undefined") return;
    window.revokeAnalyticsConsent = revokeConsent;
    return () => {
      delete window.revokeAnalyticsConsent;
    };
  }, []);

  useEffect(function listenForBuilderBuildComplete() {
    if (typeof window === "undefined" || window.parent === window) return;
    function handleMessage(event) {
      if (event.source !== window.parent) return;
      if (event.data?.type === "INITIAL_BUILD_COMPLETE") {
        saveConsent(true);
        setHideForBuilderPreview(true);
        try {
          sessionStorage.removeItem(BANNER_RESET_KEY);
        } catch {}
      }
      if (event.data?.type === "RESET_INITIAL_BUILD_HIDE") {
        setHideForBuilderPreview(false);
        try {
          sessionStorage.setItem(BANNER_RESET_KEY, "true");
        } catch {}
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  if (hideForBuilderPreview || !isLoaded || !showBanner) return null;
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t shadow-2xl"
      style={{
        background: "#141F15",
        borderColor: "rgba(201,168,76,0.35)",
        direction: isAr ? "rtl" : "ltr",
        fontFamily: fontBody,
      }}
      role="alertdialog"
      aria-live="polite"
      aria-label={t("Cookie & Meta Pixel consent banner", "إشعار الموافقة على ملفات تعريف الارتباط")}
      aria-describedby="cookie-banner-description"
      data-airo-non-editable
    >
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-sm font-semibold mb-1" style={{ color: "#C9A84C" }}>
              {t("Privacy & Cookie Preferences", "تفضيلات الخصوصية وملفات تعريف الارتباط")}
            </h3>
            <p id="cookie-banner-description" className="text-xs sm:text-sm leading-relaxed" style={{ color: "#D6E5D3" }}>
              {t(
                "We use essential cookies to keep the site working and, only with your consent, Google Analytics (GA4) and Meta Pixel to measure engagement. Analytics and Meta Pixel never load on assessment, consent, or booking-confirmation pages. Read our ",
                "نستخدم ملفات تعريف الارتباط الأساسية لتشغيل الموقع، وبموافقتك فقط نفعّل تحليلات جوجل (GA4) وMeta Pixel لقياس التفاعل. لا تُحمَّل أدوات القياس أبداً في صفحات التقييم أو الموافقة أو تأكيد الحجز. اطّلع على ",
              )}
              <Link to="/privacy" className="underline" style={{ color: "#F0D58A" }}>
                {t("Privacy Policy", "سياسة الخصوصية")}
              </Link>
              .
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button
              size="sm"
              variant="outline"
              onClick={() => saveConsent(false)}
              className="whitespace-nowrap border-[#6B9970] text-[#FAF7F2] hover:bg-[#243828] hover:text-white"
            >
              {t("Decline", "رفض")}
            </Button>
            <Button
              size="sm"
              onClick={() => saveConsent(true)}
              className="whitespace-nowrap bg-[#C9A84C] text-[#141F15] hover:bg-[#E0BE64] font-semibold"
              autoFocus
            >
              {t("Accept Analytics & Pixel", "قبول الكل")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { CookieBanner as default };
