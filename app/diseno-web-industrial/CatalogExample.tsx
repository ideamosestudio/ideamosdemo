"use client";

import { useState } from "react";
import s from "./industrial.module.css";

export default function CatalogExample() {
  const [length, setLength] = useState(600);
  const [finish, setFinish] = useState("Acero galvanizado");
  const [units, setUnits] = useState(12);
  const x = (300 - length / 4) / 2;
  return <div className={s.sample}>
    <div className={s.drawing}>
      <p>Rodillo transportador <span>RT–{length}</span></p>
      <svg viewBox="0 0 300 114" aria-hidden="true">
        <defs>
          <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#666" /><stop offset=".25" stopColor="#fff" />
            <stop offset=".65" stopColor="#999" /><stop offset=".9" stopColor="#444" /><stop offset="1" stopColor="#aaa" />
          </linearGradient>
        </defs>
        <rect x={x-16} y="39" width={332-2*x} height="12" fill="url(#steel)" />
        <rect x={x} y="23" rx="3" width={300-2*x} height="44" fill="url(#steel)" />
        {[x+4, 292-x].map(pos => <rect key={pos} x={pos} y="23" width="4" height="44" fill="#212121" />)}
        <path stroke="#ff742e" fill="none" d={`M${x} 72v25 M${300-x} 72v25 M${x} 91H121 M179 91H${300-x}`} />
        <text x="150" y="95" fill="#ff965c" fontSize="12" textAnchor="middle">{length} mm</text>
      </svg>
    </div>
    <div className={s.controls}>
      <label>Largo<select value={length} onChange={e => setLength(Number(e.target.value))}>
        {[400,600,800].map(n => <option key={n} value={n}>{n} mm</option>)}
      </select></label>
      <label>Cantidad<select value={units} onChange={e => setUnits(Number(e.target.value))}>
        {[6,12,24,48].map(n => <option key={n}>{n}</option>)}
      </select></label>
      <label>Material<select value={finish} onChange={e => setFinish(e.target.value)}>
        <option>Acero galvanizado</option><option>Acero inoxidable</option>
      </select></label>
    </div>
    <p className={s.quote} aria-live="polite" aria-atomic="true">
      <strong>Vista previa del pedido</strong>
      Quisiera cotizar {units} rodillos RT–{length} de {length} mm en {finish.toLowerCase()}. ¿Qué plazo de entrega tienen?
    </p>
  </div>;
}
