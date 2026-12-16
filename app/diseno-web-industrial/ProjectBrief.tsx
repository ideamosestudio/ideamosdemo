"use client";

import { useState } from "react";
import ArrowIcon from "../../components/ArrowIcon";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";
import s from "./industrial.module.css";

const goals = [
  {
    art: "consulta",
    need: "Quiero que encuentren mi empresa con IA.",
    title: "¿La IA sabe qué fabricás?",
    plan: "Si alguien le pide a ChatGPT o Gemini proveedores de tu rubro, ¿aparecés? Revisemos una búsqueda real y qué datos faltan en tu web para identificar tus productos y sus usos.",
    action: "Consultar por visibilidad en IA",
    subject: "revisar cómo aparece mi empresa en las búsquedas con IA",
  },
  {
    art: "busqueda",
    need: "Quiero atraer más clientes desde Google.",
    title: "Que te encuentren por lo que fabricás.",
    plan: "Tu cliente quizás no conoce tu marca, pero sabe qué pieza necesita. Diseñamos páginas para las búsquedas por aplicación, medida y material.",
    action: "Pedir una propuesta de SEO",
    subject: "atraer compradores industriales desde Google",
  },
  {
    art: "pedido",
    need: "Quiero recibir pedidos listos para cotizar.",
    title: "Del «¿precio?» al pedido completo.",
    plan: "En vez de pedir los datos por partes, recibí el modelo, las medidas y la cantidad en un solo mensaje. Diseñamos el catálogo a partir de lo que ventas necesita para cotizar.",
    action: "Cotizar mi catálogo",
    subject: "armar un catálogo industrial con pedidos de cotización",
  },
  {
    art: "rediseno",
    need: "Quiero renovar la web de mi empresa.",
    title: "Que tu web esté a la altura de tu planta.",
    plan: "Mostrá qué podés fabricar, en qué escala y para quién. Rediseñamos tu sitio con procesos y trabajos reales para que el comprador pueda evaluarte como proveedor.",
    action: "Cotizar el rediseño",
    subject: "rediseñar la web de mi empresa industrial",
  },
];

export default function ProjectBrief() {
  const [index, setIndex] = useState(0);
  const goal = goals[index];
  const message = `Hola, Ideamos. Me interesa ${goal.subject}. ¿Qué alcance, plazos y presupuesto estiman para mi caso?`;
  return <section className={s.brief} id="propuesta" aria-labelledby="objetivo">
    <div className={s.wrap}>
      <div>
        <p className={s.label}>Elegí tu objetivo</p>
        <h2 id="objetivo">¿Qué querés que<br/> <span>logre tu web?</span></h2>
        <div className={s.goals} role="radiogroup" aria-labelledby="objetivo">
          {goals.map(({need}, i) => <label key={need}>
            <input type="radio" name="objetivo-industrial" checked={i === index} onChange={() => setIndex(i)} />
            <span>{need}</span><ArrowIcon />
          </label>)}
        </div>
      </div>
      <div className={s.plan}>
        <div aria-live="polite" aria-atomic="true">
          <div className={s.solution} key={index}>
            <h3>{goal.title}</h3>
            <img src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + `/media/industrial-${goal.art}.webp`}
              width="440" height="440" alt="" loading="lazy" decoding="async" />
          </div>
          <p>{goal.plan}</p>
        </div>
        <a className={s.button} href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}>{goal.action} <ArrowIcon /></a>
        <small>Se abre WhatsApp con tu consulta lista para enviar.</small>
      </div>
    </div>
  </section>;
}
