"use client";
import {useState} from "react";
import a from "./ads.module.css";

const steps = [
  ["Alguien busca", "Con la campaña activa y el anuncio aprobado, puede aparecer al buscar “desayunos en Palermo”."],
  ["Google hace una subasta", "Google evalúa la oferta por clic y si el anuncio y la web responden a la búsqueda."],
  ["El cliente hace clic", "La panadería paga por el clic, aunque no haya compra."]
];
const path = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ClickExample(){
  const [clicked,setClicked] = useState(false);
  return <div data-illuminate="" className={a.walkthrough}>
    <div className={a.explanation}>
      <span className={a.tag}>Google Ads · Ejemplo en 3 pasos</span>
      <h2>¿Cuándo pagás por <em>un anuncio?</em></h2>
      <p className={a.caseIntro}><strong>Sol de Trigo</strong>, una panadería de Palermo, quiere vender desayunos para oficinas.</p>
    <ol className={a.sequence}>
      {steps.map(([title,copy])=><li key={title}>
        <div className={a.object} aria-hidden="true">
          <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
        </div>
        <div>
          <h3>{title}</h3>
          <p>{copy}</p>
        </div>
      </li>)}
    </ol>
    </div>
    <div className={a.searchExample} data-visited={clicked} role="group" aria-label="Ejemplo interactivo de un anuncio de búsqueda">
      <img className={a.breakfast} alt="" src={path+"/media/portadas/desayuno-ads.webp"} srcSet={path+"/media/portadas/desayuno-ads-960.webp 960w, "+path+"/media/portadas/desayuno-ads.webp 1672w"} sizes="(max-width: 900px) 100vw, 60vw" decoding="async" width="1672" height="941" loading="lazy"/>
      <div className={a.listing} key={String(clicked)}>
        {!clicked && <div className={a.query}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          desayunos en Palermo
        </div>}
        <div className={a.baker}>
          <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="20" fill="#f6e3c4"/>
            <path d="M7 24h26M11 28h18M12 21a8 8 0 0 1 16 0M20 7v3M10 11l2 2m18-2-2 2M6 18l3 1m25-1-3 1" fill="none" stroke="#733b0a" strokeWidth="1.55" strokeLinecap="round"/>
          </svg>
          <div>Sol de Trigo<small>{clicked?"Sitio de la panadería":"Patrocinado"}</small></div>
        </div>
        {clicked ? <strong className={a.menuTitle}>Desayunos <span>para tu equipo</span></strong> :
          <button type="button" className={a.sampleLink} aria-controls="costo-ejemplo" onClick={()=>{
            setClicked(true);
            document.getElementById("costo-ejemplo")?.scrollIntoView({block:"nearest"});
            document.querySelector<HTMLButtonElement>("#costo-ejemplo button")?.focus({preventScroll:true});
          }}>Desayunos para oficinas</button>}
        <p>{clicked?"Café, jugo de naranja y medialunas recién horneadas. Entregas desde las 8 en Palermo.":"Entregamos en Palermo. Consultá el menú y pedí un presupuesto para tu equipo."}</p>
      </div>
      <div className={a.costDemo} id="costo-ejemplo">
        <div aria-live="polite" aria-atomic="true">
          <small>Costo de ejemplo</small>
          <strong>{clicked?"$1.000":"$0"}</strong>
          <span>{clicked?"1 clic en el anuncio":"Solo se mostró"}</span>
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
