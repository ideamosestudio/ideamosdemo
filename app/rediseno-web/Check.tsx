"use client";
import {useRef,useState,useLayoutEffect} from "react";
import {measure} from "../diseno-web-industrial/Journey";
import s from "./page.module.css";

import {useIntent} from "./Intent";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import ServiceIcon from "../../components/ServiceIcon";
import {profiles} from "./profiles";
const labels=["Sí","No","No sé"];
const paths=[
 "M4 12l5 5L20 6","M6 6l12 12M6 18 18 6","M7 8a5 5 0 1 1 8 4l-3 2v1m0 4v.2",
 "M14 5l-7 7 7 7","M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4",
 "m4 16 12-12 4 4-12 12H4zm9-9 4 4"
];
function Icon({id}:{id:number}){
 return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={paths[id]}/></svg>
}
const types=[
 ["home","Presento mi empresa"],
 ["shop","Cobro en la web"],
 ["layers","Cotizo por producto"],
 ["brief","Recibo consultas"]
] as const;
export default function Check({onResult}:{onResult:(text:string)=>void}){
 const {brief,draft,edit}=useIntent();
 const [profile,pick]=useState<typeof profiles[number]>();
 const items=profile?.items??[];
 const [answers,set]=useState<number[]>([]);
 const [pdf,setPdf]=useState("idle");
 async function save(){
  setPdf("loading");
  try{
   const {download}=await import("./report");
   if(profile)await download(profile,answers);
   setPdf("idle");measure("report_download",{steps:5});
  }catch{setPdf("error")}
 }
 const [n,go]=useState(0);
 const panel=useRef<HTMLDivElement>(null);
 const visited=useRef(false);
 const complete=answers.length===items.length && !!profile;
 useLayoutEffect(()=>{
   if(!visited.current || !panel.current)return;
   title.current?.focus({preventScroll:true});
   const rect=panel.current.getBoundingClientRect();
   if(rect.top<86 || rect.bottom>window.innerHeight-16){
     panel.current.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
   }
 },[n,profile]);
 const question=items[n];
 const missed=items.filter((_,i)=>answers[i]===1);
 const unsure=items.filter((_,i)=>answers[i]===2);
 const next=missed[0]??unsure[0];
 const title=useRef<HTMLHeadingElement>(null);
 function change(values:number[]){
   visited.current=true;
   go(values.length);
   set(values);
   if(profile&&values.length===items.length){
    const list=[1,2].flatMap(v=>items.flatMap(([key],i)=>values[i]===v?[key==="Google e IA"?key:key.toLowerCase()]:[]));
    onResult((draft.type<0?" Tengo una web de tipo "+profile.name+".":"")+(list.length?" En la autoevaluación marqué para revisar "+list.join(", ")+".":" Completé la autoevaluación y quiero revisar la calidad de las consultas."));
    if(!complete)measure("check_complete",{steps:items.length});
   }else onResult("");

 }
 if(!profile)return <div className={s.check} ref={panel} data-check="">
   <p className={s.label}>Elegí una opción</p>
   <h3 ref={title} tabIndex={-1}>¿Qué tipo de web tenés?</h3>
   <div className={s.kinds}>{profiles.map((item,i)=><button key={item.name} onClick={()=>{if(draft.type>=0 && (item.name==="Tienda online")!==(draft.type===1))edit({type:-1,pages:""});pick(item);change([]);measure("check_start",{profile:i})}}>
     <ServiceIcon name={types[i][0]} size={38}/>
     <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>
     <span>{item.name}</span><small>{types[i][1]}</small>
   </button>)}</div>
 </div>;
 return <div className={s.check} ref={panel} data-check="">
   <button className={s.kind} onClick={()=>{pick(undefined);change([]);setPdf("idle")}}><ServiceIcon name={types[profiles.indexOf(profile)][0]} size={30}/>{profile.name} <span>Cambiar</span></button>
   {question ? <>
     <div className={s.track} aria-hidden="true">{items.map(([name],i)=><i key={name} data-active={i<n} data-current={i===n}/>)}</div>
     <p className={s.label} id="check-step">{n+1} de {items.length} · {question[0]}</p>
     <h3 key={n} tabIndex={-1} ref={title} aria-describedby="check-step">{question[1]}</h3>
     <div className={s.options}>{labels.map((name,i)=><button key={name} type="button" aria-pressed={answers[n]===i} onClick={()=>{
       const updated=[...answers];
       updated[n]=i;
       change(updated);
     }}><Icon id={i}/>{name}</button>)}</div>
     {(complete||n>0)&&<button type="button" className={s.back} onClick={()=>go(complete?items.length:n-1)}><Icon id={3}/>{complete?"Volver al resultado":"Volver"}</button>}
   </> : <>
     <div className={s.priority}>
       <p className={s.label}>{missed.length?"Prioridad de mejora":unsure.length?"Para comprobar primero":"Tu plan de mejoras"}</p>
       <h3 key={n} tabIndex={-1} ref={title}>{next?next[0]:"La base está bien encaminada."}</h3>
       <p>{next?next[2]:"¿Qué conviene preservar? "+profile.goal}</p>
     </div>
     <div className={s.breakdown}>
       {["En orden","Para mejorar","Para comprobar"].map((text,i)=><div key={text}>
        <strong>{answers.filter(v=>v===i).length}</strong>{text}
       </div>)}
     </div>
     <details className={s.reviewAnswers} onToggle={event=>{
       const list=event.currentTarget;
       if(list.open && list.getBoundingClientRect().bottom>window.innerHeight-20){
         list.scrollIntoView({block:"nearest",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
       }
     }}>
       <summary>Revisar mis respuestas</summary>
       {items.map(([name,text],i)=><button type="button" key={name} onClick={()=>go(i)} aria-label={"Editar "+name+". "+text+" "+labels[answers[i]]}>
         {name}<span>{labels[answers[i]]}</span><Icon id={5}/>
       </button>)}
     </details>
     <div className={s.planActions}>
       <button type="button" className={s.download} disabled={pdf==="loading"} onClick={save}><Icon id={4}/>{pdf==="loading"?"Preparando informe…":"Descargar mi plan en PDF"}</button>
       <a href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Quiero cotizar el rediseño de mi web."+brief)} className={s.cta}>Pedir presupuesto por WhatsApp</a>
     </div>
     {pdf==="error"&&<p role="alert">No pudimos preparar el PDF. Volvé a intentar con conexión.</p>}
     <button type="button" className={s.back} onClick={()=>{change([]);setPdf("idle")}}>Volver a empezar</button>
   </>}
 </div>
}
