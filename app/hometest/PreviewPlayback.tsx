"use client";

import { useEffect, type ReactNode } from "react";
import styles from "./home-test.module.css";

const media = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media`;
const cylsa = `${media}/test2027/cylsa-laptop-10500ms`;

function PreviewFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={`screen-swap ${styles.stage}`}>
      <figure className="web-video" aria-label={label}>{children}</figure>
    </div>
  );
}

export function CylsaPreview() {
  return (
    <PreviewFrame label="Demostración del sitio de CYL Neumáticos">
      <video data-preview-video src={`${cylsa}.mp4`} poster={`${cylsa}-poster.webp`}
        width="1108" height="720" muted playsInline loop preload="none" aria-hidden="true" />
    </PreviewFrame>
  );
}

export function GoogleVideo() {
  return (
    <PreviewFrame label="Ejemplo de una búsqueda en Google">
      <video data-preview-video src={`${media}/hometest/01-Posicionamiento-Frontal.webm`}
        width="1280" height="720" muted loop playsInline preload="metadata" aria-hidden="true" />
    </PreviewFrame>
  );
}

export function PreviewPlayback() {
  useEffect(() => {
    const main = document.querySelector(`.${styles.preview}`);
    if (!main) return;
    main.setAttribute("data-lenis-prevent-wheel", "");
    const videos = main.querySelectorAll<HTMLVideoElement>("[data-preview-video]");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const ratios = new Map<Element, number>();
    let active: HTMLVideoElement | undefined;
    let timer: number | undefined;

    function update() {
      let next: HTMLVideoElement | undefined;
      if (!document.hidden && !motion.matches) {
        // Keep the current video through small changes near a section boundary.
        let best = 0.49;
        videos.forEach(video => {
          const ratio = ratios.get(video) ?? 0;
          const score = ratio + (active === video ? 0.12 : 0);
          if (score > best) {
            best = score;
            next = video;
          }
        });
      }
      if (next === active) return;
      window.clearTimeout(timer);
      active?.pause();
      active = next;
      if (next) {
        timer = window.setTimeout(() => {
          void active?.play().catch(() => {});
        }, 150);
      }
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) ratios.set(entry.target, entry.intersectionRatio);
      update();
    }, { threshold: [0, .4, .5, .6, .7, .8, .9, 1] });
    videos.forEach(video => observer.observe(video));
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      main.removeAttribute("data-lenis-prevent-wheel");
      observer.disconnect();
      window.clearTimeout(timer);
      active?.pause();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);
  return null;
}
