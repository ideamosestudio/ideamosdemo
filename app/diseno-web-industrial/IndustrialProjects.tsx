"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import ArrowIcon from "../../components/ArrowIcon";
import s from "./projects.module.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const projects = [
  {
    name: "KRK Latinoamericana", image: "krk-latinoamericana",
    url: "https://ideamosestudio.github.io/krk-latinoamericana/",
    headline: "Una pieza o una planta entera",
    copy: "Quien busca un componente para una cinta transportadora y quien proyecta una terminal portuaria llegan con preguntas distintas. Separamos esos recorridos en un menú en español e inglés.",
    category: "Ingeniería · Sitio bilingüe",
  },
  {
    name: "ALMAT Cerramientos", image: "almat",
    url: "https://almatcerramientos.com.ar/",
    headline: "La abertura en su contexto",
    copy: "Abrimos con una vista del ambiente terminado. Después, cinco líneas de servicio guían la elección, desde aberturas de aluminio hasta vidrios templados, cada una con su acceso a consulta.",
    category: "Aberturas · Fabricación a medida",
  },
  {
    name: "Redmix", image: "redmix",
    url: "https://redmix.com.ar/",
    headline: "Todo lo que hace falta en obra",
    copy: "Un pedido de hormigón puede incluir el traslado de la bomba y el bombeo. Distinguimos los tres servicios y sumamos consultas por WhatsApp para cada tipo de hormigón, como H17 o H21.",
    category: "Construcción · Hormigón elaborado",
  },
  {
    name: "Mosaicos MC", image: "mosaicos-mc-web",
    url: "https://estudioideamos.github.io/mosaicos-mc-web/",
    headline: "Primero, el lugar",
    copy: "Para elegir un piso, a veces es más fácil empezar por el ambiente. Diseñamos siete entradas, del living a la vereda, que llevan a las líneas de producto, las obras y las descargas.",
    category: "Arquitectura · Revestimientos",
  },
  {
    name: "CYL Neumáticos", image: "cylsa",
    url: "https://www.cylneumaticos.com.ar/",
    headline: "De la ruta al trabajo en obra",
    copy: "Organizamos el catálogo de CYL S.A. en cuatro líneas según el uso. Quien equipa una flota o una máquina vial puede explorar su línea de neumáticos en 3D y pedir una cotización.",
    category: "Transporte y maquinaria",
  },
  {
    name: "MR Ingeniería", image: "mr-ingenieria-estructural",
    url: "https://mringenieriaestructural.com.ar/",
    headline: "Qué hay detrás de cada estructura",
    copy: "Reunimos obras de hormigón armado y estructuras metálicas en una galería. Así, quien busca un estudio de cálculo puede ver proyectos similares al suyo antes de consultar.",
    category: "Ingeniería estructural",
  },
];

const total = projects.length;

