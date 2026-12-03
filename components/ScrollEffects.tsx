"use client";

import { useEffect } from "react";

/**
 * Apple-style scroll polish without hijacking the scroll:
 * - [data-reveal] elements fade and rise in once they enter the screen.
 * - [data-scrub] elements get a --p custom property from 0 to 1 as they
 *   travel through the screen, which CSS uses for scale, fade and parallax.
 * - --sy on <html> is how many screens down the page is, for the hero fade.
 * Everything is skipped for people who ask their device for reduced motion.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("motion-off");
      return;
    }
    root.classList.add("motion-on");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const scrubbed = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      root.style.setProperty("--sy", Math.min(window.scrollY / vh, 2).toFixed(4));
      for (const el of scrubbed) {
        const r = el.getBoundingClientRect();
        // 0 when the element's top reaches the bottom of the screen,
        // 1 when its bottom reaches the top.
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        el.style.setProperty("--p", p.toFixed(4));
        // --q: 0 to 1 while a tall section is pinned (its top passes the
        // top of the screen until its bottom reaches the bottom).
        const pinned = r.height - vh;
        const q = pinned > 0 ? Math.min(1, Math.max(0, -r.top / pinned)) : p;
        el.style.setProperty("--q", q.toFixed(4));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
