import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { initGlobalClickTracking } from "../utils/analytics";

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

export const ScrollToTop = () => {
  const location = useLocation();
  const isFirstRender = useRef(true);

  // Initialize global click tracking for tel: and WhatsApp links once on mount
  useEffect(() => {
    initGlobalClickTracking();
  }, []);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });

    // Skip the initial page load because GA4 script in <head> handles the landing pageview
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // On client-side React SPA route change, push page_view event to dataLayer & gtag
    const timer = setTimeout(() => {
      const pagePath = location.pathname + location.search;
      const pageTitle = document.title;
      const pageLocation = window.location.href;

      if (typeof window !== "undefined") {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "page_view",
          page_path: pagePath,
          page_title: pageTitle,
          page_location: pageLocation,
        });

        if (typeof window.gtag === "function") {
          window.gtag("config", "G-0NN3XHTWXN", {
            page_path: pagePath,
            page_title: pageTitle,
            page_location: pageLocation,
          });
          window.gtag("event", "page_view", {
            page_path: pagePath,
            page_title: pageTitle,
            page_location: pageLocation,
          });
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [location.pathname, location.search]);

  return null;
};