export default function IndustrialProjects() {
  // Keep the rotation continuous through the last-to-first transition.
  const [turn, setTurn] = useState(0);
  const active = ((turn % total) + total) % total;
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(true);
  const gesture = useRef({ last: 0, turned: 0, distance: 0, locked: false });
  const gallery = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<{x:number; y:number} | null>(null);

  useEffect(() => {
    const node = stage.current;
    if (!node || !window.IntersectionObserver) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    function update() {
      setReduced(motion.matches);
      setVisible(inView && !document.hidden);
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .55;
      update();
    }, {threshold: .55});
    observer.observe(node);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    setReady(true);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!visible || reduced || paused || hover) return;
    const timer = window.setInterval(() => setTurn(i => i+1), 12000);
    return () => window.clearInterval(timer);
  }, [visible, reduced, paused, hover]);

  useEffect(() => {
    const node = gallery.current;
    if (!ready || !node) return;
    const input = gesture.current;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || !event.cancelable) return;
      const bounds = stage.current?.getBoundingClientRect();
      // Let the page settle into view before interpreting a gesture as navigation.
      if (!bounds || bounds.top < 60 || bounds.bottom > window.innerHeight + 1) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (!delta) return;
      const now = performance.now();
      if (now - input.turned > 900 && input.locked || now - input.last > 180 || Math.sign(delta) !== Math.sign(input.distance)) {
        input.locked = false;
        input.distance = 0;
      }
      input.last = now;
      if (input.locked) {
        event.preventDefault();
        return;
      }
      const step = Math.sign(delta);
      if (active + step < 0 || active + step >= total) return;
      event.preventDefault();
      input.distance += event.deltaMode ? delta * 40 : delta;
      if (Math.abs(input.distance) >= 32) {
        input.locked = true;
        input.turned = now;
        move(step);
      }
    }
    node.addEventListener("wheel", wheel, { passive: false });
    return () => node.removeEventListener("wheel", wheel);
  }, [active, ready]);

  function move(step: number) {
    setPaused(true);
    setTurn(i => i + step);
  }

  return <section id="proyectos" ref={gallery} className={s.gallery} aria-labelledby="industrial-projects"
    data-ready={ready} onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }
    }}>
    <div className={s.heading}>
      <h2 id="industrial-projects">Proyectos industriales</h2>
      <span className={s.rule} />
    {ready && <div className={s.controls}>
      <button type="button" aria-label="Proyecto anterior" onClick={() => move(-1)}><ArrowIcon direction="left"/></button>
      <span className={s.counter} aria-live={paused ? "polite" : "off"} aria-atomic="true">
        <b>0{active+1}</b> / 0{total}<span className={s.sr}>{projects[active].name}</span>
      </span>
      <button type="button" aria-label="Proyecto siguiente" onClick={() => move(1)}><ArrowIcon direction="right"/></button>
      {!reduced && <button type="button" aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"} onClick={() => setPaused(!paused)}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paused ? "M7 4v16l13-8Z" : "M6 5h4v14H6zM14 5h4v14h-4z"}/></svg>
      </button>}
    </div>}
    </div>
    <div className={s.stage} ref={stage}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onTouchStart={e => {
        if (e.touches.length !== 1) { touch.current = null; return; }
        const point = e.touches[0];
        touch.current = {x:point.clientX, y:point.clientY};
      }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(dx < 0 ? 1 : -1);
      }}>
      {projects.map((project,i) => {
        const offset = (i-active+total)%total;
        const position = offset === total - 1 ? -1 : offset;
        const behind = Math.abs(position) > 1;
        const small = base + "/portfolio/assets/thumb-" + project.image + ".webp";
        const large = base + "/portfolio/assets/thumbLarge-" + project.image + ".webp";
        const sources = `${small} 480w, ${large} 1200w`;
        const sizes = "(max-width: 960px) min(73vw, 460px), min(38vw, 590px)";
        return <article key={project.image} className={s.slide} data-position={position} data-behind={behind || undefined}
          style={{ "--orbit": ((i-turn) * 360/total) + "deg" } as CSSProperties}
          aria-hidden={ready && position !== 0}>
          <div className={s.screen}>
          <a href={project.url} target="_blank" rel="noopener noreferrer" tabIndex={ready && position ? -1 : undefined}
            onMouseMove={event => {
              if (position || reduced) return;
              const card = event.currentTarget;
              const bounds = card.getBoundingClientRect();
              card.style.setProperty("--yaw", ((event.clientX - bounds.left) / bounds.width - .5) * 11 + "deg");
              card.style.setProperty("--pitch", 7 - (event.clientY - bounds.top) / bounds.height * 8 + "deg");
            }}
            onFocus={() => setPaused(true)}
            onClick={e => { if (ready && position) { e.preventDefault(); if (!behind) move(position); } }}
            aria-label={`Visitar ${project.name} (nueva pestaña)`}>
            <img src={large} srcSet={sources} sizes={sizes}
              alt={`Sitio web de ${project.name}`} width="1200" height="833" loading="lazy" decoding="async" draggable={false} />
            <span className={s.external}><ArrowIcon /></span>
          </a>
          <img className={s.reflection} src={large} srcSet={sources} sizes={sizes}
            alt="" width="1200" height="833" loading="lazy" decoding="async" />
          </div>
          <div className={s.caption} inert={ready && position !== 0}>
            <span className={s.category}>{project.category}</span>
            <h3>{project.name}<em>.</em></h3>
            <strong>{project.headline}</strong>
            <p>{project.copy}</p>
            <div className={s.links}>
              <a href={project.url} target="_blank" rel="noopener noreferrer" onFocus={() => setPaused(true)}>Ver sitio <ArrowIcon /></a>
              <a href={base + "/portfolio/"}><span>Portfolio<span className={s.fullLabel}> completo</span></span> <ArrowIcon direction="right" /></a>
            </div>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
