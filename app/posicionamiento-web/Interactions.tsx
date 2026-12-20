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
export function Search(){
 const [chosen,pick]=useState(0),[scenario,change]=useState(0);
 const sample=cases[scenario];
 const notes=[
  "Anuncio. "+sample.name+" participa en una subasta. En este ejemplo paga cuando alguien hace clic.",
  "SEO. Google considera que la página de "+sample.organic+" responde a la búsqueda. El clic orgánico no se paga.",
  "Maps. Google puede mostrar a "+sample.local+" según la búsqueda, la distancia y la popularidad del negocio."
 ];
 return <div className={x.finder}>
  <div className={x.tabs} role="group" aria-label="Elegí una búsqueda">{cases.map(({tab},i)=><button key={tab} aria-pressed={scenario===i} onClick={()=>change(i)}>{tab}</button>)}</div>
  <div className={x.browser}>
   <div><Lens/><span key={scenario} className={x.query}>{sample.query}</span></div>
   {[[sample.name,sample.url,sample.title,sample.copy],[sample.organic,sample.domain,sample.headline,sample.info]].map(([name,url,title,body],i)=>
    <button key={i} aria-pressed={chosen===i} onClick={()=>pick(i)}>
     <small><i aria-hidden="true">{name[0]}</i>{i?"Orgánico":"Patrocinado"} · {url}.example</small><strong>{title}</strong>{body}
    </button>)}
   <button className={x.map} aria-pressed={chosen===2} onClick={()=>pick(2)}>
    <span className={x.tile} data-place={scenario} aria-hidden="true"><i className={x.pin}/></span>
    <small>Maps · {sample.place}</small><strong>{sample.local}</strong>{sample.street}
   </button>
   <aside aria-live="polite"><div key={scenario+"-"+chosen}>{notes[chosen]}</div></aside>
  </div>
 </div>
}

