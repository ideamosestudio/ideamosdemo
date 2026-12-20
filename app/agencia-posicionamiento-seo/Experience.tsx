"use client";
import {useEffect,useRef,useState} from "react";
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
 ["Búsqueda de ejemplo","Taller de bicis cerca","M10 3a7 7 0 1 0 .01 14A7 7 0 0 0 10 3m5 12 6 6"],
 ["Resultado orgánico","Frenos de bicicleta","M3 5h18v14H3zM7 10h10m-10 4h6"],
 ["WhatsApp","¿Atienden hoy?","M5 18 3 22l6-2a9 9 0 1 0-4-2Z M8 10h8m-8 4h5"],
 ["Turno confirmado","Hoy a las 17","M3 7h18v13H3zM8 7V5a4 4 0 0 1 8 0v2m-8 6 3 3 5-5"]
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
   <div className={x.route}><span className={a.tag}>Probá con un taller de bicicletas</span><h2>¿Encontrarías este taller?</h2>
    <div className={x.mapPanel}><div id="simulacion" data-focus="" className={x.street} data-count={n}>
     <Photo name="barrio" alt="Maqueta de una calle con el taller de bicicletas en el centro"/>
     <Ride step={n}/>
    </div>
    <div className={x.status}><b>{n} de 3 mejoras</b><button onClick={()=>update([false,false,false])}>Reiniciar</button></div></div>
   </div>
   <div><h3>Mejorá la página del taller</h3><p>Alguien busca quién le arregle los frenos en Caballito. Activá cada mejora para guiar a esa persona hasta el taller.</p>
    {edits.map(([name,before,after],i)=><button className={x.edit} key={name} aria-pressed={on[i]} onClick={()=>{mark(i);update(on.map((v,k)=>k===i?!v:v))}}><span><b>{name}</b>{on[i]?after:before}</span><i aria-hidden="true">{on[i]?"✓":"+"}</i></button>)}
    <div className={x.tip} role="status"><strong>{n===3?"Todo listo para pedir turno":n?"Qué cambia":"¿Qué falta?"}</strong>
     {n===3?"Ahora se entiende qué arreglan, dónde y cómo reservar. Son mejoras para el visitante, sin garantía de posición en Google.":n?on[last]?edits[last][3]:"Sin ese dato, la persona tiene que preguntar antes de decidir.":"Con «Arreglamos bicicletas» no queda claro si hacen ese trabajo ni dónde."}</div>
   </div>
  </div>
 </section>
}
const areas=[
 ["Técnico","¿Google puede leer tu web?","Revisamos errores de carga, enlaces rotos y páginas que Google no puede registrar.","Una ficha de producto quedó bloqueada al renovar la tienda. Revisamos el bloqueo y comprobamos en Search Console si Google ya puede leerla.","Ficha bloqueada","Página accesible"],
 ["Contenidos","¿Qué quiere resolver tu cliente?","Buscamos las palabras que usa tu público y organizamos una página para cada necesidad.","Para quien busca «aberturas a medida», mostramos materiales, medidas y cómo pedir una cotización.","Productos","Ventanas de aluminio a medida"],
 ["Google Maps","¿Te encuentran en tu zona?","Comparamos los datos de tu sitio con tu Perfil de Empresa de Google. Revisamos categorías, dirección, horarios y reseñas.","Una veterinaria que atiende los sábados necesita que el horario sea correcto tanto en Maps como en su sitio.","Veterinaria","Veterinaria en Flores · Sábados de 9 a 13"],
 ["Tiendas","¿Es fácil encontrar el producto?","Revisamos categorías, filtros y fichas para que Google distinga productos y no encuentre copias innecesarias.","Una persona que ya conoce la medida de la sábana necesita llegar al producto con sus variantes y disponibilidad.","Ropa de cama","Sábanas de algodón · 160 × 200 cm"],
 ["Autoridad","¿Quién respalda lo que decís?","Revisamos qué sitios relevantes te mencionan y qué pruebas publicás sobre tu trabajo.","Si una marca te reconoce como distribuidor, su directorio oficial puede ayudar a comprobarlo. Evitamos la compra de enlaces.","Somos expertos","Distribuidor en el directorio del fabricante"],
 ["IA y GEO","¿Se puede verificar la respuesta?","Hacemos explícitos los datos que un buscador o asistente necesita para describir tu oferta.","Una empresa de mudanzas puede publicar su cobertura y aclarar si incluye embalaje. Es más útil que una promesa general.","Servicio completo","Mudanzas en CABA con embalaje incluido"]
];
const art=["servidor","texto","local","carrito","respaldo","orbita"];
export function Areas(){
 const [selected,set]=useState(0);
 return <section id="areas" className={x.areas}><div className={x.wrap}>
  <span className={a.tag}>Servicios de posicionamiento web</span><h2>¿Qué podemos mejorar?</h2>
  <div className={x.tabs} role="group" aria-label="Áreas de SEO">{areas.map(([label],i)=><button key={label} aria-pressed={selected===i} aria-controls={"area-"+i} onClick={()=>set(i)}><Icon name={art[i]}/>{label}</button>)}</div>
  {areas.map(([name,title,copy,example,before,after],i)=><div key={name} hidden={i!==selected} id={"area-"+i}>
   <div className={x.split}><div><h3>{title}</h3><p>{copy}</p><p>{example}</p></div>
    <Preview index={i} before={before} after={after}/></div>
  </div>)}
 </div></section>
}

