"use client";
import {useState} from "react";
import s from "./comparison.module.css";

export default function Opportunity(){
 const [views,setViews]=useState("5000");
 const [current,setCurrent]=useState("2");
 const [goal,setGoal]=useState("4");
 const valid=views!==""&&Number.isInteger(+views)&&+views>0&&+views<=1e9&&[current,goal].every(v=>v!==""&&+v>=0&&+v<=100);
 const clicks=(rate:string)=>Math.round(+views*+rate/100);
 const diff=clicks(goal)-clicks(current);
 return <details className={s.forecast}>
  <summary>¿Cuántos clics podrías sumar?</summary>
  <p>Buscá una consulta en Search Console y elegí los últimos 28 días. Usá sus impresiones y el porcentaje de clics (CTR) para probar otro escenario.</p>
  <label>Impresiones<input type="number" min="1" max="1000000000" value={views} onChange={e=>setViews(e.target.value)}/></label>
  {([["CTR actual (%)",current,setCurrent],["CTR objetivo (%)",goal,setGoal]] as const).map(([label,v,set])=>
   <label key={label}>{label}<input type="number" min="0" max="100" step="any" value={v} onChange={e=>set(e.target.value)}/></label>)}
  <div role="status">
   {valid?<>{[current,goal].map((v,i)=><div key={i}>{i?"Objetivo":"Actual"} · {clicks(v).toLocaleString("es-AR")} clics
    <span style={{width:(100*+v/Math.max(+current,+goal,0.01))+"%"}}/></div>)}
    <strong>{Math.abs(diff).toLocaleString("es-AR")} clics {diff<0?"menos":"más"}</strong>
    <p>Simulación con las mismas impresiones. Para evaluar el cambio, compará también cuántas consultas recibiste.</p></>:"Ingresá impresiones enteras positivas y porcentajes entre 0 y 100."}
  </div>
 </details>
}
