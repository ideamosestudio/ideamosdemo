"use client";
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
 const [label,heading,copy]=project.views[index];
 return <article>
  <div className={s.laptop}><img key={index} src={base+"/media/rediseno/"+project.id+index+".webp"} alt={project.name+" · "+label} width="1024" height="576" loading="lazy" decoding="async"/></div>
  <div className={s.switcher} role="group" aria-label={"Pantallas de "+project.name}>{project.views.map(([name],i)=><button key={name} aria-pressed={i===index} onClick={()=>{set(i);measure("portfolio_view",{project:project.id,screen:i})}}>{name}</button>)}</div>
  <a className={s.textLink} href={base+"/casos-de-exito/"+project.slug+"/"}>{project.name}</a>
  <div aria-live="polite"><h3>{heading}</h3><p>{copy}</p></div>
 </article>
}
export function Projects(){
 return <section id="casos" className={s.cases}><div className={s.wrap}>
 <p className={s.label}>Portfolio</p><h2>Cómo presentamos los servicios de dos empresas.</h2>
 <div className={s.examples}>{projects.map(project=><Case key={project.id} project={project}/>)}</div></div></section>
}
const needs=[
 ["Diseño","Portada y navegación en celular"],
 ["Contenidos","Textos, fotos y servicios"],
 ["SEO y migración","Visitas de Google y enlaces"],
 ["Tienda online","Catálogo, pagos y envíos"],
 ["Integraciones","Stock y facturación"]
];
export function Scope(){
 const [picked,choose]=useState<number[]>([]);
 const msg="Hola, Ideamos. Quiero saber cuánto cuesta renovar mi web y cuándo podríamos publicarla."+(picked.length?" Me interesa trabajar en "+picked.map(i=>needs[i][0]).join(", ")+".":"");
 return <div className={s.scope}>
   <h3>¿Qué querés renovar?</h3>
   <p>Marcá los cambios que querés cotizar.</p>
   <div className={s.optionsList} role="group" aria-label="Alcance del rediseño">
     {needs.map(([name,detail],i)=><label key={name}>
       <input type="checkbox" checked={picked.includes(i)}
         onChange={()=>choose(prev=>prev.includes(i)?prev.filter(j=>i!==j):[...prev,i])}/>
       <span><strong>{name}</strong><small>{detail}</small></span>
     </label>)}
   </div>
   <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Cotizar por WhatsApp</a>
   <p className={s.priceNote} aria-live="polite">{picked.length?"Tu selección se incluye en el mensaje.":"También podés consultarnos si todavía tenés dudas."}</p>
 </div>
}
