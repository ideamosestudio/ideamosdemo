"use client";
import {createContext,useContext,type ReactNode,useEffect,useLayoutEffect,useRef,useState} from "react";
import {useBusiness,measure} from "./Journey";
import LandingSignals from "../../components/LandingSignals";
import ContactLeadForm from "../../components/ContactLeadForm";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import c from "../[servicio]/campaign.module.css";
import a from "../[servicio]/ads.module.css";
import x from "./organic.module.css";
import {Ride} from "./Ride";
import {Preview} from "./Examples";
import {Photo,Icon} from "./Art";

export function Reveal(){
 useEffect(()=>{
  if(!window.IntersectionObserver||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const observer=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){
    e.target.setAttribute("data-lit","");
    observer.unobserve(e.target);
   }
  },{rootMargin:"0px 0px -5%"});
  document.querySelectorAll("main[data-service=seo] [data-illuminate]").forEach(el=>observer.observe(el));
  return ()=>observer.disconnect();
 },[]);
 return null
}
const frames=[
 ["Búsqueda de ejemplo","Taller en Caballito","M10 3a7 7 0 1 0 .01 14A7 7 0 0 0 10 3m5 12 6 6"],
 ["Resultado sin publicidad","Arreglo de frenos","M3 5h18v14H3zM7 10h10m-10 4h6"],
 ["WhatsApp","¿Atienden hoy?","M5 18 3 22l6-2a9 9 0 1 0-4-2Z M8 10h8m-8 4h5"],
 ["Turno confirmado","Hoy a las 17","M3 7h18v13H3zM8 7V5a4 4 0 0 1 8 0v2m-8 6 3 3 5-5"]
];
export function Story(){
 const [paused,pause]=useState(false);
 return <div className={c.movie} data-stop={paused}>
  <i aria-hidden="true" className={x.timeline}/>
  <div aria-hidden="true">{frames.map(([label,text,path],i)=><div key={label} style={{animationDelay:i*3.5+"s"}}>
   <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>
   <span><small>{label}</small>{text}</span>
  </div>)}</div>
  <button type="button" onClick={()=>pause(!paused)} aria-label={paused?"Reanudar secuencia":"Pausar secuencia"}>
   <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d={paused?"M2 1 12 7 2 13Z":"M3 2h3v10H3zm5 0h3v10H8z"}/></svg>
  </button>
 </div>
}

