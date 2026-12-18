"use client";

import {useRef,useState} from "react";
import {planPrices} from "../../lib/plan-prices";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {testimonials} from "../../lib/testimonials";
import s from "./page.module.css";
import p from "./business.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const formats=[
 {
  problem:"Repito lo mismo por WhatsApp",
  goal:"Recibir pedidos de presupuesto",image:"cursor",scope:"Una página",
  title:"Recibí consultas que puedas cotizar.",
  text:"Reunimos tus trabajos, precios de referencia y zona de atención en un link para tus redes. Cuando te escriben, ya sabés qué necesitan y dónde.",
  edit:"Si cambiás fotos o textos seguido, podemos cotizar un panel para que los edites."
 },
 {
  problem:"Mis clientes no conocen todos mis servicios",
  goal:"Dar a conocer mis servicios",image:"capas",scope:"Hasta 4 páginas",
  title:"Que te encuentren por cada servicio.",
  text:"Creamos una página por especialidad con ejemplos y un contacto directo. Quien busca ese trabajo en Google puede llegar a la página que lo explica y pedirte precio.",
  edit:"Podemos incluir un panel para publicar proyectos y actualizar servicios. Te detallamos el costo en la propuesta."
 },
 {
  problem:"Pierdo ventas cuando no respondo",
  goal:"Vender y cobrar online",image:"bolsa",scope:"Hasta 10 categorías",
  title:"Seguí vendiendo cuando cerrás.",
  text:"Armamos tu tienda con productos, precios y medios de pago. Tus clientes pueden elegir, pagar y dejar sus datos de entrega sin esperar una respuesta.",
  edit:"Podés gestionar productos, precios, stock y pedidos desde el panel de la tienda."
 }
];

export default function PymePlans(){
 const [active,select]=useState(0);
 return <section id="presupuesto" className={p.plans}>
  <div className={p.grid}>
   <div>
    <p className={s.label}>Planes y precios en Argentina</p>
    <h2>¿Qué te frena al vender?</h2>
    <div className={p.options} role="group" aria-label="Elegí qué te pasa para ver una propuesta">
     {formats.map(({problem,goal},i)=><button key={goal} type="button" aria-pressed={active===i} aria-controls={"plan-"+i} onClick={()=>select(i)}><span>{problem}<small>{planPrices[i].name} · Desde {planPrices[i].price}</small></span></button>)}
    </div>
   </div>
   <div aria-live="polite">
    {formats.map(({goal,problem,image,scope,title,text,edit},i)=>{
     const plan=planPrices[i];
     const message="Hola, Ideamos. "+problem+". Quiero "+goal.toLowerCase()+". ¿Me pasan un presupuesto para el plan "+plan.name+" con plazos y gastos mensuales?";
     return <article key={goal} id={"plan-"+i} hidden={active!==i}>
      <img src={base+"/media/precios/"+image+".webp"} alt="" width="180" height="180" loading="lazy"/>
      <small>{plan.name} · {scope}</small>
      <h3>{title}</h3>
      <p>{text}</p>
      <div className={p.price}>Desde <strong>{plan.price}</strong> ARS</div>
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
function ClientFilm({client}:{client:typeof clients[number]}){
 const video=useRef<HTMLVideoElement>(null);
 const duration=client.name==="Vanesa Vila"?"0:53":"0:33";
 const [started,watch]=useState(false);
 return <div className={p.film}>
  <video ref={video} controls={started} playsInline preload="none" poster={base+client.video.replace(".mp4","-pyme.webp")} src={base+client.video} aria-label={"Testimonio de "+client.name} onEnded={e=>{e.currentTarget.load();watch(false)}}/>
  {!started&&<button type="button" aria-label={"Reproducir testimonio de "+client.name} onClick={()=>{
   watch(true);
   video.current?.play().catch(()=>watch(false));
   video.current?.focus();
  }}><span>Ver testimonio · {duration}</span>
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 3 21 12 6 21Z"/></svg></button>}
 </div>
}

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
    <ClientFilm client={t}/>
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
