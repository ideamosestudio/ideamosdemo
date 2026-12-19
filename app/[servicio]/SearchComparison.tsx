"use client";
import {useState, type ReactNode} from "react";
import Opportunity from "./Opportunity";
import ServiceIcon from "../../components/ServiceIcon";
import s from "./searchComparison.module.css";

const examples=[
  {icon:"home",choice:"Quiero aparecer en mi zona",label:"Búsqueda local",term:"cerrajero en Caballito",
    title:"Cerrajero a domicilio en Caballito",text:"Consultá horarios, calles que cubrimos y cómo pedir una visita.",
    change:"Hacemos coincidir tu perfil de Google y tu web para que quien busca cerca pueda ver si llegás a su domicilio y llamarte."},
  {icon:"search",choice:"Quiero destacar un servicio",label:"Búsqueda por servicio",term:"cambio de cerradura blindada",
    title:"Cambio de cerraduras para puertas blindadas",text:"Conocé las opciones de instalación y pedí un presupuesto con una foto de tu puerta.",
    change:"Armamos una página para ese servicio. El cliente encuentra lo que necesita sin recorrer todo tu sitio y sabe qué enviarte para pedir precio."},
  {icon:"chart",choice:"Tengo visitas y pocas consultas",label:"De la visita a la consulta",term:"cuánto cuesta cambiar una cerradura",
    title:"¿Cuánto cuesta cambiar una cerradura?",text:"El precio depende del modelo y la instalación. Consultá el costo para tu puerta por WhatsApp.",
    change:"Revisamos qué páginas reciben visitas y cuáles generan consultas. Si la gente busca precios, explicamos qué cambia el costo y facilitamos el pedido de presupuesto."}
] as const;

type Props={scope:string;cost:string;compare:string;action:string;extra:ReactNode};
export default function SearchComparison({scope,cost,compare,action,extra}:Props){
 const [index,setIndex]=useState(0);
 const example=examples[index];
 return <div className={s.layout} data-search-comparison="">
  <div className={s.intro}>
   <span className={s.label}>Posicionamiento en Google</span>
   <h2>{scope}</h2>
   <p>Elegí tu objetivo y mirá cómo adaptaríamos la web de una cerrajería a lo que escribe un posible cliente.</p>
   <div className={s.options} role="group" aria-label="Objetivo de posicionamiento">
    {examples.map(({icon,choice},i)=><button key={choice} type="button" aria-pressed={i===index} aria-controls="respuesta-inversion" onClick={()=>setIndex(i)}>
     <ServiceIcon name={icon} size={32}/>{choice}
     <span aria-hidden="true"><svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" fill="none"><path d="M3 10h13m-6-6 6 6-6 6"/></svg></span>
    </button>)}
   </div>
   <Opportunity/>
  </div>
  <div className={s.panel} id="respuesta-inversion">
   <div className={s.photo}>
    <img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/seleccion/seo.webp"} width="554" height="460" alt="" loading="lazy"/>
    <button type="button" aria-haspopup="dialog" onClick={()=>document.querySelector<HTMLDialogElement>('header dialog[data-demo="seo"]')?.showModal()}>
     Probar búsqueda <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 8V3h5m4 0h5v5M3 12v5h5m4 0h5v-5"/></svg>
    </button>
   </div>
   <div className={s.body}>
    <div aria-live="polite" aria-atomic="true">
     <div className={s.search}>
      <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      {example.term}
     </div>
     <div className={s.preview} key={example.term}>
      <small>Ejemplo de resultado · {example.label}</small>
      <h3>{example.title}</h3>
      <p>{example.text}</p>
     </div>
     <strong>Qué haríamos en tu web</strong>
     <p>{example.change}</p>
    </div>
    <details>
     <summary>Inversión y plazos</summary>
     <p>{cost}</p><p>{compare}</p>{extra}
    </details>
    <a href="#propuesta-inicial">{action}</a>
   </div>
  </div>
 </div>
}