const edits=[
 ["Servicio","Reparación de frenos","Julia sabe que arreglan sus frenos."],
 ["Ubicación","Caballito","Julia sabe que el taller le queda cerca."],
 ["Turnos","Por WhatsApp","Julia ya sabe cómo pedir turno."]
];
const workshopIcons=[
 "M21 6.6a6 6 0 0 1-7.8 7.6l-6.7 6.7a2.4 2.4 0 0 1-3.4-3.4l6.7-6.7A6 6 0 0 1 17.4 3l-4 4 3.6 3.6z",
 "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
 "M7 2v4m10-4v4M3 9h18M6 4h12q3 0 3 3v11q0 3-3 3H6q-3 0-3-3V7q0-3 3-3ZM8 15l2.5 2.5L16 12"
];
function WorkshopIcon({path}:{path:string}){
 return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>
}
export function Workshop(){
 const [paused,pause]=useState(false);
 const [on,update]=useState([false,false,false]);
 const [last,mark]=useState(0);
 const n=on.filter(Boolean).length;
 const [service,local,booking]=on;
 return <section id="ejemplo" data-demo="seo" aria-labelledby="titulo-taller" className={x.town}>
  <div className={x.journey} id="recorrido">
   <div className={x.route}>
    <h2 id="titulo-taller">¿Cómo llega un cliente desde Google?</h2>
    <p>Julia necesita arreglar los frenos de su bici en Caballito. Ayudala a encontrar el taller.</p>
    <div id="simulacion" data-focus="" className={x.street} data-paused={paused} data-count={n}>
     <Photo name="barrio" alt="Julia en bici camino al taller de la vidriera naranja"/>
     <Ride step={n}/>
    </div>
    <div className={x.status}><b>{n} de 3 mejoras</b>
     <span aria-hidden="true">{edits.map(([name],i)=><i key={name} data-lit-step={i<n}/>)}</span>
     <button className={x.walkPause} aria-label={paused?"Reanudar peatones":"Pausar peatones"} onClick={()=>pause(!paused)}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d={paused?"M4 2 14 8 4 14Z":"M4 2h3v12H4zm5 0h3v12H9z"}/></svg></button><button className={a.secondaryLink} onClick={()=>update([false,false,false])}>Reiniciar</button>
    </div>
   </div>
   <div className={x.workbench}>
    <h3>Mejorá la página del taller</h3>
    <div className={x.choices}>
     {edits.map(([name,detail],i)=><button key={name} aria-pressed={on[i]} aria-controls="resultado-taller"
       onClick={()=>{if(n===2&&!on[i])measure("taller_completo","julia");mark(i);update(on.map((v,k)=>k===i?!v:v))}}>
       <WorkshopIcon path={workshopIcons[i]}/><b>{name}</b><span>{detail}</span>
       <i aria-hidden="true"><WorkshopIcon path={on[i]?"M5 12.5 10 17 19 7":"M5 12h14M12 5v14"}/></i>
     </button>)}
    </div>
    <div className={x.listing} id="resultado-taller" role="status" aria-atomic="true" data-done={n===3}>
     <small><WorkshopIcon path="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6"/>Ejemplo en Google · Taller Rueda</small>
     <div key={on.join("-")}>
      <strong>{service?"Frenos de bici":n?"Taller de bicicletas":"Inicio | Taller Rueda"}{local?" en Caballito":""}</strong>
      {service?"Ajustamos frenos.":n?"Arreglamos bicicletas.":"Bienvenidos a nuestra web. Conocé nuestros servicios."} {local&&"Cerca del Parque Rivadavia."} {booking&&"Pedí turno por WhatsApp."}
     </div>
     <span className={x.feedback}>
      <WorkshopIcon path={n===3?"M5 12.5 10 17 19 7":n&&on[last]?workshopIcons[last]:"M12 21a9 9 0 1 0 0-18 9 9 0 1 0 0 18Zm0-10v5m0-9v.2"}/>
      <b>{n===3?"¡Julia encontró el taller!":n&&on[last]?["Servicio identificado","Ubicación confirmada","Turnos por WhatsApp"][last]:"¿Qué cambia?"}</b>
      {n===3?"Ya sabe qué reparan, dónde están y cómo pedir turno.":n?on[last]?edits[last][2]:"Volvé a sumar el dato para que Julia lo vea.":"Elegí una opción y mirá cómo cambia el resultado."}
     </span>
    </div>
   </div>
  </div>
 </section>
}
const areas=[
 ["Tu web","¿Google puede leer tu web?","Con el SEO técnico verificamos que Google pueda acceder a tus páginas.","Si una ficha quedó bloqueada al renovar tu tienda, corregimos el bloqueo y verificamos el acceso en Search Console.","Ficha bloqueada","Ficha accesible"],
 ["Contenidos","¿Qué busca tu cliente?","Usamos las palabras de tus clientes para que reconozcan tu oferta en Google.","Si vendés ventanas a medida, aclaramos el material, las opciones y cómo pedir una cotización.","Nuestros productos","Ventanas de aluminio a medida"],
 ["Google Maps","¿Te encuentran en tu zona?","Revisamos dirección, horarios y categorías en tu Perfil de Empresa de Google.","Julia busca un taller abierto el sábado en Caballito. Compará las dos fichas.","Taller Rueda","Abierto los sábados de 9 a 13"],
 ["Tiendas","¿Encontrás el producto?","Ordenamos categorías, filtros y fichas para que sea fácil elegir la variante correcta.","En una tienda de ropa de cama, mostramos las medidas y el stock de cada juego de sábanas.","Sábanas de algodón","Sábanas de algodón · 160 × 200 cm"],
 ["Confianza","¿Quién respalda lo que decís?","Buscamos referencias que tus clientes puedan comprobar antes de elegirte.","Si sos distribuidor oficial, vinculamos tu web con la ficha que publica el fabricante en su directorio.","Somos distribuidores oficiales","Distribuidor oficial de la marca"],
 ["Visibilidad en IA","¿Qué entiende la IA?","Aclaramos qué ofrecés y dónde trabajás para que la IA pueda consultar esos datos.","Por ejemplo, si alguien pregunta qué incluye el precio, la respuesta tiene que estar publicada.","Servicio completo de mudanzas","Mudanzas con embalaje en CABA"]
];
const shortAreas=["Tu web","Textos","Maps","Tiendas","Confianza","IA"];
const art=["servidor","texto","local","carrito","respaldo","orbita"];
export function Areas(){
 const {sector}=useBusiness();
 const [picked,set]=useState<{sector:number|null;area:number}>();
 const selected=picked?.sector===sector?picked.area:sector===null?0:[5,2,3,5,5][sector];
 return <section id="areas" aria-labelledby="areas-title" className={x.areas}><div className={x.wrap}>
  <div className={x.areaHeading}>
   <h2 id="areas-title">¿Qué podemos mejorar?</h2>
   <span>Elegí un área y compará el antes y el después.</span>
  </div>
  <div className={x.tabs} role="group" aria-label="Áreas de SEO">{areas.map(([label],i)=><button key={label} aria-label={shortAreas[i]===label?label:shortAreas[i]+" · "+label} aria-pressed={selected===i} aria-controls={"area-"+i} onClick={()=>{set({sector,area:i});measure("area",art[i])}}><Icon name={art[i]}/><span className={x.longArea}>{label}</span><span className={x.shortArea}>{shortAreas[i]}</span></button>)}</div>
  {areas.map(([name,title,copy,example,before,after],i)=><div key={name} hidden={i!==selected} data-service-preview="" id={"area-"+i}>
   <div className={x.split}><div className={x.areaCopy}><span className={a.tag}>{["SEO técnico","Contenidos","SEO local","Tiendas online","Confianza y reputación","Visibilidad en IA"][i]}</span><h3>{title}</h3><p>{copy}</p><p>{example}</p></div>
    <Preview visible={selected===i} index={i} before={before} after={after}/></div>
  </div>)}
 </div></section>
}

