"use client";
import {createContext,useContext,type ReactNode,useEffect,useRef,useState} from "react";
import ContactLeadForm from "../../components/ContactLeadForm";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import c from "../[servicio]/campaign.module.css";
import a from "../[servicio]/ads.module.css";
import x from "./organic.module.css";
import {Ride,Preview} from "./Examples";
import {Arrow,Photo,Icon} from "./Art";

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

const search=[
 ["Patrocinado","Bici Urbana · Reservá tu turno","El taller participa en una subasta de anuncios. En este ejemplo, paga a Google cuando hacés clic."],
 ["Orgánico","Frenos de bici en Caballito","Google puede mostrar esta página porque explica la reparación y dónde se hace. El taller no le paga a Google por el clic."],
 ["Maps","Taller Rueda · Cómo llegar","Para los resultados locales importan la cercanía, la relevancia y qué tan conocido es el negocio. El perfil permite ver horarios y llamar."]
];
export function Results(){
 const [active,set]=useState(1);
 return <div data-demo="seo" className={x.results}>
  <div><span className={a.tag}>Ejemplo de búsqueda</span>
   <div className={x.query}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>arreglo de frenos de bici en Caballito</div>
   {search.map(([label,name],i)=><button key={label} aria-pressed={active===i} aria-controls="tipo-resultado" onClick={()=>set(i)}><small>{label}</small>{name}</button>)}
  </div>
  <div id="tipo-resultado" aria-live="polite"><strong>{["Publicidad en Google","Resultado sin anuncios","Búsqueda local"][active]}</strong><p>{search[active][2]}</p></div>
 </div>
}
const edits=[
 ["Servicio","Arreglamos bicicletas","Ajustamos frenos de disco y cambiamos pastillas","Quien tiene un problema con los frenos ya sabe si atendés su bici."],
 ["Ubicación","Estamos en Buenos Aires","Taller en Caballito, a dos cuadras del Parque Rivadavia","Puede decidir si le queda cerca."],
 ["Turnos","Contactanos","Atendemos de lunes a sábado de 9 a 18. Pedí turno por WhatsApp.","Puede elegir un horario y pedir un turno."]
];
export function Workshop(){
 const [on,update]=useState([false,false,false]);
 const [last,mark]=useState(0);
 const n=on.filter(Boolean).length;
 return <section id="recorrido" className={x.town}>
  <div className={x.split}>
   <div className={x.route}><span className={a.tag}>Del resultado al turno</span><h2>Guiá a Julia hasta el taller</h2>
    <div className={x.mapPanel}><div id="simulacion" data-focus="" className={x.street} data-count={n}>
     <Photo name="barrio" alt="Maqueta de una calle con el taller de bicicletas en el centro"/>
     <Ride step={n}/>
    </div>
    <div className={x.status}><b>{n} de 3 mejoras</b><button onClick={()=>update([false,false,false])}>Reiniciar</button></div></div>
   </div>
   <div><h3>Mejorá la página del taller</h3><p>Julia necesita arreglar los frenos en Caballito. Tocá cada opción para darle una pista.</p>
    {edits.map(([name,before,after],i)=><button className={x.edit} key={name} aria-pressed={on[i]} onClick={()=>{mark(i);update(on.map((v,k)=>k===i?!v:v))}}><span><b>{name}</b>{on[i]?after:before}</span><i aria-hidden="true">{on[i]?"✓":"+"}</i></button>)}
    <div className={x.listing} aria-live="polite" aria-atomic="true">
     <small>{n ? "Con tus cambios" : "Antes de mejorar la web"} · Ejemplo en Google</small>
     <div key={on.join("-")}>
      <strong>{on[0]?"Reparación de frenos de bici":on[1]?"Taller de bicicletas":"Inicio"}{on[1]?" en Caballito":""} | Taller Rueda</strong>
      {on[0]?"Ajuste de frenos de disco y cambio de pastillas.":n?"Arreglamos bicicletas.":"Bienvenidos a nuestra web. Conocé nuestros servicios."} {on[1]&&"A dos cuadras del Parque Rivadavia."} {on[2]&&"Pedí turno por WhatsApp de lunes a sábado."}
     </div>
    </div>
    <div className={x.tip} role="status"><strong>{n===3?"Todo listo para pedir turno":n?"Qué cambia":"¿Qué falta?"}</strong>
     {n===3?"Julia encontró el taller y ya sabe cómo reservar por WhatsApp.":n?on[last]?edits[last][3]:"Sin ese dato, la persona tiene que preguntar antes de decidir.":"Con «Arreglamos bicicletas» no queda claro si hacen ese trabajo ni dónde."}</div>
   </div>
  </div>
 </section>
}
const areas=[
 ["Funcionamiento de tu web","¿Google puede leer tu web?","En la revisión de SEO técnico buscamos errores de carga, enlaces rotos y páginas que Google no puede registrar.","Una ficha de producto quedó bloqueada al renovar la tienda. Revisamos el bloqueo y comprobamos en Search Console si Google ya puede leerla.","Ficha bloqueada","Página accesible"],
 ["Contenidos","¿Qué quiere resolver tu cliente?","Buscamos las palabras que usa tu público y organizamos una página para cada necesidad.","Para quien busca «aberturas a medida», mostramos materiales, medidas y cómo pedir una cotización.","Productos","Ventanas de aluminio a medida"],
 ["Google Maps","¿Te encuentran en tu zona?","Comparamos los datos de tu sitio con tu Perfil de Empresa de Google. Revisamos categorías, dirección, horarios y reseñas.","Una veterinaria que atiende los sábados necesita que el horario sea correcto tanto en Maps como en su sitio.","Veterinaria","Veterinaria en Flores · Sábados de 9 a 13"],
 ["Tiendas","¿Es fácil encontrar el producto?","Revisamos categorías, filtros y fichas para que Google distinga productos y no encuentre copias innecesarias.","Una persona que ya conoce la medida de la sábana necesita llegar al producto con sus variantes y disponibilidad.","Ropa de cama","Sábanas de algodón · 160 × 200 cm"],
 ["Confianza y reputación","¿Quién respalda lo que decís?","Para evaluar la autoridad de tu web, revisamos qué sitios relevantes te mencionan y qué pruebas publicás sobre tu trabajo.","Si una marca te reconoce como distribuidor, su directorio oficial puede ayudar a comprobarlo. Evitamos la compra de enlaces.","Somos expertos","Distribuidor en el directorio del fabricante"],
 ["Visibilidad en IA","¿Se puede verificar la respuesta?","Hacemos explícitos los datos que un buscador o asistente necesita para describir tu oferta.","Una empresa de mudanzas puede publicar su cobertura y aclarar si incluye embalaje. Es más útil que una promesa general.","Servicio completo","Mudanzas en CABA con embalaje incluido"]
];
const shortAreas=["Tu web","Textos","Maps","Tiendas","Confianza","IA"];
const art=["servidor","texto","local","carrito","respaldo","orbita"];
export function Areas(){
 const [selected,set]=useState(0);
 return <section id="areas" className={x.areas}><div className={x.wrap}>
  <span className={a.tag}>Servicios de posicionamiento web</span><h2>¿Qué podemos mejorar?</h2>
  <div className={x.tabs} role="group" aria-label="Áreas de SEO">{areas.map(([label],i)=><button key={label} aria-label={label} aria-pressed={selected===i} aria-controls={"area-"+i} onClick={()=>set(i)}><Icon name={art[i]}/><span className={x.longArea}>{label}</span><span className={x.shortArea}>{shortAreas[i]}</span></button>)}</div>
  {areas.map(([name,title,copy,example,before,after],i)=><div key={name} hidden={i!==selected} data-service-preview="" id={"area-"+i}>
   <div className={x.split}><div><h3>{title}</h3><p>{copy}</p><p>{example}</p></div>
    <Preview index={i} before={before} after={after}/></div>
  </div>)}
 </div></section>
}

