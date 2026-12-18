export const GA4_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA4_ID?.trim() || 'G-MPFLWWY7TP';

const BOT_UA_REGEX =
  /HeadlessChrome|Googlebot|Bingbot|PerplexityBot|GPTBot|ClaudeBot/i;

export function isAutomatedBrowserSession(): boolean {
  if (typeof navigator === 'undefined') return true;
  return Boolean(navigator.webdriver) || BOT_UA_REGEX.test(navigator.userAgent);
}

/**
 * Safely queues Google Analytics 4 events on window.dataLayer even before gtag.js
 * finishes loading, guaranteeing js/config ordering with zero double page_view counts.
 */
export function sendGa4Event(
  eventName: string,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined' || !GA4_MEASUREMENT_ID) return;
  if (isAutomatedBrowserSession()) return;

  const w = window as Window & {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __ascalonGaConfigured?: boolean;
  };
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== 'function') {
    w.gtag = function gtagQueue() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer?.push(arguments);
    };
  }
  if (!w.__ascalonGaConfigured) {
    w.__ascalonGaConfigured = true;
    w.gtag('js', new Date());
    w.gtag('config', GA4_MEASUREMENT_ID, {
      anonymize_ip: true,
      send_page_view: false,
    });
  }
  w.gtag('event', eventName, {
    ...params,
    send_to: GA4_MEASUREMENT_ID,
  });
}
