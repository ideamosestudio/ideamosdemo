"use client";

import { useEffect, useRef } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./gravedad-phone.module.css";

const screenImage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/test2027/gravedad-scroll.webp`;

export default function GravedadPhone() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    return observeVisibleActivity(element, active => {
      element.dataset.active = String(active);
    });
  }, []);

  return <div className={`phone-stage phone-swap ${styles.stage}`} ref={stage} data-gravedad-phone data-active="false">
    <figure className={styles.device} aria-label="Vista animada de la tienda online Gravedad Store">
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
  </div>;
}
