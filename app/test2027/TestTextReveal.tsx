"use client";

import { useEffect } from "react";

const copyGroups = [
  "#soluciones-digitales div:has(> #test2027-soluciones)",
  "[data-bento-reveal]",
  ".statement-copyblock",
  ".ecommerce .section-heading",
  ".ecommerce .shop-column article",
  ".ecommerce-actions",
  ".google-content",
  ".pdw-heading",
  ".pdw-actions",
  ".home-testimonials__copy",
  ".home-advisory .human-copy",
  ".editorial-footer .ef-intro",
  ".editorial-footer .ef-form-area",
  ".editorial-footer .ef-direct",
  ".editorial-footer .ef-navigation > *",
  ".editorial-footer .ef-bottom",
].join(", ");

export default function TestTextReveal() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".test2027-specular");
    if (!root) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = new Set<HTMLElement>();
    // Account for the initial 26px translation, including text near the bottom of the page.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.textReveal = "revealed";
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px 26px 0px" });

    function register(element: HTMLElement) {
      if (targets.has(element)) return;
      targets.add(element);
      // A direct link or restored scroll position should display its text immediately.
      if (motion.matches || element.getBoundingClientRect().top < window.innerHeight) {
        element.dataset.textReveal = "visible";
        return;
      }
      element.dataset.textReveal = "pending";
      observer.observe(element);
    }

    root.querySelectorAll<HTMLElement>(copyGroups).forEach(register);

    // The testimonial carousel replaces its slide when the selected quote changes.
    const testimonials = root.querySelector(".home-testimonials");
    const slideObserver = new MutationObserver(() => {
      for (const target of targets) {
        if (root.contains(target)) continue;
        observer.unobserve(target);
        targets.delete(target);
      }
      testimonials?.querySelectorAll<HTMLElement>(".home-testimonials__copy").forEach(register);
    });
    if (testimonials) slideObserver.observe(testimonials, { childList: true });

    function handleMotionChange() {
      if (!motion.matches) return;
      observer.disconnect();
      for (const target of targets) target.dataset.textReveal = "visible";
    }
    motion.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      slideObserver.disconnect();
      motion.removeEventListener("change", handleMotionChange);
      for (const target of targets) target.removeAttribute("data-text-reveal");
    };
  }, []);

  return null;
}
