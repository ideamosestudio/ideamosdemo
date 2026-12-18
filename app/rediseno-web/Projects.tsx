"use client";
import {changes,types,useIntent} from "./Intent";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {measure} from "../diseno-web-industrial/Journey";
import s from "./page.module.css";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const orange="#ff711c", paper="#fffaf4", shade="#ffdcc0";
const drawings=[
 <g key="design">
   <path fill={shade} d="M4 23 19 16 36 23 36 27 21 35 4 28Z"/>
   <path fill={orange} d="M4 23 20 15 36 23 21 31Z"/>
   <path d="M21 31v4"/>
   <path fill={paper} d="M4 13 19 5 36 12 36 16 21 24 4 17Z"/>
   <path fill="white" d="M4 13 19 5 36 12 21 21Z"/>
   <path d="M21 21v3M10 10l17 7.5M14 17l9-5" strokeWidth="1.4"/>
   <path stroke="none" fill={orange} d="m13 10 6-3 6 2.5-6 3.2Z"/>
 </g>,
 <g key="copy">
   <path fill={shade} d="M5 7h21v28H5z"/>
   <path fill={paper} d="M9 4h14l6 6v22H9z"/>
   <path d="M23 4v6h6M14 15h9M14 19h5M14 10h4"/>
   <path fill={orange} d="m18 29 1-6L32 10q1.5-1.5 4 1t0 4L23 28Z"/>
   <path fill={paper} d="m18 29 1-6 4 5Z"/>
   <path d="m30 12 4.5 4.5"/>
 </g>,
 <g key="search">
   <path strokeWidth="4" d="m24 24 6 6"/>
   <path fill={orange} d="m26 30 4-4 6 6q1 1-1 3t-3 1Z"/>
   <circle cx="16.5" cy="16.5" r="12.5" fill={shade}/>
   <circle cx="16.5" cy="16.5" r="9.5" strokeWidth="1.3" fill="white"/>
   <path stroke={orange} strokeWidth="3" strokeLinecap="butt" d="M12 21v-4m4.5 4v-7m4.5 7V11"/>
   <path d="M11 21.5h11"/>
 </g>,
 <g key="controls">
   <rect x="4" y="5" width="32" height="30" rx="5" fill={shade}/>
   <rect x="4" y="5" width="32" height="27" rx="5" fill={paper}/>
   <path d="M9 13h22M9 24h22"/>
   <circle cx="15" cy="13" r="4.5" fill={orange}/>
   <circle cx="25" cy="24" r="4.5" fill="white"/>
   <path d="M15 12v2m10 9v2" strokeWidth="1.5"/>
 </g>,
 <g key="sync">
   <path d="M10 21v7q0 2 2 2h7M30 19v-7q0-2-2-2h-7"/>
   {[0,16].map(i=><g key={i} transform={`translate(${i} ${i})`}>
     <path fill={i?orange:paper} d="M4 8 12 4 20 8v9l-8 4-8-4Z"/>
     <path fill={i?shade:orange} d="M4 8 12 4 20 8l-8 4Z"/>
     <path d="M12 12v9"/>
   </g>)}
 </g>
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
   <h2>¿Cuánto cuesta <span>rediseñar tu web?</span></h2>
   <p className={s.budgetIntro}>{advice[problem]??"Para cotizar tu rediseño revisamos qué podemos conservar. Elegí el tipo y tamaño de tu web para comparar con el precio de un sitio nuevo en Argentina."}</p>
   <details className={s.scopeInfo}>
    <summary>¿Qué incluye el presupuesto?</summary>
    <dl>
     <dt>Rediseño parcial</dt><dd>Renovamos las páginas que elijas, por ejemplo la portada y el formulario de consulta.</dd>
     <dt>Rediseño integral</dt><dd>Reorganizamos el menú, diseñamos las páginas para celular y escritorio y probamos cada vía de contacto.</dd>
     <dt>Tienda online</dt><dd>Revisamos el catálogo, el carrito y el pago para que tus clientes puedan completar la compra.</dd>
     <dt>Migración</dt><dd>Si cambiás de plataforma, detallamos qué contenidos, enlaces y datos vamos a trasladar.</dd>
    </dl>
    <p>La propuesta indica el precio y el plazo de cada etapa que necesites.</p>
   </details>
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
       <svg aria-hidden="true" viewBox="0 0 40 40" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">{drawings[i]}</svg>
       <span><strong>{name}</strong><small>{detail}</small></span>
     </label>)}
   </div>
   <p className={s.timeline} aria-live="polite">{extra?"Para estimar el plazo vamos a "+extra+".":"Revisamos tu web y te pasamos el presupuesto con una fecha de entrega."}</p>
   <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Cotizar por WhatsApp</a>
  </div>
 </div>
}
