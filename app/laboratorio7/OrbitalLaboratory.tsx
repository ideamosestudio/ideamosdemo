"use client";

import { asset } from "../laboratorio4/gallery-data";
import { useTechnologyScenes } from "../laboratorio6/useTechnologyScenes";
import { compositions, orbitalVariants } from "./orbital-compositions";
import OrbitalComposition from "./OrbitalComposition";
import styles from "./laboratorio7.module.css";

const option = (index: number) => String(index + 1).padStart(2, "0");

export default function OrbitalLaboratory() {
  const { registerStage, paused, reduced, move, leave, replay, toggle, scrub } = useTechnologyScenes(orbitalVariants);
  return <div className={styles.laboratory}>
    <header className={styles.intro}>
      <div className={styles.container}>
        <p className={styles.kicker}>Laboratorio 7</p>
        <h1>Soluciones <span>en movimiento</span></h1>
        <p>Seis integraciones de Campo orbital en la sección de la home. Desplazate para desplegar la escena y mové el cursor sobre ella para probar el parallax.</p>
        <nav className={styles.index} aria-label="Ir a una propuesta">
          {compositions.map((composition, index) => <a key={composition.name} href={`#opcion-${index + 1}`}><b>{option(index)}</b><span>{composition.name}</span></a>)}
        </nav>
      </div>
    </header>
    {compositions.map((composition, index) => <section key={composition.name} id={`opcion-${index + 1}`} aria-labelledby={`titulo-${index + 1}`} className={styles.study} data-composition={index + 1} data-scene-shell>
      <div className={styles.container}>
        <header className={styles.studyHeader}>
          <div>
            <div className={styles.studyLabel}><span>{option(index)}</span><span>{composition.ratio}</span></div>
            <h2 id={`titulo-${index + 1}`}>{composition.name}</h2>
            <p>{composition.detail}</p>
          </div>
          <div className={styles.controls}>
            <label><span>Expansión</span><input type="range" min="0" max="100" defaultValue="100" aria-label={`Expansión de ${composition.name}`} disabled={reduced} onChange={event => scrub(index, Number(event.currentTarget.value))} /></label>
            <div className={styles.buttons}>
              <button type="button" disabled={reduced} onClick={() => replay(index)}>Repetir</button>
              <button type="button" disabled={reduced} aria-pressed={paused[index]} onClick={() => toggle(index)}>{paused[index] ? "Reanudar" : "Pausar"}</button>
            </div>
          </div>
        </header>
      </div>
      <OrbitalComposition variant={orbitalVariants[index]} index={index} stageRef={element => registerStage(index, element)} onMove={event => move(index, event)} onLeave={() => leave(index)} />
    </section>)}
    <nav className={`${styles.container} ${styles.endNav}`} aria-label="Más laboratorios"><a href="#inicio">Volver arriba</a><a href={asset("/laboratorio6/")}>Laboratorio 6</a></nav>
  </div>;
}
