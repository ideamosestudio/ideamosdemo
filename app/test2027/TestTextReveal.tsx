"use client";

import { useEffect } from "react";

const groups = [
  "#soluciones-digitales h2", "#soluciones-digitales [class*='description']",
  "#soluciones-digitales-bento h2", "#soluciones-digitales-bento h3",
  "#soluciones-digitales-bento [class*='intro'] > p",
  ".statement-copyblock", ".ecommerce .section-heading", ".ecommerce .shop-column article",
  ".google-content", ".pdw-heading", ".home-testimonials__copy", ".home-advisory .human-copy",
].join(", ");

export default function TestTextReveal() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".test2027-specular");
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = root.querySelectorAll<HTMLElement>(groups);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.textReveal = "visible";
        observer.unobserve(entry.target);
      }
    }, { threshold: 0, rootMargin: "0px 0px -5%" });

    elements.forEach(element => {
      if (element.getBoundingClientRect().top < innerHeight) return;
      element.dataset.textReveal = "pending";
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      elements.forEach(element => delete element.dataset.textReveal);
    };
  }, []);

  return null;
}
