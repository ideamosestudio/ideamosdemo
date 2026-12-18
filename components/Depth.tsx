"use client";
import { useEffect } from "react";
import { conserveMotion } from "../app/diseno-web-industrial/motion";
import "./depth.css";

// Track the artwork locally so that text and touch targets never move.
export default function Depth() {
  useEffect(() => {
    if (conserveMotion()) return;
    const fine = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    const cleanup = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax-zone]"), panel => {
      let frame = 0;
      function move(event: PointerEvent) {
        if (!fine.matches || event.pointerType !== "mouse") return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const box = panel.getBoundingClientRect();
          panel.style.setProperty("--studio-x", String((event.clientX-box.left)/box.width-.5));
          panel.style.setProperty("--studio-y", String((event.clientY-box.top)/box.height-.5));
        });
      }
      function reset() {
        cancelAnimationFrame(frame);
        panel.style.removeProperty("--studio-x");
        panel.style.removeProperty("--studio-y");
      }
      panel.addEventListener("pointermove", move);
      panel.addEventListener("pointerleave", reset);
      return () => {
        reset();
        panel.removeEventListener("pointermove", move);
        panel.removeEventListener("pointerleave", reset);
      };
    });
    return () => cleanup.forEach(fn => fn());
  }, []);
  return null;
}
