"use client";
import ServiceIcon from "../../components/ServiceIcon";
import {useState} from "react";
import a from "./ads.module.css";

const formats = [
  ["Búsqueda","search","Anuncios en Google","Podés aparecer entre los resultados cuando alguien busca un producto o servicio como el tuyo.","Por cada clic en el anuncio."],
  ["Shopping","shop","Productos con precio","Quien busca un producto ve la foto, el nombre y el precio antes de entrar a tu tienda.","Por clic en Shopping estándar."],
  ["Display","catalog","Imágenes en sitios y apps","Mostrás tu marca o una oferta mientras las personas navegan por otras páginas o usan aplicaciones.","Por clic o por cada mil impresiones visibles, según la campaña."],
  ["YouTube","video","Anuncios en video","Presentás tu negocio, un producto o un servicio antes o durante un video de YouTube.","Por visualización, interacción o mil impresiones, según el formato."]
] as const;

export default function AdFormats(){
  const [selected,select]=useState(0);
  const [name,,title,description,payment]=formats[selected];
  const search=selected===0;
  const product=selected===1;
  return <div id="formatos" className={a.examples}>
    <div className={a.choices} role="group" aria-label="Elegí un formato de anuncio">
      {formats.map(([label,icon],i)=>
        <button key={label} type="button" onClick={()=>select(i)} aria-pressed={selected===i} aria-controls="muestra-anuncio">
          <ServiceIcon name={icon} size={33}/>{label}
        </button>
      )}
    </div>
    <figure id="muestra-anuncio" className={a.showcase} aria-live="polite" aria-atomic="true">
      <figcaption>
        <h3>{title}</h3>
        <p>{description}</p>
        <p className={a.payment}><b>Cómo pagás</b>{payment}</p>
      </figcaption>
      <div key={name} className={a.creative} data-format={selected} role="group" aria-label={"Ejemplo de "+name}>
        {!search && <div className={a.photo}>
          <img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/"+["","portadas/woocommerce-1440","edicion/woocommerce","edicion/imagen"][selected]+".webp"} alt="" loading="lazy" decoding="async"/>
        </div>}
        {search?<div className={a.searchAd}>
          <span><ServiceIcon name="search" size={24}/>Servicios cerca de mí</span>
          <small>Patrocinado · Tu negocio</small>
          <b>Pedí tu presupuesto online</b>Consultá precios y disponibilidad en tu zona.
        </div>:product?<div className={a.productAd}>
          <small>Tu tienda</small>
          <b>Sandalias con taco</b>
          <strong>$49.900</strong>Precio de ejemplo
        </div>:<div className={a.promo}>
          <small>Tu marca</small>
          {selected===2?<><b>Ofertas de<br/>temporada</b>Conocé las promociones.</>:<><b>Así trabajamos</b>Conocé a nuestro equipo.</>}
        </div>}
      </div>
    </figure>
  </div>
}
