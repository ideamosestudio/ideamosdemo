"use client";

import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import base from "../laboratorio/laboratorio.module.css";
import styles from "./laboratorio4.module.css";
import { asset, brandVariants, interactiveVariants, marqueeVariants, projects, variants, wrap, type GalleryProject, type SceneId } from "./gallery-data";
import type { GalleryEngine } from "./gallery-engine";
import MarqueeLaboratory from "./MarqueeLaboratory";

type Drag = { scene: number; pointer: number; x: number; y: number; slides: number; moved: boolean };
const number = (value: number) => String(value).padStart(2, "0");
function FallbackScene({ scene, index, catalog, lab }: { scene: SceneId; index: number; catalog: GalleryProject[]; lab: number }) {
  if (index === 0) return <picture className={`${styles.fallbackScene} ${styles.poster}`}>
    <source media="(max-width: 700px)" srcSet={asset(`/media/laboratorio${lab}/poster-${scene}-mobile.webp`)} />
    <img src={asset(`/media/laboratorio${lab}/poster-${scene}.webp`)} alt="" loading="lazy" decoding="async" width="1320" height="605" />
  </picture>;
  const brand = scene.startsWith("brand-");
  const visible = [
    [catalog[wrap(index - 1, catalog.length)], styles.sideLeft],
    [catalog[wrap(index + 1, catalog.length)], styles.sideRight],
    [catalog[index], styles.fallbackFront],
  ] as const;
  return <div className={styles.fallbackScene} data-visual={brand ? "brand" : scene === "open-crown" ? "crown" : "plain"} aria-hidden="true">
    {visible.map(([project, className]) => <img key={className} className={className} src={project.src} alt="" loading="lazy" decoding="async" width={project.width} height={project.height} style={{ aspectRatio: `${project.width} / ${project.height}` }} />)}
    {brand && <img className={styles.fallbackSymbol} src={asset("/media/laboratorio4/ideamos-symbol.webp")} alt="" loading="lazy" width="425" height="600" />}
  </div>;
}

