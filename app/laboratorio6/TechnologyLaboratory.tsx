"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { asset } from "../laboratorio4/gallery-data";
import { clamp, destination, nodePose, technologies, variants, type Point } from "./scenes";
import { drawCircuit, tracePoints } from "./circuits";
import type { SymbolRenderer } from "./symbol-renderer";
import styles from "./laboratorio6.module.css";

type Runtime = {
  stage: HTMLDivElement;
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D | null;
  hub: HTMLDivElement;
  nodes: HTMLDivElement[];
  range: HTMLInputElement;
  pointer: Point;
  target: Point;
  hovered: number | null;
  progress: number;
  time: number;
  paused: boolean;
  replay: number | null;
  manual: number | null;
  width: number;
  height: number;
  visible: boolean;
};

const number = (index: number) => String(index + 1).padStart(2, "0");
const fallbackSymbol = asset("/media/laboratorio6/symbol.webp");
const origin = { x: 0, y: 0 };

function renderStage(runtime: Runtime, index: number, dt: number, reduced: boolean) {
  const { stage, canvas, context, hub, nodes, range } = runtime;
  const variant = variants[index];
  const rect = stage.getBoundingClientRect();
  const width = rect.width, height = rect.height;
  if (!width || !height) return;
  if (width !== runtime.width || height !== runtime.height) {
    runtime.width = width;
    runtime.height = height;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context?.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  const scrollTarget = clamp((window.innerHeight * .86 - rect.top) / (window.innerHeight * .64));
  if (!runtime.paused && !reduced) {
    runtime.time += dt;
    if (runtime.replay !== null) {
      runtime.replay = Math.min(1, runtime.replay + dt / 2.55);
      if (runtime.replay === 1) { runtime.manual = 1; runtime.replay = null; }
    }
  }
  const desired = reduced ? 1 : runtime.replay ?? runtime.manual ?? scrollTarget;
  runtime.progress += (desired - runtime.progress) * (reduced ? 1 : 1 - Math.exp(-dt * 16));
  if (Math.abs(runtime.progress - desired) < .001) runtime.progress = desired;
  const pointerSpeed = 1 - Math.exp(-dt * 9);
  if (!runtime.paused && !reduced) {
    runtime.pointer.x += (runtime.target.x - runtime.pointer.x) * pointerSpeed;
    runtime.pointer.y += (runtime.target.y - runtime.pointer.y) * pointerSpeed;
  }
  const percent = String(Math.round(runtime.progress * 100));
  if (range.value !== percent) range.value = percent;
  if (stage.dataset.progress !== percent) stage.dataset.progress = percent;
  stage.dataset.live = "true";
  hub.style.transform = reduced ? "" : `translate3d(${runtime.pointer.x * 6}px,${runtime.pointer.y * 4}px,0)`;
  if (context) context.clearRect(0, 0, width, height);
  const isLight = variant.theme === "light";
  const center = { x: width / 2, y: height / 2 };
  const hubSize = hub.clientWidth;
  const hubRadius = hubSize * .23;
  nodes.forEach((node, i) => {
    const pose = nodePose(variant, i, runtime.progress, runtime.time, width, height, reduced ? origin : runtime.pointer, reduced);
    node.style.transform = `translate3d(${pose.x.toFixed(2)}px,${pose.y.toFixed(2)}px,0) translate(-50%,-50%) perspective(650px) rotateX(${pose.rx.toFixed(2)}deg) rotateY(${pose.ry.toFixed(2)}deg) rotateZ(${pose.rz.toFixed(2)}deg) scale(${pose.scale.toFixed(3)})`;
    node.style.opacity = String(pose.opacity);
    node.dataset.highlighted = String(runtime.hovered === i);
    if (!context) return;
    const row = i % 5, side = i < 5 ? -1 : 1;
    // All ten traces terminate underneath the moving symbol and their own icons.
    const start = { x: center.x + runtime.pointer.x * 6 + side * hubRadius * Math.min(1, runtime.progress * 2), y: center.y + runtime.pointer.y * 4 + ((row - 2) * hubSize * .045 - hubSize * .13) * runtime.progress };
    const end = { x: center.x + pose.x, y: center.y + pose.y };
    const points = tracePoints(variant, start, end, row, width, runtime.time);
    const color = (variant.colored || runtime.hovered === i) ? technologies[i].color : isLight ? "#d45a0b" : "#ff981f";
    drawCircuit(context, points, pose.opacity, runtime.time, i, color, isLight, runtime.hovered === i, reduced, variant.trace === "chamfer" || variant.trace === "step");
  });
}

export default function TechnologyLaboratory() {
  const stages = useRef<(HTMLDivElement | null)[]>([]);
  const runtimes = useRef<Runtime[]>([]);
  const [paused, setPaused] = useState<boolean[]>(() => variants.map(() => false));
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = stages.current.map(stage => {
      const entry = stage!;
      const canvas = entry.querySelector<HTMLCanvasElement>("canvas")!;
      return {
        stage: entry, canvas, context: canvas.getContext("2d"), hub: entry.querySelector<HTMLDivElement>("[data-hub]")!,
        nodes: [...entry.querySelectorAll<HTMLDivElement>("[data-node]")],
        range: entry.parentElement!.querySelector<HTMLInputElement>("input[type=range]")!,
        pointer: { ...origin }, target: { ...origin }, hovered: null, progress: 1, time: 0, paused: false,
        replay: null, manual: null, width: 0, height: 0, visible: false,
      } satisfies Runtime;
    }) as Runtime[];
    runtimes.current = scenes;
    let renderer: SymbolRenderer | null = null;
    let loading = false, failed = false, disposed = false;
    let active = -1, frame = 0, lastTime = 0;
    let reducedMotion = media.matches;

    function wake() {
      if (!frame && !disposed && !document.hidden && scenes.some(scene => scene.visible)) frame = requestAnimationFrame(tick);
    }

    async function loadRenderer() {
      if (loading || failed || renderer || reducedMotion) return;
      loading = true;
      try {
        const { SymbolRenderer } = await import("./symbol-renderer");
        if (disposed) return;
        renderer = new SymbolRenderer(() => {
          failed = true;
          renderer?.detach();
        });
        wake();
      } catch {
        failed = true;
      } finally {
        loading = false;
      }
    }

    function tick(now: number) {
      frame = 0;
      if (disposed || document.hidden) return;
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 1) : 1 / 60;
      lastTime = now;
      let best = -1, bestScore = -Infinity;
      scenes.forEach((runtime, i) => {
        if (!runtime.visible) return;
        renderStage(runtime, i, dt, reducedMotion);
        const rect = runtime.stage.getBoundingClientRect();
        const overlap = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
        const score = overlap - Math.abs((rect.top + rect.bottom) / 2 - innerHeight / 2) * .15;
        if (score > bestScore) { best = i; bestScore = score; }
      });
      if (best >= 0 && !reducedMotion && !failed) {
        if (!renderer) void loadRenderer();
        if (renderer) {
          const runtime = scenes[best];
          if (active !== best || !runtime.hub.hasAttribute("data-rendered")) renderer.attach(runtime.hub);
          active = best;
          renderer.render(runtime.time, runtime.progress, runtime.pointer.x, runtime.pointer.y, variants[best].motion, variants[best].theme === "light");
        }
      } else {
        active = -1;
        renderer?.detach();
      }
      if (!reducedMotion && scenes.some(scene => scene.visible)) wake();
      else lastTime = 0;
    }

    const intersection = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const runtime = scenes.find(scene => scene.stage === entry.target);
        if (!runtime) return;
        if (entry.isIntersecting && !runtime.visible) {
          // Enter at the correct scrub position, including direct anchor jumps.
          const top = entry.boundingClientRect.top;
          runtime.progress = reducedMotion ? 1 : runtime.replay ?? runtime.manual ?? clamp((innerHeight * .86 - top) / (innerHeight * .64));
        }
        runtime.visible = entry.isIntersecting;
        if (!runtime.visible) {
          runtime.target = { ...origin };
          runtime.pointer = { ...origin };
          runtime.hovered = null;
          runtime.replay = null;
          runtime.manual = null;
        }
      });
      if (scenes.some(scene => scene.visible)) wake();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        lastTime = 0;
        active = -1;
        renderer?.detach();
      }
    }, { threshold: 0 });
    scenes.forEach(scene => intersection.observe(scene.stage));
    const resize = new ResizeObserver(wake);
    scenes.forEach(scene => resize.observe(scene.stage));

    const scroll = () => {
      scenes.forEach(scene => { if (scene.replay === null) scene.manual = null; });
      wake();
    };
    const motionChange = () => {
      reducedMotion = media.matches;
      setReduced(reducedMotion);
      scenes.forEach(scene => {
        scene.progress = reducedMotion ? 1 : scene.progress;
        scene.replay = null;
        scene.manual = null;
      });
      if (reducedMotion) renderer?.detach();
      wake();
    };
    const visibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame); frame = 0; lastTime = 0;
      } else wake();
    };
    media.addEventListener("change", motionChange);
    setReduced(reducedMotion);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", visibilityChange);
    return () => {
      disposed = true;
      intersection.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener("change", motionChange);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", visibilityChange);
      renderer?.dispose();
      runtimes.current = [];
    };
  }, []);

  function move(index: number, event: PointerEvent<HTMLDivElement>) {
    const runtime = runtimes.current[index];
    if (!runtime || reduced || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    runtime.target = { x: clamp((event.clientX - rect.left) / rect.width * 2 - 1, -1, 1), y: clamp((event.clientY - rect.top) / rect.height * 2 - 1, -1, 1) };
    const node = (event.target as HTMLElement).closest<HTMLElement>("[data-node]");
    runtime.hovered = node ? Number(node.dataset.node) : null;
  }

  function leave(index: number) {
    const runtime = runtimes.current[index];
    if (!runtime) return;
    runtime.target = { ...origin };
    runtime.hovered = null;
  }

  function replay(index: number) {
    const runtime = runtimes.current[index];
    if (!runtime || reduced) return;
    runtime.progress = 0;
    runtime.replay = 0;
    runtime.manual = null;
    runtime.paused = false;
    setPaused(values => values.map((value, i) => i === index ? false : value));
  }

  function toggle(index: number) {
    const runtime = runtimes.current[index];
    if (!runtime || reduced) return;
    runtime.paused = !runtime.paused;
    if (runtime.paused && runtime.replay !== null) runtime.replay = runtime.progress;
    setPaused(values => values.map((value, i) => i === index ? runtime.paused : value));
  }

  function scrub(index: number, value: number) {
    const runtime = runtimes.current[index];
    if (!runtime || reduced) return;
    runtime.replay = null;
    runtime.manual = clamp(value / 100);
    runtime.progress = runtime.manual;
  }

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
          <div ref={element => { stages.current[index] = element; }} className={styles.stage} data-stage={index + 1} data-motion={variant.motion} onPointerMove={event => move(index, event)} onPointerLeave={() => leave(index)} role="group" aria-label={`${variant.title}. Diez íconos de tecnología conectados al isotipo de Ideamos.`}>
            <div className={styles.grid} aria-hidden="true" />
            <div className={styles.ambient} aria-hidden="true" />
            <div className={styles.rings} aria-hidden="true"><i/><i/><i/></div>
            <canvas className={styles.circuits} aria-hidden="true" />
            <div className={styles.hub} data-hub>
              <img className={styles.symbol} src={fallbackSymbol} alt="Isotipo de Ideamos" width="384" height="384" decoding="async" loading={index === 0 ? "eager" : "lazy"} />
            </div>
            {technologies.map((technology, i) => {
              const [x, y] = destination(variant, i, false), [mx, my] = destination(variant, i, true);
              const positions = { "--left": `${50 + x * 50}%`, "--top": `${50 + y * 50}%`, "--mobile-left": `${50 + mx * 50}%`, "--mobile-top": `${50 + my * 50}%`, "--node-color": technology.color } as CSSProperties;
              return <div className={styles.node} data-node={i} style={positions} key={technology.file}>
                <img src={asset(`/media/laboratorio6/${technology.file}.webp`)} width="288" height="288" alt="" decoding="async" loading={index === 0 ? "eager" : "lazy"} />
                <span>{technology.name}</span>
              </div>;
            })}
          </div>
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
