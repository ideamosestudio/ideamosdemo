import "../app/disclosure-interiors.css";
import s from "./more.module.css";
import type { ReactNode } from "react";
export default function More({ label, hint, children, icon }: { icon?: ReactNode; label: string; hint?: string; children: ReactNode }) {
  return (
    <details className={s.fold} data-deeper="">
      <summary>{icon?<span className={s.iconLabel}>{icon}{label}</span>:hint?<span>{label}<small>{hint}</small></span>:label}</summary>
      {children}
    </details>
  );
}
