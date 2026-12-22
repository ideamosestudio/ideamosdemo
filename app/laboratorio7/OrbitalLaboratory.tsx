"use client";

import { WHATSAPP_URL } from "../../lib/whatsapp";
import { asset } from "../laboratorio4/gallery-data";
import { TechnologyStage } from "../laboratorio6/TechnologyStage";
import { useTechnologyScenes } from "../laboratorio6/useTechnologyScenes";
import { variants, type Variant } from "../laboratorio6/scenes";
import styles from "./laboratorio7.module.css";

const balancedLayout = [[.49,-.70],[.71,-.40],[.81,0],[.71,.40],[.49,.70]] as const;

const compositions = [
  { name: "Equilibrio", ratio: "42 / 58", detail: "Una composición cercana a la sección actual, con el campo orbital integrado en el mismo gris.", layout: balancedLayout },
  { name: "Campo amplio", ratio: "35 / 65", detail: "Más superficie para la tecnología, con una grilla apenas visible y espacio alrededor de cada ícono.", layout: [[.46,-.71],[.71,-.43],[.82,0],[.71,.43],[.46,.71]] },
  { name: "Panorama", ratio: "30 / 70", detail: "La escena gana amplitud horizontal y el texto conserva una columna compacta, alineada con el núcleo.", layout: [[.41,-.69],[.67,-.40],[.84,0],[.67,.40],[.41,.69]] },
  { name: "Editorial", ratio: "45 / 55", detail: "Una alternativa de encuadre contenido, con una superficie oscura y una separación visual muy discreta.", layout: [[.49,-.73],[.72,-.43],[.80,0],[.72,.43],[.49,.73]] },
  { name: "Lienzo continuo", ratio: "38 / 62", detail: "Texto y animación comparten un fondo negro, con el resplandor concentrado detrás del isotipo.", layout: [[.48,-.74],[.73,-.42],[.81,0],[.73,.42],[.48,.74]] },
  { name: "Equilibrio compacto", ratio: "42 / 58", detail: "La primera composición con todo el campo orbital reducido un 15%, centrado en su columna.", layout: balancedLayout },
] as const;

const orbitalVariants: readonly Variant[] = compositions.map(composition => ({
  ...variants[2],
  title: composition.name,
  description: composition.detail,
  layout: composition.layout,
  quiet: true,
}));

const option = (index: number) => String(index + 1).padStart(2, "0");

export default function OrbitalLaboratory() {
  const { stages, paused, reduced, move, leave, replay, toggle, scrub } = useTechnologyScenes(orbitalVariants);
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
      <div className={styles.preview}>
        <div className={styles.composition}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>SOLUCIONES DIGITALES</p>
            <h3>Diseño web y marketing digital para <span>tu empresa</span></h3>
            <p className={styles.description}>Desde Buenos Aires, acompañamos a empresas de Argentina con diseño, estrategia y tecnología. Encontrá la solución para el próximo paso de tu negocio.</p>
            <a className={`site-cta site-cta-outline ${styles.cta}`} href={WHATSAPP_URL}>Quiero asesoramiento para mi proyecto</a>
          </div>
          <TechnologyStage variant={orbitalVariants[index]} index={index} stageRef={element => { stages.current[index] = element; }} onMove={event => move(index, event)} onLeave={() => leave(index)} className={styles.scene} />
        </div>
      </div>
    </section>)}
    <nav className={`${styles.container} ${styles.endNav}`} aria-label="Más laboratorios"><a href="#inicio">Volver arriba</a><a href={asset("/laboratorio6/")}>Laboratorio 6</a></nav>
  </div>;
}
