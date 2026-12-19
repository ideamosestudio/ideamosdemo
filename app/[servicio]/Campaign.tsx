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

const numberAR=new Intl.NumberFormat("es-AR",{maximumFractionDigits:2});
const pesos=(cents:number)=>"$"+numberAR.format(cents/100);

function Amount({label,value,onChange}:{label:string;value:string;onChange:(v:string)=>void}){
 const [editing,edit]=useState(false);
 return <label>{label}
  <span><b aria-hidden="true">$</b>
   <input type="text" inputMode="decimal" autoComplete="off"
    value={editing||!value?value:numberAR.format(Number(value.replace(",",".")))}
    onFocus={e=>e.currentTarget.select()} onBlur={()=>edit(false)}
    onChange={e=>{
     const next=e.target.value.replace(/[$\s]/g,"").replace(/\.(?=\d{3}(?:\.|,|$))/g,"");
     if(/^(?:\d{1,9}(?:[.,]\d{0,2})?)?$/.test(next)){edit(true);onChange(next);}
    }}/>
  </span>
 </label>
}
export function BreakEven(){
 const [spend,setSpend]=useState("90000"),[margin,setMargin]=useState("60000");
 const budget=Math.round(Number(spend.replace(",","."))*100);
 const unit=Math.round(Number(margin.replace(",","."))*100);
 const valid=budget>0&&unit>0;
 const count=valid?Math.ceil(budget/unit):0;
 const total=count*unit;
 const sales=numberAR.format(count)+(count===1?" venta":" ventas");
 return <>
  <div className={c.inputs}>
   <Amount label="Publicidad mensual" value={spend} onChange={setSpend}/>
   <Amount label="Margen por venta" value={margin} onChange={setMargin}/>
   <small>El margen es lo que te queda por venta después de pagar el producto o prestar el servicio.</small>
  </div>
  <div className={c.receipt} role="status" aria-atomic="true">
   <div className={c.sheet}>
    <div className={c.kicker}>Tu punto de equilibrio</div>
    {valid?<>
     <strong>{sales}</strong>
     <div>para cubrir la publicidad del mes</div>
     <div className={c.track} aria-hidden="true"><div style={{width:budget/total*100+"%"}}/></div>
     <dl>
      <div><dt>{numberAR.format(count)} × {pesos(unit)} de margen</dt><dd>{pesos(total)}</dd></div>
      <div><dt>Publicidad</dt><dd>− {pesos(budget)}</dd></div>
      <div><dt>Te quedan</dt><dd>{pesos(total-budget)}</dd></div>
     </dl>
     <small>Antes de honorarios e impuestos. Se supone el mismo margen en cada venta.</small>
    </>:<div>Ingresá un presupuesto y un margen mayores que cero.</div>}
   </div>
  </div>
 </>
}
