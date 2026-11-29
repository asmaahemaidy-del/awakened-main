import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { forwardRef, useEffect, useState } from "react";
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
  const appId = "3xbg4c03dk";
  window._trfd = window._trfd || [];
  window._trfd.push({
    ap: "airo-app-builder",
    ...{
      websiteId: appId,
    },
  });
  const h = location.hostname;
  const url =
    h === "localhost" || h.includes("dev-airoapp")
      ? "https://img1.dev-wsimg.com/signals/js/clients/scc-c2/scc-c2.js"
      : h.includes("test-airoapp")
        ? "https://img1.test-wsimg.com/signals/js/clients/scc-c2/scc-c2.min.js"
        : "https://img1.wsimg.com/signals/js/clients/scc-c2/scc-c2.min.js";
  // Disabled external GoDaddy/Airo telemetry script injection to satisfy Content Security Policy (CSP)
  // and eliminate browser console error audits.
  /*
  const script = document.createElement("script");
  script.src = url;
  script.async = true;
  document.head.appendChild(script);
  */
  const track = (eid, type, label, props) => {
    window._signalsDataLayer.push({
      schema: "add_event",
      version: "v1",
      data: {
        eid,
        type,
        event_label: label,
        custom_properties: {
          ...props,
        },
      },
    });
  };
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
      var _a, _b, _c;
      if (!window._allowCT) return;
      const el = e.target?.closest('a, button, [role="button"]');
      if (!el) return;
      const text = el.textContent?.trim()?.substring(0, 100) || "";
      const href = el.href || "";
      const type = el.tagName.toLowerCase() === "a" ? "link" : "button";
      let isExternal;
      if (href) {
        try {
          isExternal = new URL(href, location.origin).origin !== location.origin;
        } catch {}
      }
      track("airo.website.click", "click", text || type, {
        element_type: type,
        element_text: text,
        element_id: el.id || void 0,
        section: getSection(el),
        page_title: document.title,
        href: href || void 0,
        is_external: href ? isExternal : void 0,
      });
    },
    true,
  );
}

function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const isEmbedded = typeof window !== "undefined" && window.parent !== window;
  const [hideForBuilderPreview, setHideForBuilderPreview] = useState(() => {
    if (!isEmbedded) return false;
    try {
      return sessionStorage.getItem(BANNER_RESET_KEY) !== "true";
    } catch (e) {
      console.warn(
        "CookieBanner: sessionStorage unavailable, banner state will not persist across remounts:",
        e instanceof Error ? e.message : String(e),
      );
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
        window._allowCT = consent.analytics;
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
        timestamp: Date.now(),
      }),
    );
    window._allowCT = analytics;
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
      var _a, _b;
      if (event.source !== window.parent) return;
      if (event.data?.type === "INITIAL_BUILD_COMPLETE") {
        saveConsent(true);
        setHideForBuilderPreview(true);
        try {
          sessionStorage.removeItem(BANNER_RESET_KEY);
        } catch (e) {
          console.warn(
            "CookieBanner: sessionStorage unavailable, could not clear reset flag:",
            e instanceof Error ? e.message : String(e),
          );
        }
      }
      if (event.data?.type === "RESET_INITIAL_BUILD_HIDE") {
        setHideForBuilderPreview(false);
        try {
          sessionStorage.setItem(BANNER_RESET_KEY, "true");
        } catch (e) {
          console.warn(
            "CookieBanner: sessionStorage unavailable, reset flag will not persist:",
            e instanceof Error ? e.message : String(e),
          );
        }
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);
  if (hideForBuilderPreview || !isLoaded || !showBanner) return null;
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg"
      role="alertdialog"
      aria-live="polite"
      aria-label="Cookie consent banner"
      aria-describedby="cookie-banner-description"
      data-airo-non-editable
    >
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-gray-900 mb-1">Cookie Consent</h3>
            <p id="cookie-banner-description" className="text-sm text-gray-700">
              We serve cookies. We use tools, such as cookies, to enable essential services and
              functionality on our site and to collect data on how visitors interact with our site,
              products and services. By clicking Accept, you agree to our use of these tools for
              advertising, analytics and support.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button
              size="sm"
              variant="outline"
              onClick={() => saveConsent(false)}
              className="whitespace-nowrap border-gray-400 text-gray-800 hover:bg-gray-100"
            >
              Decline
            </Button>
            <Button
              size="sm"
              onClick={() => saveConsent(true)}
              className="whitespace-nowrap bg-[#141F15] text-[#FAF7F2] hover:bg-[#243828] border border-[#C9A84C]"
              autoFocus
            >
              Accept
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { CookieBanner as default };
