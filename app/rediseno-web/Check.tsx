"use client";
import {useRef,useState} from "react";
import {measure} from "../diseno-web-industrial/Journey";
import s from "./page.module.css";

import {useIntent} from "./Intent";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import ServiceIcon from "../../components/ServiceIcon";
import {profiles} from "./profiles";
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
 const n=answers.length;
 const question=items[n];
 const missed=items.filter((_,i)=>answers[i]===1);
 const unsure=items.filter((_,i)=>answers[i]===2);
 const next=missed[0]??unsure[0];
 const title=useRef<HTMLHeadingElement>(null);
 function change(values:number[]){
   set(values);
   if(profile&&values.length===items.length){
    const list=[1,2].flatMap(v=>items.flatMap(([key],i)=>values[i]===v?[key==="Google e IA"?key:key.toLowerCase()]:[]));
    onResult((draft.type<0?" Tengo una web de tipo "+profile.name+".":"")+(list.length?" En la autoevaluación marqué para revisar "+list.join(", ")+".":" Completé la autoevaluación y quiero revisar la calidad de las consultas."));
    measure("check_complete",{steps:items.length});
   }else onResult("");
   requestAnimationFrame(()=>title.current?.focus({preventScroll:true}));
 }
 if(!profile)return <div className={s.check} data-check="">
   <p className={s.label}>Elegí una opción</p>
   <h3 ref={title} tabIndex={-1}>¿Qué tipo de web tenés?</h3>
   <div className={s.kinds}>{profiles.map((item,i)=><button key={item.name} onClick={()=>{if(draft.type>=0 && (item.name==="Tienda online")!==(draft.type===1))edit({type:-1,pages:""});pick(item);change([]);measure("check_start",{profile:i})}}>
     <ServiceIcon name={types[i][0]} size={38}/>
     <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>
     <span>{item.name}</span><small>{types[i][1]}</small>
   </button>)}</div>
 </div>;
 return <div className={s.check} data-check="">
   <button className={s.kind} onClick={()=>{pick(undefined);change([]);setPdf("idle")}}><ServiceIcon name={types[profiles.indexOf(profile)][0]} size={30}/>{profile.name} <span>Cambiar</span></button>
   <div className={s.track} aria-hidden="true">{items.map(([name],i)=><i key={name} data-active={i<=n}/>)}</div>
   <p className={s.label}>{question?(n+1)+" de 5 · "+question[0]:"Tu plan de mejoras"}</p>
   <h3 key={n} tabIndex={-1} ref={title}>{question?question[1]:next?"Empezá por "+(next[0]==="Google e IA"?next[0]:next[0].toLowerCase())+".":"La base está bien encaminada."}</h3>
   {question?<div className={s.options}>{["Sí","No","No sé"].map((name,i)=><button key={name} type="button" onClick={()=>change([...answers,i])}>{name}</button>)}</div>:
   <><div className={s.planResult}><p>{next?next[2]:"¿Qué conviene preservar? "+profile.goal}</p>
   {missed.length>0&&<p><b>Para mejorar</b>{missed.map(x=>x[0]).join(", ")}</p>}
   {unsure.length>0&&<p><b>Para comprobar</b>{unsure.map(x=>x[0]).join(", ")}</p>}
   </div>
   <button type="button" className={s.download} disabled={pdf==="loading"} onClick={save}>{pdf==="loading"?"Preparando informe…":"Descargar mi plan en PDF"}</button>
   {pdf==="error"&&<p role="alert">No pudimos preparar el PDF. Volvé a intentar con conexión.</p>}
   <a href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Quiero cotizar el rediseño de mi web."+brief)} className={s.cta}>Pedir presupuesto por WhatsApp</a></>}
   {n>0&&<button type="button" className={s.back} onClick={()=>change(question?answers.slice(0,-1):[])}>{question?"Volver":"Volver a empezar"}</button>}
 </div>
}
