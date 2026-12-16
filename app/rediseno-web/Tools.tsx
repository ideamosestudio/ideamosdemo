"use client";

import {useState} from "react";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import ArrowIcon from "../../components/ArrowIcon";
import s from "./page.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
export function Compare(){
  const [before, setBefore]=useState(44);
  return <figure className={s.figure}>
    <div className={s.slider}>
      {["despues","antes"].map((version,i)=>{
        const url=base+"/media/redmix-"+version;
        return <img key={version} src={url+".webp"} srcSet={url+"-640.webp 640w, "+url+".webp 1366w"} sizes="(max-width:850px) 90vw, 50vw" width="1366" height="768" alt={i?"Primera portada con el logo de Redmix en 3D":"Portada renovada con camión en obra y acceso al presupuesto"} loading="lazy" style={i?{clipPath:"inset(0 "+(100-before)+"% 0 0)"}:undefined}/>;
      })}
      <span style={{left:before+"%"}} aria-hidden="true"><b><svg width="24" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 4 4 9l5 5m6-10 5 5-5 5"/></svg></b></span>
      <input type="range" aria-label="Comparar las portadas de Redmix" aria-valuetext={before+"% de la primera portada"} value={before} onChange={e=>setBefore(+e.target.value)}/>
    </div>
    <figcaption><button onClick={()=>setBefore(100)}>Antes</button><span>Deslizá para comparar</span><button onClick={()=>setBefore(0)}>Después</button></figcaption>
  </figure>;
}

const choices=[
  ["Recibo visitas, pero pocas consultas","Ajustar el recorrido","Probá pedir un presupuesto desde el celular. ¿Podés hacerlo desde la página por la que entraste? Revisar el formulario y el lugar del botón puede alcanzar. Antes de cambiar todo, medimos dónde se corta la consulta."],
  ["Mi web muestra una empresa que ya cambió","Rediseñar la estructura","Anotá los tres trabajos que querés vender este año. Si para mostrarlos todavía tenés que mandar un PDF por WhatsApp, conviene reorganizar el menú y armar una página por servicio con ejemplos propios."],
  ["Actualizar el sitio se volvió imposible","Evaluar una migración","Elegí una tarea frecuente, como cambiar un precio. Revisamos si se resuelve con permisos o una mejora del editor. Si la plataforma quedó sin soporte, planificamos cómo trasladar los datos y conservar las direcciones."]
];

export function Guide(){
  const [selected,select]=useState(0);
  const [symptom,title,description]=choices[selected];
  const msg="Hola, Ideamos. Quiero revisar mi web. "+symptom+". ¿Podemos evaluar por dónde empezar?";
  return <section className={s.guide} id="orientacion"><div className={s.grid}>
    <div><p className={s.label}>Guía de decisión</p><h2>¿Qué te pasa con tu web?</h2>
      <div role="group" aria-label="Elegí una situación">{choices.map(([option],i)=><button key={option} aria-pressed={selected===i} onClick={()=>select(i)}>{option}<span aria-hidden="true"><ArrowIcon/></span></button>)}</div>
    </div>
    <div className={s.answer}><div aria-live="polite" aria-atomic="true"><p className={s.label}>Por dónde empezar</p><h3>{title}</h3><p>{description}</p></div>
      <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Consultar por mi caso <span aria-hidden="true"><ArrowIcon/></span></a>
    </div>
  </div></section>
}
