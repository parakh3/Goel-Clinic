export type TrackingParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(eventName: string, params: TrackingParams = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  const payload = {
    event: eventName,
    page_path: window.location.pathname,
    ...params,
  };
  window.dataLayer.push(payload);
  window.gtag?.("event", eventName, payload);
}

export function getAttributionParams(): {
  pagePath: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
} {
  if (typeof window === "undefined") {
    return { pagePath: "/", utmSource: "", utmMedium: "", utmCampaign: "" };
  }
  const url = new URL(window.location.href);
  return {
    pagePath: window.location.pathname,
    utmSource: url.searchParams.get("utm_source") ?? "",
    utmMedium: url.searchParams.get("utm_medium") ?? "",
    utmCampaign: url.searchParams.get("utm_campaign") ?? "",
  };
}

export function generateReferenceCode(): string {
  const random = Math.floor(10000 + Math.random() * 90000);
  return `GD-${random}`;
}