const months=["Ene","Feb","Mar","Abr","May","Jun"];
const traffic=[10,20,40,50,70,90];
export function Trend(){
 const [organic,show]=useState(true),[paid,advertise]=useState(true),[pause,stop]=useState(false);
 const natural=traffic.map(n=>organic?n:0);
 const sponsored=traffic.map((_,i)=>paid&&(!pause||i<3)?60:0);
 const total=natural.map((n,i)=>n+sponsored[i]);
 const points=(values:number[])=>values.map((v,i)=>(38+i*70)+","+(180-v)).join(" ");
 return <div className={x.chart} data-paused={pause}>
  <small>Visitas por mes · Ejemplo ficticio</small>
  <div className={x.legend}>
   <button aria-pressed={organic} onClick={()=>show(!organic)} disabled={organic&&!paid}>SEO</button>
   <button aria-pressed={paid} onClick={()=>{advertise(!paid);stop(false)}} disabled={paid&&!organic}>Ads</button>
   {organic&&paid&&<span>Total</span>}
  </div>
  <svg viewBox="0 0 414 213" role="img" aria-label={months.map((m,i)=>m+" "+total[i]+" visitas").join(", ")}>
   {[0,50,100,150].map(n=><g key={n}><text x="27" y={185-n} textAnchor="end">{n}</text><path d={"M38 "+(180-n)+"h350"} stroke="#ffffff30"/></g>)}
   {months.map((m,i)=><text x={38+i*70} y="206" key={m} textAnchor="middle">{m}</text>)}
   {paid&&pause&&<rect x="213" y="20" width="175" height="160" fill="#ff771718"/>}
   {[natural,sponsored,total].map((values,i)=>(i===0?organic:i===1?paid:organic&&paid)&&
    <g key={i} stroke={["#fff1d9","#ff883e","#84dfd0"][i]}>
     <polyline points={points(values)} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={i===2?"7 6":undefined} fill="none"/>
     {values.map((n,j)=><circle key={j} cx={38+j*70} cy={180-n} r="4" fill="#211c18" strokeWidth="2.5"/>)}
    </g>)}
  </svg>
  <div className={x.reading} aria-live="polite"><b>Junio · {total[5]} visitas</b>{natural[5]} de SEO y {sponsored[5]} de Ads</div>
  <button className={x.pause} onClick={()=>{advertise(true);stop(paid?!pause:false)}}>{!paid?"Activar Ads":pause?"Reanudar Ads":"Pausar Ads desde abril"}</button>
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
export function Advisor({children}:{children:ReactNode}){
 const [answers,set]=useState<number[]>([]);
 const [web,site]=useState(""),[offer,describe]=useState(""),[note,edit]=useState("");
 const dialog=useRef<HTMLDialogElement>(null),heading=useRef<HTMLHeadingElement>(null);
 const [editing,select]=useState<number|null>(null);
 const step=editing??answers.length;
 const result=advice[recommend(answers)];
 useEffect(()=>{
  if(step!==3)return;
  const panel=heading.current?.parentElement;
  if(!panel)return;
  const bounds=panel.getBoundingClientRect();
  if(bounds.bottom>window.innerHeight-8||bounds.top<80){
   panel.scrollIntoView({block:"start",behavior:"instant"});
  }
 },[step]);
 function update(values:number[]){
  select(null);set(values);
  edit(values.length===3?[...values.map((v,i)=>["Plazo","Situación","Inversión"][i]+": "+questions[i][1][v]),"Sugerencia: "+advice[recommend(values)][0]].join("\n"):"");
  heading.current?.focus({preventScroll:true});
 }
 function respond(i:number){
  if(editing===null)update([...answers,i]);
  else update(answers.map((v,j)=>j===editing?i:v));
 }
 const message=["Hola, Ideamos. Quisiera asesoramiento sobre posicionamiento web.",web.trim()&&"Mi web es "+web.trim(),offer.trim(),note.trim()].filter(Boolean).join("\n");
 return <>
  <section id="orientacion" className={x.quiz}>
   <div className={x.wrap+" "+x.split}>
    <div><span className={a.tag}>Recomendación en 3 pasos</span><h2>¿Qué le conviene a tu negocio?</h2><p>Contanos tu situación y te sugerimos por dónde empezar.</p></div>
    <div className={x.box} data-result={step===3}>
     <progress value={answers.length} max="3" aria-label="Respuestas completas"/>
     <div><small>{step===3?"Nuestra sugerencia":"Pregunta "+(step+1)+" de 3"}</small>
      {(step>0||editing!==null)&&<button className={x.link} onClick={()=>editing!==null?select(null):update(step===3?[]:answers.slice(0,-1))}>{step===3?"Empezar de nuevo":"Volver"}</button>}
     </div>
     {step===3&&<img className={x.banner} alt="" src={media+images[recommend(answers)]+".webp"}/>}
     <h3 ref={heading} tabIndex={-1} aria-live="polite">{step===3?result[0]:questions[step][0]}</h3>
     {step<3?questions[step][1].map((answer,i)=><button className={x.option} key={step+answer} aria-pressed={answers[step]===i} onClick={()=>respond(i)}><img width="38" height="38" loading="lazy" alt="" src={media+icons[step][i]+".webp"}/>{answer}</button>):
      <div className={x.result}>
       <p>{tips[answers[1]]} {answers[0]===0&&answers[2]===1?"Si necesitás consultas ya, evaluemos una campaña corta mientras trabajamos el SEO.":result[1]}</p>
       <div className={x.edit}>Editar{["Plazo","Situación","Inversión"].map((label,i)=><button key={label} onClick={()=>{select(i);heading.current?.focus({preventScroll:true})}}>{label}</button>)}</div>
       {result[2]!=="#contacto-servicio"&&<a className={x.link} href={result[2]}>{result[2]==="#servicios"?"Ver ambos servicios":"Ver el servicio"}</a>}
       <a className={x.cta} href="#contacto-servicio">Consultar con Ideamos</a>
      </div>}
    </div>
   </div>
  </section>
  {children}
  <section id="contacto-servicio" className={x.end} data-included={answers.length===3}>
   <div className={x.wrap+" "+x.split}>
    <div className={x.invite}>
     <img src={media+"posicionamiento/puerta1774.webp"} srcSet={media+"posicionamiento/puerta900.webp 900w, "+media+"posicionamiento/puerta1774.webp 1774w"} sizes="(max-width:760px) 100vw, 60vw" alt="Un ciclista recibe pan en la puerta de la panadería" width="1774" height="887" loading="lazy"/>
     <h2>Hablemos de tu negocio. <em>Encontremos tu estrategia.</em></h2>
     <p>Contanos qué vendés, dónde trabajás y qué querés conseguir. Te ayudamos a decidir si empezar con SEO, Google Ads o ambos.</p>
    </div>
    <div className={c.contact+" "+x.form} id="propuesta">
     <label>Tu web <small>(opcional)</small><input value={web} onChange={e=>site(e.target.value)} maxLength={160} inputMode="url" autoCapitalize="none" placeholder="www.tunegocio.com.ar"/></label>
     <label>Qué ofrecés y dónde <small>(opcional)</small><input value={offer} onChange={e=>describe(e.target.value)} maxLength={220} placeholder="Ej. Desayunos en Palermo"/></label>
     {answers.length===3&&<label>Tu recomendación <small>(podés editarla)</small><textarea value={note} onChange={e=>edit(e.target.value)} maxLength={500} rows={4}/></label>}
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
