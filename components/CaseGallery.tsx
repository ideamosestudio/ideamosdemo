"use client";
import { useState, useRef } from "react";
import s from "./gallery.module.css";
export default function CaseGallery({
  film,
  cue,
  name,
  desktop,
  mobile,
  before,
}: {
  film: string;
  cue: string;
  name: string;
  desktop: string;
  mobile: string;
  before: string;
}) {
  const slides = [["Escritorio", desktop], ["Celular", mobile], ...(before ? [["Antes", before]] : [])];
  const [i, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null),
    start = useRef(0);
  const [playing, showFilm] = useState(false);
  function open(video: boolean) {
    showFilm(video);
    set(0);
    dialog.current?.showModal();
  }
  function move(delta: number) {
    set((n) => (n + delta + slides.length) % slides.length);
  }
  return (
    <>
      <div className={s.controls}>
        <button className={s.open} onClick={() => open(true)}>
          <svg aria-hidden="true" width="13" height="14" viewBox="0 0 13 14"><path fill="currentColor" d="M1 1L12 7 1 13Z"/></svg>
          Ver recorrido
        </button>
        <button className={s.open} onClick={() => open(false)}>Ampliar vistas</button>
      </div>
      <dialog
        className={s.light}
        ref={dialog}
        onClose={() => showFilm(false)}
        aria-label={"Vistas de " + name}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (playing) return;
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div>
          <div>
            <button aria-pressed={playing} onClick={() => showFilm(true)}>Video</button>
            {slides.map(([title], n) => (
              <button key={title} aria-pressed={!playing && i === n} onClick={() => { showFilm(false); set(n); }}>
                {title}
              </button>
            ))}
            <button aria-label="Cerrar galería" onClick={() => dialog.current?.close()}>
              ×
            </button>
          </div>
          <p className={s.cue}>{cue}</p>
          {playing ? (
            <video aria-label={"Recorrido de " + name} src={film} controls playsInline muted autoPlay/>
          ) : <img
            key={i}
            alt={name + " · " + slides[i][0]}
            loading="lazy"
            src={slides[i][1]}
            onTouchStart={(e) => (start.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = start.current - e.changedTouches[0].clientX;
              if (Math.abs(dx) > 50) move(Math.sign(dx));
            }}
          />}
        </div>
      </dialog>
    </>
  );
}
