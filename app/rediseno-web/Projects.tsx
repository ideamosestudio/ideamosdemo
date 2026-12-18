"use client";
import {changes,types,useIntent} from "./Intent";
import {useState} from "react";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {measure} from "../diseno-web-industrial/Journey";
import s from "./page.module.css";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const projects=[
 {id:"almat",slug:"almat",name:"ALMAT",views:[
  ["Inicio","¿Cómo queda en mi casa?","La foto muestra la abertura instalada. El comprador puede imaginar el ambiente antes de elegir un perfil."],
  ["Servicios","¿Qué solución necesito?","La página agrupa aberturas, cerramientos y pérgolas para comparar opciones y pedir asesoramiento."],
  ["Empresa","¿A quién le encargo la obra?","La historia de la fábrica y su experiencia le dan contexto a la decisión de pedir un presupuesto."]
 ]},
 {id:"krk",slug:"krk-latinoamericana",name:"KRK Latinoamericana",views:[
  ["Inicio","¿Un repuesto o una planta?","Una terminal portuaria y una pieza de recambio requieren conversaciones distintas. El menú abre ambos caminos."],
  ["Servicios","¿Por dónde empiezo?","El índice separa los equipos, los componentes y los servicios de ingeniería para ubicar el tipo de proyecto."],
  ["Componentes","¿Quién me asesora?","El visitante que ya sabe qué pieza necesita puede contactar al equipo desde la propia línea de componentes."]
 ]}
];
function Case({project}:{project:typeof projects[number]}){
 const [index,set]=useState(0);
 const [,heading,copy]=project.views[index];
 return <article>
  <a className={s.textLink} href={base+"/casos-de-exito/"+project.slug+"/"}>{project.name}</a>
  <div className={s.switcher} role="group" aria-label={"Secciones de "+project.name}>{project.views.map(([name],i)=><button key={name} aria-pressed={i===index} onClick={()=>{set(i);measure("portfolio_view",{project:project.id,screen:i})}}>{name}</button>)}</div>
  <div aria-live="polite"><h3>{heading}</h3><p>{copy}</p></div>
 </article>
}
export function Projects(){
 return <section id="casos" className={s.cases}><div className={s.wrap}>
 <p className={s.label}>Portfolio</p><h2>¿Cómo ayudamos a tus clientes a elegir?</h2>
 <div className={s.examples}>{projects.map(project=><Case key={project.id} project={project}/>)}</div></div></section>
}
const drawings=[
 "M3 4h18v16H3z M3 9h18 M10 9v11 M6 6.5h.1 M8 6.5h.1",
 "M4 20l4.5-1 12-12-3.5-3.5-12 12L4 20z M14 6.5l3.5 3.5 M12 20h8",
 "M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0 M15 15l6 6 M7 12l3-3 2 1 2-3",
 "M3 6h18 M3 12h18 M3 18h18 M8 4v4 M16 10v4 M10 16v4",
 "M9 14l6-6 M7 10l-2 2a5 5 0 0 0 7 7l2-2 M10 7l2-2a5 5 0 1 1 7 7l-2 2"
];
export function Scope(){
 const {draft,edit,brief,unit,plan}=useIntent();
 const {type,pages,changes:picked,problem}=draft;
 const msg="Hola, Ideamos. ¿Me pasan un presupuesto y un plazo para el rediseño?"+brief;
 const advice=[
  "Podemos empezar por la portada y conservar las páginas que ya generan consultas.",
  "Primero revisamos dónde se frena el pedido de presupuesto desde el celular.",
  "Revisamos qué servicios necesitan página propia y qué textos se pueden aprovechar.",
  "Evaluamos si podés editar tu sitio actual o si conviene cambiar el administrador."
 ];
 const tasks=["revisar las pantallas principales","contar los textos y las fotos que hay que actualizar","comprobar qué enlaces cambian","probar las funciones que necesitás","ver cómo conectar tus sistemas"];
 const extra=new Intl.ListFormat("es-AR").format(picked.map(i=>tasks[i]));
 return <div className={s.quote}>
  <div>
   <p className={s.label}>Inversión y plazos</p>
   <h2>¿Cuánto cuesta <span>renovar tu web?</span></h2>
   <p className={s.budgetIntro}>{advice[problem]??"Contanos qué web tenés y qué querés cambiar. Con eso podemos evaluar qué conservar y qué conviene hacer de nuevo."}</p>
   <div className={s.sizing}>
    <label>Tipo de web<select value={type} onChange={e=>{edit({type:Number(e.target.value),pages:"",report:"",revision:draft.revision+1});measure("scope_type",{choice:Number(e.target.value)})}}>
      <option value={-1}>Elegí una opción</option>
      {types.map((name,i)=><option key={name} value={i}>{name}</option>)}
    </select></label>
    <label>Cantidad de {unit}<input inputMode="numeric" disabled={type<0} value={pages} placeholder={type===1?"Ej. 10":"Ej. 4"} onChange={e=>{if(/^(?:[1-9]\d{0,5})?$/.test(e.target.value))edit({pages:e.target.value})}}/></label>
   </div>
   <div className={s.reference} aria-live="polite">
    {plan?<><small>{plan.name} · sitio nuevo desde</small><strong>{plan.price} ARS</strong><p>Es el valor de un sitio nuevo de tamaño similar. Cotizamos tu rediseño por separado.</p></>:<p>{pages?"Para ese tamaño necesitamos revisar tu sitio antes de estimar el costo.":"Si no sabés cuántas son, pasanos tu web por WhatsApp y la revisamos."}</p>}
    <a className={s.textLink} href={base+"/precios/"}>Ver planes de sitios nuevos</a>
   </div>
  </div>
  <div className={s.scope}>
   <h3>¿Qué querés renovar?</h3>
   <p>Podés elegir más de una opción.</p>
   <div className={s.optionsList} role="group" aria-label="Alcance del rediseño">
     {changes.map(([name,detail],i)=><label key={name}>
       <input type="checkbox" checked={picked.includes(i)}
         onChange={()=>edit({changes:picked.includes(i)?picked.filter(j=>i!==j):[...picked,i]})}/>
       <svg aria-hidden="true" viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={drawings[i]}/></svg>
       <span><strong>{name}</strong><small>{detail}</small></span>
     </label>)}
   </div>
   <p className={s.timeline} aria-live="polite">{extra?"Para estimar el plazo vamos a "+extra+".":"Revisamos tu web y te pasamos el presupuesto con una fecha de entrega."}</p>
   <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Cotizar por WhatsApp</a>
  </div>
 </div>
}
