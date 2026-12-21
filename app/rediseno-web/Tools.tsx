"use client";

import Depth from "../../components/Depth";
import {useEffect,useRef,useState} from "react";
import {measure} from "../diseno-web-industrial/Journey";
import {conserveMotion} from "../diseno-web-industrial/motion";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {useIntent,problems} from "./Intent";
import s from "./page.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const redmixNotes=[
 ["Portada","La portada muestra el trabajo en contexto y deja el pedido de presupuesto a la vista."],
 ["Servicios","Las dos opciones se leen en el título. El visitante puede elegir cuál consultar sin abrir el menú."],
 ["Presupuesto","Cambiamos «Contactanos» por «Solicitar presupuesto». El cliente sabe qué puede pedir antes de tocar el botón."]
] as const;
export function Compare(){
  const {draft}=useIntent();
  const intro=[
   "Una foto de tu trabajo y una propuesta clara ayudan a que el cliente confíe en vos desde la portada.",
   "Si ya te visitan, probá pedir precio desde tu celular. En el rediseño dejamos el contacto al lado de cada servicio.",
   "Le damos a cada servicio su propio espacio. Así, tus clientes saben qué ofrecés hoy y dónde consultar.",
   "Dejamos la portada y los servicios listos para que tu equipo pueda actualizar fotos y textos sin pedir ayuda."
  ];
  const project="Redmix";
  const notes=redmixNotes;
  const moved=useRef(false);
  const [before,position]=useState(44);
  const frameId=useRef(0);
  useEffect(()=>()=>cancelAnimationFrame(frameId.current),[]);
  function setBefore(n:number){cancelAnimationFrame(frameId.current);position(n)}
  function play(){
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){setBefore(0);return}
    setBefore(100);
    const start=performance.now();
    function tick(now:number){
      const t=Math.min(1,Math.max(0,(now-start)/1800));
      position(Math.round(50+50*Math.cos(Math.PI*t)));
      if(t<1)frameId.current=requestAnimationFrame(tick)
    }
    frameId.current=requestAnimationFrame(tick);
  }
  const [phone,setPhone]=useState(false);
  const [original,showOriginal]=useState(false);
  const [note,setNote]=useState(0);
  const [expanded,expand]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const content=<>
    <div className={s.bar}>
      <button aria-pressed={!phone} onClick={()=>setPhone(false)}>Escritorio</button>
      <button aria-pressed={phone} onClick={()=>{setPhone(true);measure("compare",{project,device:"mobile"})}}>Celular</button>
      <button onClick={()=>{if(expanded)dialog.current?.close();else {expand(true);dialog.current?.showModal()}}}>{expanded?"Cerrar ×":"Ampliar"}</button>
    </div>
    {phone?<div className={s.phones}>
      <div className={s.switcher} role="group" aria-label="Versión de la portada">
        <button aria-pressed={original} onClick={()=>showOriginal(true)}>Antes</button>
        <button aria-pressed={!original} onClick={()=>showOriginal(false)}>Después</button>
      </div>
      {["antes","despues"].map((v,i)=><figure key={v} data-visible={original===(i===0)}>
        <figcaption>{i?"Después":"Antes"}</figcaption>
        <img src={base+"/media/rediseno/"+v+".webp"} width="780" height="1620"
          alt={i?"Redmix después del rediseño, con el botón Solicitar presupuesto":"Redmix antes del rediseño, con el botón Contactanos"}/>
      </figure>)}
    </div>:<>
    <figure className={s.figure}>
      <div className={s.slider} data-mark={before===0?note:undefined}>
        {["despues","antes"].map((version,i)=>{
          const url=base+"/media/redmix-"+version;
          return <picture key={url}>
          {!expanded&&<source media="(max-width:480px)" srcSet={url+"-640.webp"}/>}
          <img src={url+".webp"} srcSet={url+"-640.webp 640w, "+url+".webp 1366w"} sizes={expanded?"96vw":"(max-width:850px) 88vw, 50vw"} width="1366" height="768" alt={i?"Portada anterior de Redmix con foto de obra y botón Contactanos":"Portada renovada con camión en obra y acceso al presupuesto"} loading="lazy" style={i?{clipPath:"inset(0 "+(100-before)+"% 0 0)"}:undefined}/></picture>;
        })}
        <span style={{left:before+"%"}} aria-hidden="true"><b><svg width="24" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 2v14M15 2v14"/></svg></b></span>
        <input type="range" aria-label={"Comparar las portadas de "+project} aria-valuetext={before+"% de la primera portada"} value={before} onChange={e=>{setBefore(+e.target.value);if(!moved.current){measure("compare",{project,device:"desktop"});moved.current=true}}}/>
      </div>
      <figcaption><button onClick={()=>setBefore(100)}>Antes</button><button onClick={play}>Ver cambio</button><button onClick={()=>setBefore(0)}>Después</button></figcaption>
    </figure>
    <div className={s.notes}>{notes.map(([name],i)=><button key={name} aria-pressed={i===note} onClick={()=>{setNote(i);setBefore(0)}}>{name}</button>)}</div>
    <p aria-live="polite">{notes[note][1]}</p>
    </>}
  </>;
  return <section id="redmix" className={s.redmix}><div className={s.grid}>
    <div>
      <p className={s.label}>Antes y después del rediseño web</p>
      <h2>¿Es fácil pedirte presupuesto?</h2>
      <p>{intro[draft.problem]??"Mostramos qué ofrecés y dejamos el botón para pedir precio a la vista desde el primer momento."}</p>
      <a className={s.textLink} href="#consulta-web">Quiero que revisen mi web</a>
      <div className={s.clientExample}>
        <p className={s.label}>Un ejemplo de Ideamos</p>
        <div className={s.story}>
          <p>En Redmix, el cliente puede pedir presupuesto desde la portada. Si consulta desde una ficha, el mensaje de WhatsApp ya incluye el producto.</p>
          <a className={s.textLink} href={base+"/casos-de-exito/"+project.toLowerCase()+"/"}>Ver el caso de {project}</a>
        </div>
      </div>
    </div>
    <div className={s.compare} onPointerDown={e=>{e.currentTarget.dataset.touched="true"}} onKeyDown={e=>{e.currentTarget.dataset.touched="true"}}>{content}<dialog className={s.zoom} ref={dialog} aria-label={project+" en pantalla completa"} onClose={()=>expand(false)}>{expanded&&content}</dialog></div></div></section>
}
const choices=[
  [problems[0],"Mostrá la calidad de tu trabajo","Renovamos la portada con tus mejores proyectos y contamos qué resolviste en cada uno. Así, quien llega por primera vez tiene motivos para elegirte.","imagen"],
  [problems[1],"Que pedirte precio sea fácil","Revisamos el recorrido desde el celular. Dejamos el contacto junto a cada servicio para que te escriban con el pedido claro, sin completar un formulario largo.","contacto"],
  [problems[2],"Dale lugar a lo que querés vender","Reorganizamos la web alrededor de tus servicios actuales. Cada uno tiene su página para que puedan encontrarlo en Google y pedirte una propuesta.","oferta"],
  [problems[3],"Publicá a tu ritmo","Dejamos tu web lista para que tu equipo actualice precios, fotos y productos. Te enseñamos a hacerlo con un cambio real de tu catálogo.","woocommerce"]
];

