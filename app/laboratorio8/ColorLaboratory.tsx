"use client";

import { useEffect, useRef, useState } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./laboratorio8.module.css";

const options = [
  { effect: "satin", name: "Negro satinado", detail: "Reflejo plateado suave sobre negro" },
  { effect: "graphite", name: "Grafito pulido", detail: "Degradé gris en movimiento diagonal" },
  { effect: "steel", name: "Acero cepillado", detail: "Bandas de luz y sombra" },
  { effect: "chrome", name: "Cromo oscuro", detail: "Dos reflejos definidos sobre carbón" },
  { effect: "smoked", name: "Plata ahumada", detail: "Luz vertical entre plata y grafito" },
  { effect: "orange", name: "Naranja Ideamos", detail: "Barrido naranja con profundidad" },
  { effect: "copper", name: "Cobre pulido", detail: "Reflejo cálido en diagonal" },
  { effect: "burnt", name: "Naranja quemado", detail: "Luz difusa sobre naranja oscuro" },
  { effect: "ember", name: "Carbón y naranja", detail: "Un destello naranja recorre el negro" },
  { effect: "alloy", name: "Naranja y acero", detail: "Reflejos de plata y naranja profundo" },
];

const number = (index: number) => String(index + 1).padStart(2, "0");
const testPage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/test2027/#web-sin-subtitulo`;

export default function ColorLaboratory() {
  const grid = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!grid.current) return;
    const cleanups = Array.from(grid.current.querySelectorAll<HTMLElement>("[data-color-effect]"), element =>
      observeVisibleActivity(element, active => { element.dataset.active = String(active); })
    );
    return () => cleanups.forEach(cleanup => cleanup());
  }, []);

  return <div className={styles.lab} data-paused={paused}>
    <header className={styles.intro}>
      <div className={styles.introCopy}>
        <p className={styles.eyebrow}>Laboratorio 8 · Test 2027</p>
        <h1>Color en movimiento</h1>
        <p className={styles.lead}>Diez tratamientos animados para el título de diseño web. Compará los reflejos de negro, plata y naranja.</p>
      </div>
      <div className={styles.actions}>
        <button className={styles.pause} type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
          {paused ? "Reanudar animaciones" : "Pausar animaciones"}
        </button>
        <span className={styles.reducedNotice}>Movimiento reducido activo</span>
        <a href={testPage}>Volver a Test 2027</a>
      </div>
    </header>

    <nav className={styles.index} aria-label="Ir a una opción de color">
      {options.map((option, index) => <a key={option.effect} href={`#opcion-${index + 1}`} aria-label={`Opción ${number(index)} · ${option.name}`}>{number(index)}</a>)}
    </nav>

    <div ref={grid} className={styles.grid}>
      {options.map((option, index) => <article key={option.effect} id={`opcion-${index + 1}`} aria-labelledby={`color-${index + 1}`} className={styles.sample} data-color-effect={option.effect} data-active="false">
        <header className={styles.optionHeader}>
          <span className={styles.number}>{number(index)}</span>
          <div>
            <h2 id={`color-${index + 1}`}>{option.name}</h2>
            <p>{option.detail}</p>
          </div>
        </header>
        <p className={styles.heading}>
          <span className={styles.line}>Webs de <span className={styles.ink}>alto impacto</span></span>{" "}
          <span className={styles.line}>ideadas para generar</span>{" "}
          <span className={styles.line}><span className={styles.ink}>confianza y resultados</span></span>
        </p>
      </article>)}
    </div>
    <a className={styles.backTop} href="#inicio">Volver arriba</a>
  </div>;
}
