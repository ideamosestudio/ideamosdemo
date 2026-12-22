"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import base from "../laboratorio/laboratorio.module.css";
import lab from "./laboratorio4.module.css";
import styles from "./marquee.module.css";
import { marqueeVariants, projects } from "./gallery-data";

type Project = (typeof projects)[number];
type Variant = (typeof marqueeVariants)[number];

// The supplied 3D Marquee's four staggered lanes and alternating 10/15-second
// travel are adapted to the site's CSS modules and the original mockup ratio.
function MovingPlane({ items, columns = 4, copies = 1, className = "", onPreview }: {
  items: Project[];
  columns?: number;
  copies?: number;
  className?: string;
  onPreview: (project: Project) => void;
}) {
  const chunk = Math.ceil(items.length / columns);
  return <div className={`${styles.plane} ${className}`} style={{ "--columns": columns } as CSSProperties}>
    {Array.from({ length: columns }, (_, lane) => <div className={styles.lane} key={lane} data-lane={lane}>
      <div className={styles.track}>
        {Array.from({ length: copies }, (_, copy) => items.slice(lane * chunk, (lane + 1) * chunk).map(project =>
          <div className={styles.tile} key={`${project.file}-${copy}`}>
            <button type="button" className={styles.tileButton} aria-label={`Ampliar ${project.name}, ${project.detail}`} tabIndex={-1}
              onClick={() => onPreview(project)}>
              <img src={project.src} width={project.width} height={project.height} style={{ aspectRatio: `${project.width} / ${project.height}` }} loading="lazy" decoding="async" alt="" draggable={false} />
            </button>
          </div>
        ))}
      </div>
    </div>)}
  </div>;
}

function MarqueeSample({ variant, index, onPreview, reduced, frozen, catalog, expanded, description }: {
  variant: Variant;
  index: number;
  onPreview: (project: Project) => void;
  reduced: boolean;
  frozen: boolean;
  catalog: Project[];
  expanded: boolean;
  description: string;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const running = visible && !paused && !reduced && !frozen;

  useEffect(() => {
    if (!stage.current) return;
    return observeVisibleActivity(stage.current, setVisible);
  }, []);

  return <section className={`${base.variant} ${lab.variant} ${variant.light ? lab.light : ""}`} data-variant={index} id={`opcion-${index}`} aria-labelledby={`marquee-${variant.id}`}>
    <div className={`${base.variantBar} ${lab.labBar}`}>
      <p><span>{index}</span>{variant.title}</p>
      <a href="#variantes" className={base.indexLink}>Ver índice</a>
    </div>
    <div className={`${base.sample} ${variant.light ? base.light : ""} ${lab.sample}`}>
      <header className={`${base.heading} ${lab.heading}`}>
        <p className={base.eyebrow}>PORTFOLIO EN 3D</p>
        <h2 id={`marquee-${variant.id}`}>{variant.title}</h2>
        <p className={base.lead}>{description}</p>
      </header>
      <div className={lab.sceneContent}>
        <div ref={stage} className={styles.stage} data-marquee={variant.id} data-expanded={expanded} data-running={running} role="group" aria-label={variant.title}>
          {variant.id === "crossed" ? <>
            <MovingPlane items={catalog.slice(0, catalog.length / 2)} columns={expanded ? 3 : 2} copies={expanded ? 4 : 2} className={styles.rear} onPreview={onPreview} />
            <MovingPlane items={catalog.slice(catalog.length / 2)} columns={expanded ? 3 : 2} copies={expanded ? 4 : 2} className={styles.near} onPreview={onPreview} />
          </> : <MovingPlane items={catalog} columns={expanded ? 6 : 4} copies={expanded ? 4 : variant.id === "immersive" || variant.id === "focus" || variant.id === "folded" ? 2 : 1} onPreview={onPreview} />}
          {variant.id === "focus" && <button type="button" className={styles.feature} tabIndex={-1} aria-label={`Ampliar ${catalog[0].name}`} onClick={() => onPreview(catalog[0])}>
            <img src={catalog[0].src} width={catalog[0].width} height={catalog[0].height} style={{ aspectRatio: `${catalog[0].width} / ${catalog[0].height}` }} alt="" loading="lazy" decoding="async" />
          </button>}
        </div>
        <div className={styles.controlBar}>
          <select className={styles.projectPicker} aria-label={`Ampliar un proyecto en ${variant.title}`} value="" onChange={event => {
            const project = catalog.find(item => item.file === event.target.value);
            if (project) onPreview(project);
          }}>
            <option value="">Ampliar un proyecto</option>
            {catalog.map(project => <option key={project.file} value={project.file}>{project.name} · {project.detail}</option>)}
          </select>
          <button type="button" className={lab.play} data-playing={!paused && !reduced} disabled={reduced}
            aria-label={`${paused ? "Reproducir" : "Pausar"} ${variant.title}`} onClick={() => setPaused(value => !value)}>
            <span className={lab.playIcon} aria-hidden="true" />
            {reduced ? "Movimiento reducido" : paused ? "Reproducir" : "Pausar"}
          </button>
        </div>
      </div>
    </div>
  </section>;
}

export default function MarqueeLaboratory({ catalog = projects, expanded = false, descriptions = {} }: { catalog?: Project[]; expanded?: boolean; descriptions?: Record<string, string> } = {}) {
  const [reduced, setReduced] = useState(false);
  const [preview, setPreview] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (preview && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [preview]);

  return <>
    {marqueeVariants.map((variant, index) => <MarqueeSample key={variant.id} variant={variant} index={index + 11} onPreview={setPreview} reduced={reduced} frozen={Boolean(preview)} catalog={catalog} expanded={expanded} description={descriptions[variant.id] ?? variant.description} />)}
    <dialog ref={dialog} className={styles.dialog} aria-label={preview ? `Proyecto ${preview.name}` : "Proyecto"} onClose={() => setPreview(null)}
      onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}>
      {preview && <div className={styles.dialogContent}>
        <div className={styles.dialogHeader}><div><h3>{preview.name}</h3><p>{preview.detail}</p></div><button type="button" onClick={() => dialog.current?.close()}>Cerrar</button></div>
        <img src={preview.src} alt={`${preview.name}, ${preview.detail}`} width={preview.width} height={preview.height} />
      </div>}
    </dialog>
  </>;
}
