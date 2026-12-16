"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import ArrowIcon from "../../components/ArrowIcon";
import s from "./projects.module.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const projects = [
  {
    name: "KRK Latinoamericana", sector: "Ingeniería", image: "krk-latinoamericana",
    url: "https://ideamosestudio.github.io/krk-latinoamericana/",
    copy: "Un menú bilingüe separa la búsqueda de componentes de los proyectos de ingeniería.",
  },
  {
    name: "ALMAT Cerramientos", sector: "Fabricación a medida", image: "almat",
    url: "https://almatcerramientos.com.ar/",
    copy: "De la elección de una abertura al pedido de presupuesto para una obra residencial o comercial.",
  },
  {
    name: "Redmix", sector: "Hormigón elaborado", image: "redmix",
    url: "https://redmix.com.ar/",
    copy: "Hormigón, traslado y bombeo. Cada servicio tiene su propia consulta por WhatsApp.",
  },
  {
    name: "Mosaicos MC", sector: "Revestimientos", image: "mosaicos-mc-web",
    url: "https://estudioideamos.github.io/mosaicos-mc-web/",
    copy: "Un catálogo por líneas de producto, con obras terminadas y material para descargar.",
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
    const timer = window.setInterval(() => setTurn(i => i+1), 6000);
    return () => window.clearInterval(timer);
  }, [visible, reduced, paused, hover]);

  function move(step: number) {
    setPaused(true);
    setTurn(i => i + step);
  }

  return <section id="proyectos" className={s.gallery} aria-labelledby="industrial-projects"
    data-ready={ready} onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }
    }}>
    <div className={s.heading}>
      <h2 id="industrial-projects">Proyectos industriales</h2>
      <a href={base + "/portfolio/"}>Ver portfolio <ArrowIcon /></a>
    </div>
    <div className={s.stage} ref={stage}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onTouchStart={e => {
        const point = e.touches[0];
        touch.current = {x:point.clientX, y:point.clientY};
      }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(dx < 0 ? 1 : -1);
      }}>
      {projects.map((project,i) => {
        const position = (i-active+total)%total;
        return <article key={project.image} className={s.slide} data-position={position}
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
            onClick={e => { if (ready && position) { e.preventDefault(); move(position === 1 ? 1 : -1); } }}
            aria-label={`Visitar ${project.name} (nueva pestaña)`}>
            <img src={base + "/portfolio/assets/thumbLarge-" + project.image + ".webp"}
              alt={`Sitio web de ${project.name}`} width="1200" height="833" loading="lazy" decoding="async" draggable={false} />
            <span className={s.external}><ArrowIcon /></span>
          </a>
          <img className={s.reflection} src={base + "/portfolio/assets/thumbLarge-" + project.image + ".webp"}
            alt="" width="1200" height="833" loading="lazy" decoding="async" />
          </div>
          <div className={s.caption}>
            <span>{project.sector}</span>
            <h3>{project.name}</h3>
            <p>{project.copy}</p>
          </div>
        </article>;
      })}
    </div>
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
  </section>;
}
