import "../app/disclosure-interiors.css";
import s from "./more.module.css";
import type { ReactNode } from "react";
export default function More({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className={s.fold} data-deeper="">
      <summary>{label}</summary>
      {children}
    </details>
  );
}
