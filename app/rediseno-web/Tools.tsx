"use client";

import {useEffect,useRef,useState} from "react";
import {measure} from "../diseno-web-industrial/Journey";
import {conserveMotion} from "../diseno-web-industrial/motion";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import s from "./page.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
export function Boot(){
  const screen=useRef<HTMLDivElement>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    if(conserveMotion()||!window.matchMedia("(prefers-reduced-motion: no-preference)").matches)return;
    let active=true;
    const frames=["antes","despues"].map(version=>{
      const image=new Image();
      image.fetchPriority="low";
      image.src=base+"/media/redmix-"+version+"-640.webp";
      return image.decode();
    });
    Promise.all(frames).then(()=>{if(active)setReady(true)}).catch(()=>{ /* Keep the static monitor. */ });
    return ()=>{active=false};
  },[]);
  useEffect(()=>{
    const monitor=screen.current?.parentElement;
    if(!ready||!monitor)return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0;
    function draw(){
      frame=0;
      const progress=reduced.matches?0:Math.min(1,Math.max(0,(window.scrollY-10)/Math.min(220,innerHeight*.26)));
      monitor?.style.setProperty("--progress",String(progress));
    }
    function request(){if(!frame)frame=requestAnimationFrame(draw)}
    draw();
    window.addEventListener("scroll",request,{passive:true});
    reduced.addEventListener("change",draw);
    return ()=>{window.removeEventListener("scroll",request);reduced.removeEventListener("change",draw);cancelAnimationFrame(frame);monitor.style.removeProperty("--progress")};
  },[ready]);
  return ready?<><div className={s.display} aria-hidden="true"><div/><span/></div>
    <div className={s.pointer} aria-hidden="true"/>
    <div ref={screen} className={s.modern} aria-hidden="true"><div style={{backgroundImage:"url("+base+"/media/redmix-despues-640.webp)"}}/></div></>:null;
}
const redmixNotes=[
 ["Portada","Antes, la foto quedaba detrás del texto. Ahora se ven el equipo en obra y los servicios que ofrece la empresa."],
 ["Servicios","Las dos opciones se leen en el título. El visitante puede elegir cuál consultar sin abrir el menú."],
 ["Presupuesto","Cambiamos «Contactanos» por «Solicitar presupuesto». El cliente sabe qué puede pedir antes de tocar el botón."]
] as const;
const almatNotes=[
 ["Portada","El título se lee sobre la parte oscura de la foto y el producto sigue a la vista."],
 ["Menú","Separar los productos del contacto ayuda tanto a quien quiere comparar como a quien ya eligió."],
 ["Presupuesto","El botón de consulta quedó junto a la propuesta. WhatsApp sigue disponible mientras el visitante recorre la página."]
] as const;
export function Compare(){
  const [almat,choose]=useState(false);
  useEffect(()=>{
   function syncCase(){ choose(new URLSearchParams(location.search).get("caso")==="almat"); }
   const frame=requestAnimationFrame(syncCase);
   window.addEventListener("popstate",syncCase);
   return ()=>{cancelAnimationFrame(frame);window.removeEventListener("popstate",syncCase)};
  },[]);
  const project=almat?"ALMAT":"Redmix";
  const notes=almat?almatNotes:redmixNotes;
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
  const [both,syncViews]=useState(false);
  const [note,setNote]=useState(0);
  const [expanded,expand]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const content=<>
    <div className={s.bar}>
      <button aria-pressed={!phone} onClick={()=>setPhone(false)}>Escritorio</button>
      <button aria-pressed={phone} onClick={()=>setPhone(true)}>Celular</button>
      <button onClick={()=>{if(expanded)dialog.current?.close();else {expand(true);dialog.current?.showModal()}}}>{expanded?"Cerrar ×":"Ampliar"}</button>
    </div>
    <figure className={s.figure}>
      <div className={s.slider} data-almat={almat} data-phone={phone} data-mark={before===0?note:undefined}>
        {["despues","antes"].map((version,i)=>{
          const url=almat?base+"/media/rediseno/almat-"+version+(phone?"-movil":""):base+(phone?"/media/rediseno/":"/media/redmix-")+version;
          return <picture key={url}>
          {!phone&&!expanded&&<source media="(max-width:480px)" srcSet={url+"-640.webp"}/>}
          <img src={url+".webp"} srcSet={phone?undefined:url+"-640.webp 640w, "+url+".webp 1366w"} sizes={phone?undefined:expanded?"96vw":"(max-width:850px) 88vw, 50vw"} width={phone?780:1366} height={phone?1620:768} alt={almat?(i?"Boceto de ALMAT con enlaces al pie":"ALMAT con el acceso a presupuesto bajo el título"):i?"Portada anterior de Redmix con foto de obra y botón Contactanos":"Portada renovada con camión en obra y acceso al presupuesto"} loading="lazy" style={i?{clipPath:"inset(0 "+(100-before)+"% 0 0)"}:undefined}/></picture>;
        })}
        <span style={{left:before+"%"}} aria-hidden="true"><b><svg width="24" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 4 4 9m0 0 5 5m6-10 5 5-5 5"/></svg></b></span>
        <input type="range" aria-label={"Comparar las portadas de "+project} aria-valuetext={before+(almat?"% del boceto":"% de la primera portada")} value={before} onChange={e=>{setBefore(+e.target.value);if(!moved.current){measure("compare",{project,device:phone?"mobile":"desktop"});moved.current=true}}}/>
      </div>
      <figcaption><button onClick={()=>setBefore(100)}>{almat?"Boceto":"Antes"}</button><button onClick={play}>Ver cambio</button><button onClick={()=>setBefore(0)}>{almat?"Final":"Después"}</button></figcaption>
    </figure>
    <div className={s.notes}>{notes.map(([name],i)=><button key={name} aria-pressed={i===note} onClick={()=>{setNote(i);setBefore(0)}}>{name}</button>)}</div>
    <p aria-live="polite">{notes[note][1]}</p>
    {!expanded&&<details className={s.sync} onToggle={e=>syncViews(e.currentTarget.open)}>
      <summary>Comparar al mismo tiempo en {phone?"escritorio":"celular"}</summary>
      {both&&<div className={s.parallel} data-portrait={!phone}>{["despues","antes"].map((v,n)=>{
        const url=almat?"almat-"+v+(!phone?"-movil":""):v
        return <img key={url} src={base+(phone&&!almat?"/media/redmix-":"/media/rediseno/")+url+".webp"} alt={almat?(n?"Boceto":"Diseño final"):(n?"Antes":"Después")} loading="lazy" style={n?{clipPath:"inset(0 "+(100-before)+"% 0 0)"}:undefined}/>
      })}<input aria-label="Mover ambas comparaciones" type="range" value={before} onChange={e=>setBefore(+e.target.value)}/></div>}
    </details>}
  </>;
  return <section id="redmix" className={s.redmix}><div className={s.grid}>
    <div>
      <p className={s.label}>{almat?"Del boceto al diseño final":"Antes y después"}</p>
      <h2>¿Es fácil pedirte presupuesto?</h2>
      <p>Mostramos qué vendés y cómo pedir precio desde la primera pantalla. Cuando alguien te escribe por WhatsApp, tu equipo ya sabe qué le interesó y puede responder con una propuesta.</p>
      <a className={s.textLink} href="#consulta-web">Quiero que revisen mi web</a>
      <div className={s.clientExample}>
        <p className={s.label}>Ejemplos de clientes de Ideamos</p>
    <div className={s.notes}>{["Redmix","ALMAT"].map((name,i)=><button key={name} aria-pressed={almat===!!i} onClick={()=>{choose(!!i);setNote(0);setBefore(44);moved.current=false}}>{name}</button>)}</div>
        <div key={project} className={s.story} aria-live="polite">
          <p>{almat?"Compará el boceto de Ideamos para ALMAT con el diseño que publicamos. Al lado del producto, el cliente encuentra cómo pedir presupuesto.":"Para Redmix, proveedor de la construcción, cambiamos «Contactanos» por «Solicitar presupuesto». Si el cliente elige un producto, WhatsApp ya incluye el nombre en la consulta."}</p>
          <a className={s.textLink} href={base+"/casos-de-exito/"+project.toLowerCase()+"/"}>Ver el caso de {project}</a>
        </div>
      </div>
    </div>
    <div className={s.compare}>{content}<dialog className={s.zoom} data-mobile={phone} ref={dialog} aria-label={project+" en pantalla completa"} onClose={()=>expand(false)}>{expanded&&content}</dialog></div></div></section>
}
const choices=[
  ["Mi web se ve vieja","Mostrá la calidad de tu trabajo","Renovamos la portada con tus mejores proyectos y contamos qué resolviste en cada uno. Así, quien llega por primera vez tiene motivos para elegirte.","imagen"],
  ["Me visitan, pero no me escriben","Que pedirte precio sea fácil","Revisamos el recorrido desde el celular. Dejamos el contacto junto a cada servicio para que te escriban con el pedido claro, sin completar un formulario largo.","contacto"],
  ["Hoy vendo otros servicios","Dale lugar a lo que querés vender","Reorganizamos la web alrededor de tus servicios actuales. Cada uno tiene su página para que puedan encontrarlo en Google y pedirte una propuesta.","oferta"],
  ["No puedo actualizar mi web","Publicá a tu ritmo","Dejamos tu web lista para que tu equipo actualice precios, fotos y productos. Te enseñamos a hacerlo con un cambio real de tu catálogo.","editor"]
];

