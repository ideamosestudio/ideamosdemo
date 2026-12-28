"use client";

import { useEffect, useRef } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./cylsa-tablet.module.css";

const media = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/test2027`;

const projects = {
  cylsa: {
    file: "cylsa-laptop-10500ms",
    name: "CYL Neumáticos",
    url: "https://www.cylneumaticos.com.ar/",
    label: "www.cylneumaticos.com.ar",
  },
  supercoffee: {
    file: "supercoffee-laptop-11s",
    name: "Supercoffee",
    url: "https://estudioideamos.github.io/supercoffee/",
    label: "Ver sitio web",
  },
};

export default function CylsaTablet({ laptop = false, project = "cylsa" }: {
  laptop?: boolean;
  project?: keyof typeof projects;
}) {
  const client = projects[project];
  const file = laptop ? client.file : "cylsa-mockup-720";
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
    <figure className={laptop ? "web-video" : styles.preview} aria-label={`Demostración animada del sitio web de ${client.name}`}>
      <video ref={screen} poster={`${media}/${file}-poster.webp`} width={laptop ? 1108 : 1030} height="720" muted playsInline loop preload="none" aria-hidden="true" onLoadedMetadata={event => {
        if (!laptop && stage.current) stage.current.dataset.opaque = String(event.currentTarget.currentSrc.endsWith(".mp4"));
      }}>
        {!laptop && <source src={`${media}/${file}.webm`} type="video/webm" />}
        <source src={`${media}/${file}.mp4`} type="video/mp4" />
      </video>
      {laptop && <figcaption className="web-project-caption">
        <strong>{client.name}</strong>
        <span aria-hidden="true">·</span>
        <a href={client.url} target="_blank" rel="noopener noreferrer">
          {client.label}
        </a>
      </figcaption>}
    </figure>
  </div>;
}
