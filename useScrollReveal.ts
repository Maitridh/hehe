import { useEffect } from "react";

const AUTO_SELECTOR =
  ":scope > div, :scope > div > div, :scope > div > div > *";

/**
 * Scroll-reveal: any [data-reveal] element fades/blurs its children in
 * as it enters the viewport. If no explicit [data-reveal-child] is
 * marked inside, sensible inner blocks are picked automatically.
 */
export function useScrollReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    items.forEach((el) => {
      let kids = Array.from(
        el.querySelectorAll<HTMLElement>("[data-reveal-child]")
      );
      if (kids.length === 0) {
        // auto-pick a tasteful set of inner blocks
        const inner = el.querySelector<HTMLElement>(".relative") ?? el;
        kids = Array.from(
          inner.querySelectorAll<HTMLElement>(
            ":scope > div, :scope > h1, :scope > h2, :scope > p, :scope > form, :scope > a, :scope > article"
          )
        );
        if (kids.length === 0) {
          kids = Array.from(inner.children) as HTMLElement[];
        }
        kids.forEach((k) => k.setAttribute("data-reveal-child", ""));
      }
      kids.forEach((k, i) => {
        k.style.transitionDelay = `${Math.min(i * 110, 700)}ms`;
      });
    });

    if (reduce) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-revealed");
          } else if (e.boundingClientRect.top > 0) {
            // element scrolled back below viewport — replay on next entry
            e.target.classList.remove("is-revealed");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Silence unused export warning for the constant kept for reference.
void AUTO_SELECTOR;
