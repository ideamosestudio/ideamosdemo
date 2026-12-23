"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./laboratorio8.module.css";

const options = [
  { effect: "blur-rise", name: "Desenfoque ascendente", detail: "Aparece desde abajo y gana nitidez" },
  { effect: "mask-rise", name: "Revelado vertical", detail: "La frase emerge suavemente por una máscara" },
  { effect: "words", name: "Palabra por palabra", detail: "Alto e impacto entran en secuencia" },
  { effect: "side-reveal", name: "Barrido horizontal", detail: "El texto se descubre de izquierda a derecha" },
  { effect: "center-reveal", name: "Revelado desde el centro", detail: "La frase se abre hacia ambos extremos" },
  { effect: "scale-in", name: "Enfoque de escala", detail: "Entrada con un crecimiento discreto" },
  { effect: "flip", name: "Giro en perspectiva", detail: "La frase gira sobre su eje horizontal" },
  { effect: "diagonal", name: "Deslizamiento diagonal", detail: "Entra suavemente desde abajo a la izquierda" },
  { effect: "letters", name: "Letra por letra", detail: "Los caracteres aparecen en cascada" },
  { effect: "wave", name: "Onda tipográfica", detail: "Un pequeño movimiento recorre las letras" },
];

const number = (index: number) => String(index + 1).padStart(2, "0");
const testPage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/test2027/#web-sin-subtitulo`;

function ImpactPhrase({ effect }: { effect: string }) {
  const splitLetters = effect === "letters" || effect === "wave";
  const splitWords = effect === "words" || splitLetters;

  return <span className={styles.motionPhrase} data-motion-phrase>
    <span className={styles.motionMeasure}>alto impacto</span>
    <span className={styles.motionLayer} aria-hidden="true">
      {splitWords ? ["alto", "impacto"].map((word, wordIndex) => <span key={word}>
        {wordIndex > 0 && " "}
        <span className={styles.motionWord}>
          {splitLetters ? Array.from(word, (letter, letterIndex) => <span
            key={letterIndex}
            className={styles.motionLetter}
            style={{ "--letter-index": letterIndex + (wordIndex === 0 ? 0 : 4) } as CSSProperties}
          >{letter}</span>) : word}
        </span>
      </span>) : "alto impacto"}
    </span>
  </span>;
}

export default function ColorLaboratory() {
  const grid = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!grid.current) return;
    const cleanups = Array.from(grid.current.querySelectorAll<HTMLElement>("[data-motion-effect]"), element =>
      observeVisibleActivity(element, active => { element.dataset.active = String(active); })
    );
    return () => cleanups.forEach(cleanup => cleanup());
  }, []);

  return <div className={styles.lab} data-paused={paused}>
    <header className={styles.intro}>
      <div className={styles.introCopy}>
        <p className={styles.eyebrow}>Laboratorio 8 · Test 2027</p>
        <h1>Alto impacto en movimiento</h1>
        <p className={styles.lead}>Diez formas de animar «alto impacto» sobre el mismo título, con su color negro original.</p>
      </div>
      <div className={styles.actions}>
        <button className={styles.pause} type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
          {paused ? "Reanudar animaciones" : "Pausar animaciones"}
        </button>
        <span className={styles.reducedNotice}>Movimiento reducido activo</span>
        <a href={testPage}>Volver a Test 2027</a>
      </div>
    </header>

    <nav className={styles.index} aria-label="Ir a una opción de animación">
      {options.map((option, index) => <a key={option.effect} href={`#opcion-${index + 1}`} aria-label={`Opción ${number(index)} · ${option.name}`}>{number(index)}</a>)}
    </nav>

    <div ref={grid} className={styles.grid}>
      {options.map((option, index) => <article key={option.effect} id={`opcion-${index + 1}`} aria-labelledby={`motion-${index + 1}`} className={styles.sample} data-motion-effect={option.effect} data-active="false">
        <header className={styles.optionHeader}>
          <span className={styles.number}>{number(index)}</span>
          <div>
            <h2 id={`motion-${index + 1}`}>{option.name}</h2>
            <p>{option.detail}</p>
          </div>
        </header>
        <p className={styles.heading}>
          <span className={styles.line}>Webs de <ImpactPhrase effect={option.effect} /></span>{" "}
          <span className={styles.line}>ideadas para generar</span>{" "}
          <span className={styles.line}>confianza y resultados</span>
        </p>
      </article>)}
    </div>
    <a className={styles.backTop} href="#inicio">Volver arriba</a>
  </div>;
}
