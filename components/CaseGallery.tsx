"use client";
import { useState, useRef } from "react";
import s from "./gallery.module.css";
export default function CaseGallery({
  cue,
  name,
  desktop,
  mobile,
  before,
}: {
  cue: string;
  name: string;
  desktop: string;
  mobile: string;
  before: string;
}) {
  const slides = [["Escritorio", desktop], ["Celular", mobile], ...(before ? [[name.toLowerCase()==="almat"?"Boceto":"Antes", before]] : [])];
  const [i, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null),
    start = useRef(0);
  function move(delta: number) {
    set((n) => (n + delta + slides.length) % slides.length);
  }
  return (
    <>
      <button className={s.open} onClick={() => dialog.current?.showModal()}>
        Ampliar vistas
      </button>
      <dialog
        className={s.light}
        ref={dialog}
        aria-label={"Vistas de " + name}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div>
          <div>
            {slides.map(([title], n) => (
              <button key={title} aria-pressed={i === n} onClick={() => set(n)}>
                {title}
              </button>
            ))}
            <button aria-label="Cerrar galería" onClick={() => dialog.current?.close()}>
              ×
            </button>
          </div>
          <p className={s.cue}>{cue}</p>
          <img
            key={i}
            alt={name + " · " + slides[i][0]}
            loading="lazy"
            src={slides[i][1]}
            onTouchStart={(e) => (start.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = start.current - e.changedTouches[0].clientX;
              if (Math.abs(dx) > 50) move(Math.sign(dx));
            }}
          />
        </div>
      </dialog>
    </>
  );
}
