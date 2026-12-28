/**
 * Google Analytics 4 and the Meta pixel (Esther, 28 December 2026). Both stay off
 * until (1) the team pastes their IDs into Admin → Settings, and (2) the visitor
 * accepts cookies in the notice at the bottom of the page. Everything is loaded
 * from our own code: no inline scripts, so the site's security headers still apply
 * (they allow only googletagmanager.com and connect.facebook.net as extra sources).
 */
type Params = Record<string, string | number | boolean | undefined>;

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...a: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: unknown;
};

interface AnalyticsWindow extends Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: Fbq;
  _fbq?: unknown;
}

export const CONSENT_KEY = "soea-cookie-consent";
const w = () => window as AnalyticsWindow;
let ga = "";
let pixel = "";
let started = false;

export interface AnalyticsIds {
  gaMeasurementId: string;
  metaPixelId: string;
}

export function readConsent(): "yes" | "no" | "" {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "yes" || v === "no" ? v : "";
  } catch {
    return "";
  }
}

export function saveConsent(value: "yes" | "no") {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* private mode: ask again next visit */
  }
}

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/** Starts the counters the IDs switch on. Safe to call more than once. */
export function startAnalytics(ids: AnalyticsIds) {
  if (started || typeof window === "undefined") return;
  started = true;
  ga = /^G-[A-Z0-9]+$/.test(ids.gaMeasurementId) ? ids.gaMeasurementId : "";
  pixel = /^\d+$/.test(ids.metaPixelId) ? ids.metaPixelId : "";
  if (ga) {
    const win = w();
    win.dataLayer = win.dataLayer || [];
    win.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer!.push(arguments);
    };
    win.gtag("js", new Date());
    // Page views are sent by trackPageView on every route change.
    win.gtag("config", ga, { send_page_view: false });
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga)}`);
  }
  if (pixel) {
    const win = w();
    if (!win.fbq) {
      const fbq: Fbq = (...args: unknown[]) => {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue!.push(args);
      };
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.queue = [];
      win.fbq = fbq;
      win._fbq = fbq;
      addScript("https://connect.facebook.net/en_US/fbevents.js");
    }
    win.fbq!("init", pixel);
  }
}

export function analyticsRunning() {
  return Boolean(ga || pixel);
}

export function trackPageView(path: string) {
  const win = w();
  if (ga && win.gtag) win.gtag("event", "page_view", { page_path: path, page_location: window.location.href, page_title: document.title });
  if (pixel && win.fbq) win.fbq("track", "PageView");
}

/**
 * A named moment, such as "Lead" (course finder, webinar) or "CompleteRegistration".
 * Meta's standard event names are used, and the same name goes to Google.
 */
export function trackEvent(name: string, params: Params = {}) {
  const win = w();
  if (ga && win.gtag) win.gtag("event", name, params);
  if (pixel && win.fbq) win.fbq("track", name, params);
}
