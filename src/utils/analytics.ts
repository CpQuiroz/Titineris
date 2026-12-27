declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID =
  (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
    ?.VITE_GA_MEASUREMENT_ID?.trim() || '';

/**
 * Inicializa Google Analytics 4 (gratis) solo si existe VITE_GA_MEASUREMENT_ID.
 * Sin esa variable, no carga scripts externos ni genera overhead.
 */
export function initAnalytics(): void {
  if (!GA_ID || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  if (document.querySelector(`script[data-ga-id="${GA_ID}"]`)) {
    return;
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  script.setAttribute('data-ga-id', GA_ID);
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });
}

/**
 * Envía un evento personalizado a GA4 de forma segura.
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params);
}
