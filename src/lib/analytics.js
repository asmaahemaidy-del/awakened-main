// Analytics, Meta Pixel, GA4 event tracking, and CRM lead routing (Awakened Admin + HubSpot).
// Non-essential tracking (GA4 & Meta Pixel) runs only after explicit cookie consent
// and is suppressed on sensitive checkout/payment/invoice confirmation pages.

export const TRACKING_CONFIG = {
  ga4Id: (typeof import.meta !== "undefined" && import.meta.env?.VITE_GA4_ID) || "",
  metaPixelId: (typeof import.meta !== "undefined" && import.meta.env?.VITE_META_PIXEL_ID) || "",
  hubspotPortalId: (typeof import.meta !== "undefined" && import.meta.env?.VITE_HUBSPOT_PORTAL_ID) || "",
  hubspotForms: {
    corporate: (typeof import.meta !== "undefined" && import.meta.env?.VITE_HUBSPOT_FORM_CORPORATE) || "",
    coaching: (typeof import.meta !== "undefined" && import.meta.env?.VITE_HUBSPOT_FORM_COACHING) || "",
    retreat: (typeof import.meta !== "undefined" && import.meta.env?.VITE_HUBSPOT_FORM_RETREAT) || "",
  },
  adminApiUrl:
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_ADMIN_API_URL) ||
    "https://awakened-admin.vercel.app",
};

const SENSITIVE_PATHS = ["/checkout", "/payment", "/invoice", "/book"];

export function isSensitiveRoute(pathname) {
  const path = pathname || (typeof window !== "undefined" ? window.location.pathname : "/");
  return SENSITIVE_PATHS.some((prefix) => path.startsWith(prefix));
}

export function loadConsentedTracking() {
  if (typeof window === "undefined" || !window._allowCT || isSensitiveRoute()) return;

  // 1. Google Analytics 4
  const { ga4Id, metaPixelId } = TRACKING_CONFIG;
  if (ga4Id && !window.__AW_GA4_LOADED__) {
    window.__AW_GA4_LOADED__ = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", ga4Id, { anonymize_ip: true });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(s);
  }

  // 2. Meta Pixel
  if (metaPixelId && !window.__AW_PIXEL_LOADED__) {
    window.__AW_PIXEL_LOADED__ = true;
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", metaPixelId);
    window.fbq("track", "PageView");
  }
}

export function trackButtonEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  const payload = {
    event_category: params.category || "engagement",
    button_label: params.label || eventName,
    page_path: window.location.pathname,
    ...params,
  };

  if (window._allowCT && !isSensitiveRoute()) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    }
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", eventName, payload);
    }
    window._signalsDataLayer = window._signalsDataLayer || [];
    window._signalsDataLayer.push({
      schema: "add_event",
      version: "v1",
      data: {
        eid: `awakened.${eventName}`,
        type: "button",
        event_label: payload.button_label,
        custom_properties: payload,
      },
    });
  }
}

export const HUBSPOT_LEAD_CATEGORIES = {
  corporate: "Corporate",
  coaching: "Individual Coaching",
  retreat: "Retreat/Experience",
};

export function normalizeLeadCategory(category) {
  const c = String(category || "").toLowerCase();
  if (c.includes("corp") || c.includes("organis") || c.includes("organiz")) return "corporate";
  if (c.includes("retreat") || c.includes("event") || c.includes("experience")) return "retreat";
  if (c.includes("coach") || c.includes("session") || c.includes("discovery") || c.includes("matching") || c.includes("consult")) {
    return "coaching";
  }
  return "coaching";
}

