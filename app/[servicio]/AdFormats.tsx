"use client";
import ServiceIcon from "../../components/ServiceIcon";
import {useRef,useState} from "react";
import a from "./ads.module.css";

const formats = [
  ["Búsqueda","Aparecés cuando alguien busca lo que vendés. Pagás por clic."],
  ["Shopping","Mostrás la foto y el precio del producto. En Shopping estándar pagás por clic."],
  ["Display","Mostrás una promoción en sitios y apps. Pagás por clic o por mil impresiones visibles."],
  ["Video en YouTube","Mostrás cómo trabajás. Según el anuncio, pagás por vista, interacción o mil impresiones."]
];
export default function AdFormats(){
  const [selected,select]=useState(3);
  const preview=useRef<HTMLElement>(null);
  function choose(index:number){
    select(index);
    const box=preview.current?.getBoundingClientRect();
    if(box && (box.top<74 || box.bottom>window.innerHeight)){
      preview.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    }
  }
  const [name]=formats[selected];
  return <div id="formatos" className={a.examples} data-format={selected}>
    <div className={a.choices}>
      <span className={a.tag}>Elegí dónde mostrar el anuncio</span>
      {formats.map(([title,payment],i)=>
        <button key={title} type="button" onClick={()=>choose(i)} aria-pressed={selected===i} aria-controls="muestra-anuncio">
          <ServiceIcon name={(["search","shop","catalog","video"] as const)[i]} size={28}/>
          <span><b>{title}</b>{payment}</span>
        </button>
      )}
    </div>
    <figure ref={preview} aria-label={"Ejemplo de "+name} id="muestra-anuncio" className={a.showcase} aria-live="polite" aria-atomic="true">
      <div className={a.creative} data-format={selected} key={name}>
        <div className={a.photo}><img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/"+(selected===0?"vidriera-ads":"formatos-ads")+".webp"} width="1620" height="540" alt="" loading="lazy" decoding="async"/></div>
        <div className={a.adHeading}>
        <span className={a.brand}>
          <svg width="36" height="34" viewBox="0 0 40 36" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M2 26h36M8 31h24M9 22a11 11 0 0 1 22 0M20 2v5M6 8l4 4M34 8l-4 4M2 17l4 1M38 17l-4 1"/>
          </svg><span><small>Panadería</small>Sol de Trigo</span>
        </span>
        <span className={a.formatLabel}>Ejemplo · {name}</span>
        </div>
        {selected===0?<div className={a.searchAd}>
          <span>desayunos para oficinas</span>
          <small>Patrocinado</small><b>Desayunos para oficinas</b>Pedí el menú para tu equipo.
        </div>:selected===1?<div className={a.loaf}>Pan de campo<b>$ 4.500</b>Masa madre · 500 g</div>:
        selected===2?<div className={a.promo}><b>Recién<br/>horneadas.</b>Reservá tu docena de medialunas</div>:
        <div className={a.promo}><b>Harina, agua<br/>y tiempo.</b>24 horas de fermentación lenta</div>}
      </div>

    </figure>
  </div>
}
