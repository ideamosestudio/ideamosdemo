"use client";

import { useEffect } from "react";
import "./SectionThemeTransition.css";

type Page = "test2027" | "shop" | "web";

const sections = {
  test2027: {
    root: ".test2027-specular",
    light: ".statement, .ecommerce, .google-scene, .home-testimonials, .home-advisory",
    dark: "#soluciones-digitales, #soluciones-digitales-bento, #portfolio",
  },
  shop: {
    root: ".shops-page",
    light: ".shops-intro, .shops-ecommerce, .home-testimonials, .home-advisory",
    dark: ".service-benefits, #ejemplos, .service-faq",
  },
  web: {
    root: ".design-web-page",
    light: ".statement, .service-xtreme, .design-problems, .home-testimonials, .home-advisory",
    dark: "#soluciones-digitales, .service-showcase-video, .service-benefits, #portfolio, #ejemplos, .service-faq",
  },
} as const;

export default function SectionThemeTransition({ page }: { page: Page }) {
  useEffect(() => {
    const config = sections[page];
    const root = document.querySelector<HTMLElement>(config.root);
    if (!root) return;

    // Only content chapters participate. The footer and contact form own
    // their permanently dark surface, even when the adjacent chapter is light.
    const chapters = Array.from(root.querySelectorAll<HTMLElement>(`${config.light}, ${config.dark}`), element => {
      const tone = element.matches(config.dark) ? "dark" : "light";
      element.dataset.surfaceChapter = tone;
      return { element, tone };
    });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scrollFrame = 0;
    let contrastFrame = 0;
    let lastScroll = window.scrollY;
    let tone = "dark";

    function findTone() {
      const trigger = window.innerHeight * .62;
      return chapters.reduce((current, chapter) => chapter.element && chapter.element.getBoundingClientRect().top <= trigger ? chapter.tone : current, "dark");
    }

    function followContrast() {
      // Choose legible monochrome ink for the actual composited surface, even
      // if scrolling reverses the opacity transition before it has finished.
      const opacity = Number(getComputedStyle(root!, "::after").opacity);
      const ink = opacity >= .54 ? "dark" : "light";
      if (root!.dataset.surfaceInk !== ink) root!.dataset.surfaceInk = ink;
      const target = tone === "dark" ? 1 : 0;
      if (Math.abs(opacity - target) > .005) contrastFrame = requestAnimationFrame(followContrast);
      else contrastFrame = 0;
    }

    function update(instant = false) {
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
      const next = findTone();
      const jumped = Math.abs(window.scrollY - lastScroll) > window.innerHeight * .9;
      lastScroll = window.scrollY;
      if (next === tone && !instant) return;
      tone = next;
      cancelAnimationFrame(contrastFrame);
      root!.dataset.surfaceMotion = instant || jumped || reduced.matches ? "instant" : "smooth";
      root!.dataset.surfaceTone = tone;
      if (root!.dataset.surfaceMotion === "instant") root!.dataset.surfaceInk = tone;
      else contrastFrame = requestAnimationFrame(followContrast);
    }

    function schedule() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(() => update());
    }

    function reset() { update(true); }

    root.dataset.surfaceReady = "true";
    update(true);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("pageshow", reset);
    reduced.addEventListener("change", reset);

    return () => {
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(contrastFrame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", reset);
      window.removeEventListener("pageshow", reset);
      reduced.removeEventListener("change", reset);
      chapters.forEach(({ element }) => delete element.dataset.surfaceChapter);
      delete root.dataset.surfaceReady;
      delete root.dataset.surfaceTone;
      delete root.dataset.surfaceInk;
      delete root.dataset.surfaceMotion;
    };
  }, [page]);

  return null;
}
