"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      return;
    }

    function isVisible(element: HTMLElement) {
      if (element.closest("[hidden]")) {
        return false;
      }

      const rect = element.getBoundingClientRect();
      const visible =
        Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);

      return visible > 0 && visible / Math.max(rect.height, 1) >= 0.08;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          reveal(entry.target as HTMLElement);
        }
      },
      {
        threshold: 0.08,
      },
    );

    function reveal(element: HTMLElement) {
      element.classList.add("is-in");
      observer.unobserve(element);
    }

    function observePending() {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)")
        .forEach((element) => {
          if (element.closest("[hidden]")) {
            return;
          }
          if (isVisible(element)) {
            reveal(element);
            return;
          }
          observer.observe(element);
        });
    }

    observePending();

    const mutations = new MutationObserver(observePending);
    mutations.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden"],
    });

    window.addEventListener("resize", observePending);

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("resize", observePending);
    };
  }, []);

  return null;
}
