"use client";

import { useEffect } from "react";

const backgroundVideos = "video[data-managed-background], [data-cylsa-tablet] video, [data-gravedad-phone] video";

export default function TestScrollIdle() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".test2027-specular");
    if (!root) return;
    const paused = new Set<HTMLVideoElement>();
    let timer: number | undefined;
    let scrolling = false;

    function pause(video: HTMLVideoElement) {
      paused.add(video);
      video.pause();
    }

    function resume() {
      scrolling = false;
      root!.removeAttribute("data-scroll-active");
      if (!document.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        // Resume only the background most visible after scrolling stops.
        const candidate = Array.from(paused).map(video => {
          const rect = video.getBoundingClientRect();
          const height = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
          return { video, visibility: height / Math.max(1, rect.height) };
        }).filter(item => item.visibility >= .4).sort((a, b) => b.visibility - a.visibility)[0];
        if (candidate) void candidate.video.play().catch(() => {});
      }
      paused.clear();
    }

    function onScroll() {
      if (!scrolling) {
        scrolling = true;
        root!.dataset.scrollActive = "true";
        root!.querySelectorAll<HTMLVideoElement>(backgroundVideos).forEach(video => {
          if (!video.paused) pause(video);
        });
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(resume, 200);
    }

    function onPlay(event: Event) {
      if (scrolling && event.target instanceof HTMLVideoElement && event.target.matches(backgroundVideos)) pause(event.target);
    }

    root.addEventListener("play", onPlay, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      root.removeEventListener("play", onPlay, true);
      root.removeAttribute("data-scroll-active");
      paused.clear();
    };
  }, []);
  return null;
}
