export type TrackingParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(eventName: string, params: TrackingParams = {}): void {
  if (typeof window === "undefined") return;
  const payload = { event: eventName, ...params };
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }
  window.gtag?.("event", eventName, params);
}

export function generateReferenceCode(): string {
  const random = Math.floor(10000 + Math.random() * 90000);
  return `GD-${random}`;
}

