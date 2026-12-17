"use client";
import { useState } from "react";
import s from "./lab.module.css";

const checks = [
  [
    "¿Podés identificar qué búsquedas pagaste?",
    "Revisá los términos de búsqueda. Separá los que describen tu servicio de las búsquedas de empleo, cursos o reparaciones que no ofrecés.",
  ],
  [
    "¿Las consultas llegan de zonas que atendés?",
    "Contrastá las ubicaciones de la campaña con las localidades de los últimos pedidos.",
  ],
  [
    "¿Distinguís un clic en WhatsApp de un mensaje recibido?",
    "Contá por separado los clics, las conversaciones y los pedidos que tu equipo pudo cotizar.",
  ],
  [
    "¿Sabés cuánto margen dejaron las ventas de la campaña?",
    "Cruzá los presupuestos aceptados con el costo de la pauta y los honorarios antes de aumentar la inversión.",
  ],
];
export default function CampaignReview() {
  const [done, set] = useState<boolean[]>(checks.map(() => false));
  const index = done.indexOf(false);
  return (
    <details data-review="" className={s.checkup}>
      <summary>¿Ya tenés campañas? Revisá qué estás pagando</summary>
      <p>Marcá lo que ya podés comprobar en tu cuenta y en tus registros de ventas.</p>
      {checks.map(([q], i) => (
        <label key={q}>
          <input type="checkbox" checked={done[i]} onChange={() => set(done.map((v, n) => (n === i ? !v : v)))} />
          {q}
        </label>
      ))}
      <output>
        {index < 0
          ? "Ya podés comparar la rentabilidad por servicio. Empezá por las campañas que más inversión consumen."
          : checks[index][1]}
      </output>
      <a href="#propuesta">Consultar por mis campañas</a>
    </details>
  );
}
