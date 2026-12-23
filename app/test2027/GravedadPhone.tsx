"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./gravedad-phone.module.css";

const media = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/test2027`;
const poster = `${media}/gravedad-iphone-9s-poster.webp`;

export default function GravedadPhone() {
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

  return <div className={`phone-stage phone-swap ${styles.stage}`} ref={stage} data-gravedad-phone data-active="false" style={{ "--phone-mask": `url("${poster}")` } as CSSProperties}>
    <figure className={styles.preview} aria-label="Demostración animada de la tienda online Gravedad Store">
      <video ref={screen} poster={poster} width="552" height="1200" muted playsInline loop preload="none" aria-hidden="true" onLoadedMetadata={event => {
        if (stage.current) stage.current.dataset.opaque = String(event.currentTarget.currentSrc.endsWith(".mp4"));
      }}>
        <source src={`${media}/gravedad-iphone-9s.webm`} type="video/webm" />
        <source src={`${media}/gravedad-iphone-9s.mp4`} type="video/mp4" />
      </video>
    </figure>
  </div>;
}
