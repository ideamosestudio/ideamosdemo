"use client";

import {useState,useRef} from "react";
import {publicSite} from "../publicSite";
import {WHATSAPP_NUMBER} from "../../../lib/whatsapp";
import {measure} from "../Journey";
import s from "./sector.module.css";

export default function Brief({title,slug,options}:{title:string;slug:string;options:string[]}){
  const [review,setReview]=useState(false);
  const [selected,setSelected]=useState([options[0]]);
  const [start,setStart]=useState("Desde cero");
  const [error,setError]=useState(false);
  const address=useRef<HTMLInputElement>(null);
  return <form className={s.brief} onSubmit={e=>{
    e.preventDefault();
    const url=review?publicSite(address.current?.value??""):"";
    if(review&&!url){setError(true);return;}
    const request=review?"Quisiera un diagnóstico gratuito de "+url+". ¿Qué mejorarían primero para captar consultas?":
      "Quiero cotizar mi sitio. Punto de partida: "+start+". Me interesa: "+(selected.join(", ")||"definir el alcance con ustedes")+". ¿Qué plazos y presupuesto estiman?";
    window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Les escribo por diseño web para "+title+". "+request),"_blank","noopener,noreferrer");
    measure("contact_intent",{placement:review?"diagnostico":"cotizador",sector:slug});
  }}>
    <div className={s.tabs}>
      <button type="button" aria-pressed={!review} onClick={()=>setReview(false)}>Presupuesto</button>
      <button id="diagnostico" type="button" aria-pressed={review} onClick={()=>setReview(true)}>Diagnóstico gratis</button>
    </div>
    {review?<><label>Dirección pública de tu sitio<input ref={address} required inputMode="url" autoComplete="url" maxLength={300} aria-invalid={error} placeholder="tuempresa.com.ar" onChange={()=>setError(false)}/></label>
      {error&&<p role="alert">Ingresá un dominio válido sin usuario ni contraseña.</p>}
      <p>El equipo de Ideamos revisa cómo presentás tu oferta y qué puede dificultar una consulta.</p></>:
      <><label>¿De dónde partimos?<select value={start} onChange={e=>setStart(e.target.value)}><option>Desde cero</option><option>Rediseño del sitio actual</option><option>Ampliación de la web</option></select></label>
        <fieldset><legend>¿Qué necesitás?</legend>
          {options.map(o=><label key={o}><input type="checkbox" checked={selected.includes(o)} onChange={e=>setSelected(e.target.checked?[...selected,o]:selected.filter(v=>v!==o))}/>{o}</label>)}
        </fieldset></>}
    <button className={s.cta}>{review?"Pedir diagnóstico":"Pedir presupuesto"} por WhatsApp</button>
    <small>El mensaje se abre para que lo revises. El equipo te responde cuando lo envíes.</small>
  </form>;
}
