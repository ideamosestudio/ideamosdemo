"use client";

import { useEffect, useRef } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./circular-identity.module.css";

const cruiseSpeed = 360 / 20;
const symbol = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/laboratorio4/ideamos-symbol.webp`;

// Circular Text from React Bits, adapted to the site's visibility policy.
export default function CircularIdentity({ label = "Ideamos Estudio" }: { label?: string }) {
  const separator = label.includes(" · ") ? " · " : " ";
  const text = label.toUpperCase().replaceAll(separator, "*") + "*";
  const root = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    const plane = tilt.current;
    const letters = ring.current;
    if (!element || !plane || !letters) return;

    let active = false;
    let hovering = false;
    let pointerId: number | null = null;
    let angle = 0, speed = cruiseSpeed, fling = 0;
    let lastPointerAngle = 0, lastPointerTime = 0;
    let frame = 0, lastFrame = 0;

    function paint() { letters!.style.transform = `rotate(${angle}deg)`; }

    function tick(now: number) {
      const dt = lastFrame ? Math.min(.05, (now - lastFrame) / 1000) : 1 / 60;
      lastFrame = now;
      if (pointerId === null) {
        speed += (cruiseSpeed * (hovering ? 4 : 1) - speed) * (1 - Math.exp(-dt * 7));
        fling *= Math.exp(-dt / .7);
        angle = (angle + (speed + fling) * dt) % 360;
        paint();
      }
      if (active) frame = requestAnimationFrame(tick);
    }

    function pointerAngle(event: PointerEvent) {
      const bounds = element!.getBoundingClientRect();
      return Math.atan2(event.clientY - bounds.top - bounds.height / 2, event.clientX - bounds.left - bounds.width / 2) * 180 / Math.PI;
    }

    function enter(event: PointerEvent) {
      if (active && event.pointerType !== "touch") hovering = true;
    }

    function leave() {
      hovering = false;
      plane!.style.removeProperty("transform");
    }

    function move(event: PointerEvent) {
      if (!active || event.pointerType === "touch") return;
      if (pointerId === event.pointerId) {
        const next = pointerAngle(event);
        const delta = ((next - lastPointerAngle + 540) % 360) - 180;
        const dt = Math.max(.016, (event.timeStamp - lastPointerTime) / 1000);
        fling = Math.max(-720, Math.min(720, delta / dt));
        angle = (angle + delta) % 360;
        lastPointerAngle = next;
        lastPointerTime = event.timeStamp;
        paint();
        return;
      }
      const bounds = element!.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      plane!.style.transform = `rotateX(${-y * 20}deg) rotateY(${x * 20}deg)`;
    }

    function down(event: PointerEvent) {
      if (!active || event.pointerType === "touch" || event.button !== 0) return;
      pointerId = event.pointerId;
      lastPointerAngle = pointerAngle(event);
      lastPointerTime = event.timeStamp;
      fling = 0;
      element!.setPointerCapture(event.pointerId);
      element!.dataset.dragging = "true";
    }

    function up(event: PointerEvent) {
      if (pointerId !== event.pointerId) return;
      if (event.timeStamp - lastPointerTime > 120) fling = 0;
      pointerId = null;
      element!.removeAttribute("data-dragging");
      if (element!.hasPointerCapture(event.pointerId)) element!.releasePointerCapture(event.pointerId);
      leave();
    }

    const stop = observeVisibleActivity(element, visible => {
      if (active === visible) return;
      active = visible;
      if (visible) {
        lastFrame = 0;
        frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
        if (pointerId !== null && element.hasPointerCapture(pointerId)) element.releasePointerCapture(pointerId);
        pointerId = null;
        element.removeAttribute("data-dragging");
        leave();
      }
    });

    element.addEventListener("pointerenter", enter);
    element.addEventListener("pointerleave", leave);
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerdown", down);
    element.addEventListener("pointerup", up);
    element.addEventListener("pointercancel", up);
    element.addEventListener("lostpointercapture", up);
    return () => {
      stop();
      element.removeEventListener("pointerenter", enter);
      element.removeEventListener("pointerleave", leave);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerdown", down);
      element.removeEventListener("pointerup", up);
      element.removeEventListener("pointercancel", up);
      element.removeEventListener("lostpointercapture", up);
    };
  }, []);

  return <div ref={root} className={styles.badge} role="img" aria-label={label} data-circular-identity>
    <div className={styles.tilt} ref={tilt} aria-hidden="true">
      <div className={styles.ring} ref={ring}>
        {Array.from(text, (letter, index) => <span key={index} className={`${styles.letter}${letter === "*" ? ` ${styles.separator}` : ""}`} style={{ transform: `rotate(${index * 360 / text.length}deg)` }}>{letter}</span>)}
      </div>
      <img className={styles.symbol} src={symbol} width="425" height="600" alt="" decoding="async" loading="lazy" />
    </div>
  </div>;
}
