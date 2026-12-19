"use client";
import ServiceIcon from "../../components/ServiceIcon";
import {useEffect,useState} from "react";
import a from "./ads.module.css";

const formats = [
  ["Búsqueda","search","Cuando te buscan","Tu anuncio puede aparecer en Google justo cuando alguien busca lo que ofrecés.","Por cada clic en tu anuncio."],
  ["Shopping","shop","Antes de comprar","Tu producto aparece con foto y precio para que puedan compararlo antes de entrar a tu tienda.","Por cada clic en Shopping estándar."],
  ["Display","catalog","Mientras navegan","Mostrás una imagen de tu marca o una oferta en los sitios y las apps que usa tu público.","Por clic o por cada mil impresiones visibles, según la campaña."],
  ["YouTube","video","Mientras miran videos","Presentás tu producto o servicio en un anuncio que se reproduce antes o durante un video.","Por visualización, interacción o mil impresiones, según el formato."]
] as const;

export default function AdFormats(){
  const [selected,select]=useState(0);
  const [name,,title,description,payment]=formats[selected];
  useEffect(()=>{
    const panel=document.getElementById("formatos")?.closest("details");
    if(!panel) return;
    function reveal(){
      if(panel?.open && (panel.getBoundingClientRect().top<75 || panel.getBoundingClientRect().bottom>innerHeight)){
        panel.scrollIntoView({block:"start"});
      }
    }
    panel.addEventListener("toggle",reveal);
    return ()=>panel.removeEventListener("toggle",reveal);
  },[]);
  const search=selected===0;
  const product=selected===1;
  return <div id="formatos" className={a.examples}>
    <div className={a.choices} data-current={selected} role="group" aria-label="Elegí un formato de anuncio">
      {formats.map(([label,icon],i)=>
        <button key={label} type="button" onClick={()=>select(i)} aria-pressed={selected===i} aria-controls="muestra-anuncio">
          <ServiceIcon name={icon} size={42}/>{label}
        </button>
      )}
    </div>
    <figure id="muestra-anuncio" className={a.showcase} aria-live="polite" aria-atomic="true">
      <figcaption key={"caption-"+name}>
        <h3>{title}</h3>
        <p>{description}</p>
        <p className={a.payment}><b>Cómo pagás</b>{payment}</p>
      </figcaption>
      <div key={name} className={a.creative} data-format={selected} role="group" aria-label={"Ejemplo de "+name}>
        {!search && <div className={a.photo}>
          <img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/"+["","portadas/woocommerce-1440","edicion/woocommerce","edicion/imagen"][selected]+".webp"} alt="" loading="lazy" decoding="async"/>
        </div>}
        {search?<div className={a.searchAd}>
          <div className={a.searchTerm}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
            pintores cerca de mí
          </div>
          <div className={a.searchResult}>
            <small>Patrocinado</small>
            <b>Pintura de casas y oficinas</b>
            Pedí tu presupuesto online. Consultá disponibilidad en tu zona.
            <svg className={a.pointer} viewBox="0 0 160 122" fill="none" aria-hidden="true">
              <defs><linearGradient id="cursorLight" x2=".8" y2="1"><stop stopColor="#ffcb72"/><stop offset=".5" stopColor="#ff8324"/><stop offset="1" stopColor="#db4603"/></linearGradient></defs>
              <path d="M158 105C62 128 54 55 98 70S94 144 24 22" stroke="#c66321" strokeWidth="1.6" strokeDasharray="4 5"/>
              <path d="M12 9 27 58 34 39 50 55 59 46 42 30 62 23Z" fill="url(#cursorLight)" stroke="#311e14" strokeWidth="2.4" strokeLinejoin="round"/>
              <path d="m19 16 27 8" stroke="#ffcb87" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>
        </div>:product?<div className={a.productAd}>
          <small>Calzado · Mujer</small>
          <b>Sandalias Siena</b>
          <strong>$49.900</strong>Precio de ejemplo
        </div>:<div className={a.promo}>
          {selected===2?<><small>Joyería · Colección otoño</small><b>Un regalo<br/>a tu medida</b>Grabado sin cargo en alianzas.</>:<>
            <small>Estudio de diseño</small><b>Detrás de<br/>cada marca</b>
            <span className={a.videoTime}>Anuncio · 0:04 / 0:15</span>
          </>}
        </div>}
      </div>
    </figure>
  </div>
}
