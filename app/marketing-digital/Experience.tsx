"use client";
import {useEffect,useState,useRef,type ReactNode} from "react";
import ContactLeadForm from "../../components/ContactLeadForm";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {signal} from "../../lib/measurement";
import a from "../[servicio]/ads.module.css";
import c from "../[servicio]/campaign.module.css";
import x from "../posicionamiento-web/overview.module.css";
import m from "./marketing.module.css";

const media=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/floreria/";
const scenes=[
 ["Instagram","Ramos de temporada","ramo","Descubrir","Una foto le da una idea","Sofía ve un ramo que le gustaría regalar. Guarda la publicación para el cumpleaños de su mamá.","Mostramos el producto en uso y contamos cuánto cuesta y cómo encargarlo."],
 ["Google","Flores a domicilio en Palermo","local","Buscar","Llega el día del regalo","Sofía busca una florería que entregue hoy en Palermo. Reconoce el local que vio en Instagram.","Trabajamos el SEO local y los anuncios para búsquedas concretas, en las zonas donde hacés entregas."],
 ["WhatsApp","¿Me lo entregan hoy?","entrega","Consultar","Del mensaje al pedido","En la web, Sofía confirma el precio y el horario. Manda un mensaje, coordina la entrega y paga.","Medimos el contacto y revisamos con vos si se concretó la venta. Un clic en WhatsApp por sí solo no alcanza."]
];
export function Showcase(){
 const [i,set]=useState(0),[paused,pause]=useState(true);
 useEffect(()=>{
  const mq=matchMedia("(prefers-reduced-motion: reduce)");
  const update=()=>pause(mq.matches);
  update();mq.addEventListener("change",update);
  return ()=>mq.removeEventListener("change",update)
 },[]);
 useEffect(()=>{
  if(paused)return;
  const id=setInterval(()=>{if(!document.hidden&&scrollY<innerHeight)set(n=>(n+1)%3)},4800);
  return ()=>clearInterval(id)
 },[paused]);
 return <div className={a.window+" "+x.window}>
  <div className={x.dock}>
   <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
    {i===0?<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.2"/></>:i===1?<><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></>:<path d="M4 17A9 9 0 1 1 9 21L3 22Z M8 10h8m-8 4h5"/>}
   </svg>
   <div key={i}><small>{scenes[i][0]} · Ejemplo</small>{scenes[i][1]}</div>
   <button aria-label={paused?"Reproducir ejemplos":"Pausar ejemplos"} onClick={()=>pause(!paused)}><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={paused?"M4 2v12l10-6Z":"M3 2h4v12H3zM9 2h4v12H9z"}/></svg></button>
  </div>
 </div>
}
function Journey(){
 const [i,set]=useState(0);
 const [channel,phrase,image,,heading,story,action]=scenes[i];
 return <section className={x.paths} id="ejemplo"><div className={x.wrap+" "+x.split}>
  <div><span className={a.tag}>Ejemplo interactivo · Una florería</span>
   <h2>¿Cómo se vende un ramo por internet?</h2>
   <p>Seguí los pasos de Sofía y descubrí qué aporta cada canal.</p>
   <div className={m.tabs} role="group" aria-label="Etapas del pedido">{scenes.map((item,j)=><button key={item[0]} aria-pressed={j===i} onClick={()=>{set(j);signal("marketing_ejemplo",{etapa:item[3]})}}>{item[3]}</button>)}</div>
   <div aria-live="polite"><h3>{heading}</h3><p>{story}</p></div>
  </div>
  <div className={m.preview}>
   <div key={image} className={m.picture}><img src={media+image+"-mini.webp"} width="608" height="411" alt="" loading="lazy"/>
    <div data-step={i}><small>{channel}</small><strong>{phrase}</strong></div>
   </div>
   <div className={m.caption}><span className={a.tag}>Qué hacemos en Ideamos</span><p>{action}</p></div>
  </div>
 </div></section>
}
const fmt=new Intl.NumberFormat("es-AR");
const goals=[
 ["Quiero delegar el marketing","Coordinamos estrategia, contenidos, diseño y seguimiento con un solo equipo."],
 ["Necesito ordenar mi estrategia","Revisamos tu web y tus canales para detectar dónde se pierden oportunidades."],
 ["Quiero más consultas y ventas","Revisamos tus campañas, la oferta y el camino que recorre el cliente para comprar."],
 ["Quiero aparecer en Google","Analizamos qué busca tu cliente y si te conviene empezar con SEO, Google Ads o ambos."],
 ["Quiero mejorar mis redes","Revisamos tus publicaciones y definimos qué contenido y campañas probar en Meta."]
];
export function Campaign({children,questions}:{children:ReactNode;questions:ReactNode}){
 const [cost,spend]=useState("100000"),[margin,earn]=useState("20000"),[include,toggle]=useState(false);
 const [goal,choose]=useState(""),[offer,describe]=useState("");
 useEffect(()=>{
  const link=document.querySelector("[data-redes]");
  const selectSocial=()=>choose(goals[4][0]);
  link?.addEventListener("click",selectSocial);
  return ()=>link?.removeEventListener("click",selectSocial)
 },[]);
 const dialog=useRef<HTMLDialogElement>(null);
 const amount=Number(cost),unit=Number(margin),sales=Math.ceil(amount/unit);
 const valid=amount>0&&unit>0;
 const estimate=valid?"Inversión mensual de $"+fmt.format(amount)+" y margen por venta de $"+fmt.format(unit)+".":"";
 const message=["Hola, Ideamos. Quisiera coordinar una asesoría sin cargo de marketing digital.",goal,offer.trim(),include&&estimate].filter(Boolean).join("\n");
 return <>
  <Journey/>
  {children}
  <section className={m.calc} id="inversion"><div className={x.wrap+" "+x.split}>
   <div><span className={a.tag}>Calculadora · Ejemplo en pesos argentinos</span>
    <h2>¿Cuántas ventas cubren tu inversión?</h2>
    <p>Sumá publicidad y honorarios. Para calcular el margen de cada venta, restale al precio lo que te cuesta entregar el producto o prestar el servicio.</p>
    {([["Inversión mensual",cost,spend],["Margen por venta",margin,earn]] as const).map(([label,value,update])=>
     <label key={label}>{label}<span>$<input inputMode="numeric" maxLength={15} value={value?fmt.format(Number(value)):""} onChange={e=>update(e.target.value.split(",")[0].replace(/\D/g,"").slice(0,11))}/></span></label>)}
    <button className={x.link} onClick={()=>{spend("100000");earn("20000");toggle(false)}}>Restablecer ejemplo</button>
   </div>
   <div className={m.result}>
    <span className={a.tag}>Para cubrir el costo mensual</span>
    <div aria-live="polite">{valid?<><strong key={sales}>{fmt.format(sales)} {sales===1?"venta":"ventas"}</strong>
     <p>{fmt.format(sales)} × ${fmt.format(unit)} de margen = ${fmt.format(sales*unit)}.</p>
     <p>Con una venta más te quedarían ${fmt.format((sales+1)*unit-amount)} después de descontar marketing, antes de gastos fijos e impuestos.</p></>:<p>Ingresá dos importes mayores que cero.</p>}</div>
    <label><input type="checkbox" disabled={!valid} checked={include&&valid} onChange={e=>toggle(e.target.checked)}/>Incluir los importes en mi consulta</label>
    <a className={x.cta+" site-cta"} href="#contacto-servicio">Revisar mi inversión</a>
   </div>
  </div></section>
  {questions}
  <section className={x.end} id="contacto-servicio">
   <img className={x.backdrop} src={media+"entrega.webp"} width="1254" height="411" loading="lazy" alt="La florista entrega el ramo a un cliente"/>
   <div className={x.wrap+" "+x.split}>
    <div className={x.invite}><h2>Hablemos de tu negocio. <em>Armemos tu plan.</em></h2>
     <p>Más de 10 años de experiencia. En una asesoría sin cargo definimos los primeros pasos. En menos de 48 horas te preparamos una propuesta a medida.</p></div>
    <div id="propuesta" className={c.contact+" "+x.form}>
     <label>¿Qué necesitás?<select value={goal} onChange={e=>choose(e.target.value)}><option value="">Quiero asesoramiento</option>{goals.map(([name])=><option key={name}>{name}</option>)}</select></label>
     {goal&&<p aria-live="polite">{goals.find(([name])=>name===goal)?.[1]}</p>}
     <label>Qué vendés y dónde <small>(opcional)</small><input value={offer} maxLength={220} onChange={e=>describe(e.target.value)} placeholder="Ej. Ramos de flores en Palermo"/></label>
     {include&&valid&&<p>{estimate} <button className={x.link} onClick={()=>toggle(false)}>Quitar</button></p>}
     <div className={c.channels}><a className={x.cta+" site-cta"} onClick={()=>signal("marketing_whatsapp_clic",{ubicacion:"propuesta"})} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Consultar por WhatsApp</a>
      <button className={c.emailLink+" site-cta site-cta-outline"} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>Consultar por email</button></div>
     <dialog className={c.emailBox} ref={dialog} aria-labelledby="email-title" data-lenis-prevent="">
      <button className={c.closeEmail} aria-label="Cerrar" onClick={()=>dialog.current?.close()}>×</button>
      <h3 id="email-title">Consultar por email</h3><p>{message}</p><ContactLeadForm service="marketing-digital" context={message}/>
     </dialog>
    </div>
   </div>
  </section>
 </>
}
