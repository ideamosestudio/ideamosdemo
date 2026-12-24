"use client";

import { useEffect, useRef, useState } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";

const media = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/test2027`;
const projects = [
  { name: "Mirtatulaj", file: "mirtatulaj-tablet.webm", detail: "Tienda online de pelucas naturales" },
  { name: "Sunglass Catalog", file: "sunglass-catalog-720.mp4", detail: "Catálogo de anteojos de sol por colección" },
  { name: "Equinox Training", file: "equinox-training-720.webm", detail: "Sitio de entrenamiento con acceso a clases y horarios" },
];

export default function WebVideoSlider() {
  const [index, setIndex] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const screen = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[index];
  const path = `${media}/${project.file}`;
  const poster = path.replace(/\.[^.]+$/, "-poster.webp");

  function move(direction: number) {
    setIndex(current => (current + direction + projects.length) % projects.length);
  }

  useEffect(() => {
    const video = screen.current;
    if (!video || detailsOpen) return;
    return observeVisibleActivity(video, active => {
      if (active) void video.play().catch(() => {});
      else video.pause();
    });
  }, [index, detailsOpen]);

  return <div className="screen-swap" role="group" aria-label="Proyectos de diseño web">
    <figure className="web-video">
      <video
        key={project.file}
        ref={screen}
        src={path}
        poster={poster}
        width="1000"
        height="720"
        muted
        playsInline
        preload="none"
        aria-label={`Sitio web de ${project.name}`}
        onTimeUpdate={event => {
          if (!event.currentTarget.paused && event.currentTarget.currentTime >= 3) move(1);
        }}
      />
      <figcaption className="web-video-selector">
        <button type="button" className="web-video-prev" aria-label="Proyecto anterior" onClick={() => move(-1)} />
        <div className="web-video-label">
          <strong>{project.name}</strong>
          <span>{index + 1} de {projects.length}</span>
          <button type="button" aria-haspopup="dialog" onClick={() => {
            setDetailsOpen(true);
            dialog.current?.showModal();
          }}>Más detalles</button>
        </div>
        <button type="button" className="web-video-next" aria-label="Proyecto siguiente" onClick={() => move(1)} />
      </figcaption>
    </figure>
    <dialog ref={dialog} className="web-video-details" aria-label={project.name} onClose={() => setDetailsOpen(false)}>
      <button type="button" aria-label="Cerrar detalles" onClick={() => dialog.current?.close()}>×</button>
      <h3>{project.name}</h3>
      <p>{project.detail}</p>
      {detailsOpen && <video src={path} poster={poster} controls autoPlay muted playsInline aria-label={`Recorrido de ${project.name}`} />}
    </dialog>
  </div>;
}
