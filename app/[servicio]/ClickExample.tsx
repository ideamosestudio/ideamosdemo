"use client";
import {useState} from "react";
import a from "./ads.module.css";

const steps=[
 ["La búsqueda","Con la campaña activa y el anuncio aprobado, la panadería puede aparecer cuando alguien busca desayunos en Google."],
 ["La subasta","Google compara las ofertas por clic y evalúa qué tan bien responden el anuncio y la web a esa búsqueda."],
 ["El costo por clic","Ver el anuncio no cuesta nada. La panadería paga cuando alguien hace clic, aunque después no compre."]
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
   <div className={a.liveStep}>
   {i===0?<div className={a.query}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
    desayunos en Palermo
   </div>:i===1?<button type="button" className={a.sampleLink} onClick={()=>{
      setClicked(true);
      if(window.matchMedia("(max-width:850px)").matches)
       document.getElementById("costo-ejemplo")?.scrollIntoView({block:"nearest"});
    }} aria-controls="costo-ejemplo">
    <small>Patrocinado · Sol de Trigo</small>
    Desayunos para oficinas
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 17 17 3M4 3h13v13"/></svg>
   </button>:<div className={a.costDemo} id="costo-ejemplo" aria-live="polite" data-clicked={clicked}>
    <strong>{clicked?"$750":"$0"}</strong>
    <div><small>{clicked?"1 clic · Ejemplo":"Sin clics · Ejemplo"}</small>
    <button type="button" onClick={()=>setClicked(!clicked)}>{clicked?"Reiniciar":"Probar un clic"}</button></div>
   </div>}
   </div>
  </li>)}
 </ol>
}
