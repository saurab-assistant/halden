"use client";
import { useEffect } from "react";

/* Halden motion: Lenis + GSAP, tuned like a movement — shorter travel,
   decisive settles, no float. A tick rail scrubs in 60 discrete steps,
   the way a seconds hand actually moves. Initial states are set from JS
   only, so no-JS / reduced-motion visitors get the complete static page. */
export function FilmInit() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {};
    let cancelled = false;
    (async () => {
      const [{ default: Lenis }, gsapMod, stMod] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      const gsap = gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const ctx = gsap.context(() => {
        gsap.fromTo(".film-hero-img", { scale: 1.1 }, { scale: 1.02, duration: 2.4, ease: "power3.out" });
        gsap.fromTo(".film-line > span", { yPercent: 112 }, { yPercent: 0, duration: 1.25, ease: "expo.out", stagger: 0.12, delay: 0.25 });
        gsap.fromTo(".film-hero-fade", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1, delay: 0.85 });

        gsap.to(".film-hero-img", {
          scale: 1.09, ease: "none",
          scrollTrigger: { trigger: ".film-hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".film-hero-copy", {
          yPercent: -14, opacity: 0.1, ease: "none",
          scrollTrigger: { trigger: ".film-hero", start: "top top", end: "bottom top", scrub: true },
        });
        /* tick rail: fills in 60 measured steps across the whole page */
        gsap.fromTo(".film-tickrail i", { scaleY: 0 }, {
          scaleY: 1, ease: "steps(60)",
          scrollTrigger: { trigger: ".film", start: "top top", end: "bottom bottom", scrub: true },
        });

        gsap.fromTo(".film-word", { opacity: 0.12 }, {
          opacity: 1, ease: "none", stagger: 0.05,
          scrollTrigger: { trigger: ".film-manifesto", start: "top 80%", end: "center 45%", scrub: true },
        });

        document.querySelectorAll<HTMLElement>(".film-chapter").forEach((el) => {
          const img = el.querySelector(".film-chapter-img");
          gsap.fromTo(el, { clipPath: "inset(8% 4% 8% 4%)" }, {
            clipPath: "inset(0% 0% 0% 0%)", ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 18%", scrub: true },
          });
          if (img) gsap.fromTo(img, { scale: 1.16, yPercent: -3 }, {
            scale: 1.03, yPercent: 3, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
          const title = el.querySelector(".film-chapter-title");
          if (title) gsap.fromTo(title, { y: 56, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1.1, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 55%" },
          });
        });

        gsap.fromTo(".film-spec-row", { opacity: 0, x: -24 }, {
          opacity: 1, x: 0, duration: 0.7, ease: "power3.out", stagger: 0.09,
          scrollTrigger: { trigger: ".film-movement", start: "top 55%" },
        });

        document.querySelectorAll<HTMLElement>("[data-film-reveal]").forEach((el) => {
          gsap.fromTo(el, { y: 44, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1.05, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

        document.querySelectorAll<HTMLElement>(".film-piece-img").forEach((el, i) => {
          gsap.fromTo(el, { yPercent: i % 2 ? 4 : -2.5 }, {
            yPercent: i % 2 ? -2.5 : 4, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        gsap.fromTo(".film-closing-line > span", { yPercent: 112 }, {
          yPercent: 0, duration: 1.25, ease: "expo.out", stagger: 0.12,
          scrollTrigger: { trigger: ".film-closing", start: "top 68%" },
        });
      });

      cleanup = () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
    })();
    return () => { cancelled = true; cleanup(); };
  }, []);
  return null;
}
