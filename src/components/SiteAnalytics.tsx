import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "@/api/axios";
import { readConsent, saveConsent, startAnalytics, trackPageView, analyticsRunning, type AnalyticsIds } from "@/lib/analytics";

/**
 * Loads the analytics IDs from Admin → Settings, asks for cookie consent once
 * (only when an ID is set), and counts page views on every route change.
 */
const SiteAnalytics = () => {
  const location = useLocation();
  const [ids, setIds] = useState<AnalyticsIds | null>(null);
  const [consent, setConsent] = useState(readConsent());

  useEffect(() => {
    api
      .get<AnalyticsIds>("/api/settings/public")
      .then((r) => setIds({ gaMeasurementId: r.data?.gaMeasurementId || "", metaPixelId: r.data?.metaPixelId || "" }))
      .catch(() => setIds({ gaMeasurementId: "", metaPixelId: "" }));
  }, []);

  const hasIds = Boolean(ids && (ids.gaMeasurementId || ids.metaPixelId));

  useEffect(() => {
    if (ids && hasIds && consent === "yes") {
      startAnalytics(ids);
      trackPageView(location.pathname + location.search);
    }
    // Only when the counters start; route changes are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids, consent]);

  useEffect(() => {
    if (analyticsRunning()) trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);

  if (!hasIds || consent) return null;

  const choose = (value: "yes" | "no") => {
    saveConsent(value);
    setConsent(value);
  };

  return (
    <div
      role="region"
      aria-label="Cookies"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-border bg-background p-4 text-sm shadow-lg sm:flex-row sm:items-center"
    >
      <p className="flex-1 text-foreground">
        We use cookies from Google and Meta to count visits and see which posts and adverts bring people to our
        website. Nothing is turned on unless you accept.
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={() => choose("no")} className="rounded-full border border-border px-4 py-2 font-semibold">
          No thanks
        </button>
        <button type="button" onClick={() => choose("yes")} className="rounded-full bg-primary px-4 py-2 font-bold text-primary-foreground">
          Accept
        </button>
      </div>
    </div>
  );
};

export default SiteAnalytics;
