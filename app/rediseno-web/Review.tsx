"use client";
import {useReportWebVitals} from "next/web-vitals";
import {buttonContact,contactDestination} from "../../lib/measurement";
import {useEffect,useRef,useState} from "react";
import {measure} from "../diseno-web-industrial/Journey";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import LocalReview from "./LocalReview";
import {useIntent} from "./Intent";
import Check from "./Check";
import s from "./page.module.css";
import FilePicker from "./FilePicker";

const wa=(text:string)=>"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(text);
const subjects:Record<string,string>={
 redmix:"Me interesa comparar mi sitio con una propuesta nueva.",
 calculadora:"Quiero mejorar las consultas que recibo desde mi web.",
 migracion:"Quiero rediseñar mi sitio y conservar el posicionamiento y los correos.",
 precios:"Quiero conocer el presupuesto y los plazos del rediseño.",
 ia:"Me interesa que mis servicios se entiendan en Google y las búsquedas con IA.",
 casos:"Vi los proyectos de Ideamos y quiero cotizar un rediseño."
};
const reportVitals:Parameters<typeof useReportWebVitals>[0]=({name,value,rating})=>{
 if(["LCP","CLS","INP"].includes(name)){
   measure("vital",{metric_name:name,metric_value:Number(value.toFixed(4)),rating});
 }
};
export function Follow(){
 useReportWebVitals(reportVitals);
 const [section,set]=useState("");
 const {brief}=useIntent();
 useEffect(()=>{
  const main=document.querySelector<HTMLElement>('main[data-sector="rediseno"]')!;
  const sections=Array.from(main.querySelectorAll("section[id]"));
  const floating=document.querySelector<HTMLAnchorElement>(".floating-whatsapp");
  const original=floating?.href;
  let frame=0;
  let last=scrollY;
  let upward=false;
  let areaName="general";
  const revision=main.querySelector("#revision")!;
  const hero=main.querySelector("#hero")!;
  const controls=Array.from(main.querySelectorAll("button,input,summary,a"));
  const occupied=new Set<Element>();
  let observer:IntersectionObserver|undefined;
  function watchControls(){
   observer?.disconnect();
   occupied.clear();
   if(innerWidth<=700&&window.IntersectionObserver){
    observer=new IntersectionObserver(entries=>{
     for(const entry of entries){
      if(entry.isIntersecting)occupied.add(entry.target);
      else occupied.delete(entry.target);
     }
     schedule();
    },{rootMargin:"-"+Math.max(0,innerHeight-96)+"px 0px 0px 0px"});
    controls.forEach(el=>observer?.observe(el));
   }
   schedule();
  }
  function update(){
   frame=0;
   const y=innerHeight*.48;
   const current=sections.find(el=>{const r=el.getBoundingClientRect();return r.top<=y&&r.bottom>=y})?.id||"general";
   const mobile=innerWidth<=700;
   if(Math.abs(scrollY-last)>6){upward=scrollY<last;last=scrollY}
   const atForm=revision.getBoundingClientRect().top<=innerHeight;
   const blocked=mobile&&occupied.size>0;
   const visible=mobile&&upward&&!blocked&&!atForm&&hero.getBoundingClientRect().bottom<70&&
    !main.querySelector("input:focus,dialog[open]");
   set(visible?current:"");
   areaName=current;
   if(floating){
    const message=wa("Hola, Ideamos. "+(subjects[current]||"Quiero consultar por el rediseño de mi web.")+brief);
    if(floating.href!==message)floating.href=message;
   }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update)}
  function click(e:MouseEvent){
   const el=(e.target as Element).closest("a,button");
   if(!el||(!main.contains(el)&&el!==floating))return;
   const area=el===floating?areaName:el.closest("section,header")?.id||"general";
   if(el.matches('a[href*="wa.me/"]'))measure("contact_intent",{area,method:"whatsapp"});
   else if(el.matches('a[href*="/casos-de-exito/"]'))measure("case_open",{area});
   else if(area==="redmix"||area==="orientacion") {
    main.dataset.touch=area;
    measure("interaction",{area,action:el.textContent?.trim().slice(0,32)||"control"});
   }
   schedule();
  }
  watchControls();
  window.addEventListener("resize",watchControls);
  const events=["scroll","focusin","focusout"];
  events.forEach(type=>window.addEventListener(type,schedule,{passive:true}));
  document.addEventListener("click",click,true);
  document.addEventListener("close",schedule,true);
  return ()=>{observer?.disconnect();window.removeEventListener("resize",watchControls);cancelAnimationFrame(frame);events.forEach(type=>window.removeEventListener(type,schedule));document.removeEventListener("click",click,true);document.removeEventListener("close",schedule,true);if(floating&&original){floating.href=original}};
 },[brief]);
 return section?<a href="#revision" className={s.follow} onClick={()=>measure("review_jump",{area:section})}>Analizar mi web</a>:null;
}
function clean(raw:string){
 const value=raw.trim();
 if(/\s|\\|@/.test(value)||/^(?!https?:)[a-z]+:/i.test(value))throw Error();
 const url=new URL(/^https?:\/\//i.test(value)?value:"https://"+value);
 if(url.port||!/^([a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(url.hostname)||/\.(local|internal|localhost|test|invalid)$/.test(url.hostname))throw Error();
 url.search="";url.hash="";
 return url.href;
}
const metrics=[
 ["performance","Rendimiento","Revisá el peso de la portada y los scripts que retrasan la primera pantalla."],
 ["accessibility","Accesibilidad","Probá el contraste, los nombres de los botones y la navegación con teclado."],
 ["seo","SEO técnico","Revisá los títulos, los enlaces y si la página admite indexación."]
] as const;
type Report={requestedUrl:string;finalUrl?:string;configSettings:{formFactor:string};categories:Record<string,{score:number}>;audits:Record<string,{numericValue:number}>};
function readReport(r:Report,url:string){
 if(clean(r.requestedUrl)!==url||r.configSettings.formFactor!=="mobile")throw Error();
 const scores=metrics.map(([key])=>r.categories[key].score);
 const lcp=r.audits["largest-contentful-paint"].numericValue;
 if(!scores.every(n=>Number.isFinite(n)&&n>=0&&n<=1)||!Number.isFinite(lcp)||lcp<0)throw Error();
 return {scores,lcp};
}
export function Contact(){
 const {brief,edit,draft}=useIntent();
 const url=draft.raw;
 const [state,status]=useState("idle");
 const [fileError,showError]=useState("");
 const [report,result]=useState<ReturnType<typeof readReport>>();
 const request=useRef(0);
 const [previous,remember]=useState(url);
 if(previous!==url){remember(url);showError("");result(undefined);status("idle")}
 useEffect(()=>{request.current++},[url]);
 let site="";
 try{site=clean(url)}catch{}
 const message="Hola, Ideamos. Quiero que revisen mi web."+brief+(report?" Mi prueba móvil dio "+metrics.map(([,name],i)=>name+" "+Math.round(report.scores[i]*100)).join(", ")+".":"");
 function finish(data:Report){
   result(readReport(data,site));status("done");measure("review_complete",{device:"mobile"});
   document.querySelector<HTMLElement>("main[data-sector]")!.dataset.touch="diagnostico";
 }
 return <section className={s.close} id="revision"><div className={s.grid}>
 <div><p className={s.label}>Autoevaluación comercial</p><h2>¿Es fácil comprar o pedirte precio?</h2><p>Recorré tu web como si fueras cliente. Con tus cinco respuestas te mostramos qué mejorar primero.</p>
 <a className={s.textLink} href="#consulta-web">Prefiero hablar con Ideamos</a></div>
 <Check key={draft.revision} onResult={report=>edit({report})}/></div>
 <div id="consulta-web" className={s.finale}><div className={s.wrap}>
 <div><h2>¿Qué te gustaría <em>vender más?</em></h2><p>Pasanos tu web y contanos qué servicio o producto querés impulsar. Te orientamos sobre qué cambiar, qué conservar y cuánto puede costar.</p></div>
 <form noValidate onSubmit={e=>{
   e.preventDefault();
   if(url&&!site){
     status("invalid");
     e.currentTarget.querySelector<HTMLInputElement>("#web")?.focus();
     return;
   }
   e.currentTarget.dispatchEvent(new Event("ideamos-contacto",{bubbles:true}));
   measure("contact_intent",{area:"revision",method:"whatsapp",report:report?1:0});
   buttonContact("rediseno");
   window.location.assign(contactDestination(wa(message)));
 }}>
 <label htmlFor="web">Dirección de tu web (opcional)</label>
 <input id="web" placeholder="tuempresa.com.ar" type="text" autoComplete="url" inputMode="url" maxLength={400} value={url} aria-invalid={state==="invalid"} onChange={e=>{try{edit({raw:e.target.value,url:clean(e.target.value)})}catch{edit({raw:e.target.value,url:""})}status("idle");result(undefined)}} aria-describedby={state==="invalid"?"web-error":undefined}/>
 {state==="invalid"&&<p id="web-error" role="alert">Revisá la dirección. Por ejemplo, ideamos.com.ar</p>}
 <button className={s.cta+" site-cta"} type="submit">Quiero que revisen mi web</button>
 <small>Se abre WhatsApp{draft.report?" con tu autoevaluación":""}. Vos decidís si enviás el mensaje.</small>
 <details id="opciones-avanzadas" className={s.advanced}><summary>Opciones avanzadas</summary>
 <p className={s.label}>Diagnóstico móvil</p>
 <small>Google recibe la dirección sin parámetros y abre la prueba móvil en otra pestaña. Usá solo páginas públicas.</small>
 <button type="button" onClick={()=>{
   if(!site){status("invalid");return}

   measure("review_start",{device:"mobile"});
   const test=new URL("https://pagespeed.web.dev/analysis");
   test.searchParams.set("url",site);
   test.searchParams.set("form_factor","mobile");
   window.open(test.href,"_blank","noopener,noreferrer");
 }} className={s.direct}>Abrir Google PageSpeed</button>
 <div className={s.import}><details><summary>Usar un informe de Lighthouse</summary><p>Ingresá arriba la dirección evaluada y elegí el JSON móvil de esa URL. Se procesa en tu navegador.</p>
 <FilePicker key={url} onChange={async e=>{
  const input=e.currentTarget;const file=input.files?.[0];if(!file)return;
  const id=++request.current;
  input.value="";
  result(undefined);showError("");
  if(!site){showError("Ingresá primero la dirección de tu web y volvé a elegir el informe.");return}
  if(file.size>15000000){showError("El informe supera los 15 MB. Elegí un archivo más chico.");return}
  try{
    const data=JSON.parse(await file.text());
    if(id===request.current)finish(data);
  }catch{if(id===request.current)showError("Elegí el JSON móvil de esta dirección con los datos de rendimiento, accesibilidad y SEO.")}
 }}/>
 {fileError&&<p role="alert">{fileError}</p>}
 <div aria-live="polite">
 {report&&<div className={s.report}><strong>Tu web en celular · Lighthouse</strong>
 {metrics.map(([key,name],i)=><div className={s.score} key={key}><span>{name}</span><meter min={0} max={100} low={50} high={90} optimum={100} aria-label={name} value={Math.round(report.scores[i]*100)}/><b>{Math.round(report.scores[i]*100)}/100</b></div>)}
 <p>Contenido principal visible en {(report.lcp/1000).toLocaleString("es-AR",{maximumFractionDigits:2})} s en esta simulación.</p>
 <p>{Math.min(...report.scores)>=.9?"Probá ahora si un cliente puede pedir precio desde el celular sin tener que buscar el contacto.":metrics[report.scores.indexOf(Math.min(...report.scores))][2]}</p></div>}
 </div>
 </details></div>
 <LocalReview/></details>
 </form></div></div></section>
}

export function QuickReview(){
 const [error,show]=useState(false);
 const {brief,edit,draft}=useIntent();
 return <form className={s.quick} onSubmit={e=>{
 e.preventDefault();
 let url;
 try{url=clean(String(new FormData(e.currentTarget).get("site")))}catch{show(true);return}
 e.currentTarget.dispatchEvent(new Event("ideamos-contacto",{bubbles:true}));
 measure("contact_intent",{area:"portada",method:"whatsapp"});
 buttonContact("rediseno");window.location.assign(contactDestination(wa("Hola, Ideamos. Quiero rediseñar "+url+". ¿Podemos revisar qué conviene cambiar y qué mantener?"+brief.replace(" Mi web es "+draft.url+"\n",""))))
 }}>
 <label htmlFor="site">¿Qué web te gustaría renovar?</label>
 <div><input type="text" name="site" id="site" value={draft.raw} autoComplete="url" inputMode="url" required maxLength={400} placeholder="tuempresa.com.ar" aria-describedby={error&&!draft.url?"site-error":undefined} aria-invalid={error&& !draft.url} onChange={e=>{show(false);try{edit({raw:e.target.value,url:clean(e.target.value)})}catch{edit({raw:e.target.value,url:""})}}}/><button className="site-cta" type="submit" aria-label="Quiero renovar mi web por WhatsApp">Quiero renovar mi web</button></div>
 {error&&!draft.url&&<small id="site-error" role="alert">Revisá el dominio. Por ejemplo, ideamos.com.ar</small>}
 <a href="#revision">Hacer la autoevaluación</a>
 </form>
}
