"use client";

import { useEffect } from "react";

export default function TestThemeTransition() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".test2027-specular");
    if (!root) return;

    const chapters = [
      { selector: "#soluciones-digitales-bento", tone: "dark" },
      { selector: ".home-services-grid", tone: "light" },
      { selector: "#portfolio", tone: "dark" },
      { selector: ".home-closing-light-grid", tone: "light" },
      { selector: ".editorial-footer", tone: "dark" },
    ].map(chapter => ({ ...chapter, element: root.querySelector<HTMLElement>(chapter.selector) }));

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
      delete root.dataset.surfaceReady;
      delete root.dataset.surfaceTone;
      delete root.dataset.surfaceInk;
      delete root.dataset.surfaceMotion;
    };
  }, []);

  return null;
}
