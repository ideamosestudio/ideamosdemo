"use client";
import {useEffect,useRef,useState} from "react";
import {measure} from "../diseno-web-industrial/Journey";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import Check from "./Check";
import ArrowIcon from "../../components/ArrowIcon";
import s from "./page.module.css";

const wa=(text:string)=>"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(text);
const subjects:Record<string,string>={
 redmix:"Me interesa comparar mi sitio con una propuesta nueva.",
 calculadora:"Quiero mejorar las consultas que recibo desde mi web.",
 migracion:"Quiero rediseñar mi sitio y conservar el posicionamiento y los correos.",
 precios:"Quiero conocer el presupuesto y los plazos del rediseño.",
 ia:"Me interesa que mis servicios se entiendan en Google y las búsquedas con IA.",
 casos:"Vi los proyectos de Ideamos y quiero cotizar un rediseño."
};
export function Follow(){
 const [section,set]=useState("");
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
  function update(){
   frame=0;
   const y=innerHeight*.48;
   const current=sections.find(el=>{const r=el.getBoundingClientRect();return r.top<=y&&r.bottom>=y})?.id||"general";
   const mobile=innerWidth<=700;
   if(Math.abs(scrollY-last)>6){upward=scrollY<last;last=scrollY}
   const atForm=revision.getBoundingClientRect().top<=innerHeight;
   const blocked=mobile&&controls.some(control=>{
    const r=control.getBoundingClientRect();
    return r.height&&r.top<innerHeight&&r.bottom>innerHeight-90;
   });
   const visible=mobile&&upward&&!blocked&&!atForm&&hero.getBoundingClientRect().bottom<70&&
    !main.querySelector("input:focus,dialog[open]");
   set(visible?current:"");
   areaName=current;
   if(floating){
    floating.toggleAttribute("data-covered",atForm||!!blocked);
    const message=wa("Hola, Ideamos. "+(subjects[current]||"Quiero consultar por el rediseño de mi web."));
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
  update();
  const events=["scroll","resize","focusin","focusout"];
  events.forEach(type=>window.addEventListener(type,schedule,{passive:true}));
  document.addEventListener("click",click,true);
  document.addEventListener("close",schedule,true);
  return ()=>{cancelAnimationFrame(frame);events.forEach(type=>window.removeEventListener(type,schedule));document.removeEventListener("click",click,true);document.removeEventListener("close",schedule,true);if(floating&&original){floating.href=original;floating.removeAttribute("data-covered")}};
 },[]);
 return section?<a href="#revision" className={s.follow} onClick={()=>measure("review_jump",{area:section})}>Analizar mi web <ArrowIcon/></a>:null;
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
 const [summary,setSummary]=useState("");
 const [url,set]=useState("");
 const [state,status]=useState("idle");
 const [report,result]=useState<ReturnType<typeof readReport>>();
 const request=useRef<AbortController|null>(null);
 useEffect(()=>()=>request.current?.abort(),[]);
 let site="";
 try{site=clean(url)}catch{}
 const message="Hola, Ideamos. Quiero que revisen mi web"+(site?" en "+site:"")+"."+summary+(report?" Mi prueba móvil dio "+metrics.map(([,name],i)=>name+" "+Math.round(report.scores[i]*100)).join(", ")+".":"");
 function finish(data:Report){
   result(readReport(data,site));status("done");measure("review_complete",{device:"mobile"});
   document.querySelector<HTMLElement>("main[data-sector]")!.dataset.touch="diagnostico";
 }
 return <section className={s.close} id="revision"><div className={s.grid}>
 <div><p className={s.label}>Diagnóstico comercial</p><h2>Probá tu web como si fueras cliente.</h2><p>Elegí un producto o servicio. Respondé cinco preguntas y llevate una primera recomendación. Podés hacerlo sin dejar tus datos.</p>
 <a className={s.textLink} href="#consulta-web">Ir a la prueba técnica o a WhatsApp <ArrowIcon direction="down"/></a></div>
 <Check onResult={setSummary}/></div>
 <div id="consulta-web" className={s.grid}><div><p className={s.label}>Diagnóstico móvil</p><h2>¿Qué frena tu web?</h2><p>Para medir la carga, la accesibilidad y el SEO técnico, probá tu página en Google o usá un informe de Lighthouse.</p></div>
 <form onSubmit={async e=>{
   e.preventDefault();
   if(!site){status("invalid");return}
   set(site);
   const controller=new AbortController();
   request.current?.abort();request.current=controller;
   const timer=setTimeout(()=>controller.abort(),45000);
   status("loading");result(undefined);measure("review_start",{device:"mobile"});
   try{
     const endpoint=new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
     endpoint.searchParams.set("url",site);endpoint.searchParams.set("strategy","mobile");
     metrics.forEach(([key])=>endpoint.searchParams.append("category",key));
     const response=await fetch(endpoint,{signal:controller.signal,credentials:"omit",referrerPolicy:"no-referrer"});
     if(!response.ok)throw Error();
     const data=await response.json();
     if(request.current===controller)finish(data.lighthouseResult);
   }catch{if(request.current===controller){status("fallback");measure("review_unavailable",{})}}
   finally{clearTimeout(timer)}
 }}>
 <label htmlFor="web">Dirección pública de tu web</label>
 <input id="web" placeholder="tuempresa.com.ar" type="text" autoComplete="url" inputMode="url" maxLength={400} value={url} aria-invalid={state==="invalid"} onChange={e=>{request.current?.abort();request.current=null;set(e.target.value);status("idle");result(undefined)}} required/>
 {state==="invalid"&&<p role="alert">Revisá la dirección. Por ejemplo, ideamos.com.ar</p>}
 <small>Al analizar, enviás la dirección pública sin parámetros a Google PageSpeed Insights. Usá solo páginas públicas.</small>
 <button className={s.cta} disabled={state==="loading"}>{state==="loading"?"Analizando en Google…":"Analizar mi web"} <ArrowIcon/></button>
 <div aria-live="polite">
 {state==="loading"&&<p>La prueba puede tardar hasta 45 segundos.</p>}
 {state==="fallback"&&<div className={s.report}><strong>Google no devolvió la medición.</strong><p>Podés correr la prueba móvil directamente en PageSpeed o pedirnos una revisión.</p>
 <a target="_blank" rel="noreferrer" href={"https://pagespeed.web.dev/analysis?url="+encodeURIComponent(site)+"&form_factor=mobile"}>Abrir PageSpeed <ArrowIcon/></a>
 <details><summary>Usar un informe de Lighthouse</summary><p>Importá el JSON móvil de esta URL. Se procesa en tu navegador.</p>
 <input aria-label="Informe móvil JSON" type="file" accept=".json" onChange={async e=>{
  const input=e.currentTarget;const file=input.files?.[0];if(!file)return;
  const id=request.current;
  try{if(file.size>15000000)throw Error();const data=JSON.parse(await file.text());if(id===request.current)finish(data)}
  catch{if(id===request.current)input.setCustomValidity("Revisá la URL, el formato móvil y las tres categorías.")}
  if(id===request.current){input.reportValidity();input.setCustomValidity("");input.value=""}
 }}/></details></div>}
 {report&&<div className={s.report}><strong>Tu web en celular · Lighthouse</strong>
 {metrics.map(([key,name],i)=><div className={s.score} key={key}><span>{name}</span><b>{Math.round(report.scores[i]*100)}/100</b></div>)}
 <p>Contenido principal visible en {(report.lcp/1000).toLocaleString("es-AR",{maximumFractionDigits:2})} s en esta simulación.</p>
 <p>{Math.min(...report.scores)>=.9?"Probá ahora si un cliente puede pedir precio desde el celular sin tener que buscar el contacto.":metrics[report.scores.indexOf(Math.min(...report.scores))][2]}</p></div>}
 </div>
 <button className={s.direct} type="button" onClick={()=>{if(url&&!site){status("invalid");return}measure("contact_intent",{area:"revision",method:"whatsapp",report:report?1:0});window.location.assign(wa(message))}}>Quiero que revisen mi web <ArrowIcon/></button>
 <small>Se abre WhatsApp{summary?" con tu autoevaluación":""}. Vos decidís si enviás el mensaje.</small>
 </form></div></section>
}
