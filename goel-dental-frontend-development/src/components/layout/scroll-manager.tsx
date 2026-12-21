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

/**
 * Ensures every Next.js route transition opens cleanly at the very top of the page (y = 0)
 * unless a specific #hash anchor is targeted.
 */
export function ScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          return true;
        }
        return false;
      };
      if (scrollToTarget()) return;
      const rafRetry = requestAnimationFrame(() => {
        scrollToTarget();
      });
      return () => cancelAnimationFrame(rafRetry);
    }

    instantScrollTop();
    const rafId = requestAnimationFrame(() => {
      if (!window.location.hash) {
        instantScrollTop();
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return null;
}
