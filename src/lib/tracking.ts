import { TRACKING } from "../config/site";

/**
 * Conversion tracking for Google Ads / GA4 / GTM.
 *
 * dataLayer events pushed (use them as GTM triggers):
 *   - gsn_lead_submit   → a lead form was ACCEPTED by the server (not just clicked)
 *   - gsn_phone_click   → a tel: link was tapped
 *   - gsn_cta_click     → a primary call-to-action was clicked
 *   - gsn_form_error    → the server rejected a submission
 * With direct gtag (no GTM) the equivalent GA4 events are sent:
 *   generate_lead, phone_call_click, cta_click, and Google Ads conversions
 *   are fired for leads and calls when their labels are configured.
 */

type Dict = Record<string, unknown>;
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const ATTR_KEY = "gsn_attribution";
const ATTR_PARAMS = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

let started = false;
let lastPath = typeof window !== "undefined" ? window.location.pathname : "";

function inject(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/** Load configured tags once. Safe to call when nothing is configured. */
export function initTracking() {
  if (started || typeof window === "undefined") return;
  started = true;
  captureAttribution();
  window.dataLayer = window.dataLayer || [];
  const { gtmId, ga4Id, adsId } = TRACKING;

  if (gtmId) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    inject(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`);
  }
  if (ga4Id || adsId) {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    if (ga4Id) window.gtag("config", ga4Id);
    if (adsId) window.gtag("config", adsId);
    inject(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id || adsId)}`);
  }
}

function push(event: string, data: Dict = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}

/** Keep Google Ads click IDs and UTM tags from the landing URL for the whole visit. */
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Dict = {};
    for (const k of ATTR_PARAMS) {
      const v = params.get(k);
      if (v) found[k] = v.slice(0, 200);
    }
    const existing = getAttribution();
    if (Object.keys(found).length) {
      sessionStorage.setItem(ATTR_KEY, JSON.stringify({ ...found, landing_page: window.location.pathname, first_seen: new Date().toISOString() }));
    } else if (!existing.landing_page) {
      sessionStorage.setItem(ATTR_KEY, JSON.stringify({ landing_page: window.location.pathname, referrer: document.referrer.slice(0, 200) }));
    }
  } catch {
    /* storage unavailable (private mode) — attribution is optional */
  }
}

export function getAttribution(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR_KEY) || "{}");
  } catch {
    return {};
  }
}

export function trackLead(data: { service: string; form: string }) {
  push("gsn_lead_submit", data);
  if (window.gtag) {
    if (TRACKING.ga4Id) window.gtag("event", "generate_lead", { service: data.service, form_location: data.form });
    if (TRACKING.adsId && TRACKING.adsLeadLabel) window.gtag("event", "conversion", { send_to: `${TRACKING.adsId}/${TRACKING.adsLeadLabel}` });
  }
}

export function trackFormError(data: { form: string; reason: string }) {
  push("gsn_form_error", data);
}

export function trackPhoneClick(number: string, location: string) {
  push("gsn_phone_click", { phone_number: number, click_location: location });
  if (window.gtag) {
    if (TRACKING.ga4Id) window.gtag("event", "phone_call_click", { phone_number: number, click_location: location });
    if (TRACKING.adsId && TRACKING.adsCallLabel) window.gtag("event", "conversion", { send_to: `${TRACKING.adsId}/${TRACKING.adsCallLabel}` });
  }
}

export function trackCta(label: string, location: string) {
  push("gsn_cta_click", { cta_label: label, click_location: location });
  if (window.gtag && TRACKING.ga4Id) window.gtag("event", "cta_click", { cta_label: label, click_location: location });
}

/** SPA page views (GTM listens to History Change; gtag needs an explicit hit). */
export function trackPageView(path: string) {
  if (path === lastPath) return;
  lastPath = path;
  push("gsn_page_view", { page_path: path });
  if (window.gtag && TRACKING.ga4Id) window.gtag("event", "page_view", { page_path: path, page_location: window.location.href, page_title: document.title });
}
