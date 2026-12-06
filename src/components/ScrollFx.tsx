"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Site-wide scroll motion, driven by data attributes in the markup:
//   data-reveal          rise + fade in once when it enters the viewport
//   data-reveal-stagger  same, for each direct child, 70 ms apart
//   data-parallax        the <img> inside drifts against the scroll
//   data-count           counts the number in its text up from 0
// Content is visible in the HTML; GSAP only hides it once it runs, so no-JS and
// reduced-motion visitors see everything at once.
export function ScrollFx() {
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ease = "expo.out";

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 1.2,
          ease,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 36,
          autoAlpha: 0,
          duration: 1.1,
          ease,
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const img = el.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.14 },
          {
            yPercent: 6,
            scale: 1.14,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        // "1,900+" / "1.900+" / "640+" / "2 days": animate the digits, keep the rest.
        // Keep the real value on the element: effects can run twice (dev, route changes),
        // and a second run must not read the "0" the first one wrote.
        const text = (el.dataset.final ??= el.textContent ?? "");
        const m = text.match(/\d[\d.,]*/);
        if (!m) return;
        const sep = m[0].match(/[.,]/)?.[0] ?? "";
        const target = Number(m[0].replace(/[.,]/g, ""));
        if (target < 10) return; // "2 days" would flash "1 days"
        const fmt = (n: number) =>
          String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
        const obj = { n: 0 };
        el.textContent = text.replace(m[0], fmt(0));
        gsap.to(obj, {
          n: target,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = text.replace(m[0], fmt(obj.n))),
          onComplete: () => (el.textContent = text),
        });
      });

      // matchMedia cleanup: put the real numbers back.
      return () => {
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          if (el.dataset.final) el.textContent = el.dataset.final;
        });
      };
    });

    // Images and fonts change layout after first paint.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [pathname]);

  return null;
}
