"use client";
import { useState } from "react";
import s from "./reveal.module.css";

export default function Reveal({
  before,
  after,
  name,
  priority = false,
  sketch = false,
}: {
  before: string;
  after: string;
  name: string;
  priority?: boolean;
  sketch?: boolean;
}) {
  const [cut, setCut] = useState(35);
  const left = sketch ? "Boceto" : "Antes";
  return (
    <div className={s.compare} data-compare="">
      <img
        alt={"Nueva portada de " + name}
        src={after}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
      />
      <img
        alt={left + " · " + name}
        src={before}
        loading={priority ? "eager" : "lazy"}
        style={{ clipPath: "inset(0 " + (100 - cut) + "% 0 0)" }}
      />
      {cut > 29 && <b>{left}</b>}
      {cut < 67 && <b className={s.after}>Después</b>}
      <i style={{ left: cut + "%" }} aria-hidden="true" />
      <input
        aria-label={"Comparar las portadas de " + name}
        aria-valuetext={cut + "% de la versión anterior"}
        type="range"
        min="0"
        max="100"
        value={cut}
        onChange={(e) => setCut(+e.target.value)}
      />
    </div>
  );
}
