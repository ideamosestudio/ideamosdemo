"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import ContactLeadForm from "../../components/ContactLeadForm";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {ads,seo,media} from "./paths";
import a from "../[servicio]/ads.module.css";
import c from "../[servicio]/campaign.module.css";
import x from "./overview.module.css";

import {signal} from "../../lib/measurement";
import {observeVisibleActivity} from "../../lib/visible-activity";

function track(action:string,detail:string){
 if(new URLSearchParams(location.search).get("revision_interna")!=="1"){
  signal("posicionamiento_"+action,{detalle:detail});
 }
}

function useServices(){
 useEffect(()=>{
  const root=document.querySelector<HTMLElement>('main[data-service="posicionamiento"]');
  if(!root)return;
  function follow(e:MouseEvent){
   const href=e.target instanceof Element?e.target.closest("a")?.getAttribute("href")?.split("#")[0]:null;
   if(href===seo||href===ads)track("servicio",href===seo?"seo":"ads");
  }
  function light(e:PointerEvent){
   if(e.pointerType!=="mouse"||!(e.target instanceof Element))return;
   const card=e.target.closest<HTMLElement>("a."+x.card);
   if(!card)return;
   const rect=card.getBoundingClientRect();
   card.style.setProperty("--px",100*(e.clientX-rect.left)/rect.width+"%");
   card.style.setProperty("--py",100*(e.clientY-rect.top)/rect.height+"%");
  }
  root.addEventListener("click",follow);
  root.addEventListener("pointermove",light);
  return ()=>{root.removeEventListener("click",follow);root.removeEventListener("pointermove",light)};
 },[]);
}

function Brand({kind}:{kind:number}){
 return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  {kind===0?<path d="M4 18C-3 12 7 1 14 4s9 9 6 14l-5-4H9Zm2-11 3 7m9-7-3 7M12 4v9"/>:kind===1?<><circle cx="5" cy="16" r="4"/><circle cx="19" cy="16" r="4"/><path d="m5 16 4-8 4 8H5l11-7 3 7-4-12h-3M7 8h4"/></>:<path d="M12 2v20M3 7l18 10M3 17 21 7M8 4l4 4 4-4M8 20l4-4 4 4M3 11l5-2-1-5M21 13l-5 2 1 5"/>}
 </svg>
}

function MiniMap({place,styles}:{place:number;styles?:typeof x}){
 return <span className={styles?.tile ?? x.tile} data-place={place} aria-hidden="true">
  <svg width="100%" height="100%" viewBox="0 0 160 82" preserveAspectRatio="xMidYMid slice">
   <rect width="160" height="82" fill={styles?"#e9edf2":"#f3eadb"}/>
   <g transform={"rotate("+[7,-12,17][place]+" 80 41)"}>
    <path d="M-10 5h42v28h-42zM110 57h34v33h-34z" fill="#aed6b7"/>
    <path d="M-20 40H180M-10 3H180M-10 70H180M35-20V100M80-20V100M124-20V100" stroke="#fff" strokeWidth="5"/>
    {!styles&&Array.from({length:12},(_,i)=><g key={i} transform={"translate("+(40+(i%6)*14)+" "+(i<6?14:53)+")"}>
     <path d="M0 0 4-5h8v10l-4 5H0z" fill="#c9b7a1"/>
     <path d="M0 0 4-5h8L8 0" fill="#fffdfa"/><path d="M8 0 12-5V5l-4 5" fill="#957e68"/>
    </g>)}
    <path d="M-15 94 170-8" stroke="#fff" strokeWidth="11"/><path d="M-15 94 170-8" stroke="#ffc375" strokeWidth="6"/>
   </g>
  </svg><i className={styles?.pin ?? x.pin}/>
 </span>
}