export async function submitToHubSpot({ category, name, email, phone, organisation, message, sourcePage, extraFields = {} }) {
  const normalized = normalizeLeadCategory(category);
  const portalId = TRACKING_CONFIG.hubspotPortalId;
  const formId = TRACKING_CONFIG.hubspotForms[normalized];
  if (!portalId || !formId) return { skipped: true, category: HUBSPOT_LEAD_CATEGORIES[normalized] };

  const nameParts = String(name || "").trim().split(/\s+/);
  const firstname = nameParts[0] || "";
  const lastname = nameParts.slice(1).join(" ") || "";

  const fields = [
    { name: "email", value: email },
    { name: "firstname", value: firstname },
    ...(lastname ? [{ name: "lastname", value: lastname }] : []),
    ...(phone ? [{ name: "phone", value: phone }] : []),
    ...(organisation ? [{ name: "company", value: organisation }] : []),
    { name: "lead_category", value: HUBSPOT_LEAD_CATEGORIES[normalized] },
    ...(message ? [{ name: "message", value: message }] : []),
    ...Object.entries(extraFields)
      .filter(([, v]) => v !== undefined && v !== null && v !== "")
      .map(([k, v]) => ({ name: k, value: String(v) })),
  ];

  try {
    const res = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${encodeURIComponent(portalId)}/${encodeURIComponent(formId)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields,
          context: {
            pageUri: typeof window !== "undefined" ? window.location.href : sourcePage,
            pageName: typeof document !== "undefined" ? document.title : "Awakened",
          },
        }),
      },
    );
    return { ok: res.ok, category: HUBSPOT_LEAD_CATEGORIES[normalized] };
  } catch (err) {
    console.warn("[Awakened HubSpot] Submission notice:", err);
    return { ok: false, category: HUBSPOT_LEAD_CATEGORIES[normalized] };
  }
}

export async function submitLead({
  category,
  name,
  email,
  phone,
  organisation,
  subject,
  message,
  preferredContact,
  sourcePage,
  language,
  extraFields = {},
}) {
  const normalized = normalizeLeadCategory(category);
  const hubspotCategory = HUBSPOT_LEAD_CATEGORIES[normalized];
  const adminInquiryType =
    normalized === "corporate" ? "corporate" : normalized === "retreat" ? "retreat" : "session";

  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;

  const sanitizedExtraFields = {};
  if (extraFields && typeof extraFields === "object") {
    const blockedKeyPattern = /(health|medical|diagnos|clinical|medication|symptom|therapy)/i;
    for (const [k, v] of Object.entries(extraFields)) {
      if (v !== undefined && v !== null && v !== "" && !blockedKeyPattern.test(k)) {
        sanitizedExtraFields[k] = v;
      }
    }
  }

  const adminPromise = fetch(`${TRACKING_CONFIG.adminApiUrl}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      full_name: name,
      email,
      phone: phone || undefined,
      organisation: organisation || undefined,
      lead_category: hubspotCategory,
      inquiry_type: adminInquiryType,
      subject: subject || `${hubspotCategory} Enquiry`,
      message: [
        `Lead Category: ${hubspotCategory}`,
        organisation ? `Organisation: ${organisation}` : null,
        message || null,
      ]
        .filter(Boolean)
        .join("\n\n"),
      preferred_contact: preferredContact || "email",
      source_page: sourcePage || (typeof window !== "undefined" ? window.location.pathname : "/contact"),
      utm_source: params?.get("utm_source") || undefined,
      utm_medium: params?.get("utm_medium") || undefined,
      utm_campaign: params?.get("utm_campaign") || undefined,
      referrer: typeof document !== "undefined" ? document.referrer || undefined : undefined,
      ...sanitizedExtraFields,
    }),
  }).catch((err) => {
    console.warn("[Awakened] Admin log warning:", err);
    return { ok: false };
  });

  const hubspotPromise = submitToHubSpot({
    category: normalized,
    name,
    email,
    phone,
    organisation,
    message,
    sourcePage,
    extraFields,
  });

  const autoReplyPromise = fetch("/api/enquiry/reply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      email,
      phone: phone || undefined,
      interest: subject || hubspotCategory,
      message: message || undefined,
      language: language || "en",
    }),
  }).catch(() => {});

  trackButtonEvent("generate_lead", {
    category: hubspotCategory,
    lead_category: hubspotCategory,
    source_page: sourcePage,
  });

  const [adminRes] = await Promise.all([adminPromise, hubspotPromise, autoReplyPromise]);
  return { ok: Boolean(adminRes && adminRes.ok), hubspotCategory };
}
