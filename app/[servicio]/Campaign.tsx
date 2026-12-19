"use client";
import ContactLeadForm from "../../components/ContactLeadForm";
import {useRef,useState} from "react";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {useCampaign} from "./CampaignScope";

import c from "./campaign.module.css";

const frames=[
 ["Búsqueda de ejemplo","Desayunos en Palermo","M10 3a7 7 0 1 0 .01 14A7 7 0 0 0 10 3m5 12 6 6"],
 ["Anuncio de ejemplo","Desayunos a domicilio","M3 5h18v14H3zM7 10h10m-10 4h6"],
 ["WhatsApp","¿Entregan en Palermo?","M5 18 3 22l6-2a9 9 0 1 0-4-2Z M8 10h8m-8 4h5"],
 ["Pedido confirmado","20 desayunos para mañana","M3 7h18v13H3zM8 7V5a4 4 0 0 1 8 0v2m-8 6 3 3 5-5"]
];
export function Story(){
 const [paused,pause]=useState(false);
 return <div className={c.movie} data-stop={paused}>
  <div aria-hidden="true">{frames.map(([label,text,path],i)=><div key={label} style={{animationDelay:i*3.5+"s"}}>
   <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>
   <span><small>{label}</small>{text}</span>
  </div>)}</div>
  <button type="button" onClick={()=>pause(!paused)} aria-label={paused?"Reanudar secuencia":"Pausar secuencia"}>
   <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d={paused?"M2 1 12 7 2 13Z":"M3 2h3v10H3zm5 0h3v10H8z"}/></svg>
  </button>
 </div>
}

const messages=[
 ["Quiero empezar a anunciarme","Quiero lanzar mi primera campaña. ¿Qué presupuesto me recomiendan para mi zona?"],
 ["Ya invierto y quiero mejorar","Ya tengo campañas activas. ¿Podemos revisar qué búsquedas me traen ventas y cuánto estoy pagando por cada una?"],
 ["Quiero saber si me conviene","Quiero evaluar si Google Ads me conviene. ¿Podemos estimar cuántas ventas necesito para cubrir la inversión?"]
];
export function ContactChoice(){
 const {choice,setChoice:set,note,business}=useCampaign()!;
 const email=useRef<HTMLDialogElement>(null);
 const message="Hola, Ideamos. "+messages[choice][1]+note;
 return <div className={c.contact} id="propuesta">
  <h3>¿En qué punto estás?</h3>
  {business&&<p className={c.business}>{business}</p>}
  <div role="group" aria-label="Tu situación">{messages.map(([label],i)=>
   <button key={label} type="button" aria-pressed={choice===i} onClick={()=>set(i)}>
    <svg aria-hidden="true" className={c.tick} width="25" height="25" viewBox="0 0 24 24" fill="none">
      <path d="m6 12 4 4 8-9" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>{label}
   </button>)}</div>
  <div className={c.channels} id="revisar-consulta">
  <a className="orange-cta" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)} aria-label="Quiero una propuesta por WhatsApp">Quiero una propuesta
   <svg aria-hidden="true" width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 17 17 3M4 3h13v13"/></svg>
  </a>
  <button type="button" className={c.emailLink} aria-haspopup="dialog" onClick={()=>email.current?.showModal()}>Consultar por email</button>
  </div>
  <dialog ref={email} className={c.emailBox} data-lenis-prevent="" aria-labelledby="email-title">
   <button type="button" aria-label="Cerrar" className={c.closeEmail} onClick={()=>email.current?.close()}>×</button>
   <h3 id="email-title">Consultar por email</h3>
   <p>{messages[choice][0]}{note}</p>
   <ContactLeadForm service="ads" context={message}/>
  </dialog>
 </div>
}
