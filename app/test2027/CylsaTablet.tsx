"use client";

import { useEffect, useRef } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./cylsa-tablet.module.css";

const media = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/test2027`;

export default function CylsaTablet() {
  const stage = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = stage.current;
    const video = screen.current;
    if (!element || !video) return;
    return observeVisibleActivity(element, active => {
      element.dataset.active = String(active);
      if (active) void video.play().catch(() => {});
      else video.pause();
    });
  }, []);

  return <div className={`screen-swap ${styles.stage}`} data-cylsa-tablet data-active="false" ref={stage}>
    <figure className={styles.preview} aria-label="Demostración animada del sitio web de CYLSA Neumáticos">
      <video ref={screen} poster={`${media}/cylsa-mockup-720-poster.webp`} width="1030" height="720" muted playsInline loop preload="none" aria-hidden="true" onLoadedMetadata={event => {
        if (stage.current) stage.current.dataset.opaque = String(event.currentTarget.currentSrc.endsWith(".mp4"));
      }}>
        <source src={`${media}/cylsa-mockup-720.webm`} type="video/webm" />
        <source src={`${media}/cylsa-mockup-720.mp4`} type="video/mp4" />
      </video>
    </figure>
  </div>;
}