const Estimate=createContext<{include:boolean;permit:(v:boolean)=>void;summary:string;share:(value:string)=>void;choice:number;set:(value:number)=>void}>({include:false,permit:()=>{},summary:"",share:()=>{},choice:0,set:()=>{}});
export function EstimateProvider({children}:{children:ReactNode}){
 const [summary,share]=useState("");
 const [include,permit]=useState(false);
 const [choice,set]=useState(2);
 return <Estimate.Provider value={{summary,share,choice,set,include,permit}}>{children}</Estimate.Provider>
}
const plans=[
 ["diagnostico","Auditoría puntual","Si tu equipo hace los cambios","Recibís un informe con prioridades por página.","Te indicamos qué corregir y cómo verificarlo.","Pedir una auditoría"],
 ["calendario","Plan mensual","Si querés delegar el SEO","En Ideamos implementamos los cambios acordados.","Cada mes te mostramos qué búsquedas generan visitas y consultas.","Consultar por el plan mensual"]
];
export function Plans(){
 const {set}=useContext(Estimate);
 return <>
  <dl>{plans.map(([icon,term,owner,first,second,action],i)=><div key={term}>
   <dt><Icon name={icon}/>{term}</dt>
   <dd className={x.owner}>{owner}</dd>
   {[first,second].map(text=><dd key={text} className={x.benefit}><WorkshopIcon path="M5 12.5 10 17 19 7"/>{text}</dd>)}
   <dd><a className={a.secondaryLink} href="#contacto-servicio" onClick={()=>{set(i+3);measure("plan_elegido",i?"mensual":"auditoria")}}>{action}</a></dd>
  </div>)}</dl>
  <div className={x.offer}>
   <WorkshopIcon path="M6 3h9l4 4v14H5V3h1M14 3v5h5M9 12h6M9 16h4"/>
   <strong>Inversión y plazos</strong>
   <span>Tareas, costos, plazos y continuidad por escrito. Accesos por invitación. Conservás las mejoras.</span>
  </div>
 </>
}
const initial=["10000","5","4","25"];
const fmt=new Intl.NumberFormat("es-AR",{maximumFractionDigits:10}).format;
function interval(n:number){
 const rounded=Math.abs(n-Math.round(n))<Number.EPSILON*Math.max(1,n)*3?Math.round(n):n;
 return Number.isInteger(rounded)?fmt(rounded):rounded<1?"0 a 1":fmt(Math.floor(rounded))+" a "+fmt(Math.ceil(rounded));
}
const labels=["Apariciones en Google","Clics cada 100 apariciones","Consultas cada 100 visitas","Ventas cada 100 consultas"];
export function Calculator(){
 const {include,permit,share}=useContext(Estimate);
 const [simple,mode]=useState(true);
 const {sector}=useBusiness();
 const measured=useRef(false);
 const [visits,editVisits]=useState("500");
 const [values,change]=useState(initial);
 const fields=simple?[visits,...values.slice(1)]:values;
 function updateValue(i:number,field:HTMLInputElement){
  if(!measured.current){measure("calculadora",simple?"visitas":"search_console");measured.current=true}
  let next=field.value.trim();
  if(i===0){
   // Count digits, not separators, when restoring the caret after regrouping.
   const end=field.selectionStart??next.length;
   const remaining=field.value.slice(end).replace(/\D/g,"").length;
   next=next.replace(/[.\s]/g,"");
   if(/^\d+$/.test(next)){
    next=next.replace(/^0+(?=\d)/,"");
    const display=fmt(Number(next));
    let caret=display.length;
    for(let n=remaining;n>0&&caret>0;)if(display[--caret]!==".")n--;
    field.value=display;
    field.setSelectionRange(caret,caret);
   }
  }
  if(simple&&i===0){editVisits(next);return}
  change(values.map((v,k)=>k===i?next:v));
 }
 const [views,rate,leads,close]=fields.map(v=>Number(v.replace(",",".")));
 const valid=fields.map((v,i)=>simple&&i===1||(i?/^\d+([.,]\d+)?$/:/^\d+$/).test(v)&&Number(v.replace(",","."))<=(i?100:1e9));
 const ok=valid.every(Boolean)&&Number.isInteger(views);
 const clicks=simple?views:views*rate/100,contacts=clicks*leads/100,sales=contacts*close/100;
 const nextRate=Math.min(100,leads+1);
 const projected=clicks*nextRate/100;
 const extra=clicks*(nextRate-leads)/100;
 const compare=ok&&clicks>0&&leads<100;
 const estimate=[
  "Mi estimación mensual de SEO",
  ...(simple?[]:["Apariciones en Google · "+fmt(views)]),
  "Visitas · "+interval(clicks)+(simple?"":" ("+fmt(rate)+" % de las apariciones)"),
  "Consultas · "+interval(contacts)+" ("+fmt(leads)+" % de las visitas)",
  "Ventas · "+interval(sales)+" ("+fmt(close)+" % de las consultas)",
  ...(compare?["Simulación al "+fmt(nextRate)+" % · "+interval(projected)+" consultas y "+interval(projected*close/100)+" ventas"]:[])
 ].join("\n");
 useLayoutEffect(()=>{share(include&&ok?estimate:"")},[include,ok,estimate,share]);
 return <section id="prueba" className={a.investment}><div className={x.wrap}>
  <div className={x.calcHead}>
   <div><span className={a.tag}>Calculadora SEO · Ejemplo con datos ficticios</span>
    <h2>¿Cuántas consultas podrías recibir?</h2></div>
   <p data-simple={simple}>{sector!==null&&<b>{["Contá los pedidos de instalación.","Contá los pedidos de turno.","Contá las consultas sobre productos.","Contá las solicitudes de entrevista.","Contá los pedidos de cotización."][sector]} </b>}{simple?"Probá con tus visitas mensuales desde Google.":"Usá las apariciones y la tasa de clics del mismo mes. Contamos cada clic como una visita."}</p>
  </div>
  <div className={x.calc} data-illuminate="" data-simple={simple}>
   <div><div className={x.status}><h3>Tus números</h3><button className={a.secondaryLink} onClick={()=>{permit(false);change(initial);editVisits("500");mode(true)}}>Restablecer</button></div>
    <div className={x.switches} role="group" aria-label="Datos de partida">
     <button aria-pressed={simple} onClick={()=>{mode(true)}}>Visitas mensuales</button>
     <button aria-pressed={!simple} onClick={()=>{mode(false)}}>Search Console</button>
    </div>
    <div className={x.fields}>{labels.map((label,i)=>simple&&i===1?null:<label key={label} data-count={i===0}>{simple&&i===0?"Visitas desde Google":label}<span><input aria-invalid={!valid[i]} inputMode={i?"decimal":"numeric"} maxLength={i?12:16}
      value={i===0&&/^\d+$/.test(fields[i])?fmt(Number(fields[i])):fields[i]}
      onChange={e=>updateValue(i,e.currentTarget)}
      onKeyDown={e=>{
       const el=e.currentTarget,pos=el.selectionStart;
       if(i||pos===null||pos!==el.selectionEnd)return;
       if(e.key==="Backspace"&&el.value[pos-1]===".")el.setSelectionRange(pos-2,pos);
       if(e.key==="Delete"&&el.value[pos]===".")el.setSelectionRange(pos,pos+2);
      }}/>{i>0?"%":""}</span></label>)}
    </div>
   </div>
   <div id="informe" className={x.total}><output aria-live="polite" aria-atomic="true">{ok?<>
    <span className={x.headline} data-long={interval(contacts).length>6}>
     <strong>{interval(contacts)}</strong>
     <span>{contacts===1?"consulta estimada":"consultas estimadas"} <small>por mes</small></span>
    </span>
    {compare?<span className={x.comparison} data-wide={[contacts,projected,sales].some(v=>interval(v).length>9)}>
     <span>{simple?"":interval(views)+" apariciones · "}{interval(clicks)} {clicks===1?"visita":"visitas"} en ambos escenarios</span>
     <span><b>Por mes</b><b>Actual</b><b>Simulación</b></span>
     <span><span>Visitas que consultan</span><b>{fmt(leads)} %</b><b>{fmt(nextRate)} %</b></span>
     <span><span>Consultas</span><b>{interval(contacts)}</b><b>{interval(projected)}</b></span>
     <span><span>Ventas</span><b>{interval(sales)}</b><b>{interval(projected*close/100)}</b></span>
    </span>:<span className={x.flow} data-simple={simple} data-long={[views,clicks,contacts,sales].some(v=>interval(v).length>8)}>
     {[views,clicks,contacts,sales].map((v,i)=>simple&&i===0?null:<span key={i}>
      <span>{(v===1?["Aparición","Visita","Consulta","Venta"]:["Apariciones","Visitas","Consultas","Ventas"])[i]}</span>
      <b>{interval(v)}</b>
     </span>)}
    </span>}
    <span className={x.insight}>
     <WorkshopIcon path="M9 18h6m-5 3h4M9 15c0-3-4-3-4-7a7 7 0 0 1 14 0c0 4-4 4-4 7Z"/>
     <span>{compare?<><b>{interval(extra)} {interval(extra)==="1"?"consulta adicional":"consultas adicionales"}</b> sin aumentar las visitas.</>:!views?(simple?"Sin visitas, no hay consultas desde Google.":"Sin apariciones en Google, no hay visitas desde la búsqueda."):!clicks?"Revisá si el título de tu página responde a lo que buscan.":"En este escenario, todas las visitas ya generan una consulta."}</span>
    </span>
   </>:<span className={x.invalid}>{!valid[0]?"Ingresá un número entero entre 0 y 1.000 millones.":"Ingresá un porcentaje entre 0 y 100."}</span>}</output>
   {ok&&<label className={x.opt}><input type="checkbox" checked={include} onChange={e=>permit(e.target.checked)}/>Incluir estos números en mi consulta</label>}
   <a href="#contacto-servicio">Quiero que revisen mi web</a>
   </div>
  </div>
    <details className={x.dataHelp}><summary>¿De dónde saco los datos?</summary><p>En Google Analytics, buscá las visitas de búsqueda orgánica de Google. En Search Console, buscá las impresiones y el porcentaje de clics. Usá tus registros del mismo mes para ver cuántas visitas terminaron en mensajes o llamadas y cuántas consultas se convirtieron en ventas.</p></details>
 </div></section>
}
const options=["Quiero más visitas","Quiero más consultas","Quiero revisar mi SEO","Quiero una auditoría puntual","Quiero un plan mensual"];
export function Contact(){
 const {choice,set}=useContext(Estimate);
 const {sector}=useBusiness();
 const [site,url]=useState(""),[service,describe]=useState("");
 const {summary,permit}=useContext(Estimate);
 const [sync,authorize]=useState(false);
 const email=useRef<HTMLDialogElement>(null);
 const message=["Hola, Ideamos.",options[choice]+".",site.trim()&&"Mi web es "+site.trim(),service.trim(),summary,"¿Me pueden pasar una propuesta de SEO con prioridades, plazos y presupuesto?"].filter(Boolean).join("\n");
 const whatsapp="https://wa.me/"+WHATSAPP_NUMBER+"?text=";
 const plan=["visitas","consultas","revision","auditoria","mensual"][choice];
 return <div data-seo-choice={plan} data-sync={sync} className={c.contact} id="propuesta">
  <LandingSignals url={whatsapp+encodeURIComponent(sync?message:"Hola, Ideamos. ¿Podemos revisar el posicionamiento de mi web?")}/>
  <div id="revisar-consulta" className={x.brief}>
   <label>Tu web <small>(opcional)</small>
    <span className={x.webField}>
     <svg aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>
     <input inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} value={site} maxLength={160} onChange={e=>url(e.target.value)} placeholder="www.tunegocio.com.ar"/>
    </span>
   </label>
   <label className={x.serviceZone}>Qué ofrecés y dónde <small>(opcional)</small><input value={service} maxLength={220} onChange={e=>describe(e.target.value)} placeholder={sector===null?"Ej. Muebles a medida en Córdoba":["Ej. Instalación de aires en Belgrano","Ej. Taller de bicis en Caballito","Ej. Sábanas con envíos a Rosario","Ej. Contabilidad online en Argentina","Ej. Cajas por mayor en Córdoba"][sector]}/></label>
  </div>
  {(choice>=3||summary)&&<div className={x.included}>
   {choice>=3&&<button onClick={()=>set(2)} aria-label="Quitar modalidad">{choice===3?"Auditoría puntual":"Plan mensual"} ×</button>}
   {summary&&<button onClick={()=>permit(false)}>Estimación ×</button>}
  </div>}
  <div className={c.channels}><a className="orange-cta" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)} aria-label="Quiero mejorar mi posicionamiento por WhatsApp"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 17a10 10 0 1 1 4 4l-6 1z"/><path fill="currentColor" stroke="none" d="M8 6q-4 3 2 9t8 0l-3-2-2 1q-2-1-3-3l1-2-1-3Z"/></svg>Consultar por WhatsApp</a>
   <button className={c.emailLink} aria-haspopup="dialog" onClick={()=>email.current?.showModal()}>Consultar por email</button>
  </div>
  <label className={x.sync}><input type="checkbox" checked={sync} onChange={e=>authorize(e.target.checked)}/>Usar esta consulta también en el botón flotante de WhatsApp</label>
  <dialog ref={email} className={c.emailBox} data-lenis-prevent="" aria-labelledby="email-title">
   <button aria-label="Cerrar" className={c.closeEmail} onClick={()=>email.current?.close()}>×</button>
   <h3 id="email-title">Consultar por email</h3><p>{message}</p>
   <ContactLeadForm service="seo" context={message}/>
  </dialog>
 </div>
}
