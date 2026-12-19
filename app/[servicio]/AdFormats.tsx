"use client";
import {useRef,useState} from "react";
import a from "./ads.module.css";

const formats = [
  ["Búsqueda","Por clic en el anuncio.","Aparecé cuando alguien busca una panadería en Google."],
  ["Shopping","Por clic en Shopping estándar.","El cliente ve el producto y su precio antes de entrar a tu tienda."],
  ["Display","Por clic o por mil impresiones visibles.","Tu oferta aparece mientras la persona navega por otras webs o apps."],
  ["Video en YouTube","Por vista, interacción o mil impresiones.","El anuncio aparece antes o durante un video. La forma de pago depende del tipo de anuncio."]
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
  const [name,,description]=formats[selected];
  return <div id="formatos" className={a.examples} data-format={selected}>
    <div className={a.choices}>
      <span className={a.tag}>Compará los formatos</span>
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
        <div className={a.photo}><img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/"+(selected===0?"vidriera-ads":"formatos-ads")+".webp"} width="1620" height="540" alt="" loading="lazy" decoding="async"/></div>
        <span className={a.brand}>
          <svg width="36" height="34" viewBox="0 0 40 36" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M2 26h36M8 31h24M9 22a11 11 0 0 1 22 0M20 2v5M6 8l4 4M34 8l-4 4M2 17l4 1M38 17l-4 1"/>
          </svg> MIGA
        </span>
        {selected===0?<div className={a.searchAd}>
          <span>panadería cerca de mí</span>
          <small>Patrocinado</small><b>Pan artesanal en Palermo</b>Pedí hoy y retirá en el local.
        </div>:selected===1?<div className={a.loaf}>Pan de campo<b>$ 4.500</b>Masa madre · 500 g</div>:
        selected===2?<div className={a.promo}><b>Recién<br/>horneadas.</b>Reservá tu docena de medialunas</div>:
        <div className={a.promo}><b>Harina, agua<br/>y tiempo.</b>24 horas de fermentación lenta</div>}
      </div>
      <figcaption><strong>{name}</strong><span>{description}</span></figcaption>
    </figure>
  </div>
}
