"use client";

import {useState} from "react";
import {planPrices} from "../../lib/plan-prices";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {testimonials} from "../../lib/testimonials";
import s from "./page.module.css";
import p from "./business.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const formats=[
 {goal:"Recibir pedidos de presupuesto",image:"cursor",scope:"Una página",text:"Mostrá tu servicio, trabajos y zona de atención en una sola página. Quien te escribe por WhatsApp ya sabe si podés ayudarlo.",edit:"Si cambiás fotos o textos seguido, podemos cotizar un panel para que los edites."},
 {goal:"Presentar varios servicios",image:"capas",scope:"Hasta 4 páginas",text:"Dale a cada servicio su propio espacio. Tus clientes pueden ver ejemplos y consultar por el trabajo que necesitan.",edit:"Podemos incluir un panel para publicar proyectos y actualizar servicios. Te detallamos el costo en la propuesta."},
 {goal:"Vender y cobrar online",image:"bolsa",scope:"Hasta 10 categorías",text:"Tus clientes pueden comparar productos, armar el carrito y pagar desde el celular, incluso cuando tu local está cerrado.",edit:"Podés gestionar productos, precios, stock y pedidos desde el panel de la tienda."}
];

export default function PymePlans(){
 const [active,select]=useState(0);
 return <section id="presupuesto" className={p.plans}>
  <div className={p.grid}>
   <div>
    <p className={s.label}>Planes y precios en Argentina</p>
    <h2>¿Qué querés lograr con tu web?</h2>
    <div className={p.options} role="group" aria-label="Objetivo de la web">
     {formats.map(({goal},i)=><button key={goal} type="button" aria-pressed={active===i} aria-controls={"plan-"+i} onClick={()=>select(i)}>{goal}</button>)}
    </div>
   </div>
   <div aria-live="polite">
    {formats.map(({goal,image,scope,text,edit},i)=>{
     const plan=planPrices[i];
     const message="Hola, Ideamos. Quiero "+goal.toLowerCase()+". ¿Me pasan un presupuesto para el plan "+plan.name+" con plazos y gastos mensuales?";
     return <article key={goal} id={"plan-"+i} hidden={active!==i}>
      <img src={base+"/media/precios/"+image+".webp"} alt="" width="180" height="180" loading="lazy"/>
      <small>{scope}</small>
      <h3>{plan.name}</h3>
      <div className={p.price}>Desde <strong>{plan.price}</strong> ARS</div>
      <p>{text}</p>
      <details><summary>¿Qué puedo administrar?</summary><p>{edit}</p></details>
      <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Cotizar por WhatsApp</a>
     </article>
    })}
   </div>
   <div className={p.notes}>
    <p>Precios iniciales en pesos argentinos. Sumá dominio, alojamiento y soporte. Si vendés online, contemplá las comisiones por cobro.</p>
    <a href={base+"/precios/"}>Comparar todos los planes</a>
    <a href={base+"/rediseno-web/#orientacion"}>Ya tengo web y quiero renovarla</a>
   </div>
  </div>
 </section>
}

const clients=testimonials.filter(t=>["Vanesa Vila","Helvio Frieiro"].includes(t.name)).reverse();
export function Voices(){
 const [active,select]=useState(0);
 return <section className={p.voices} id="clientes" aria-label="Clientes de Ideamos">
  <div className={p.grid}>
   <p className={s.label}>Clientes de Ideamos</p>
   <div role="group" aria-label="Testimonios" className={p.tabs}>
    {clients.map((t,i)=><button key={t.name} aria-pressed={i===active} onClick={e=>{e.currentTarget.closest("section")?.querySelectorAll("video").forEach(v=>v.pause());select(i)}}>{t.role.split(" de ")[1]}</button>)}
   </div>
   {clients.map((t,i)=><figure key={t.name} hidden={i!==active}>
    <figcaption aria-live="polite"><blockquote>{t.quote}</blockquote><strong>{t.name}</strong> · {t.role}</figcaption>
    <video controls playsInline preload="none" poster={base+t.image} src={base+t.video} aria-label={"Testimonio de "+t.name}/>
   </figure>)}
  </div>
 </section>
}

export function PymeContact(){
 const [activity,setActivity]=useState("");
 const [area,setArea]=useState("");
 const msg=["Hola, Ideamos. Quiero una web para mi pyme.",activity.trim()&&"Actividad: "+activity.trim(),area.trim()&&"Zona: "+area.trim(),"¿Qué plan me recomiendan y cuánto cuesta?"].filter(Boolean).join("\n");
 return <div className={p.contact}>
  <label>¿Qué ofrecés?<input placeholder="Ej. Muebles a medida" maxLength={120} value={activity} onChange={e=>setActivity(e.target.value)}/></label>
  <label>¿En qué zona?<input placeholder="Ej. Rosario y alrededores" maxLength={100} value={area} onChange={e=>setArea(e.target.value)}/></label>
  <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Consultar por WhatsApp</a>
  <small>Podés editar el mensaje antes de enviarlo.</small>
 </div>
}
