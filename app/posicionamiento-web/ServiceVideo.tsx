"use client";

import { useEffect, useRef, useState } from "react";
import { observeVideoVisibility } from "../../lib/video-visibility";
import { media } from "./paths";
import styles from "./services.module.css";

const openingFrame = media + "seotest/busqueda-inicio.webp";

export default function ServiceVideo({ title, source }: { title: string; source: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const manualPlay = useRef<boolean | undefined>(undefined);

  function togglePlayback() {
    const clip = video.current;
    if (!clip) return;
    manualPlay.current = clip.paused;
    if (clip.paused) void clip.play().catch(() => setPlaying(false));
    else clip.pause();
  }

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!motion.matches && !document.hidden) clip.preload = "auto";
      preload.disconnect();
    }, { rootMargin: "500px 0px" });
    preload.observe(clip);

    const disconnect = observeVideoVisibility(clip, (visible, reducedMotion) => {
      // Both clips start at the empty search box. For stills, show the results.
      const poster = reducedMotion ? source + ".webp" : openingFrame;
      if (clip.getAttribute("poster") !== poster) clip.poster = poster;
      if (visible && (manualPlay.current ?? !reducedMotion)) {
        if (clip.paused) void clip.play().catch(() => setPlaying(false));
      } else if (!clip.paused) {
        clip.pause();
      }
    });
    return () => {
      preload.disconnect();
      disconnect();
    };
  }, [source]);

  return (
    <div className={styles.demo}>
      <video
        ref={video} src={source + ".mp4"} poster={openingFrame}
        muted loop playsInline preload="none" width="1280" height="720" aria-hidden="true"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        aria-label={`${playing ? "Pausar" : "Reproducir"} ejemplo de ${title}`}
        onClick={togglePlayback}
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
          <path d={playing ? "M3 2h3v12H3zm7 0h3v12h-3z" : "M4 2v12l10-6z"} />
        </svg>
      </button>
    </div>
  );
}
