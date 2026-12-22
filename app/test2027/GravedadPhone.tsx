"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./gravedad-phone.module.css";

const screenImage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/test2027/gravedad-scroll.webp`;
const depthLayers = Array.from({ length: 12 }, (_, index) => index + 1);

export default function GravedadPhone() {
  const stage = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    const target = tilt.current;
    if (!element || !target) return;

    const area = element.closest<HTMLElement>("#tiendas") ?? element;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let active = false;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const resetTilt = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      target.style.removeProperty("transform");
    };

    const move = (event: PointerEvent) => {
      if (!active || !finePointer.matches || event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const bounds = element.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (pointerX - bounds.left) / bounds.width * 2 - 1));
        const y = Math.max(-1, Math.min(1, (pointerY - bounds.top) / bounds.height * 2 - 1));
        target.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 22).toFixed(2)}deg)`;
      });
    };

    const stop = observeVisibleActivity(element, visible => {
      active = visible;
      element.dataset.active = String(visible);
      if (!visible) resetTilt();
    });

    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", resetTilt);
    finePointer.addEventListener("change", resetTilt);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", resetTilt);
      finePointer.removeEventListener("change", resetTilt);
      stop();
      resetTilt();
    };
  }, []);

  return <div className={`phone-stage phone-swap ${styles.stage}`} ref={stage} data-gravedad-phone data-active="false">
    <div className={styles.tilt} ref={tilt} data-phone-tilt>
      <figure className={styles.device} aria-label="Vista animada de la tienda online Gravedad Store">
        {depthLayers.map(layer => <span key={layer} className={styles.depthLayer} style={{ "--layer-depth": -layer } as CSSProperties} aria-hidden="true" />)}
        <span className={`${styles.button} ${styles.volumeUp}`} aria-hidden="true" />
        <span className={`${styles.button} ${styles.volumeDown}`} aria-hidden="true" />
        <span className={`${styles.button} ${styles.power}`} aria-hidden="true" />
        <div className={styles.chassis}>
          <div className={styles.glass}>
            <div className={styles.status} aria-hidden="true">
              <span>9:41</span>
              <span className={styles.island} />
              <span className={styles.indicators}>
                <span className={styles.signal} />
                <span className={styles.wifi} />
                <span className={styles.battery} />
              </span>
            </div>
            <div className={styles.viewport}>
              <div className={styles.track}>
                <img className={styles.scrollImage} src={screenImage} width="780" height="4410" alt="Gravedad Store: inicio, categorías de juegos y productos de su tienda online" loading="lazy" decoding="async" />
              </div>
            </div>
            <span className={styles.glare} aria-hidden="true" />
          </div>
        </div>
      </figure>
    </div>
  </div>;
}
