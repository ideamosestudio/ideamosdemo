"use client";
import Workshop from "./Workshop";

import { useState } from "react";
const models: Record<string, [string, string, number, number, string, number]> = {
  "cuanto-cuesta-woocommerce-argentina": [
    "Implementación ($)",
    "Gastos mensuales ($)",
    500000,
    30000,
    "Costo del primer año sin extras ($)",
    12,
  ],
  "cuanto-invertir-google-ads": [
    "Margen por venta ($)",
    "Cierre de consultas útiles (%)",
    80000,
    25,
    "Tope por consulta antes de honorarios ($)",
    0,
  ],
  "cuando-desarrollar-sistema-a-medida": [
    "Pedidos por mes",
    "Minutos repetidos",
    150,
    8,
    "Horas de carga por mes",
    60,
  ],
  "cuanto-cuesta-automatizar-con-ia": [
    "Tareas por mes",
    "Minutos netos ahorrados por tarea",
    120,
    1,
    "Horas recuperadas al mes",
    60,
  ],
};
export default function FieldNote({ id, note }: { id: string; note: string[] }) {
  const m = models[id];
  const [a, setA] = useState(String(m?.[2] ?? 0)),
    [b, setB] = useState(String(m?.[3] ?? 0));
  const valid = a !== "" && b !== "" && +a >= 0 && +a <= 1e10 && +b >= 0 && +b <= (m?.[5] === 0 ? 100 : 1e10);
  const result = m && (m[5] === 12 ? +a + 12 * +b : (+a * +b) / (m[5] || 100));
  return (
    <aside className="work-note">
      <small>La mirada de Ideamos</small>
      <h3>{note[0]}</h3>
      <p>{note[1]}</p>
      <ol>
        {note.slice(2).map((v) => (
          <li key={v}>

            {v}
          </li>
        ))}
      </ol>
      {m && (
        <details>
          <summary>Probá con tus números</summary>
          <label>
            {m[0]}
            <input type="number" min="0" step="any" value={a} onChange={(e) => setA(e.target.value)} />
          </label>
          <label>
            {m[1]}
            <input
              type="number"
              min="0"
              step="any"
              max={m[5] === 0 ? 100 : undefined}
              value={b}
              onChange={(e) => setB(e.target.value)}
            />
          </label>
          <output>
            {valid
              ? m[4] + " · " + result.toLocaleString("es-AR", { maximumFractionDigits: 2 })
              : "Revisá los valores ingresados."}
          </output>
        </details>
      )}
    <Workshop compact id={id}/></aside>
  );
}