export function Guide(){
  const [selected,select]=useState(0);
  function choose(index:number){
    select(index);
    if(window.matchMedia("(max-width:900px)").matches) requestAnimationFrame(()=>{
      const panel=document.getElementById("recomendacion");
      if(panel && panel.getBoundingClientRect().bottom>window.innerHeight-28)
        panel.scrollIntoView({block:"center",behavior:conserveMotion()||window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    });
  }
  const [symptom,title,description,photo]=choices[selected];
  const msg="Hola, Ideamos. Quiero revisar mi web. "+symptom+". ¿Podemos evaluar por dónde empezar?";
  return <section className={s.guide} id="orientacion"><div className={s.grid}>
    <div className={s.choiceList}>
      <p className={s.label}>Tu rediseño</p>
      <h2>¿Qué querés mejorar de tu web?</h2>
      <div role="group" aria-label="Elegí una situación">{choices.map(([option],i)=>
        <button key={option} aria-controls="recomendacion" aria-pressed={selected===i} onClick={()=>choose(i)}>{option}</button>
      )}</div>
    </div>
    <div className={s.answer} id="recomendacion">
      <img key={photo} src={base+"/media/edicion/"+photo+".webp"} alt="" loading="lazy" width="621" height="621" data-shot={photo}/>
      <div aria-live="polite" aria-atomic="true"><div key={title}><h3>{title}</h3><p>{description}</p></div></div>
      <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Hablar de mi web</a>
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

const queries=[
 ["Industria","¿Quién fabrica piezas de acero inoxidable en lotes chicos en Rosario?","Cortamos acero inoxidable de hasta 6 mm en Rosario. Tomamos pedidos desde 10 piezas. Para cotizar, mandanos el plano.","Material, límite de espesor, ciudad y lote mínimo."],
 ["Servicios","¿Qué estudio contable atiende a monotributistas que exportan servicios?","Asesoramos a monotributistas que facturan servicios al exterior. La primera reunión es por videollamada y revisamos un comprobante juntos.","Tipo de cliente, especialidad y modalidad de atención."],
 ["Tienda","¿Dónde compro una lámpara de pie con envío a Mendoza?","La lámpara Sur mide 1,60 m. Enviamos a Mendoza y podés calcular el costo con tu código postal antes de pagar.","Producto, medidas, cobertura y forma de calcular el envío."]
];
export function SearchDemo(){
 const [i,set]=useState(0);
 return <section id="ia" className={s.ai}><div className={s.grid}>
  <div><p className={s.label}>Google y búsquedas con IA</p><h2>Tu cliente ya pregunta con todos los detalles.</h2><p>Revisamos qué dicen tus fichas, tus casos y tus preguntas frecuentes. Si una condición define la compra, tiene que estar escrita donde se ofrece el servicio.</p>
  <p>Eso ayuda a las personas y a los buscadores a interpretar tu oferta. Ni Google, ni ChatGPT, ni Gemini garantizan que vayan a citar tu sitio.</p></div>
  <div className={s.example}><div className={s.notes}>{queries.map(([name],k)=><button key={name} aria-pressed={i===k} onClick={()=>set(k)}>{name}</button>)}</div>
  <div aria-live="polite" key={i}><h3>{queries[i][1]}</h3><p className={s.label}>Lo que podría decir tu web</p><p>{queries[i][2]}</p><p><b>Datos clave</b> · {queries[i][3]}</p></div><small>Ejemplo ficticio de contenido para tu página.</small></div>
 </div></section>
}
