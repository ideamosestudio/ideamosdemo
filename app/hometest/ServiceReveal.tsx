"use client";

import { useEffect } from "react";
import styles from "./home-test.module.css";

export default function ServiceReveal() {
  useEffect(() => {
    const list = document.querySelector(`.${styles.preview} .service-directory__services`);
    if (!list || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const animations = new Map<Element, Animation>();
    let nextStart = 0;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.matches(":focus-within")) continue;

        const now = performance.now();
        const start = Math.max(now, nextStart);
        nextStart = start + 160;
        animations.set(target, target.animate(
          [
            { opacity: 0, transform: "translateY(20px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 520, delay: start - now, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" },
        ));
      }
    });

    const showFocused = (event: Event) => {
      if (event.target instanceof Element) animations.get(event.target)?.cancel();
    };
    const stop = () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      list.removeEventListener("focusin", showFocused);
      motion.removeEventListener("change", stop);
    };
    list.querySelectorAll(".service-directory__item").forEach(item => observer.observe(item));
    list.addEventListener("focusin", showFocused);
    motion.addEventListener("change", stop);
    return stop;
  }, []);

  return null;
}
