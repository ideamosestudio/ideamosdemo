"use client";

import { asset } from "../laboratorio4/gallery-data";
import { variants } from "./scenes";
import { useTechnologyScenes } from "./useTechnologyScenes";
import { TechnologyStage } from "./TechnologyStage";
import styles from "./laboratorio6.module.css";

const number = (index: number) => String(index + 1).padStart(2, "0");

export default function TechnologyLaboratory() {
  const { registerStage, paused, reduced, move, leave, replay, toggle, scrub } = useTechnologyScenes(variants);
  return <div className={styles.laboratory}>
    <header className={styles.intro}>
      <div className={styles.container}>
        <p className={styles.kicker}>Laboratorio 6 · Estudio de movimiento</p>
        <h1>Todo <span>conectado</span></h1>
        <p className={styles.introText}>Diez exploraciones del mismo sistema. Desplazate para construir cada escena desde el núcleo y mové el cursor para interactuar con la energía.</p>
        <nav className={styles.index} aria-label="Ir a un estudio">
          {variants.map((variant, i) => <a href={`#opcion-${i + 1}`} key={variant.title} title={variant.title}>{number(i)} <span>{variant.title}</span></a>)}
        </nav>
      </div>
    </header>
    {variants.map((variant, index) => <section key={variant.title} id={`opcion-${index + 1}`} aria-labelledby={`titulo-${index + 1}`} className={styles.section} data-variant={index + 1} data-theme={variant.theme}>
      <div className={styles.container}>
        <header className={styles.sectionHeading}>
          <div className={styles.number}>{number(index)} / 10</div>
          <div><h2 id={`titulo-${index + 1}`}>{variant.title}</h2><p>{variant.description}</p></div>
        </header>
        <div className={styles.viewer}>
          <TechnologyStage variant={variant} index={index} stageRef={element => registerStage(index, element)} onMove={event => move(index, event)} onLeave={() => leave(index)} />
          <div className={styles.controls}>
            <label className={styles.timeline}><span>Expansión</span><input type="range" min="0" max="100" defaultValue="100" aria-label={`Expansión de ${variant.title}`} disabled={reduced} onChange={event => scrub(index, Number(event.currentTarget.value))} /></label>
            <div className={styles.actions}>
              <button type="button" disabled={reduced} onClick={() => replay(index)}>Repetir</button>
              <button type="button" disabled={reduced} aria-pressed={paused[index]} onClick={() => toggle(index)}>{paused[index] ? "Reanudar" : "Pausar"}</button>
            </div>
          </div>
        </div>
      </div>
    </section>)}
    <nav className={styles.endNav} aria-label="Más laboratorios"><a href="#inicio">Volver arriba</a><a href={asset("/laboratorio5/")}>Laboratorio 5</a></nav>
  </div>;
}
