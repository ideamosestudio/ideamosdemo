"use client";

import {useRef,useState} from "react";
import {useChoice} from "./PymeSelection";
import {planPrices} from "../../lib/plan-prices";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {testimonials} from "../../lib/testimonials";
import s from "./page.module.css";
import p from "./business.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const formats=[
 {
  problem:"Repito lo mismo por WhatsApp",
  goal:"Recibir pedidos de presupuesto",scope:"Una página",
  title:"Recibí consultas que puedas cotizar.",
  text:"Reunimos tus trabajos, precios de referencia y zona de atención en un link para tus redes. Cuando te escriben, ya sabés qué necesitan y dónde.",
  edit:"Si cambiás fotos o textos seguido, podemos cotizar un panel para que los edites."
 },
 {
  problem:"Mis clientes no conocen todos mis servicios",
  goal:"Dar a conocer mis servicios",scope:"Hasta 4 páginas",
  title:"Que te encuentren por cada servicio.",
  text:"Creamos una página por especialidad con ejemplos y un contacto directo. Quien busca ese trabajo en Google puede llegar a la página que lo explica y pedirte precio.",
  edit:"Podemos incluir un panel para publicar proyectos y actualizar servicios. Te detallamos el costo en la propuesta."
 },
 {
  problem:"Pierdo ventas cuando no respondo",
  goal:"Vender y cobrar online",scope:"Hasta 10 categorías",
  title:"Seguí vendiendo cuando cerrás.",
  text:"Desarrollamos tu tienda profesional en WooCommerce con productos, precios y medios de pago. Tus clientes pueden elegir, pagar y dejar sus datos de entrega sin esperar una respuesta.",
  edit:"Podés gestionar productos, precios, stock y pedidos desde el panel de la tienda."
 }
];

function PlanIcon({index}:{index:number}){
 return <svg className={p.planIcon} width="38" height="38" viewBox="0 0 36 36" aria-hidden="true" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" fill="none">
  {index===0&&<>
   <path fill="#ff762a" d="M13 22v3q0 3 3 3h8l6 4v-4q3 0 3-3v-9q0-3-3-3h-4v6q0 3-4 3Z"/>
   <path d="M7 5h15q4 0 4 4v9q0 4-4 4H12l-6 4v-4q-3 0-3-4V9q0-4 4-4ZM9 11h11M9 16h7"/>
  </>}
  {index===1&&<>
   <path d="M5 23V5h25v10M5 11h25M9 8h1m3 0h1M5 23h7M10 15v4m4-4v4"/>
   <circle cx="22" cy="22" r="7" fill="#ff762a"/><path d="m27 27 5 5m-13-9 2 2 4-5"/>
  </>}
  {index===2&&<>
   <path d="M5 16v14h25V16M11 30v-9h6v9m4-10h5v5h-5z"/>
   <path fill="#ff762a" d="M3 13 7 5h22l4 8a5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0ZM13 13l1-8m9 8-1-8"/>
  </>}
 </svg>
}

