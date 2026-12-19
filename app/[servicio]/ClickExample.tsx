"use client";
import {useState} from "react";
import a from "./ads.module.css";

const steps=[
 ["Una oficina busca","Una empresa necesita desayunos. Con la campaña activa y el anuncio aprobado, Sol de Trigo puede aparecer en Google."],
 ["Google hace una subasta","Google evalúa la oferta por clic, la relevancia del anuncio y la página de destino para decidir qué mostrar."],
 ["Pagás por el clic","En este ejemplo, mostrar el anuncio es gratis. La panadería paga cuando alguien entra al menú."]
];
const path=process.env.NEXT_PUBLIC_BASE_PATH??"";
export function ClickExample(){
 const [clicked,setClicked]=useState(false);
 return <ol className={a.sequence}>
  {steps.map(([title,copy],i)=><li key={title}>
   <div className={a.stage}>
    <div className={a.object} aria-hidden="true">
     <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
    </div>
    <span aria-hidden="true">Paso {i+1}</span>
   </div>
   <h3>{title}</h3>
   <p>{copy}</p>
   {i===0?<div className={a.query}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
    desayunos en Palermo
   </div>:i===1?<button type="button" className={a.sampleLink} onClick={()=>setClicked(true)} aria-controls="costo-ejemplo">
    <small>Patrocinado · Sol de Trigo</small>
    Desayunos para oficinas
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 17 17 3M4 3h13v13"/></svg>
   </button>:<div className={a.costDemo} id="costo-ejemplo" aria-live="polite" data-clicked={clicked}>
    <strong>{clicked?"$750":"$0"}</strong>
    <div><small>{clicked?"1 clic · Costo simulado":"Sin clics"}</small>
    <button type="button" onClick={()=>setClicked(!clicked)}>{clicked?"Reiniciar":"Simular un clic"}</button></div>
   </div>}
  </li>)}
 </ol>
}