function Lens(){
 return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg>
}
const examples=[["Google Ads","Desayunos a domicilio"],["Resultado orgánico","Arreglo de bicicletas"],["Google Maps","Panadería cerca de mí"]];
export function Street(){
 useServices();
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
  <span className={x.light} data-shop={frame} data-paused={paused} aria-hidden="true">{frame===2&&<i className={x.pin}/>}</span>
  <div className={x.dock}><Lens/><div key={frame}><small>{examples[frame][0]} · Ejemplo</small>{examples[frame][1]}</div>
   <button aria-label={paused?"Reproducir ejemplos":"Pausar ejemplos"} onClick={()=>pause(!paused)}>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={paused?"M4 2v12l10-6Z":"M3 2h4v12H3zM9 2h4v12H9z"}/></svg>
   </button>
  </div>
 </div>
}
const cases=[
 {tab:"Panadería",query:"Panadería en Palermo",place:"Palermo",title:"Desayunos a domicilio",name:"Pan del Sol",url:"pandelsol",copy:"Pedí hoy. Envíos desde las 8.",organic:"La Espiga",domain:"laespiga",headline:"Panadería artesanal en Palermo",info:"Mirá el menú y los horarios.",local:"Pan de Barrio",street:"Honduras"},
 {tab:"Bicicletería",query:"Bicicletería en Caballito",place:"Caballito",title:"Service de bicicletas",name:"Dos Ruedas",url:"dosruedas",copy:"Reservá un turno en Caballito.",organic:"Taller Rueda",domain:"tallerrueda",headline:"Arreglo de bicis en Caballito",info:"Ajuste de frenos y cambios.",local:"Bici Sur",street:"Rivadavia"},
 {tab:"Aire acondicionado",query:"Instalación de aire acondicionado",place:"Belgrano",title:"Instalación de split",name:"Clima Norte",url:"climanorte",copy:"Cotizá la instalación en CABA.",organic:"Aire Claro",domain:"aireclaro",headline:"Instalación de aire en Belgrano",info:"Qué materiales incluye el precio.",local:"Aire BA",street:"Cabildo"}
];
export function Search({styles}:{styles?:typeof x}){
 const view=styles??x;
 const [chosen,pick]=useState(0),[scenario,change]=useState(0);
 const sample=cases[scenario];
 const [journey,start]=useState(0);
 function choose(i:number){
  pick(i);start(n=>n+1);
  track("simulador",["anuncio","organico","maps"][i]);
 }
 const notes=[
  "Anuncio. "+sample.name+" participa en una subasta. En este ejemplo paga cuando alguien hace clic.",
  "SEO. Google considera que la página de "+sample.organic+" responde a la búsqueda. El clic orgánico no se paga.",
  "Maps. Google puede mostrar a "+sample.local+" según la búsqueda, la distancia y la popularidad del negocio."
 ];
 return <div className={view.finder}>
  <div className={view.tabs} role="group" aria-label="Elegí una búsqueda">{cases.map(({tab},i)=><button key={tab} aria-pressed={scenario===i} onClick={()=>{change(i);start(0);track("simulador",["panaderia","bicicletas","climatizacion"][i])}}>{tab}</button>)}</div>
  <div className={view.browser}>
   <div className={view.address}><i aria-hidden="true"/>buscador.example · Simulación</div>
   <div><Lens/><span key={scenario} className={view.query}>{sample.query}</span></div>
   {[[sample.name,sample.url,sample.title,sample.copy],[sample.organic,sample.domain,sample.headline,sample.info]].map(([name,url,title,body],i)=>
    <button key={i} aria-pressed={chosen===i} onClick={()=>choose(i)}>
     <small><i aria-hidden="true"><Brand kind={scenario}/></i>{i?"Orgánico":"Patrocinado"} · {url}.example</small><strong>{title}</strong><span>{body}</span>
     {i===0&&<img key={name} src={media+"posicionamiento/busqueda-"+scenario+".webp"} width="82" height="68" alt="" loading="lazy"/>}
    </button>)}
   <button className={view.map} aria-pressed={chosen===2} onClick={()=>choose(2)}>
    <MiniMap place={scenario} styles={styles}/>
    <small>Maps · {sample.place}</small><strong>{sample.local}</strong>{sample.street}
   </button>
   <aside aria-live="polite"><div key={scenario+"-"+chosen}>{notes[chosen]}</div>
    <div key={journey} className={view.route} data-started={journey>0}>
     <span>Búsqueda</span><span>{["Anuncio","Web","Mapa"][chosen]}</span><span>{["Pedido","Turno","Presupuesto"][scenario]}</span>
    </div>
   </aside>
  </div>
 </div>
}

