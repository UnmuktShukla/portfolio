"use client";

import { useEffect } from "react";

/**
 * Watches every [data-reveal], [data-rule] and [data-trunk] element and marks it `is-in`
 * once it scrolls into view. The CSS in globals.css only hides those
 * elements while <html> has the `motion` class, which the inline script in
 * layout.tsx sets (and takes back if this never runs).
 */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.revealReady = "1";

    const targets = document.querySelectorAll<HTMLElement>(
      "[data-reveal], [data-rule], [data-trunk]",
    );

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
