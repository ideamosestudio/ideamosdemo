"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./services.module.css";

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
    let visible = false;

    const update = () => {
      if (visible && !document.hidden && (manualPlay.current ?? !motion.matches)) {
        void clip.play().catch(() => setPlaying(false));
      } else {
        clip.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      // Start once in view, then avoid repeated pause/play near the threshold.
      visible = entry.isIntersecting && (visible || !clip.paused || entry.intersectionRatio >= .35);
      update();
    }, { threshold: [0, .35] });
    observer.observe(clip);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div className={styles.demo}>
      <video
        ref={video} src={source + ".mp4"} poster={source + ".webp"}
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