export function Guide(){
  const {draft,edit,brief}=useIntent();
  const selected=Math.max(0,draft.problem);
  function choose(index:number){
    edit({problem:index});
    if(window.matchMedia("(max-width:900px)").matches) requestAnimationFrame(()=>{
      const panel=document.getElementById("recomendacion");
      if(panel && panel.getBoundingClientRect().bottom>window.innerHeight-28)
        panel.scrollIntoView({block:"center",behavior:conserveMotion()||window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    });
  }
  const [,title,description,photo]=choices[selected];
  const msg="Hola, Ideamos. Quiero revisar mi web."+brief+(draft.problem<0?" "+problems[0]+".":"")+" ¿Por dónde empezamos?";
  return <section className={s.guide} id="orientacion"><div className={s.grid}>
    <div className={s.choiceList}>
      <p className={s.label}>¿Cuándo conviene rediseñar?</p>
      <h2>¿Qué cambiarías de tu web?</h2>
      <div role="group" aria-label="Elegí una situación">{choices.map(([option],i)=>
        <button key={option} aria-controls="recomendacion" aria-pressed={selected===i} onClick={()=>choose(i)}>{option}</button>
      )}</div>
    </div>
    <div data-parallax-zone="" className={s.answer} id="recomendacion"><Depth/>
      <img data-pan="" key={photo} src={base+"/media/edicion/"+photo+".webp"} alt="" loading="lazy" width="621" height="621" data-shot={photo}/>
      <div aria-live="polite" aria-atomic="true"><div key={title}><h3>{title}</h3><p>{description}</p></div></div>
      <a className={s.cta+" site-cta"} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Hablar de mi web</a>
    </div>
  </div></section>
}

const fields=[
 ["Visitas al mes",100000000],["Consultas al mes",100000000],["Ventas por cada 100 consultas",100],["Venta promedio en pesos",10000000000],["Consultas extra por mes",100000000]
] as const;
const pesos=new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0});
function Projection({amount}:{amount:number}){
 const value=useRef<HTMLElement>(null);
 const last=useRef(amount);
 useEffect(()=>{
   const el=value.current;
   const from=last.current;
   last.current=amount;
   if(!el||from===amount||conserveMotion()||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const start=performance.now();
   let frame=0;
   function tick(time:number){
     const t=Math.max(0,Math.min(1,(time-start)/420));
     if(el)el.textContent=pesos.format(from+(amount-from)*(1-(1-t)**3));
     if(t<1)frame=requestAnimationFrame(tick);
   }
   frame=requestAnimationFrame(tick);
   return ()=>cancelAnimationFrame(frame);
 },[amount]);
 return <div className={s.annual}><b>En 12 meses</b><output aria-label={"Proyección anual "+pesos.format(amount)}><em ref={value} aria-hidden="true">{pesos.format(amount)}</em></output></div>
}
export function Estimate(){
 const used=useRef(false);
 const [data,update]=useState(["1000","30","20","150000","10"]);
 const [visits,leads,rate,order,extra]=data.map(Number);
 const valid=data.every((v,i)=>v.trim()!=="" && Number.isSafeInteger(+v)&& +v>=0&& +v<=fields[i][1]) && visits>0 && leads+extra<=visits;
 const sales=rate*extra/100;
 return <section id="calculadora"><div className={s.grid}>
  <div><h3>¿Qué pasaría con diez consultas más?</h3><p>Tomá un mes típico. Con las mismas visitas, ¿qué pasaría si más personas te escribieran? Cambiá los valores de ejemplo para probar tu escenario.</p>
  <div className={s.inputs}>{fields.map(([label,max],i)=><label key={label}>{label}<input type="number" inputMode="numeric" min={i?0:1} max={max} value={data[i]} onChange={e=>{update(data.map((v,k)=>k===i?e.target.value:v));if(!used.current){used.current=true;measure("calculator_use",{});e.target.closest("main")!.dataset.touch="calculadora"}}}/></label>)}</div></div>
  <div className={s.total} aria-live="polite">{valid?<><p className={s.label}>Facturación adicional estimada</p><strong>{pesos.format(sales*order)}</strong><p>Por mes, si cerrás {sales.toLocaleString("es-AR")} ventas adicionales en promedio.</p>
  {["Hoy","Escenario"].map((label,i)=>{const count=leads+(i?extra:0);return <div key={label}>{label} · {count} consultas ({(count/visits).toLocaleString("es-AR",{style:"percent",maximumFractionDigits:2})} de las visitas)<div><span style={{width:100*count/Math.max(1,leads+extra)+"%"}}/></div></div>})}
  <Projection amount={sales*order*12}/>
  <small>Consultas extra × tasa de cierre × venta promedio. La proyección supone 12 meses iguales, sin ajustar precios ni estacionalidad. Es facturación bruta hipotética.</small></>:<p>Completá los cinco campos con números enteros positivos o cero. Usá al menos una visita, una tasa de hasta 100 y un total de consultas que no supere las visitas.</p>}</div>
 </div></section>
}
