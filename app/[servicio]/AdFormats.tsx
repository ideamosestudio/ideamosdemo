"use client";
import {useRef,useState} from "react";
import a from "./ads.module.css";

const formats = [
  ["Búsqueda","Por clic en el anuncio.","Aparecé cuando alguien busca una panadería en Google."],
  ["Shopping","Por clic en Shopping estándar.","El cliente ve el producto y su precio antes de entrar a tu tienda."],
  ["Display","Por clic o por mil impresiones visibles.","Tu oferta aparece mientras la persona navega por otras webs o apps."],
  ["Video en YouTube","Por vista, interacción o mil impresiones, según el formato.","Un video presenta tu producto antes o durante otro contenido."]
];
export default function AdFormats(){
  const [selected,select]=useState(0);
  const preview=useRef<HTMLElement>(null);
  function choose(index:number){
    select(index);
    const box=preview.current?.getBoundingClientRect();
    if(box && (box.top<74 || box.bottom>window.innerHeight)){
      preview.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    }
  }
  const [name,,description]=formats[selected];
  return <div id="formatos" className={a.examples}>
    <div className={a.choices}>
      <span className={a.tag}>Elegí un formato · Cómo se paga</span>
      {formats.map(([title,payment],i)=>
        <button key={title} type="button" onClick={()=>choose(i)} aria-pressed={selected===i} aria-controls="muestra-anuncio">
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {[
                    <g key="search"><circle cx="12" cy="12" r="8.5"/><path d="m18 18 7 7M8 12a4 4 0 0 1 4-4" stroke="#dc5800"/></g>,
                    <g key="shop"><path d="M5 9h18l2 16H3z"/><path stroke="#dc5800" d="M10 12V7a4 4 0 0 1 8 0v5"/></g>,
                    <g key="display"><rect x="2" y="4" width="24" height="19" rx="2"/><path d="M2 9h24"/><path stroke="#dc5800" d="M6 19l5-5 3 3 3-2 5 4"/></g>,
                    <g key="video"><rect x="2" y="5" width="24" height="18" rx="5"/><path fill="#ff7829" stroke="none" d="M11 9v10l9-5z"/></g>
                  ][i]}
                </svg>
          <span><b>{title}</b>{payment}</span>
        </button>
      )}
    </div>
    <figure ref={preview} id="muestra-anuncio" className={a.showcase} aria-live="polite" aria-atomic="true">
      <div className={a.creative} data-format={selected} key={name}>
        <img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/formatos-ads.webp"} width="1620" height="540" alt="" loading="lazy" decoding="async"/>
        {selected===0?<div className={a.searchAd}>
          <span>panadería cerca de mí</span>
          <small>Patrocinado</small><b>Pan artesanal en Palermo</b>Pedí hoy y retirá en el local.
        </div>:selected===1?<div className={a.loaf}>Pan de campo<b>$ 4.500</b>500 g</div>:
        selected===2?<div className={a.promo}><b>Medialunas<br/>recién hechas.</b>Reservá tu docena</div>:
        <div className={a.promo}><b>Así hacemos<br/>el pan.</b>Anuncio · 0:15<span className={a.timeline}/></div>}
      </div>
      <figcaption><strong>{name}</strong>{description}</figcaption>
    </figure>
  </div>
}
