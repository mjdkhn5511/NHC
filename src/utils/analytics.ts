/**
 * Google Analytics 4 (GA4) Custom Event & Lead Conversion Tracking
 * Measurement ID: G-0NN3XHTWXN
 */

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

/**
 * 1. WhatsApp Click Tracking (`whatsapp_click`)
 * Triggered when a user clicks any wa.me or WhatsApp button / link
 */
export function trackWhatsAppClick(locationPath?: string): void {
  try {
    const path = locationPath || (typeof window !== "undefined" ? window.location.pathname : "");
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "whatsapp_click", {
        event_category: "lead",
        event_label: path,
      });
    }
    if (typeof window !== "undefined" && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "whatsapp_click",
        event_category: "lead",
        event_label: path,
      });
    }
  } catch (err) {
    // Fail silently so ad-blockers never impede user actions
    console.debug?.("Analytics event suppressed:", err);
  }
}

/**
 * 2. Phone Call Click Tracking (`phone_click`)
 * Triggered when a user clicks any tel: phone link
 */
export function trackPhoneClick(locationPath?: string): void {
  try {
    const path = locationPath || (typeof window !== "undefined" ? window.location.pathname : "");
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "phone_click", {
        event_category: "lead",
        event_label: path,
      });
    }
    if (typeof window !== "undefined" && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "phone_click",
        event_category: "lead",
        event_label: path,
      });
    }
  } catch (err) {
    console.debug?.("Analytics event suppressed:", err);
  }
}

/**
 * 3. Consultation / Quote Form Submission Lead Conversion (`generate_lead`)
 * Triggered upon successful inquiry/consultation form submission
 */
export function trackGenerateLead(locationPath?: string): void {
  try {
    const path = locationPath || (typeof window !== "undefined" ? window.location.pathname : "");
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        currency: "USD",
        value: 1,
        form_location: path,
      });
    }
    if (typeof window !== "undefined" && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "generate_lead",
        currency: "USD",
        value: 1,
        form_location: path,
      });
    }
  } catch (err) {
    console.debug?.("Analytics event suppressed:", err);
  }
}

let isGlobalTrackingInitialized = false;

/**
 * Global document-level click listener to automatically intercept:
 * - any <a> link with wa.me or whatsapp.com
 * - any <a> link with tel:
 */
export function initGlobalClickTracking(): void {
  if (typeof window === "undefined" || typeof document === "undefined" || isGlobalTrackingInitialized) {
    return;
  }

  isGlobalTrackingInitialized = true;

  document.addEventListener(
    "click",
    (event: MouseEvent) => {
      try {
        const target = event.target as HTMLElement | null;
        if (!target) return;

        const anchor = target.closest("a");
        if (!anchor) return;

        const href = anchor.getAttribute("href") || anchor.href || "";

        // WhatsApp link detection
        if (
          href.includes("wa.me") ||
          href.includes("whatsapp.com") ||
          href.includes("api.whatsapp.com")
        ) {
          trackWhatsAppClick(window.location.pathname);
        }
        // Phone link detection
        else if (href.startsWith("tel:") || href.includes("tel:")) {
          trackPhoneClick(window.location.pathname);
        }
      } catch {
        // Safe no-op
      }
    },
    { capture: true }
  );
}

// Auto-initialize when running in browser
if (typeof window !== "undefined") {
  initGlobalClickTracking();
}
