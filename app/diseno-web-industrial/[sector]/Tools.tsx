"use client";
import {useState,useEffect,useRef} from "react";
import {measure} from "../Journey";
import {WHATSAPP_NUMBER} from "../../../lib/whatsapp";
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
    const io=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        once("read_"+entry.target.id);
        io.unobserve(entry.target);
      }
    },{rootMargin:"0px 0px -20%"});
    root.querySelectorAll("section[id]").forEach(el=>io.observe(el));
    function record(e:Event){
      if(!(e.target instanceof Element))return;
      if(e.target.closest("#demo :is(button,select,input,canvas)")) once("demo");
      if(e.target.closest("#caso :is(a,button)")) once("project");
      if(e.target.closest("#oportunidades input"))once("calculator");
    }
    const events=["click","input","pointerdown","keydown"];
    events.forEach(ev=>root.addEventListener(ev,record));
    return ()=>{io.disconnect();events.forEach(ev=>root.removeEventListener(ev,record))};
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
    <output>{valid?<>Hoy consulta el {(100*leads/visits).toLocaleString("es-AR",{maximumFractionDigits:2})} % de tus visitas. Con el objetivo tendrías {+(visits*target/100).toFixed(2)} consultas al mes.
      <strong>{delta*close*ticket>0?"+":""}{money.format(delta*close*ticket/100)} ARS por mes</strong>
      Diferencia de facturación bruta estimada. Multiplicamos la variación de consultas por tu tasa de cierre y tu venta promedio. Es un escenario hipotético.</>:"Revisá los cinco datos. Usá al menos una visita, hasta una consulta por visita y porcentajes de 0 a 100."}</output>
  </details>;
}

export default function Tools({slug,title,checks}:Props){
  useActivity(slug);
  const [answers,setAnswers]=useState<string[]>([]);
  const [step,setStep]=useState(0);
  const heading=useRef<HTMLDivElement>(null);
  const done=step===checks.length;
  const next=checks.filter((_,i)=>answers[i]!=="Sí");
  const share=()=>{
    const message="Hola, Ideamos. Hice el diagnóstico de diseño web para "+title+".\n"+checks.map(([q],i)=>q+" "+answers[i]).join("\n")+"\n¿Qué cambiarían primero en mi web?";
    window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
    if(navigator.doNotTrack!=="1")measure("contact_intent",{placement:"autoevaluacion",sector:slug});
  };
  function download(){
    const text=["Ideamos · Revisión web para "+title,...checks.map(([q,a],i)=>q+" "+answers[i]+"\n"+(answers[i]==="Sí"?"Verificado":a))].join("\n\n");
    const link=document.createElement("a");
    link.href=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));
    link.download="revision-"+slug+".txt";
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  }
  function go(index:number){
    setStep(index);
    requestAnimationFrame(()=>{
      const el=heading.current;
      if(!el)return;
      el.focus({preventScroll:true});
      const bounds=el.getBoundingClientRect();
      if(bounds.top<80 || bounds.bottom>window.innerHeight-140)
        el.parentElement?.scrollIntoView({block:"start",behavior:"instant"});
    });
  }
  return <section className={s.tools} id="revision"><div className={s.split}>
    <div><p className={s.rubric}>Diagnóstico en cinco preguntas</p>
      <h2>¿Tu web está a la altura de tu empresa?</h2>
      <p>Probala como si fueras un cliente nuevo. Al final te sugerimos por dónde empezar. Las respuestas quedan en esta página hasta que elijas compartirlas.</p>
    </div>
    <div className={s.quiz}>
      <progress max={checks.length} value={step} aria-label="Preguntas respondidas"/>
      <div ref={heading} tabIndex={-1} aria-live="polite">
        {done?<><h3>{next.length?"Empezá por acá":"Ya cubrís los cinco puntos"}</h3>
          <p>{next[0]?.[1]??"Pedile a alguien ajeno a la empresa que haga una consulta desde su celular. Observá en qué paso duda y qué datos recibe ventas."}</p>
          {next.length>1&&<details><summary>Otras mejoras ({next.length-1})</summary><ul>{next.slice(1).map(([q,a])=><li key={q}>{a}</li>)}</ul></details>}
        </>:<><small>{step+1} de {checks.length}</small><h3>{checks[step][0]}</h3></>}
      </div>
      {done?<button className={s.cta} onClick={share}>Revisar respuestas en WhatsApp</button>:
        <div className={s.tabs}>{["Sí","No","No sé"].map(a=><button key={a} aria-pressed={answers[step]===a} onClick={()=>{
          setAnswers([...answers.slice(0,step),a]);go(step+1);
          if(step===checks.length-1&&navigator.doNotTrack!=="1")measure("audit_complete",{sector:slug});
        }}>{a}</button>)}</div>}
      {done&&<button className={s.clear} onClick={download}>Descargar revisión</button>}
      {step>0&&<button className={s.clear} onClick={()=>{if(done)setAnswers([]);go(done?0:step-1)}}>{done?"Volver a empezar":"Anterior"}</button>}
    </div>
  </div><div className={s.inner}><Calculator/></div></section>;
}
