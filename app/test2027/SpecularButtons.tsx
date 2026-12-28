"use client";

import { useEffect } from "react";
import { clamp, cornerRadius, createSpecularRenderer, loopPosition, restSpot, wrap } from "./specular-renderer";
import "./specular-buttons.css";

const selector = ":is(a,button):is(.nav-contact,.cta-glow,.orange-cta,.site-cta,.portfolio-link,.contact-submit,.portfolio-page .project-link,#project-dialog .dialog-actions .contact)";

type ButtonLight = {
  element: HTMLElement;
  context: CanvasRenderingContext2D;
  visible: boolean;
  spot: number | null;
  level: number;
  press: number;
  width: number;
  height: number;
  dirty: boolean;
};

function attachLights(root: HTMLElement) {
  const renderer = createSpecularRenderer();
  if (!renderer) return;

  const buttons = new Map<HTMLElement, ButtonLight>();
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pointer: { x: number; y: number } | null = null;
  let frame = 0, last = 0;

  function wake() {
    if (!frame && !document.hidden) frame = window.requestAnimationFrame(render);
  }

  function render(now: number) {
    frame = 0;
    if (document.hidden) return;
    const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60;
    last = now;
    let settling = false;

    for (const light of buttons.values()) {
      if (!light.visible) continue;
      const width = light.dirty ? light.element.offsetWidth : light.width;
      const height = light.dirty ? light.element.offsetHeight : light.height;
      if (!width || !height) continue;
      const idle = restSpot(width, height);
      let destination = idle, level = .35;
      const disabled = light.element.matches(":disabled,[aria-disabled=true]");
      if (pointer && !motion.matches && !disabled) {
        const rect = light.element.getBoundingClientRect();
        const x = (pointer.x - rect.left - rect.width / 2) * width / Math.max(rect.width, 1);
        const y = (rect.top + rect.height / 2 - pointer.y) * height / Math.max(rect.height, 1);
        const distance = Math.hypot(Math.max(Math.abs(x) - width / 2, 0), Math.max(Math.abs(y) - height / 2, 0));
        const near = clamp(1 - distance / 250, 0, 1);
        if (near > 0) {
          destination = loopPosition(x, y, width / 2, height / 2, cornerRadius(width, height));
          level = .35 + .65 * near * near * (3 - 2 * near);
        }
      }

      const previousSpot = light.spot ?? idle, previousLevel = light.level, previousPress = light.press;
      let difference = destination - previousSpot;
      difference -= Math.round(difference);
      light.spot = wrap(previousSpot + difference * (1 - Math.exp(-dt * 8)));
      light.level += (level - light.level) * (1 - Math.exp(-dt * 7));
      light.press *= Math.exp(-dt * 5);
      const moving = Math.abs(difference) > .0002 || Math.abs(level - light.level) > .001 || light.press > .002;
      if (light.dirty || moving || width !== light.width || height !== light.height || previousSpot !== light.spot || previousLevel !== light.level || previousPress !== light.press) {
        const warmRim = light.element.matches(".hero-actions .cta-glow.primary, main[data-service] > header .site-cta:not(.site-cta-outline)");
        renderer!.draw(light.context, width, height, light.spot, light.level, disabled ? 0 : light.press, warmRim);
        light.width = width;
        light.height = height;
        light.dirty = false;
      }
      settling ||= moving;
    }
    if (settling) wake();
    else last = 0;
  }

  const intersections = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const light = buttons.get(entry.target as HTMLElement);
      if (light) { light.visible = entry.isIntersecting; light.dirty = true; }
    }
    wake();
  });
  const resize = new ResizeObserver(entries => {
    for (const entry of entries) {
      const light = buttons.get(entry.target as HTMLElement);
      if (light) light.dirty = true;
    }
    wake();
  });

  function syncButtons() {
    for (const [element, light] of buttons) {
      if (!root!.contains(element)) {
        intersections.unobserve(element);
        resize.unobserve(element);
        light.context.canvas.remove();
        buttons.delete(element);
      }
    }
    for (const element of root.querySelectorAll<HTMLElement>(selector)) {
      const existing = buttons.get(element);
      if (existing) {
        if (!element.contains(existing.context.canvas)) element.append(existing.context.canvas);
        continue;
      }
      const canvas = document.createElement("canvas");
      canvas.className = "specular-button-light";
      canvas.setAttribute("aria-hidden", "true");
      const context = canvas.getContext("2d");
      if (!context) continue;
      element.append(canvas);
      buttons.set(element, { element, context, visible: false, spot: null, level: .35, press: 0, width: 0, height: 0, dirty: true });
      intersections.observe(element);
      resize.observe(element);
    }
    wake();
  }

  const move = (event: PointerEvent) => {
    if (event.pointerType === "touch" || motion.matches) return;
    pointer = { x: event.clientX, y: event.clientY };
    wake();
  };
  const leave = () => { pointer = null; wake(); };
  const onScroll = () => { if (pointer) wake(); };
  const press = (event: PointerEvent) => {
    if (motion.matches || !(event.target instanceof Element)) return;
    const element = event.target.closest<HTMLElement>(selector);
    const light = element && buttons.get(element);
    if (light && !element!.matches(":disabled,[aria-disabled=true]")) { light.press = 1; wake(); }
  };
  const visibility = () => {
    if (document.hidden) { window.cancelAnimationFrame(frame); frame = 0; last = 0; pointer = null; }
    else wake();
  };
  const changes = new MutationObserver(syncButtons);
  changes.observe(root, { childList: true, subtree: true });
  syncButtons();
  window.addEventListener("pointermove", move, { passive: true });
  root.addEventListener("pointerdown", press, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  window.addEventListener("scroll", onScroll, { passive: true });
  motion.addEventListener("change", leave);
  document.addEventListener("visibilitychange", visibility);

  return () => {
    window.cancelAnimationFrame(frame);
    changes.disconnect(); intersections.disconnect(); resize.disconnect();
    window.removeEventListener("pointermove", move);
    root.removeEventListener("pointerdown", press);
    document.documentElement.removeEventListener("pointerleave", leave);
    window.removeEventListener("scroll", onScroll);
    motion.removeEventListener("change", leave);
    document.removeEventListener("visibilitychange", visibility);
    buttons.forEach(light => light.context.canvas.remove());
    renderer.dispose();
  };
}

export default function SpecularButtons() {
  useEffect(() => {
    const root = document.getElementById("site-root");
    if (!root) return;
    const desktop = window.matchMedia("(min-width: 701px) and (hover: hover) and (pointer: fine)");
    let detach: (() => void) | undefined;
    const update = () => {
      detach?.();
      detach = desktop.matches ? attachLights(root) : undefined;
    };
    update();
    desktop.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      detach?.();
    };
  }, []);

  return <span hidden data-specular-ctas="" />;
}