export default function PymePlans(){
 const {choice,update}=useChoice();
 const active=Math.min(choice.index??0,2);
 const select=(index:number)=>update({index,summary:""});
 return <section id="presupuesto" className={p.plans}>
  <div className={p.grid}>
   <div>
    <p className={s.label}>Planes y precios en Argentina</p>
    <h2>¿Qué te frena al <span className={p.accent}>vender?</span></h2>
    <div className={p.options} role="group" aria-label="Elegí qué te pasa para ver una propuesta">
     {formats.map(({problem,goal},i)=><button key={goal} type="button" aria-pressed={active===i} aria-controls={"plan-"+i} onClick={()=>select(i===2&&choice.index===3?3:i)}><PlanIcon index={i}/><span>{problem}<small>{planPrices[i===2&&choice.index===3?3:i].name} · Desde {planPrices[i===2&&choice.index===3?3:i].price}</small></span></button>)}
    </div>
   </div>
   <div aria-live="polite">
    {formats.map(({goal,problem,scope,title,text,edit},i)=>{
     const extended=i===2&&choice.index===3;
     const plan=planPrices[extended?3:i];
     const message="Hola, Ideamos. "+problem+". Quiero "+goal.toLowerCase()+". ¿Me pasan un presupuesto para el plan "+plan.name+" con plazos y gastos mensuales?";
     return <article key={goal} id={"plan-"+i} hidden={active!==i}>
      <img src={base+"/media/portadas/pyme-plan-"+i+".webp"} alt="" width="180" height="180" loading="lazy"/>
      <small>{plan.name} · {extended?"Hasta 40 categorías":scope}</small>
      <h3>{title}</h3>
      <p>{text}</p>
      {i===2&&<label className={p.range}>Categorías de productos
       <select value={extended?3:2} onChange={e=>select(Number(e.target.value))}>
        <option value={2}>Hasta 10</option><option value={3}>De 11 a 40</option>
       </select>
      </label>}
      <div className={p.price}>Desde <strong>{plan.price}</strong> ARS</div>
      <details><summary>¿Qué puedo administrar?</summary><p>{edit}</p></details>
      <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Cotizar por WhatsApp</a>
     </article>
    })}
   </div>
   <div className={p.notes}>
    <p><b>Inversión inicial</b> Diseño y desarrollo en pesos argentinos.</p>
    <p><b>Gastos aparte</b> Dominio, alojamiento y soporte. En tiendas, comisiones por cobro.</p>
    <a href={base+"/precios/"+(choice.index==null?"":"?plan="+["cursor","capas","bolsa","carrito"][choice.index]+"#planes")}>Comparar todos los planes</a>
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
  <video ref={video} controls={started} playsInline preload="none" poster={base+client.video.replace(".mp4","-pyme.webp")} src={base+client.video} aria-label={"Testimonio de "+client.name} onEnded={e=>{e.currentTarget.load();watch(false)}}>
   <track kind="captions" src={base+client.video.replace(".mp4",".vtt")} srcLang="es" label="Español" default/>
  </video>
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
   <p className={s.label}>En primera persona</p>
   <div role="group" aria-label="Testimonios" className={p.tabs}>
    {clients.map((t,i)=><button key={t.name} aria-pressed={i===active} onClick={e=>{e.currentTarget.closest("section")?.querySelectorAll("video").forEach(v=>v.pause());select(i)}}>{t.role.split(" de ")[1]}</button>)}
   </div>
   {clients.map((t,i)=><figure key={t.name} hidden={i!==active}>
    <figcaption aria-live="polite"><blockquote>{t.name==="Helvio Frieiro"?<>Más visitas, más consultas y más <span className={p.accent}>oportunidades comerciales.</span></>:<>Siento que han hecho un <span className={p.accent}>trabajo excepcional.</span></>}</blockquote><strong>{t.name}</strong> · {t.role}
     <a className={p.visit} target="_blank" rel="noopener noreferrer" href={t.site}>
      {t.name==="Helvio Frieiro"&&<img alt="" width="64" height="40" src={base+"/portfolio/assets/thumbLarge-stroma.webp"} loading="lazy"/>}
      Ver la web de {t.role.split(" de ")[1]}
     </a></figcaption>
    <ClientFilm client={t}/>
   </figure>)}
  </div>
 </section>
}

export function PymeContact(){
 const {choice,update}=useChoice();
 const project=choice.summary||(choice.index!=null?"Me interesa el plan "+planPrices[choice.index].name+".":"");
 const [activity,setActivity]=useState("");
 const [area,setArea]=useState("");
 const msg=["Hola, Ideamos. Quiero una web para mi pyme.",project,activity.trim()&&"Actividad: "+activity.trim(),area.trim()&&"Zona: "+area.trim(),project?"¿Me confirman el precio, los gastos mensuales y el plazo?":"¿Qué plan me recomiendan y cuánto cuesta?"].filter(Boolean).join("\n");
 return <div className={p.contact}>
  {project&&<div className={p.chosen}><span>{choice.index!=null?planPrices[choice.index].name:"Propuesta a medida"}</span><button type="button" onClick={()=>update({index:null,summary:""})}>Quitar</button></div>}
  <label>¿Qué ofrecés?<input placeholder="Ej. Muebles a medida" maxLength={120} value={activity} onChange={e=>setActivity(e.target.value)}/></label>
  <label>¿En qué zona?<input placeholder="Ej. Rosario y alrededores" maxLength={100} value={area} onChange={e=>setArea(e.target.value)}/></label>
  <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Quiero una propuesta</a>
  <small>Se abre WhatsApp. Podés revisar el mensaje antes de enviarlo.</small>
 </div>
}
