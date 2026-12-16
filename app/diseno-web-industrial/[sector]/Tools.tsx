"use client";
import {useState,useEffect} from "react";
import {measure} from "../Journey";
import Review from "../Review";
import s from "./sector.module.css";

type Props={checks:[string,string][];slug:string;title:string};

function useActivity(slug:string){
  useEffect(()=>{
    const root=document.querySelector("main[data-sector]");
    if(!root || navigator.doNotTrack==="1")return;
    const seen=new Set<string>();
    function once(key:string){
      if(seen.has(key))return;
      seen.add(key);
      measure("sector_activity",{sector:slug,action:key});
    }
    function record(e:Event){
      if(!(e.target instanceof Element))return;
      if(e.target.closest("#demo :is(button,select,input,canvas)")) once("demo");
      if(e.target.closest("#caso :is(a,button)")) once("project");
      if(e.target.closest("#oportunidades input"))once("calculator");
    }
    const events=["click","input","pointerdown","keydown"];
    events.forEach(ev=>root.addEventListener(ev,record));
    return ()=>{events.forEach(ev=>root.removeEventListener(ev,record))};
  },[slug]);
}

const labels=["Visitas por mes","Consultas por mes","Venta promedio (ARS)","Cierre de ventas (%)","Consultas objetivo (% de visitas)"];
const money=new Intl.NumberFormat("es-AR",{maximumFractionDigits:0});
function Calculator(){
  const [values,setValues]=useState(["1000","20","250000","20","3"]);
  const [visits,leads,ticket,close,target]=values.map(Number);
  const valid=values.every((v,i)=>v!==""&&Number(v)>=0&&Number(v)<=(i>=3?100:1e12)&&(i>1||Number.isInteger(+v)))&&visits>0&&leads<=visits;
  const delta=visits*target/100-leads;
  return <details id="oportunidades" className={s.calc}>
    <summary>Calculá el valor de las consultas</summary>
    <p>Probá con tus datos de un mismo mes. ¿Qué pasaría si cambiara el porcentaje de visitas que te escribe?</p>
    <div className={s.numbers}>{values.map((v,i)=><label key={i}>{labels[i]}
      <input type="number" min={i===0?1:0} max={i>=3?100:1e12} step={i>1?"any":1} inputMode={i>1?"decimal":"numeric"} value={v} onChange={e=>setValues(values.map((x,n)=>n===i?e.target.value:x))}/>
    </label>)}</div>
    <output>{valid?<><span className={s.compare}>
      {[leads,visits*target/100].map((value,i)=><span key={i}>
        {i?"Objetivo":"Hoy"} · {value.toLocaleString("es-AR",{maximumFractionDigits:2})} consultas ({(100*value/visits).toLocaleString("es-AR",{maximumFractionDigits:2})} %)
        <i aria-hidden="true" style={{width:100*value/(Math.max(leads,visits*target/100)||1)+"%"}}/>
      </span>)}
    </span>
      <strong>{delta*close*ticket>0?"+":""}{money.format(delta*close*ticket/100)} ARS por mes</strong>
      Variación estimada de facturación bruta según tu tasa de cierre y tu venta promedio. Es un escenario hipotético.</>:"Revisá los cinco datos. Usá al menos una visita, hasta una consulta por visita y porcentajes de 0 a 100."}</output>
  </details>;
}

export default function Tools({slug,title,checks}:Props){
  useActivity(slug);
  return <section className={s.tools} aria-label="Oportunidades comerciales">
    <Review title={title} slug={slug} checks={checks}/>
    <div className={s.inner}><Calculator/></div>
  </section>;
}
