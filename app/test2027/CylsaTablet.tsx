"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./cylsa-tablet.module.css";

const media = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/test2027`;
const depthLayers = Array.from({ length: 8 }, (_, index) => index + 1);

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
    <span className={styles.lighting} aria-hidden="true" />
    <figure className={styles.tablet} aria-label="Demostración animada del sitio web de CYLSA Neumáticos">
      {depthLayers.map(layer => <span key={layer} className={styles.depth} style={{ "--layer-depth": -layer } as CSSProperties} aria-hidden="true" />)}
      <div className={styles.chassis}>
        <div className={styles.screen}>
          <video ref={screen} src={`${media}/cylsa-tablet.mp4`} poster={`${media}/cylsa-tablet-poster.webp`} width="1280" height="832" muted playsInline loop preload="none" aria-hidden="true" />
          <span className={styles.glare} aria-hidden="true" />
        </div>
      </div>
    </figure>
  </div>;
}