const Estimate=createContext<{summary:string;share:(value:string)=>void}>({summary:"",share:()=>{}});
export function EstimateProvider({children}:{children:ReactNode}){
 const [summary,share]=useState("");
 return <Estimate.Provider value={{summary,share}}>{children}</Estimate.Provider>
}
const initial=["10000","5","4","25"];
const fmt=new Intl.NumberFormat("es-AR",{maximumFractionDigits:10}).format;
function interval(n:number){
 const rounded=Math.abs(n-Math.round(n))<Number.EPSILON*Math.max(1,n)*3?Math.round(n):n;
 return Number.isInteger(rounded)?fmt(rounded):rounded<1?"0 a 1":fmt(Math.floor(rounded))+" a "+fmt(Math.ceil(rounded));
}
const labels=["Veces que aparece tu web en Google","Clics cada 100 apariciones","Consultas cada 100 visitas","Ventas cada 100 consultas"];
export function Calculator(){
 const {summary,share}=useContext(Estimate);
 const [values,change]=useState(initial);
 function updateValue(i:number,field:HTMLInputElement){
  share("");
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
  change(values.map((v,k)=>k===i?next:v));
 }
 const [views,rate,leads,close]=values.map(v=>Number(v.replace(",",".")));
 const ok=values.every((v,i)=>(i?/^\d+([.,]\d+)?$/:/^\d+$/).test(v)&&Number(v.replace(",","."))<=(i?100:1e9))&&Number.isInteger(views);
 const clicks=views*rate/100,contacts=clicks*leads/100,sales=contacts*close/100;
 const extra=clicks/100;
 const estimate=[
  "Mi estimación mensual de SEO",
  "Apariciones en Google · "+fmt(views),
  "Visitas · "+interval(clicks)+" ("+fmt(rate)+" % de las apariciones)",
  "Consultas · "+interval(contacts)+" ("+fmt(leads)+" % de las visitas)",
  "Ventas · "+interval(sales)+" ("+fmt(close)+" % de las consultas)"
 ].join("\n");
 return <section id="prueba" className={a.investment}><div className={x.wrap}>
  <span className={a.tag}>Calculadora SEO · Ejemplo mensual</span><h2>¿Cuántas consultas podrías recibir?</h2>
  <p>Ejemplo con datos ficticios. Probá con tus números para estimar las ventas del mes.</p>
  <div className={x.calc} data-illuminate="">
   <div><div className={x.status}><h3>Tus números</h3><button onClick={()=>{share("");change(initial)}}>Restablecer</button></div>
    {labels.map((label,i)=><label key={label}>{label}<span><input inputMode={i?"decimal":"numeric"} maxLength={i?12:16}
      value={i===0&&/^\d+$/.test(values[i])?fmt(Number(values[i])):values[i]}
      onChange={e=>updateValue(i,e.currentTarget)}
      onKeyDown={e=>{
       const el=e.currentTarget,pos=el.selectionStart;
       if(i||pos===null||pos!==el.selectionEnd)return;
       if(e.key==="Backspace"&&el.value[pos-1]===".")el.setSelectionRange(pos-2,pos);
       if(e.key==="Delete"&&el.value[pos]===".")el.setSelectionRange(pos,pos+2);
      }}/>{i>0?"%":""}</span></label>)}
    <details><summary>¿De dónde saco los datos?</summary><p>En Search Console buscá impresiones y porcentaje de clics. Usá tus registros de consultas y ventas del mismo mes. Contamos cada clic como una visita. Multiplicamos las apariciones por cada porcentaje en orden y mostramos un rango si el resultado tiene decimales.</p></details>
   </div>
   <div id="informe" className={x.total}><output aria-live="polite">{ok?<><strong>{interval(contacts)}</strong>{contacts===1?"consulta estimada":"consultas estimadas"}<span className={x.flow} key={values.join("|")}>
    {[views,clicks,contacts,sales].map((v,i)=><span key={i}>
     <b>{interval(v)}</b>{(v===1?["Aparición","Visita","Consulta","Venta"]:["Apariciones","Visitas","Consultas","Ventas"])[i]}
     {i<3&&<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><path d="M1 10h17m-6-6 6 6-6 6"/></svg>}
    </span>)}
   </span>
   <p>{!views?"Sin apariciones en Google, no hay visitas desde la búsqueda.":!clicks?"Sin clics, nadie llega desde Google. Revisá si el título responde a lo que buscan.":!contacts?"Hay visitas, pero faltan consultas. Revisá si se entiende tu oferta y cómo contactarte.":contacts<1?"Con estos datos, algunos meses podrías recibir una consulta y otros ninguna.":!sales?"Hay consultas, pero ninguna termina en venta. Revisá qué necesitan quienes te escriben.":sales<1?"Podrías tener meses sin ventas. Compará varios meses para ver la tendencia.":<>Con {interval(clicks).toLowerCase()} {clicks<=1?"visita":"visitas"}, si compra el {fmt(close)} % de quienes consultan, tendrías {interval(sales).toLowerCase()} {sales<=1?"venta":"ventas"} al mes. Compará con tus ventas reales.</>}</p></>:"Ingresá apariciones enteras de 0 a 1.000 millones y porcentajes de 0 a 100."}</output>
    {ok&&<>
    {extra>=1&&leads<=99&&<p className={x.insight}>Si en lugar del {fmt(leads)} % te escribiera el {fmt(leads+1)} % de quienes visitan tu web, podrías recibir {interval(extra)} {extra===1?"consulta más":"consultas más"} al mes con las mismas visitas.</p>}
    <label className={x.opt}><input type="checkbox" checked={!!summary} onChange={e=>share(e.target.checked?estimate:"")}/>Incluir estos números en mi consulta a Ideamos</label>
   </>}
   <a href="#contacto-servicio">Quiero mejorar mi posicionamiento <Arrow/></a>
   </div>
  </div>
 </div></section>
}
const options=["Quiero más visitas","Quiero más consultas","Quiero revisar mi SEO"];
export function Contact(){
 const [choice,set]=useState(0),[site,url]=useState(""),[service,describe]=useState("");
 const {summary,share}=useContext(Estimate);
 const email=useRef<HTMLDialogElement>(null);
 const message=["Hola, Ideamos.",options[choice]+".",site.trim()&&"Mi web es "+site.trim(),service.trim(),summary,"¿Me pueden pasar una propuesta de SEO con prioridades, plazos y presupuesto?"].filter(Boolean).join("\n");
 return <div className={c.contact} id="propuesta">
  <div id="revisar-consulta" className={x.brief}>
   <label>¿Qué necesitás?
    <select value={choice} onChange={e=>set(Number(e.target.value))}>
     {options.map((label,i)=><option key={label} value={i}>{label}</option>)}
    </select>
   </label>
   <label>Tu web <small>(opcional)</small>
    <span className={x.webField}>
     <svg aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>
     <input inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} value={site} maxLength={160} onChange={e=>url(e.target.value)} placeholder="www.tunegocio.com.ar"/>
    </span>
   </label>
   <details><summary>Agregar servicio y zona</summary>
    <label>Qué ofrecés y dónde<input value={service} maxLength={220} onChange={e=>describe(e.target.value)} placeholder="Ej. Muebles a medida en Córdoba"/></label>
   </details>
  </div>
  {summary&&<button className={x.remove} onClick={()=>share("")}>Quitar del mensaje los datos de la calculadora ×</button>}
  <div className={c.channels}><a className="orange-cta" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)} aria-label="Quiero mejorar mi posicionamiento por WhatsApp"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 17a10 10 0 1 1 4 4l-6 1z"/><path fill="currentColor" stroke="none" d="M8 6q-4 3 2 9t8 0l-3-2-2 1q-2-1-3-3l1-2-1-3Z"/></svg>Consultar por WhatsApp</a>
   <button className={c.emailLink} aria-haspopup="dialog" onClick={()=>email.current?.showModal()}>Consultar por email</button>
  </div>
  <dialog ref={email} className={c.emailBox} data-lenis-prevent="" aria-labelledby="email-title">
   <button aria-label="Cerrar" className={c.closeEmail} onClick={()=>email.current?.close()}>×</button>
   <h3 id="email-title">Consultar por email</h3><p>{message}</p>
   <ContactLeadForm service="seo" context={message}/>
  </dialog>
 </div>
}
