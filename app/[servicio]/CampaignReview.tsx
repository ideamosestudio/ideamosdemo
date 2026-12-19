"use client";
import {useCampaign} from "./CampaignScope";
import { useState } from "react";
import s from "./lab.module.css";

const checks = [
  [
    "¿Podés identificar qué búsquedas pagaste?",
    "Abrí el informe de términos de búsqueda en Google Ads. Excluí búsquedas de empleo o cursos si no los ofrecés.",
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
  const campaign=useCampaign();
  const [done, set] = useState<boolean[]>(checks.map(() => false));
  const index = done.indexOf(false);
  const count = done.filter(Boolean).length;
  return (
    <details data-review="" className={s.checkup}>
      <summary>¿Ya tenés campañas? Revisá qué estás pagando</summary>
      <div id="revision-campanas" className={s.audit}>
        <div className={s.questions}>
          <div>Marcá lo que ya podés comprobar en tu cuenta y en tus ventas.</div>
          {checks.map(([q], i) => (
            <label key={q}>
              <input type="checkbox" checked={done[i]} onChange={() => set(done.map((v, n) => (n === i ? !v : v)))} />
              {q}
            </label>
          ))}
        </div>
        <div className={s.advice}>
          <output>
            <strong>{count} de {checks.length}</strong> puntos verificados
            <span className={s.meter} aria-hidden="true">{checks.map(([q],i)=><i key={q} data-filled={i<count}/>)}</span>
            <b>{index < 0 ? "Siguiente paso" : "Por revisar · "+["Búsquedas","Zonas","WhatsApp","Margen"][index]}</b>
            {index < 0 ? "Compará el margen por servicio. Empezá por la campaña que más inversión consume." : checks[index][1]}
          </output>
          <a href="#contacto-servicio" onClick={()=>campaign?.setChoice(1)}>Consultar por mis campañas <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 15 15 3M4 3h11v11"/></svg></a>
        </div>
      </div>
    </details>
  );
}
