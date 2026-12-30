"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { clamp, nodePose, technologies, type Point, type Variant } from "./scenes";
import { drawCircuit, tracePoints } from "./circuits";
import type { SymbolRenderer } from "./symbol-renderer";

type Runtime = {
  stage: HTMLDivElement;
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D | null;
  hub: HTMLDivElement;
  nodes: HTMLDivElement[];
  range: HTMLInputElement | null;
  variant: Variant;
  layers: HTMLDivElement[];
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

const origin = { x: 0, y: 0 };

function scrollProgress(variant: Variant, bounds: Pick<DOMRectReadOnly, "top" | "bottom" | "height">) {
  const viewport = window.innerHeight;
  const start = variant.quiet ? .80 : .86;
  const incoming = clamp((viewport * start - bounds.top) / (viewport * (start - .22)));
  if (!variant.collapseOnExit) return incoming;
  // Start the reverse while the nucleus is still visible, and finish just
  // above the header so visitors can actually see the icons converge.
  const center = bounds.top + bounds.height / 2;
  const exitEnd = Math.max(76, viewport * .12);
  const exitStart = Math.max(exitEnd + viewport * .12, Math.min(viewport * .47, viewport * .16 + bounds.height / 2));
  const outgoing = clamp((center - exitEnd) / (exitStart - exitEnd));
  return Math.min(incoming, outgoing);
}

function renderStage(runtime: Runtime, rect: DOMRect, dt: number, reduced: boolean) {
  const { stage, canvas, context, hub, nodes, range } = runtime;
  const { variant } = runtime;
  // Draw in the stage's local coordinate space so a scaled presentation keeps
  // the canvas, orbit positions and CSS-transformed icons aligned.
  const width = stage.clientWidth, height = stage.clientHeight;
  if (!width || !height) return;
  const hubSize = hub.clientWidth;
  if (width !== runtime.width || height !== runtime.height) {
    runtime.width = width;
    runtime.height = height;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context?.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  const scrollTarget = scrollProgress(variant, rect);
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
  if (range && range.value !== percent) range.value = percent;
  if (stage.dataset.progress !== percent) stage.dataset.progress = percent;
  if (stage.dataset.live !== "true") stage.dataset.live = "true";
  const pointer = reduced ? origin : runtime.pointer;
  hub.style.transform = reduced ? "" : `translate3d(${pointer.x * 6}px,${pointer.y * 4}px,0)`;
  if (variant.quiet) runtime.layers.forEach((layer, i) => {
    const amount = reduced ? 0 : [3, 5, 9][i];
    layer.style.translate = `${pointer.x * -amount}px ${pointer.y * -amount * .7}px`;
  });
  if (context) context.clearRect(0, 0, width, height);
  const isLight = variant.theme === "light";
  const center = { x: width / 2, y: height / 2 };
  const hubRadius = hubSize * .23;
  nodes.forEach((node, i) => {
    const pose = nodePose(variant, i, runtime.progress, runtime.time, width, height, pointer, reduced);
    node.style.transform = `translate3d(${pose.x.toFixed(2)}px,${pose.y.toFixed(2)}px,0) translate(-50%,-50%) perspective(650px) rotateX(${pose.rx.toFixed(2)}deg) rotateY(${pose.ry.toFixed(2)}deg) rotateZ(${pose.rz.toFixed(2)}deg) scale(${pose.scale.toFixed(3)})`;
    node.style.opacity = String(pose.opacity);
    const highlighted = String(runtime.hovered === i);
    if (node.dataset.highlighted !== highlighted) node.dataset.highlighted = highlighted;
    if (!context) return;
    const row = i % 5, side = i < 5 ? -1 : 1;
    // All ten traces terminate underneath the moving symbol and their own icons.
    const start = { x: center.x + pointer.x * 6 + side * hubRadius * Math.min(1, runtime.progress * 2), y: center.y + pointer.y * 4 + ((row - 2) * hubSize * .045 - hubSize * .13) * runtime.progress };
    const end = { x: center.x + pose.x, y: center.y + pose.y };
    const points = tracePoints(variant, start, end, row, width, runtime.time);
    const color = variant.quiet ? "#dc914e" : (variant.colored || runtime.hovered === i) ? technologies[i].color : isLight ? "#d45a0b" : "#ff981f";
    drawCircuit(context, points, pose.opacity, runtime.time, i, color, isLight, runtime.hovered === i, reduced, variant.trace === "chamfer" || variant.trace === "step", variant.quiet);
  });
}

export function useTechnologyScenes(variants: readonly Variant[], liveSymbol = true) {
  const stages = useRef<(HTMLDivElement | null)[]>([]);
  const runtimes = useRef<Runtime[]>([]);
  const [paused, setPaused] = useState<boolean[]>(() => variants.map(() => false));
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = stages.current.map((stage, index) => {
      const entry = stage!;
      const canvas = entry.querySelector<HTMLCanvasElement>("canvas")!;
      return {
        stage: entry, canvas, context: canvas.getContext("2d"), hub: entry.querySelector<HTMLDivElement>("[data-hub]")!,
        nodes: [...entry.querySelectorAll<HTMLDivElement>("[data-node]")],
        range: entry.closest("[data-scene-shell]")?.querySelector<HTMLInputElement>("input[type=range]") ?? entry.parentElement?.querySelector<HTMLInputElement>("input[type=range]") ?? null,
        variant: variants[index], layers: [...entry.querySelectorAll<HTMLDivElement>("[data-parallax-layer]")],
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
        const rect = runtime.stage.getBoundingClientRect();
        renderStage(runtime, rect, dt, reducedMotion);
        const overlap = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
        const score = overlap - Math.abs((rect.top + rect.bottom) / 2 - innerHeight / 2) * .15;
        if (score > bestScore) { best = i; bestScore = score; }
      });
      if (liveSymbol && best >= 0 && !reducedMotion && !failed) {
        if (!renderer) void loadRenderer();
        if (renderer) {
          const runtime = scenes[best];
          if (active !== best || !runtime.hub.hasAttribute("data-rendered")) renderer.attach(runtime.hub);
          active = best;
          renderer.render(runtime.time, runtime.progress, runtime.pointer.x, runtime.pointer.y, runtime.variant.motion, runtime.variant.theme === "light", runtime.variant.quiet);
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
          runtime.progress = reducedMotion ? 1 : runtime.replay ?? runtime.manual ?? scrollProgress(runtime.variant, entry.boundingClientRect);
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
  }, [variants, liveSymbol]);

  function move(index: number, event: PointerEvent<HTMLDivElement>) {
    const runtime = runtimes.current[index];
    if (!runtime || reduced || event.pointerType === "touch") return;
    const rect = runtime.stage.getBoundingClientRect();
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
    const bounds = runtime.stage.getBoundingClientRect();
    if (bounds.top < 76 || bounds.bottom > window.innerHeight) {
      runtime.stage.scrollIntoView({ block: "center", behavior: "instant" });
    }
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

  function registerStage(index: number, element: HTMLDivElement | null) {
    stages.current[index] = element;
  }

  return { registerStage, paused, reduced, move, leave, replay, toggle, scrub };
}
