"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import ContactLeadForm from "../../components/ContactLeadForm";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {ads,seo,media} from "./paths";
import a from "../[servicio]/ads.module.css";
import c from "../[servicio]/campaign.module.css";
import x from "./overview.module.css";

function Lens(){
 return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg>
}
const examples=[["Google Ads","Desayunos a domicilio"],["Resultado orgánico","Arreglo de bicicletas"],["Google Maps","Panadería cerca de mí"]];
export function Street(){
 const [frame,next]=useState(0),[paused,pause]=useState(true);
 useEffect(()=>{
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  function update(){pause(preference.matches)}
  update();preference.addEventListener("change",update);
  return ()=>preference.removeEventListener("change",update)
 },[]);
 useEffect(()=>{
  if(paused)return;
  const id=setInterval(()=>{if(!document.hidden&&window.scrollY<innerHeight)next(n=>(n+1)%examples.length)},4500);
  return ()=>clearInterval(id);
 },[paused]);
 return <div className={a.window+" "+x.window}>
  <div className={x.dock}><Lens/><div key={frame}><small>{examples[frame][0]} · Ejemplo</small>{examples[frame][1]}</div>
   <button aria-label={paused?"Reproducir ejemplos":"Pausar ejemplos"} onClick={()=>pause(!paused)}>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={paused?"M4 2v12l10-6Z":"M3 2h4v12H3zM9 2h4v12H9z"}/></svg>
   </button>
  </div>
 </div>
}
const results=[
 ["Patrocinado · Google Ads","Desayunos en Palermo | Pan del Sol","Pedí hoy. Envíos a domicilio desde las 8.","La panadería eligió anunciarse para esta búsqueda. En este ejemplo paga cuando alguien hace clic."],
 ["Orgánico · SEO","Panadería La Espiga en Palermo","Pan de masa madre, medialunas y café. Mirá el menú.","Google considera que la página responde a la búsqueda. La panadería no le paga a Google por ese clic."]
];
export function Search(){
 const [chosen,pick]=useState(0);
 return <div className={x.browser}>
  <div><Lens/>Panadería artesanal en Palermo</div>
  {results.map(([label,title,body],i)=><button key={title} aria-pressed={chosen===i} onClick={()=>pick(i)}>
   <small>{label}</small><strong>{title}</strong>{body}
  </button>)}
  <aside aria-live="polite"><div key={chosen}>{results[chosen][3]}</div></aside>
 </div>
}
const questions=[
 ["¿Cuándo necesitás clientes?",["Lo antes posible","Puedo esperar unos meses","Ahora y a largo plazo"]],
 ["¿Cómo te va en Google?",["Todavía no aparezco","Aparezco, pero recibo pocas consultas","Ya tengo visitas y quiero vender más"]],
 ["¿En qué preferís invertir?",["En anuncios","En mejorar mi web","En las dos cosas","Necesito asesoramiento"]]
] as const;
const advice=[
 ["Google Ads","Podés probar anuncios en tu zona y medir cuánto cuesta cada consulta.",ads],
 ["Posicionamiento SEO","Trabajá las páginas de tus servicios para que respondan a las búsquedas de tus clientes.",seo],
 ["SEO y Google Ads","Usá anuncios para captar consultas mientras mejorás las páginas que pueden atraer visitas a largo plazo.","#servicios"],
 ["Asesoramiento personalizado","Antes de elegir, revisemos juntos tus plazos, tu web y el presupuesto disponible.","#contacto-servicio"]
];
function recommend([time,presence,budget]:number[]){
 if(budget===3 || (time===0 && budget===1))return 3;
 if(budget===2)return 2;
 if(budget===1)return 1;
 if(presence===2 && time===1)return 3;
 return 0;
}
const tips=["Primero identifiquemos qué buscan tus clientes.","Revisemos si queda claro qué ofrecés y cómo contactarte.","Antes de sumar visitas, veamos en qué paso se pierden ventas."];
export function Advisor({children}:{children:ReactNode}){
 const [answers,set]=useState<number[]>([]);
 const [web,site]=useState(""),[offer,describe]=useState(""),[note,edit]=useState("");
 const dialog=useRef<HTMLDialogElement>(null),heading=useRef<HTMLHeadingElement>(null);
 const step=answers.length;
 const result=advice[recommend(answers)];
 function update(values:number[]){
  set(values);
  edit(values.length===3?[...values.map((v,i)=>["Plazo","Situación","Inversión"][i]+": "+questions[i][1][v]),"Sugerencia: "+advice[recommend(values)][0]].join("\n"):"");
  heading.current?.focus({preventScroll:true});
 }
 const message=["Hola, Ideamos. Quisiera asesoramiento sobre posicionamiento web.",web.trim()&&"Mi web es "+web.trim(),offer.trim(),note.trim()].filter(Boolean).join("\n");
 return <>
  <section id="orientacion" className={x.quiz}>
   <div className={x.wrap+" "+x.split}>
    <div><span className={a.tag}>Recomendación en 3 pasos</span><h2>¿Qué le conviene a tu negocio?</h2><p>Contanos tu situación y te sugerimos por dónde empezar.</p></div>
    <div className={x.box}>
     <div><small>{step===3?"Nuestra sugerencia":"Pregunta "+(step+1)+" de 3"}</small>
      {step>0&&<button className={x.link} onClick={()=>update(step===3?[]:answers.slice(0,-1))}>{step===3?"Empezar de nuevo":"Volver"}</button>}
     </div>
     <h3 ref={heading} tabIndex={-1} aria-live="polite">{step===3?result[0]:questions[step][0]}</h3>
     {step<3?questions[step][1].map((answer,i)=><button className={x.option} key={answer} onClick={()=>update([...answers,i])}>{answer}</button>):
      <div className={x.result}>
       <p>{tips[answers[1]]} {result[1]}</p>
       {result[2]!=="#contacto-servicio"&&<a className={x.link} href={result[2]}>{result[2]==="#servicios"?"Ver ambos servicios":"Ver el servicio"}</a>}
       <a className={x.cta} href="#contacto-servicio">Consultar por WhatsApp o email</a>
      </div>}
    </div>
   </div>
  </section>
  {children}
  <section id="contacto-servicio" className={x.end}>
   <div className={x.wrap+" "+x.split}>
    <div className={x.invite}>
     <img src={media+"posicionamiento/puerta1774.webp"} srcSet={media+"posicionamiento/puerta900.webp 900w, "+media+"posicionamiento/puerta1774.webp 1774w"} sizes="(max-width:760px) 100vw, 60vw" alt="Un ciclista recibe pan en la puerta de la panadería" width="1774" height="887" loading="lazy"/>
     <h2>Tus próximos clientes <em>ya están buscando.</em></h2>
     <p>Contanos qué ofrecés y dónde. Te ayudamos a elegir cómo empezar.</p>
    </div>
    <div className={c.contact+" "+x.form} id="propuesta">
     <label>Tu web <small>(opcional)</small><input value={web} onChange={e=>site(e.target.value)} maxLength={160} inputMode="url" autoCapitalize="none" placeholder="www.tunegocio.com.ar"/></label>
     <label>Qué ofrecés y dónde <small>(opcional)</small><input value={offer} onChange={e=>describe(e.target.value)} maxLength={220} placeholder="Ej. Desayunos en Palermo"/></label>
     {step===3&&<label>Tu recomendación <small>(podés editarla)</small><textarea value={note} onChange={e=>edit(e.target.value)} maxLength={500} rows={4}/></label>}
     <div className={c.channels}><a className={x.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Consultar por WhatsApp</a>
      <button className={c.emailLink} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>Consultar por email</button>
     </div>
     <dialog className={c.emailBox} ref={dialog} aria-labelledby="email-title" data-lenis-prevent="">
      <button className={c.closeEmail} aria-label="Cerrar" onClick={()=>dialog.current?.close()}>×</button>
      <h3 id="email-title">Consultar por email</h3><p>{message}</p>
      <ContactLeadForm service="posicionamiento-web" context={message}/>
     </dialog>
    </div>
   </div>
  </section>
 </>
}
