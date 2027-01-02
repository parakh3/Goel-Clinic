"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function instantScrollTop() {
  const html = document.documentElement;
  const prev = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  html.scrollTop = 0;
  document.body.scrollTop = 0;
  html.style.scrollBehavior = prev;
}

function scrollToHashElement(el: HTMLElement, behavior: ScrollBehavior = "smooth") {
  const header = document.querySelector(".site-header");
  const headerHeight = header ? header.getBoundingClientRect().height : 148;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerHeight - 16);
  window.scrollTo({ top, behavior });
}

/**
 * Ensures every Next.js route transition opens cleanly at the very top of the page (y = 0)
 * unless a specific #hash anchor is targeted. Handles Suspense-streamed pages (loading.tsx)
 * via MutationObserver and aligns dynamically beneath the sticky .site-header.
 */
export function ScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let observer: MutationObserver | null = null;
    let settleTimer: number | null = null;
    let stopTimer: number | null = null;

    const cleanup = () => {
      cancelled = true;
      observer?.disconnect();
      observer = null;
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
      if (stopTimer !== null) {
        window.clearTimeout(stopTimer);
        stopTimer = null;
      }
      window.removeEventListener("wheel", cancelDeferred);
      window.removeEventListener("touchstart", cancelDeferred);
    };

    const cancelDeferred = () => {
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
    };

    const navigateToCurrentHash = () => {
      const hash = window.location.hash;
      if (!hash) return false;
      const id = decodeURIComponent(hash.slice(1));
      if (!id) return false;

      const scrollWhenReady = (): boolean => {
        if (cancelled) return true;
        const target = document.getElementById(id);
        if (!target) return false;

        observer?.disconnect();
        observer = null;
        if (stopTimer !== null) {
          window.clearTimeout(stopTimer);
          stopTimer = null;
        }

        const prefersReduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const behavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";

        requestAnimationFrame(() => {
          if (cancelled) return;
          scrollToHashElement(target, behavior);
          window.addEventListener("wheel", cancelDeferred, { once: true, passive: true });
          window.addEventListener("touchstart", cancelDeferred, { once: true, passive: true });

          // Re-align once after images/fonts settle unless the user has started scrolling
          settleTimer = window.setTimeout(() => {
            if (cancelled) return;
            const liveTarget = document.getElementById(id);
            if (!liveTarget) return;
            const header = document.querySelector(".site-header");
            const headerHeight = header ? header.getBoundingClientRect().height : 148;
            const delta = liveTarget.getBoundingClientRect().top - (headerHeight + 16);
            if (Math.abs(delta) > 24) {
              scrollToHashElement(liveTarget, behavior);
            }
          }, 500);
        });
        return true;
      };

      if (scrollWhenReady()) return true;

      // Page content may still be streaming behind app/loading.tsx <Suspense>
      observer?.disconnect();
      observer = new MutationObserver(() => {
        scrollWhenReady();
      });
      observer.observe(document.body, { childList: true, subtree: true });

      stopTimer = window.setTimeout(() => {
        observer?.disconnect();
        observer = null;
      }, 6000);
      return true;
    };

    const handleHashChange = () => {
      cancelDeferred();
      navigateToCurrentHash();
    };

    window.addEventListener("hashchange", handleHashChange);

    if (navigateToCurrentHash()) {
      return () => {
        window.removeEventListener("hashchange", handleHashChange);
        cleanup();
      };
    }

    instantScrollTop();
    const rafId = requestAnimationFrame(() => {
      if (!window.location.hash) {
        instantScrollTop();
      }
    });
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      cancelAnimationFrame(rafId);
      cleanup();
    };
  }, [pathname]);

  return null;
}
