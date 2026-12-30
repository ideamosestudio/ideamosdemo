"use client";

import { useEffect, useRef } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./home-test.module.css";

export default function GoogleVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    return observeVisibleActivity(video, active => {
      if (active) void video.play().catch(() => {});
      else video.pause();
    });
  }, []);

  return (
    <video
      ref={ref}
      className={styles.video}
      src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/posicionamiento-google.webm`}
      width="1280" height="720" muted loop playsInline preload="metadata"
      aria-label="Ejemplo de una búsqueda en Google"
    />
  );
}
