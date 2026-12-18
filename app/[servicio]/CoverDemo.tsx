"use client";
import Trial from "./Trial";
import {useRef,useEffect} from "react";
import Showcase from "./Showcase";
import s from "./cover.module.css";
import type { ComponentProps } from "react";

const names:Record<string,string>={ads:"Seguir un anuncio",salud:"Probar la agenda",woocommerce:"Ver producto 360°",inmobiliarias:"Explorar una propiedad",seo:"Ver una búsqueda",ia:"Probar el asistente",sistemas:"Ver el sistema"};
export default function CoverDemo({art}:ComponentProps<typeof Showcase>){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
   if(art==="woocommerce"&&new URLSearchParams(location.search).get("demo")==="tienda")ref.current?.showModal();
 },[art]);
 return <>
  {art==="salud"?<button type="button" aria-label={names.salud} aria-haspopup="dialog" className={s.appointment} onClick={()=>ref.current?.showModal()}>
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="5" width="22" height="20" rx="4"/><path d="M3 11H25M9 2v6m10-6v6M10 18l3 3 5-6"/>
    </svg>
    <span><small>Turnos online · Demo</small>Probar la agenda</span>
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 16 16 4M4 4h12v12"/></svg>
  </button>:<button type="button" aria-haspopup="dialog" className={s.open} onClick={()=>{ref.current?.showModal()}}>{names[art]} <span aria-hidden="true"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/></svg></span></button>}
  <dialog data-demo={art} aria-label={names[art]} ref={ref} className={s.dialog} onClick={ev=>{if(ev.target===ev.currentTarget||(ev.target as Element).closest("a"))ref.current?.close()}}>
   <div><button className={s.close} type="button" onClick={()=>ref.current?.close()}>Cerrar ×</button>
    {art==="ia"&&<Trial/>}
    <div className={s.content}><Showcase art={art}/>
    <a className={s.consult} href="#propuesta">{{ads:"Revisar mi campaña",salud:"Planificar los turnos de mi equipo",woocommerce:"Cotizar mi tienda",inmobiliarias:"Consultar por mi inmobiliaria",seo:"Revisar mi posicionamiento",ia:"Evaluar una tarea de mi empresa",sistemas:"Evaluar mi proceso"}[art as "ads"|"salud"|"woocommerce"|"inmobiliarias"|"seo"|"ia"|"sistemas"]}</a></div>
   </div>
  </dialog>
 </>
}
