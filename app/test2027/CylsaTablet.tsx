"use client";

import { useEffect, useRef } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./cylsa-tablet.module.css";

const media = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/test2027`;

export default function CylsaTablet({ laptop = false }: { laptop?: boolean }) {
  const file = laptop ? "cylsa-laptop-10500ms" : "cylsa-mockup-720";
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
    <figure className={laptop ? "web-video" : styles.preview} aria-label="Demostración animada del sitio web de CYL Neumáticos">
      <video ref={screen} poster={`${media}/${file}-poster.webp`} width={laptop ? 1108 : 1030} height="720" muted playsInline loop preload="none" aria-hidden="true" onLoadedMetadata={event => {
        if (!laptop && stage.current) stage.current.dataset.opaque = String(event.currentTarget.currentSrc.endsWith(".mp4"));
      }}>
        {!laptop && <source src={`${media}/${file}.webm`} type="video/webm" />}
        <source src={`${media}/${file}.mp4`} type="video/mp4" />
      </video>
      {laptop && <figcaption className="web-project-caption">
        <div>
          <span>Cliente</span>
          <strong>CYL Neumáticos</strong>
        </div>
        <a href="https://www.cylneumaticos.com.ar/" target="_blank" rel="noopener noreferrer">
          <span>Website</span>
          www.cylneumaticos.com.ar
          <i aria-hidden="true" />
        </a>
      </figcaption>}
    </figure>
  </div>;
}