export default function PortfolioLaboratory({ catalog = projects, lab = 4, descriptions = {} }: {
  catalog?: GalleryProject[];
  lab?: 4 | 5;
  descriptions?: Record<string, string>;
} = {}) {
  const count = catalog.length;
  const [selected, setSelected] = useState(() => interactiveVariants.map(() => 0));
  const [paused, setPaused] = useState(() => interactiveVariants.map(() => false));
  const [active, setActive] = useState<number | null>(null);
  const [ready, setReady] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(false);
  const stages = useRef<(HTMLDivElement | null)[]>([]);
  const canvasHosts = useRef<(HTMLDivElement | null)[]>([]);
  const engine = useRef<GalleryEngine | null>(null);
  const engineLoading = useRef<Promise<GalleryEngine> | null>(null);
  const mounted = useRef(false);
  const drag = useRef<Drag | null>(null);
  const latest = useRef({ selected, paused, reduced });

  useEffect(() => {
    latest.current = { selected, paused, reduced };
  }, [selected, paused, reduced]);

  useEffect(() => {
    mounted.current = true;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);

    // The largest visible stage owns the canvas. All other options keep a poster.
    const visibility = new Map<number, number>();
    let currentStage: number | null = null;
    const chooseStage = () => {
      const visible = [...visibility.entries()].sort((a, b) => b[1] - a[1]);
      const next = !document.hidden && visible[0]?.[1] > .06 ? visible[0][0] : null;
      if (next !== currentStage) {
        currentStage = next;
        setReady(null);
        setActive(next);
      }
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => visibility.set(Number((entry.target as HTMLElement).dataset.sceneIndex), entry.isIntersecting ? entry.intersectionRatio : 0));
      chooseStage();
    }, { rootMargin: "-65px 0px 0px 0px", threshold: [0, .06, .15, .3, .5, .65, .8, 1] });
    stages.current.forEach(stage => { if (stage) observer.observe(stage); });
    document.addEventListener("visibilitychange", chooseStage);
    return () => {
      mounted.current = false;
      observer.disconnect();
      media.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", chooseStage);
      engine.current?.dispose();
      engine.current = null;
      engineLoading.current = null;
    };
  }, []);

  useEffect(() => {
    if (active === null || failed) return;
    let abandoned = false;
    const host = canvasHosts.current[active];
    if (!host) return;
    const mountScene = async () => {
      try {
        if (!engineLoading.current) {
          const request: Promise<GalleryEngine> = import("./gallery-engine").then(({ GalleryEngine }) => GalleryEngine.create(() => {
            if (mounted.current) { setFailed(true); setReady(null); }
          }, catalog, lab === 5)).then(instance => {
            if (!mounted.current || engineLoading.current !== request) instance.dispose();
            else engine.current = instance;
            return instance;
          });
          engineLoading.current = request;
        }
        const instance = await engineLoading.current;
        if (abandoned || !mounted.current) return;
        const value = latest.current;
        if (instance.mount(host, interactiveVariants[active].id, value.selected[active], !value.paused[active] && !value.reduced, value.reduced)) setReady(active);
        else { setFailed(true); setReady(null); }
      } catch {
        if (!abandoned && mounted.current) { setFailed(true); setReady(null); }
      }
    };
    void mountScene();
    return () => {
      abandoned = true;
      drag.current = null;
      engine.current?.detach();
    };
  }, [active, failed, catalog, lab]);

  useEffect(() => {
    if (active === null || ready !== active || failed) return;
    engine.current?.select(selected[active]);
  }, [active, ready, selected, failed]);

  useEffect(() => {
    if (active === null || ready !== active || failed) return;
    engine.current?.setMotion(!paused[active] && !reduced, reduced);
  }, [active, ready, paused, reduced, failed]);

  useEffect(() => {
    if (active === null || ready !== active || paused[active] || reduced || failed) return;
    const interval = window.setInterval(() => setSelected(values => values.map((value, i) => i === active ? wrap(value + 1, count) : value)), 4300);
    return () => window.clearInterval(interval);
  }, [active, ready, paused, reduced, failed, count]);

  function choose(scene: number, index: number) {
    setSelected(values => values.map((value, i) => i === scene ? wrap(index, count) : value));
    setPaused(values => values.map((value, i) => i === scene ? true : value));
  }

  function toggle(scene: number) {
    setPaused(values => values.map((value, i) => i === scene ? !value : value));
  }

  function pointerDown(scene: number, event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || active !== scene || ready !== scene || failed || !engine.current) return;
    drag.current = { scene, pointer: event.pointerId, x: event.clientX, y: event.clientY, slides: 0, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
    engine.current.beginDrag();
  }

  function pointerMove(scene: number, event: PointerEvent<HTMLDivElement>) {
    if (active !== scene || ready !== scene || failed || !engine.current) return;
    const state = drag.current;
    const rect = event.currentTarget.getBoundingClientRect();
    if (state?.scene === scene && state.pointer === event.pointerId) {
      const delta = state.x - event.clientX;
      if (!state.moved && Math.abs(delta) > 8 && Math.abs(delta) > Math.abs(event.clientY - state.y)) {
        state.moved = true;
        setPaused(values => values.map((value, i) => i === scene ? true : value));
      }
      if (state.moved) {
        state.slides = Math.max(-5, Math.min(5, delta / Math.max(80, rect.width * .19)));
        engine.current.dragBy(state.slides);
      }
    } else if (event.pointerType === "mouse") {
      engine.current.movePointer((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    }
  }

  function pointerUp(scene: number, event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state || state.scene !== scene || state.pointer !== event.pointerId || !engine.current) return;
    drag.current = null;
    if (state.moved) choose(scene, engine.current.endDrag(state.slides));
    else {
      engine.current.cancelDrag(selected[scene]);
      const hit = engine.current.hit(event.clientX, event.clientY);
      if (hit !== null) choose(scene, hit);
    }
    event.currentTarget.releasePointerCapture(event.pointerId);
  }

  function cancelPointer(scene: number) {
    if (drag.current?.scene !== scene) return;
    drag.current = null;
    engine.current?.cancelDrag(selected[scene]);
  }

  function keyboard(scene: number, event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      choose(scene, selected[scene] + (event.key === "ArrowLeft" ? -1 : 1));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      choose(scene, event.key === "Home" ? 0 : count - 1);
    } else if (event.key === " ") {
      event.preventDefault();
      if (!reduced && !failed) toggle(scene);
    }
  }

  return <div className={`${base.laboratory} ${styles.laboratory}`} data-lab={lab}>
    <header className={base.labIntro}>
      <div className={base.container}>
        <p className={base.eyebrow}>IDEAMOS · LABORATORIO {lab}</p>
        <h1>{lab === 5 ? <>Más proyectos en <span>tres dimensiones</span></> : <>El portfolio en <span>tres dimensiones</span></>}</h1>
        <p>{lab === 5 ? `Veinte experiencias espaciales con ${count} capturas planas de proyectos. Las galerías, marquesinas y órbitas se amplían para mostrar una mayor variedad de diseños.` : "Veinte experiencias espaciales con los doce nuevos mockups. Explorá galerías interactivas, cinco versiones del 3D Marquee y cinco órbitas de proyectos inspiradas en la identidad de Ideamos."}</p>
        <nav className={styles.previousLabs} aria-label="Laboratorios anteriores">
          <a href={asset("/laboratorio/")}>Laboratorio 1</a>
          <a href={asset("/laboratorio2/")}>Laboratorio 2</a>
          <a href={asset("/laboratorio3/")}>Laboratorio 3</a>
          {lab === 5 && <a href={asset("/laboratorio4/")}>Laboratorio 4</a>}
        </nav>
        <nav id="variantes" className={base.variantIndex} aria-label="Índice de las veinte experiencias">
          {[...variants, ...marqueeVariants, ...brandVariants].map((variant, index) => <a key={variant.id} href={`#opcion-${index + 1}`}><span>{number(index + 1)}</span>{variant.title}</a>)}
        </nav>
      </div>
    </header>

    {interactiveVariants.map((variant, scene) => {
      const option = scene + 1 + (scene >= variants.length ? marqueeVariants.length : 0);
      const index = selected[scene];
      const project = catalog[index];
      const live = ready === scene && active === scene && !failed;
      const playing = !paused[scene] && !reduced && !failed;
      return <Fragment key={variant.id}>{scene === variants.length && <MarqueeLaboratory catalog={catalog} expanded={lab === 5} descriptions={descriptions} />}
      <section className={`${base.variant} ${styles.variant} ${variant.light ? styles.light : ""}`} data-variant={option} id={`opcion-${option}`} aria-labelledby={`titulo-${variant.id}`}>
        <div className={`${base.variantBar} ${styles.labBar}`}>
          <p><span>{number(option)}</span>{variant.title}</p>
          <a href="#variantes" className={base.indexLink}>Ver índice</a>
        </div>
        <div className={`${base.sample} ${variant.light ? base.light : ""} ${styles.sample}`}>
          <header className={`${base.heading} ${styles.heading}`}>
            <p className={base.eyebrow}>PORTFOLIO EN 3D</p>
            <h2 id={`titulo-${variant.id}`}>{variant.title}</h2>
            <p className={base.lead}>{descriptions[variant.id] ?? variant.description}</p>
          </header>
          <div className={styles.sceneContent}>
            <div ref={element => { stages.current[scene] = element; }}
              className={styles.stage} data-scene={variant.id} data-scene-index={scene}
              data-renderer={live ? "ready" : failed ? "fallback" : active === scene ? "loading" : "poster"}
              tabIndex={0} role="group"
              aria-label={`${variant.title}. Proyecto ${index + 1} de ${count}, ${project.name}. Usá las flechas del teclado para elegir otro proyecto.`}
              onPointerDown={event => pointerDown(scene, event)}
              onPointerMove={event => pointerMove(scene, event)}
              onPointerUp={event => pointerUp(scene, event)}
              onPointerCancel={() => cancelPointer(scene)}
              onPointerLeave={() => { if (!drag.current && active === scene) engine.current?.movePointer(0, 0); }}
              onKeyDown={event => keyboard(scene, event)}>
              <FallbackScene scene={variant.id} index={index} catalog={catalog} lab={lab} />
              <div ref={element => { canvasHosts.current[scene] = element; }} className={styles.canvas} aria-hidden="true" />
              {active === scene && !live && !failed && <span className={styles.loading} role="status">Cargando escena 3D</span>}
            </div>
            <div className={styles.controls}>
              <div className={styles.navigation}>
                <button type="button" aria-label={`Anterior en ${variant.title}`} onClick={() => choose(scene, index - 1)}>Anterior</button>
                <div className={styles.projectLabel}>
                  <span className={styles.counter}>{number(index + 1)} / {count}</span>
                  <h3>{project.name}</h3>
                  <span>{project.detail}</span>
                </div>
                <button type="button" aria-label={`Siguiente en ${variant.title}`} onClick={() => choose(scene, index + 1)}>Siguiente</button>
              </div>
              <div className={styles.selection}>
                <div className={styles.dots} role="group" aria-label={`Proyectos de ${variant.title}`}>
                  {catalog.map((item, itemIndex) => <button type="button" key={item.file} className={styles.dot} data-selected={index === itemIndex} aria-pressed={index === itemIndex} aria-label={`Proyecto ${itemIndex + 1}, ${item.name}, ${item.detail}`} onClick={() => choose(scene, itemIndex)} />)}
                </div>
                <button className={styles.play} type="button" data-playing={playing} disabled={reduced || failed}
                  aria-label={`${paused[scene] ? "Reproducir" : "Pausar"} ${variant.title}`} onClick={() => toggle(scene)}>
                  <span className={styles.playIcon} aria-hidden="true" />
                  {reduced ? "Movimiento reducido" : failed ? "Vista estática" : paused[scene] ? "Reproducir" : "Pausar"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section></Fragment>;
    })}
  </div>;
}
