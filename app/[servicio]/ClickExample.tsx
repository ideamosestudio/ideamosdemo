"use client";
import {useState} from "react";
import a from "./ads.module.css";

const steps = [
  ["La búsqueda", "Con la campaña activa y el anuncio aprobado, Sol de Trigo puede aparecer cuando alguien busca desayunos en Palermo."],
  ["La subasta", "Google decide qué anuncios mostrar según la oferta por clic y la relevancia del anuncio y de la web para esa búsqueda."],
  ["El costo por clic", "En esta campaña, mostrar el anuncio es gratis. La panadería paga cuando alguien hace clic, aunque después no compre."]
];
const path = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ClickExample(){
  const [clicked,setClicked] = useState(false);
  return <div className={a.walkthrough}>
    <ol className={a.sequence}>
      {steps.map(([title,copy],i)=><li key={title}>
        <div className={a.object} aria-hidden="true">
          <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
        </div>
        <div>
          <span className={a.stepLabel} aria-hidden="true">Paso {i+1}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </div>
      </li>)}
    </ol>
    <div className={a.searchExample} role="group" aria-label="Ejemplo interactivo de un anuncio de búsqueda">
      <div className={a.query}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        desayunos en Palermo
      </div>
      <div className={a.listing}>
        <div className={a.baker}>
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="20" fill="#f6e3c4"/>
            <path d="M7 24h26M11 28h18M12 21a8 8 0 0 1 16 0M20 7v3M10 11l2 2m18-2-2 2M6 18l3 1m25-1-3 1" fill="none" stroke="#733b0a" strokeWidth="1.55" strokeLinecap="round"/>
          </svg>
          <div>Sol de Trigo<small>Patrocinado</small></div>
        </div>
        <button type="button" className={a.sampleLink} aria-controls="costo-ejemplo" onClick={()=>{
          setClicked(true);
          document.getElementById("costo-ejemplo")?.scrollIntoView({block:"nearest"});
        }}>
          Desayunos para oficinas
        </button>
        <p>Entregamos en Palermo. Consultá el menú y pedí un presupuesto para tu equipo.</p>
      </div>
      <div className={a.costDemo} id="costo-ejemplo" data-clicked={clicked}>
        <svg className={a.ripples} aria-hidden="true" viewBox="0 0 500 150" preserveAspectRatio="none">
          {Array.from({length:24},(_,i)=><path key={i} d={`M${55+i*10} 170 Q 310 ${-80+i*11} 530 ${-32+i*3}`}/>)}
        </svg>
        <div aria-live="polite" aria-atomic="true">
          <small>{clicked?"1 clic":"Sin clics"}</small>
          <strong>{clicked?"$750":"$0"}</strong>
          <span>Costo de ejemplo</span>
        </div>
        <button type="button" aria-controls="costo-ejemplo" onClick={()=>setClicked(!clicked)}>
          {clicked?"Reiniciar":"Probar un clic"}
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={clicked?"M3 9a7 7 0 1 1 1 5M3 3v6h6":"M3 17 17 3M4 3h13v13"}/>
          </svg>
        </button>
      </div>
    </div>
  </div>
}