const initial=["10000","5","4","25"];
const fmt=new Intl.NumberFormat("es-AR",{maximumFractionDigits:10}).format;
function interval(n:number){
 const rounded=Math.abs(n-Math.round(n))<Number.EPSILON*Math.max(1,n)*3?Math.round(n):n;
 return Number.isInteger(rounded)?fmt(rounded):rounded<1?"Menos de 1":fmt(Math.floor(rounded))+" a "+fmt(Math.ceil(rounded));
}
const labels=["Apariciones en Google","De cada 100, ¿cuántos hacen clic?","De cada 100 visitas, ¿cuántas consultan?","De cada 100 consultas, ¿cuántas compran?"];
export function Calculator(){
 const [values,change]=useState(initial);
 const [views,rate,leads,close]=values.map(v=>Number(v.replace(",",".")));
 const ok=values.every((v,i)=>/^\d+([.,]\d+)?$/.test(v)&&Number(v.replace(",","."))<=(i?100:1e9))&&Number.isInteger(views);
 const clicks=views*rate/100,contacts=clicks*leads/100,sales=contacts*close/100;
 return <section id="prueba" className={a.investment}><div className={x.wrap}>
  <span className={a.tag}>Calculadora SEO · Ejemplo mensual</span><h2>¿Cuántas consultas podrías recibir?</h2>
  <p>Probá con tus datos o cambiá los del ejemplo. Es una estimación basada en lo que ingresás.</p>
  <div className={x.calc} data-illuminate="">
   <div><div className={x.status}><h3>Tus números</h3><button onClick={()=>change(initial)}>Restablecer</button></div>
    {labels.map((label,i)=><label key={label}>{label}<span><input inputMode={i?"decimal":"numeric"} maxLength={12} value={values[i]} onChange={e=>change(values.map((v,k)=>k===i?e.target.value:v))}/>{i>0?"%":""}</span></label>)}
    <details><summary>¿De dónde saco los datos?</summary><p>En Search Console buscá impresiones y porcentaje de clics. Usá tus registros de consultas y ventas del mismo mes. Contamos cada clic como una visita. Multiplicamos las apariciones por cada porcentaje en orden y mostramos un rango si el resultado tiene decimales.</p></details>
   </div>
   <div className={x.total}><output aria-live="polite">{ok?<><strong>{interval(contacts)}</strong>{contacts>0&&contacts<=1?"consulta estimada":"consultas estimadas"}<span className={x.flow}>
    {[views,clicks,contacts,sales].map((v,i)=><span key={i}>
     <b>{interval(v)}</b>{(v>0&&v<=1?["Aparición","Visita","Consulta","Venta"]:["Apariciones","Visitas","Consultas","Ventas"])[i]}
     {i<3&&<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><path d="M1 10h17m-6-6 6 6-6 6"/></svg>}
    </span>)}
   </span>
   <p>De cada 100 visitas, {fmt(leads)} generan consultas. De cada 100 consultas, {fmt(close)} terminan en ventas.</p></>:"Ingresá apariciones enteras de 0 a 1.000 millones y porcentajes de 0 a 100."}</output>
    <Estimate/>
   </div>
  </div>
 </div></section>
}
function Counter({value}:{value:number}){
 const label=useRef<HTMLSpanElement>(null);
 useEffect(()=>{
  const el=label.current;
  if(!el||matchMedia("(prefers-reduced-motion:reduce)").matches||!window.IntersectionObserver)return;
  let frame=0;
  const observer=new IntersectionObserver(entries=>{
   if(!entries[0].isIntersecting)return;
   observer.disconnect();
   const start=performance.now();
   function tick(time:number){
    const t=Math.min(1,Math.max(0,(time-start)/500));
    if(el)el.textContent=fmt(Math.round(value*(1-(1-t)**3)));
    if(t<1)frame=requestAnimationFrame(tick);
   }
   frame=requestAnimationFrame(tick);
  });
  observer.observe(el);
  return ()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[value]);
 return <b aria-label={fmt(value)}><span aria-hidden="true" ref={label}>{fmt(value)}</span></b>
}
const metrics=[["Apariciones en Google",8000,10000],["Visitas orgánicas",400,500],["Consultas recibidas",12,20],["Ventas confirmadas",3,5],["Clics por servicio sin marca",200,300]] as const;
export function Report(){
 const [current,set]=useState(true);
 return <section className={x.report} id="informe"><div className={x.split} data-illuminate="">
  <div><span className={a.tag}>Informe SEO · Ejemplo con datos ficticios</span><h2>¿Qué pasó con las visitas?</h2>
   <p>De las 500 visitas de este mes, 20 dejaron una consulta y 5 terminaron en ventas que el equipo confirmó.</p>
   <h3>¿Qué haríamos ahora?</h3><p>Los clics de quienes buscaron el servicio sin escribir la marca subieron de 200 a 300. Revisaríamos qué páginas recibieron esos clics y cuáles generaron pedidos.</p>
  </div>
  <div className={x.chart}><div className={x.tabs}>{["Mes anterior","Este mes"].map((l,i)=><button key={l} onClick={()=>set(!!i)} aria-pressed={current===!!i}>{l}</button>)}</div>
   <div aria-live="polite">{metrics.map(([label,prev,now])=><div key={label}><span>{label}<Counter value={current?now:prev}/></span><i><i style={{width:(current?100:prev/now*100)+"%"}}/></i></div>)}</div>
   <small>Cada barra compara ese dato con su valor de este mes.</small>
  </div>
 </div></section>
}

const options=["Quiero que encuentren mi web","Recibo visitas, pero pocas consultas","Quiero revisar el SEO que ya hago"];
export function Contact(){
 const [choice,set]=useState(0),[site,url]=useState(""),[service,describe]=useState("");
 const email=useRef<HTMLDialogElement>(null);
 const message="Hola, Ideamos. "+options[choice]+". "+[site.trim(),service.trim()].filter(Boolean).join(" · ")+" ¿Me pueden pasar una propuesta de SEO con prioridades, plazos y presupuesto?";
 return <div className={c.contact} id="propuesta">
  <div><h3>¿En qué punto estás?</h3></div>
  <div role="group" aria-label="Tu situación">{options.map((label,i)=><button key={label} aria-pressed={choice===i} onClick={()=>set(i)}><svg aria-hidden="true" className={c.tick} width="25" height="25" viewBox="0 0 24 24" fill="none"><path d="m6 12 4 4 8-9" stroke="currentColor" strokeWidth="2.3"/></svg>{label}</button>)}</div>
  <details id="revisar-consulta" className={x.brief}><summary>Personalizar mi consulta</summary>
   <label>Tu web<input inputMode="url" value={site} maxLength={160} onChange={e=>url(e.target.value)} placeholder="tusitio.com.ar"/></label>
   <label>Qué ofrecés y dónde<input value={service} maxLength={220} onChange={e=>describe(e.target.value)} placeholder="Ej. Muebles a medida en Córdoba"/></label>
   <p>{message}</p>
  </details>
  <div className={c.channels}><a className="orange-cta" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Consultar por WhatsApp <Arrow/></a>
   <button className={c.emailLink} aria-haspopup="dialog" onClick={()=>email.current?.showModal()}>Consultar por email</button>
  </div>
  <dialog ref={email} className={c.emailBox} data-lenis-prevent="" aria-labelledby="email-title">
   <button aria-label="Cerrar" className={c.closeEmail} onClick={()=>email.current?.close()}>×</button>
   <h3 id="email-title">Consultar por email</h3><p>{message}</p>
   <ContactLeadForm service="seo" context={message}/>
  </dialog>
 </div>
}

const questions=[
 ["¿Qué querés conseguir?","Recibir más consultas","Vender más en mi tienda","Atraer clientes de mi zona"],
 ["¿Con qué contás hoy?","Tengo una web publicada","Tengo una tienda online","Estoy renovando mi sitio"],
 ["¿Qué necesitás de Ideamos?","Quiero una auditoría SEO","Me interesa un plan mensual","Necesito que me orienten"]
];
function Estimate(){
 const ref=useRef<HTMLDialogElement>(null);
 const [replies,save]=useState<string[]>([]);
 const step=replies.length;
 const title=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{if(ref.current?.open)title.current?.focus()},[step]);
 const current=questions[step];
 const message="Hola, Ideamos. Quisiera un presupuesto de SEO. "+replies.join(". ")+". ¿Qué datos necesitan de mi negocio?";
 return <div id="propuesta-inicial" data-studio="seo" className={x.estimate}>
  <button aria-haspopup="dialog" className="orange-cta" onClick={()=>ref.current?.showModal()}>Armar mi presupuesto <Arrow/></button>
  <dialog ref={ref} aria-labelledby="estimate-title" data-lenis-prevent="">
   <div className={x.status}><span className={a.tag}>Presupuesto SEO</span><button aria-label="Cerrar" onClick={()=>ref.current?.close()}>Cerrar ×</button></div>
   <progress aria-label="Avance de tu consulta" value={Math.min(step+1,3)} max={3}/>
   <div aria-live="polite"><h3 id="estimate-title" tabIndex={-1} ref={title}>{current?.[0]??"Tu consulta está lista"}</h3>
   {current?current.slice(1).map(answer=><button className={x.option} key={answer} onClick={()=>save([...replies,answer])}>{answer}<Arrow/></button>):<>
    <p>{message}</p>
    <a className="orange-cta" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Continuar en WhatsApp <Arrow/></a>
   </>}</div>
   {step>0&&<button className={x.back} onClick={()=>save(replies.slice(0,-1))}>Volver al paso anterior</button>}
  </dialog>
 </div>
}
