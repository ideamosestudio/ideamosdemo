"use client";
import {useState} from "react";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import c from "./campaign.module.css";

const frames=[
 ["Búsqueda","Panadería cerca de mí","M10 3a7 7 0 1 0 .01 14A7 7 0 0 0 10 3m5 12 6 6"],
 ["Patrocinado · Miga","Desayunos para oficinas","M3 5h18v14H3zM7 10h10m-10 4h6"],
 ["WhatsApp","¿Entregan en Palermo?","M5 18 3 22l6-2a9 9 0 1 0-4-2Z M8 10h8m-8 4h5"],
 ["Pedido confirmado","12 desayunos para mañana","M3 7h18v13H3zM8 7V5a4 4 0 0 1 8 0v2m-8 6 3 3 5-5"]
];
export function Story(){
 const [paused,pause]=useState(false);
 return <div className={c.movie} data-stop={paused}>
  <div aria-hidden="true">{frames.map(([label,text,path],i)=><div key={label} style={{animationDelay:i*3.5+"s"}}>
   <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>
   <span><small>{label}</small>{text}</span>
  </div>)}</div>
  <button type="button" onClick={()=>pause(!paused)} aria-label={paused?"Reanudar secuencia":"Pausar secuencia"}>
   <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d={paused?"M3 1 13 7 3 13Z":"M3 2h3v10H3zm5 0h3v10H8z"}/></svg>
  </button>
 </div>
}

const messages=[
 ["Quiero empezar a anunciarme","Quiero lanzar mi primera campaña. ¿Qué presupuesto me recomiendan para mi zona?"],
 ["Ya invierto y quiero mejorar","Ya tengo campañas activas. ¿Podemos revisar qué búsquedas me traen ventas y cuánto estoy pagando por cada una?"],
 ["Quiero saber si me conviene","Quiero evaluar si Google Ads me conviene. ¿Podemos estimar cuántas ventas necesito para cubrir la inversión?"]
];
export function ContactChoice(){
 const [choice,set]=useState(0);
 return <div className={c.contact}>
  <div role="group" aria-label="Tu situación">{messages.map(([label],i)=><button key={label} type="button" aria-pressed={choice===i} onClick={()=>set(i)}>{label}</button>)}</div>
  <a href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. "+messages[choice][1])}>Consultar por WhatsApp
   <svg aria-hidden="true" width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 17 17 3M4 3h13v13"/></svg>
  </a>
 </div>
}

export function BreakEven(){
 const [spend,setSpend]=useState("90000"),[margin,setMargin]=useState("60000");
 const valid=[margin,spend].every(v=>Number(v)>=.01 && Number(v)<=999999999 && Number(Number(v).toFixed(2))===Number(v));
 const count=valid?Math.ceil(Math.round(+spend*100)/Math.round(+margin*100)):0;
 const percent=valid?Math.min(100,Math.floor(100*Math.round(+margin*100)/Math.round(+spend*100))):0;
 const money=(n:number)=>"$"+n.toLocaleString("es-AR",{maximumFractionDigits:2});
 return <div className={c.easy}>
  <label>Publicidad mensual ($)<input type="number" min=".01" max="999999999" step=".01" inputMode="decimal" value={spend} onChange={e=>setSpend(e.target.value)}/></label>
  <label>Margen por venta ($)<input type="number" min=".01" max="999999999" step=".01" inputMode="decimal" value={margin} onChange={e=>setMargin(e.target.value)}/></label>
  <div role="status">{valid?<>
   <strong>{count.toLocaleString("es-AR")} {count===1?"venta":"ventas"}</strong> para cubrir la publicidad
   <div className={c.track} aria-hidden="true"><div style={{width:Math.min(100,+margin/+spend*100)+"%"}}/></div>
   <p>Una venta cubre {percent || "menos del 1"}% de la pauta. Con {count===1?"esa venta":count.toLocaleString("es-AR")+" ventas"} te quedan {money(Math.max(0,count*+margin- +spend))} antes de honorarios e impuestos.</p>
  </>:<p>Ingresá importes positivos de hasta $999.999.999 con un máximo de dos decimales.</p>}</div>
  <small>Ejemplo en pesos argentinos. Usá lo que te queda de cada venta después de cubrir el producto o servicio. El cálculo supone el mismo margen por pedido.</small>
 </div>
}