const months=["Ene","Feb","Mar","Abr","May","Jun"];
const traffic=[10,30,25,55,75,70];
const monthlyAds=[60,50,70,60,50,65];
const names=["Enero","Febrero","Marzo","Abril","Mayo","Junio"];
export function Trend({styles}:{styles?:typeof x}){
 const ui=styles??x;
 const [organic,show]=useState(true),[paid,advertise]=useState(true),[pause,stop]=useState(false);
 const chart=useRef<HTMLDivElement>(null);
 const conversions=Boolean(styles);
 const unit=conversions?"conversiones":"visitas";
 const [month,inspect]=useState(conversions?0:5);
 const [active,setActive]=useState(false);
 const [autoplay,setAutoplay]=useState(conversions);
 useEffect(()=>{
  if(!conversions||!chart.current)return;
  return observeVisibleActivity(chart.current,setActive);
 },[conversions]);
 useEffect(()=>{
  if(!active||!autoplay)return;
  // A manual selection also gets a full second before the next month.
  const timer=window.setTimeout(()=>inspect((month+1)%months.length),1000);
  return ()=>window.clearTimeout(timer);
 },[active,autoplay,month]);
 function pauseAds(){
  const next=paid&&!pause;
  advertise(true);stop(next);inspect(next?3:5);
  track("grafico",next?"pausar":"activar");
 }
 const natural=traffic.map(n=>organic?n:0);
 const sponsored=monthlyAds.map((n,i)=>paid&&(!pause||i<3)?n:0);
 const total=natural.map((n,i)=>n+sponsored[i]);
 const points=(values:number[])=>values.map((v,i)=>(38+i*70)+","+(180-v)).join(" ");
 return <div ref={chart} className={ui.chart} data-paused={pause}>
  <small>{conversions?"Conversiones por mes - Ejemplo de muestra":"Visitas por mes · Ejemplo ficticio"}
   {styles&&<button type="button" className={ui.playback} onClick={()=>setAutoplay(!autoplay)}
    aria-label={autoplay?"Pausar avance de los meses":"Reanudar avance de los meses"}>
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
     <path d={autoplay?"M3 2h3.5v12H3zM9.5 2H13v12H9.5z":"M4 2v12l10-6z"}/>
    </svg>
   </button>}
  </small>
  <div className={ui.legend}>
   <button aria-pressed={organic} onClick={()=>{show(!organic);track("grafico",organic?"ocultar_seo":"ver_seo")}} disabled={organic&&!paid}>SEO</button>
   <button aria-pressed={paid} onClick={()=>{advertise(!paid);stop(false);track("grafico",paid?"ocultar_ads":"ver_ads")}} disabled={paid&&!organic}>Ads</button>
   {organic&&paid&&<span>Total</span>}
  </div>
  <div className={ui.plot}><svg viewBox="0 0 414 213" role="img" aria-label={months.map((m,i)=>m+" "+total[i]+" "+unit).join(", ")}>
   {[0,50,100,150].map(n=><g key={n}><text x="27" y={185-n} textAnchor="end">{n}</text><path d={"M38 "+(180-n)+"h350"} stroke="#ffffff30"/></g>)}
   <path d={styles?"M38 20v165":"M"+(38+month*70)+" 20v165"}
    style={styles?{transform:"translateX("+month*70+"px)"}:undefined}
    className={styles&&month>0?ui.cursor:undefined} stroke="#ffffff80" strokeDasharray="3 4"/>
   {paid&&pause&&<rect x="213" y="20" width="175" height="160" fill="#ff771718"/>}
   {[natural,sponsored,total].map((values,i)=>(i===0?organic:i===1?paid:organic&&paid)&&
    <g key={i} stroke={styles?["var(--seo)","var(--ads)","var(--total)"][i]:["#fff1d9","#ff883e","#84dfd0"][i]}>
     <polyline points={points(values)} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={i===2?"7 6":undefined} fill="none"/>
     {values.map((n,j)=><circle key={j} cx={38+j*70} cy={180-n} r={j===month?6:4} fill="#211c18" strokeWidth="2.5"/>)}
    </g>)}
  </svg>
  <div className={ui.months}>{months.map((m,i)=><button key={m} aria-label={names[i]} aria-pressed={month===i} onClick={()=>{inspect(i);track("grafico","mes_"+m)}}>{m}</button>)}</div>
  </div>
  <div className={ui.reading} aria-live={active&&autoplay?"off":"polite"}><b>{names[month]} · {total[month]}{" "+unit}</b>{natural[month]} de SEO y {sponsored[month]} de Ads
   {pause&&<small>Ads en pausa desde abril. {organic?"En este ejemplo siguen llegando "+unit+" orgánicas.":"Solo estás viendo las "+unit+" pagas."}</small>}
  </div>
  <button className={ui.pause} onClick={pauseAds}>
   {styles&&<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
    <path d={paid&&!pause?"M3 2h3.5v12H3zM9.5 2H13v12H9.5z":"M4 2v12l10-6z"}/>
   </svg>}
   {!paid?"Activar Ads":pause?"Reanudar Ads":"Pausar Ads desde abril"}
  </button>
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
 if(time===0 && budget===1)return 3;
 if(budget===3){
  if(presence===2)return 3;
  return time===0?0:time===1?1:2;
 }
 if(budget===2)return 2;
 if(budget===1)return 1;
 if(presence===2 && time===1)return 3;
 return 0;
}
const images=["portadas/vidriera-ads-1080","organico/taller-720","posicionamiento/calle900","blog/elegir-canal-640"];
const icons=[["edicion/ads-ajustamos","organico/calendario","edicion/ads-chart"],["organico/mapa","organico/mensaje","edicion/ads-ventas"],["edicion/ads-publicamos","organico/contenido","edicion/ads-layers","organico/brujula"]];
const tips=["Primero identifiquemos qué buscan tus clientes.","Revisemos si queda claro qué ofrecés y cómo contactarte.","Antes de sumar visitas, veamos en qué paso se pierden ventas."];
export type AdvisorAppearance = {
 className:string;
 contactClassName:string;
 contactMedia:ReactNode;
 cta:ReactNode;
 resultActions:ReactNode;
};
export function Advisor({children,appearance}:{children:ReactNode;appearance?:AdvisorAppearance}){
 const [answers,set]=useState<number[]>([]);
 const [web,site]=useState(""),[offer,describe]=useState(""),[note,edit]=useState("");
 const dialog=useRef<HTMLDialogElement>(null),heading=useRef<HTMLHeadingElement>(null);
 const [editing,select]=useState<number|null>(null);
 const step=editing??answers.length;
 const finished=step===questions.length;
 const showCover=finished&&!appearance;
 const showCurrentStep=appearance&&!finished;
 const result=advice[recommend(answers)];
 useEffect(()=>{
  if(step!==3&&answers.length!==3)return;
  const panel=heading.current?.closest("[data-result]");
  if(!panel)return;
  const bounds=panel.getBoundingClientRect();
  if(bounds.bottom>window.innerHeight-8||bounds.top<80){
   panel.scrollIntoView({block:"start",behavior:"instant"});
  }
 },[step,answers.length]);
 const recommendation=answers.length===3?["ads","seo","ambos","asesoria"][recommend(answers)]:"sin_recomendacion";
 useEffect(()=>{
  const form=dialog.current;
  const complete=()=>track("email_enviado",recommendation);
  form?.addEventListener("lead-finished",complete);
  return ()=>form?.removeEventListener("lead-finished",complete);
 },[recommendation]);
 function update(values:number[]){
  if(values.length===3)track(editing===null?"recomendacion":"recomendacion_editada",["ads","seo","ambos","asesoria"][recommend(values)]);
  select(null);set(values);
  edit(values.length===3?[...values.map((v,i)=>["Plazo","Situación","Inversión"][i]+": "+questions[i][1][v]),"Sugerencia: "+advice[recommend(values)][0]].join("\n"):"");
  heading.current?.focus({preventScroll:true});
 }
 function respond(i:number){
  if(answers.length===0)track("inicio","recomendador");
  if(editing===null)update([...answers,i]);
  else update(answers.map((v,j)=>j===editing?i:v));
 }
 const message=["Hola, Ideamos. Quisiera asesoramiento sobre posicionamiento web.",web.trim()&&"Mi web es "+web.trim(),offer.trim(),note.trim()].filter(Boolean).join("\n");
 return <>
  <section id="orientacion" className={appearance ? x.quiz+" "+appearance.className : x.quiz}>
   <div className={x.wrap+" "+x.split}>
    {step!==3?<div>
      <span className={a.tag}>Recomendación en 3 pasos</span>
      <h2>¿Qué le conviene a tu negocio?</h2>
      <p>Respondé tres preguntas para saber por dónde empezar.</p>
      {appearance?.cta}
     </div>:
     <div className={x.summary}>
      <span className={a.tag}>Tus respuestas</span>
      <h2>¿Qué le conviene a tu negocio?</h2>
      <div className={x.responses}>
       {["Plazo","Situación","Inversión"].map((label,i)=>
        <button key={label} aria-label={"Editar "+label+". "+questions[i][1][answers[i]]} onClick={()=>{select(i);heading.current?.focus({preventScroll:true})}}>
         {!appearance&&<img width="40" height="40" alt="" src={media+icons[i][answers[i]]+".webp"}/>}
         <span><small>{label}</small>{questions[i][1][answers[i]]}</span>
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" aria-hidden="true"><path d="m15 5 4 4M4 15 16.5 2.5a2.83 2.83 0 0 1 4 4L8 19l-5 1zM13 21h8"/></svg>
        </button>)}
      </div>
      <button className={x.link} onClick={()=>update([])}>Empezar de nuevo</button>
     </div>}
    <div className={x.box} data-result={finished}>
     {!showCover&&<>
      <progress value={showCurrentStep ? step+1 : answers.length} max={questions.length} aria-label={showCurrentStep ? "Pregunta actual" : "Respuestas completas"}/>
      <div><small>{finished?"Nuestra recomendación":<>Pregunta {step+1} de 3</>}</small>
       {!finished&&(step>0||editing!==null)&&<button className={x.link} onClick={()=>{if(editing!==null){select(null);heading.current?.focus({preventScroll:true})}else update(answers.slice(0,-1))}}>Volver</button>}
      </div>
     </>}
     <header className={showCover?x.cover:undefined}>
      {showCover&&<><img alt="" src={media+images[recommend(answers)]+".webp"}/><span className={a.tag}>Nuestra recomendación</span></>}
      <h3 ref={heading} tabIndex={-1} aria-live="polite">{finished?result[0]:questions[step][0]}</h3>
     </header>
     {!finished?questions[step][1].map((answer,i)=>
      <button className={x.option} key={step+answer} aria-pressed={answers[step]===i} onClick={()=>respond(i)}>
       {!appearance&&<img width="38" height="38" loading="lazy" alt="" src={media+icons[step][i]+".webp"}/>}
       {answer}
      </button>):
      <div className={x.result}>
       <p>{answers[0]===0&&answers[2]===1?"Si necesitás consultas ya, evaluemos una campaña corta mientras trabajamos el SEO.":result[1]}</p>
       <div className={x.nextStep}><b>Primer paso</b>{tips[answers[1]]}</div>
       {appearance?.resultActions ?? <div className={x.actions}>
        <a className={x.cta+" site-cta"} href="#contacto-servicio">Consultar con Ideamos</a>
        {result[2]!=="#contacto-servicio"&&<a className={x.link} href={result[2]}>{result[2]==="#servicios"?"Ver ambos servicios":"Ver el servicio"}</a>}
       </div>}
      </div>}
    </div>
   </div>
  </section>
  {children}
  <section id="contacto-servicio" className={appearance?.contactClassName ?? x.end} data-included={answers.length===3}>
   {!appearance&&<img className={x.backdrop} src={media+"posicionamiento/puerta1774.webp"} srcSet={media+"posicionamiento/puerta900.webp 900w, "+media+"posicionamiento/puerta1774.webp 1774w"} sizes="100vw" alt="Un ciclista recibe pan en la puerta de la panadería" width="1774" height="887" loading="lazy"/>}
   <div className={x.wrap+" "+x.split}>
    <div className={x.invite}>
     {appearance&&<span>Asesoramiento</span>}
     <h2>Hablemos de tu negocio. <em>Encontremos tu estrategia</em></h2>
     <p>Contanos qué vendés y en qué zona querés conseguir clientes.</p>
    </div>
    <div className={c.contact+" "+x.form} id="propuesta">
     <label>Tu web <small>(opcional)</small><input value={web} onChange={e=>site(e.target.value)} maxLength={160} inputMode="url" autoCapitalize="none" placeholder="www.tunegocio.com.ar"/></label>
     <label>Qué ofrecés y dónde <small>(opcional)</small><input value={offer} onChange={e=>describe(e.target.value)} maxLength={220} placeholder="Ej. Desayunos en Palermo"/></label>
     {answers.length===3&&<label>Tu recomendación <small>(podés editarla)</small><textarea value={note} onChange={e=>edit(e.target.value)} maxLength={500} rows={4}/></label>}
     <div className={c.channels}><a className={x.cta+" site-cta"} onClick={()=>track("whatsapp_clic",recommendation)} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Consultar por WhatsApp</a>
      {!appearance&&<button className={c.emailLink+" site-cta site-cta-outline"} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>Consultar por email</button>}
     </div>
     {!appearance&&<dialog className={c.emailBox} ref={dialog} aria-labelledby="email-title" data-lenis-prevent="">
      <button className={c.closeEmail} aria-label="Cerrar" onClick={()=>dialog.current?.close()}>×</button>
      <h3 id="email-title">Consultar por email</h3><p>{message}</p>
      <ContactLeadForm service="posicionamiento-web" context={message}/>
     </dialog>}
    </div>
   </div>
   {appearance?.contactMedia}
  </section>
 </>
}
