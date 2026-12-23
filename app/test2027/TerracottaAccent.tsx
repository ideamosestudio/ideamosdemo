"use client";

import { useEffect, useRef } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./terracotta-accent.module.css";

export default function TerracottaAccent() {
  const accent = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = accent.current;
    if (!element) return;
    return observeVisibleActivity(element, active => { element.dataset.active = String(active); });
  }, []);

  return <b ref={accent} className={styles.ink} data-terracotta-accent data-active="false">alto impacto</b>;
}
