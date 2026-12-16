"use client";

import {Profile, Simulator} from "./Experience";
import Planner from "./Planner";
import { Journey, measure } from "./Journey";
import { useContext, useState } from "react";
import ArrowIcon from "../../components/ArrowIcon";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";
import s from "./industrial.module.css";

const profiles = [
  {
    name: "Fabricante", intro: "Somos fabricantes",
    ideas: ["Revisemos si una IA identifica qué fabricás y para qué aplicaciones a partir de tus fichas y certificaciones.", "Creemos páginas por familia, aplicación y medida para que te encuentren aunque no conozcan tu marca.", "Armemos un pedido por pieza con código, material, dimensiones y volumen de producción.", "Mostremos tu planta, los procesos y los controles que le dan confianza a quien evalúa un proveedor."],
  },
  {
    name: "Distribuidor", intro: "Somos distribuidores",
    ideas: ["Revisemos si tus páginas dejan claro qué marcas distribuís, qué modelos ofrecés y hasta dónde entregás.", "Organicemos las búsquedas por marca, código y equivalencia para que el comprador llegue al repuesto correcto.", "Dejá que cada cliente arme una lista de códigos, cantidades y destino de entrega para cotizar todo junto.", "Simplifiquemos la reposición con filtros por marca, referencias equivalentes y acceso a pedidos anteriores."],
  },
  {
    name: "Empresa de ingeniería", intro: "Somos una empresa de ingeniería",
    ideas: ["Veamos si tus casos explican qué problemas resolvés, en qué industrias y con qué especialidades técnicas.", "Trabajemos las búsquedas por problema y sector, con proyectos que demuestren tu experiencia en cada especialidad.", "Pedí ubicación, etapa del proyecto y alcance técnico para evaluar cada obra antes de preparar la propuesta.", "Presentemos cada obra con su desafío, los criterios de diseño y la solución que implementó tu equipo."],
  },
  {
    name: "Servicios industriales", intro: "Prestamos servicios industriales",
    ideas: ["Comprobemos si tus páginas permiten identificar qué equipos atendés, en qué zonas y bajo qué condiciones.", "Demos a cada servicio su página con equipos, zonas de cobertura y ejemplos de trabajos realizados.", "Pedí tipo de equipo, ubicación y urgencia para que tu técnico pueda evaluar la visita desde el primer mensaje.", "Organicemos tus servicios por necesidad, desde una parada de planta hasta el mantenimiento preventivo."],
  },
];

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
  const [selected, setIndex] = useState<number | null>(null);
  const {company,setCompany}=useContext(Profile);
  const profile = profiles.find(item => item.name === company);
  const index = selected ?? 0;
  const goal = goals[index];
  const intro = profile ? profile.intro + ". " : "";
  const message = `Hola, Ideamos. ${intro}Me interesa ${goal.subject}. ¿Qué alcance, plazos y presupuesto estiman para mi caso?`;
  const general = profile ? `Hola, Ideamos. ${intro}Queremos conseguir más consultas desde nuestra web. ¿Podemos hablar del proyecto?` : "";
  return <><section className={s.brief} id="propuesta" aria-labelledby="objetivo">
    <Journey message={selected === null ? general : message} goal={selected === null ? "" : goal.art} company={company} />
    <div className={s.wrap}>
      <div>
        <p className={s.label}>Elegí tu objetivo</p>
        <h2 id="objetivo">¿Qué querés que<br/> <span>logre tu web?</span></h2>
        <label className={s.company}>Tu empresa
          <select value={company} onChange={e => {
            setCompany(e.target.value);
            measure("profile", { company: e.target.value });
          }}>
            <option value="">Elegí tu actividad</option>
            {profiles.map(item => <option key={item.name}>{item.name}</option>)}
          </select>
        </label>
        <div className={s.goals} role="radiogroup" aria-labelledby="objetivo">
          {goals.map(({need}, i) => <label key={need}>
            <input type="radio" name="objetivo-industrial" checked={i === index}
              onClick={() => { if (selected === null && i === 0) { setIndex(0); measure("goal", { goal: goals[0].art, company }); } }}
              onChange={() => { setIndex(i); measure("goal", { goal: goals[i].art, company }); }} />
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
          <p>{profile?.ideas[index] ?? goal.plan}</p>
        </div>
        <a className={s.button} href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}>{goal.action} <ArrowIcon /></a>
        <small>Se abre WhatsApp con tu consulta lista para enviar.</small>
      </div>
    </div>
    <div className={s.wrap}><Simulator /></div>
  </section><Planner profiles={profiles} goals={goals} company={company} selected={selected} /></>;
}
