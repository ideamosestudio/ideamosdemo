"use client";

import { useState } from "react";
import ArrowIcon from "../../components/ArrowIcon";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";
import s from "./industrial.module.css";

const goals = [
  {
    need: "Quiero que más empresas nos encuentren.",
    title: "Una web que hable como tu comprador.",
    plan: "Partimos de lo que te piden en ventas. Diseñamos páginas para cada línea de productos con los nombres, usos y medidas que tus clientes buscan en Google.",
    icon: <><circle cx="14" cy="14" r="10"/><path d="m21 21 8 8M9 14h10m-5-5v10"/></>,
  },
  {
    need: "Nos piden precio sin decirnos qué necesitan.",
    title: "Consultas listas para cotizar.",
    plan: "Armamos un catálogo donde el cliente elige modelo, medidas y cantidad. Tu equipo recibe esos datos en el primer mensaje y puede avanzar con el presupuesto.",
    icon: <><rect x="6" y="4" width="20" height="24" rx="3"/><path d="M11 10h10M11 15h6m-5 6 3 3 6-6"/></>,
  },
  {
    need: "Nuestra web quedó chica para lo que hacemos.",
    title: "Un rediseño a la altura de tu planta.",
    plan: "Mostramos procesos, capacidad de producción y trabajos terminados. Revisamos qué páginas ya atraen visitas para conservarlas o redirigirlas en el nuevo sitio.",
    icon: <path d="M3 28V13l9-6v8l9-6v8l3-13h4l1 24H3Zm5-6h3m4 0h3m4 0h2"/>,
  },
];

export default function ProjectBrief() {
  const [index, setIndex] = useState(0);
  const goal = goals[index];
  const message = `Hola, Ideamos. Busco una propuesta para la web de mi empresa industrial. ${goal.need} ¿Qué alcance, plazos y presupuesto estiman para mi caso?`;
  return <section className={s.brief} id="propuesta" aria-labelledby="objetivo">
    <div className={s.wrap}>
      <div>
        <p className={s.label}>Tu proyecto</p>
        <h2 id="objetivo">¿Qué necesitás<br/> resolver<span>?</span></h2>
        <div className={s.goals} role="radiogroup" aria-labelledby="objetivo">
          {goals.map(({need}, i) => <label key={need}>
            <input type="radio" name="objetivo-industrial" checked={i === index} onChange={() => setIndex(i)} />
            <span>{need}</span>
          </label>)}
        </div>
      </div>
      <div className={s.plan}>
        <div aria-live="polite" aria-atomic="true">
          <svg viewBox="0 0 32 32" width="42" height="42" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{goal.icon}</svg>
          <h3>{goal.title}</h3>
          <p>{goal.plan}</p>
        </div>
        <a className={s.button} href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}>Pedí una propuesta por WhatsApp <ArrowIcon /></a>
      </div>
    </div>
  </section>;
}
