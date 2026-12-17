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
 ["Portada","El camión en obra muestra de entrada qué vende Redmix. En el celular, el título ahora entra completo."],
 ["Servicios","El nuevo título distingue el hormigón elaborado del alquiler de bomba. El comprador puede reconocer su pedido sin abrir el menú."],
 ["Presupuesto","El botón principal invita a pedir un presupuesto. Quien todavía está evaluando al proveedor puede conocer la empresa."]
] as const;
const almatNotes=[
 ["Portada","El texto sube y gana contraste sobre la zona oscura de la foto. El ambiente terminado sigue a la vista."],
 ["Menú","En el celular, el ícono de menú queda a la derecha del logo. En escritorio se ven las secciones y el acceso al presupuesto."],
 ["Presupuesto","La consulta pasa al primer botón debajo del título. En el celular, WhatsApp queda a mano en la esquina inferior."]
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
          <img src={url+".webp"} srcSet={phone?undefined:url+"-640.webp 640w, "+url+".webp 1366w"} sizes={phone?undefined:expanded?"96vw":"(max-width:850px) 88vw, 50vw"} width={phone?780:1366} height={phone?1620:768} alt={almat?(i?"Primera versión de ALMAT con enlaces al pie":"ALMAT con el acceso a presupuesto bajo el título"):i?"Primera portada con el logo de Redmix en 3D":"Portada renovada con camión en obra y acceso al presupuesto"} loading="lazy" style={i?{clipPath:"inset(0 "+(100-before)+"% 0 0)"}:undefined}/></picture>;
        })}
        <span style={{left:before+"%"}} aria-hidden="true"><b><svg width="24" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 4 4 9m0 0 5 5m6-10 5 5-5 5"/></svg></b></span>
        <input type="range" aria-label={"Comparar las portadas de "+project} aria-valuetext={before+"% de la primera portada"} value={before} onChange={e=>{setBefore(+e.target.value);if(!moved.current){measure("compare",{project,device:phone?"mobile":"desktop"});moved.current=true}}}/>
      </div>
      <figcaption><button onClick={()=>setBefore(100)}>Antes</button><button onClick={play}>Ver cambio</button><button onClick={()=>setBefore(0)}>Después</button></figcaption>
    </figure>
    <div className={s.notes}>{notes.map(([name],i)=><button key={name} aria-pressed={i===note} onClick={()=>{setNote(i);setBefore(0)}}>{name}</button>)}</div>
    <p aria-live="polite">{notes[note][1]}</p>
    {!expanded&&<details className={s.sync} onToggle={e=>syncViews(e.currentTarget.open)}>
      <summary>Comparar al mismo tiempo en {phone?"escritorio":"celular"}</summary>
      {both&&<div className={s.parallel} data-portrait={!phone}>{["despues","antes"].map((v,n)=>{
        const url=almat?"almat-"+v+(!phone?"-movil":""):v
        return <img key={url} src={base+(phone&&!almat?"/media/redmix-":"/media/rediseno/")+url+".webp"} alt={n?"Antes":"Después"} loading="lazy" style={n?{clipPath:"inset(0 "+(100-before)+"% 0 0)"}:undefined}/>
      })}<input aria-label="Mover ambas comparaciones" type="range" value={before} onChange={e=>setBefore(+e.target.value)}/></div>}
    </details>}
  </>;
  return <section id="redmix" className={s.redmix}><div className={s.grid}>
    <div><p className={s.label}>Antes y después</p>
    <div className={s.notes}>{["Redmix","ALMAT"].map((name,i)=><button key={name} aria-pressed={almat===!!i} onClick={()=>{choose(!!i);setNote(0);setBefore(44);moved.current=false}}>{name}</button>)}</div>
    <div key={project} className={s.story} aria-live="polite">{almat?<><h2>¿Cómo pido una abertura a medida?</h2>
    <p>En el primer boceto de ALMAT, el presupuesto quedaba al pie de la foto. En la versión final, aparece justo después de explicar qué fabrican.</p>
    <p>Priorizamos la tarea de quien ya eligió una abertura. En el celular, el acceso a WhatsApp queda a mano aunque sigas leyendo.</p></>:<><h2>¿Dónde pido el hormigón?</h2>
        <p>Para revisar la portada hicimos una prueba. ¿Podés reconocer el servicio y pedir precio sin bajar por la página? Reemplazamos el logo en 3D por el camión en obra y llevamos el presupuesto al frente.</p>
        <p>Cuando alguien consulta desde la ficha del H21, el mensaje de WhatsApp ya identifica el hormigón que necesita.</p>
</>}
    <a className={s.textLink} href={base+"/casos-de-exito/"+project.toLowerCase()+"/"}>Ver el proyecto de {project}</a></div></div>
    <div className={s.compare}>{content}<dialog className={s.zoom} data-mobile={phone} ref={dialog} aria-label={project+" en pantalla completa"} onClose={()=>expand(false)}>{expanded&&content}</dialog></div></div></section>
}
const choices=[
  ["La web funciona, pero se ve vieja","Conservá lo que trae pedidos","Si tus clientes encuentran lo que buscan, pueden pedir precio y tu equipo actualiza la web sin ayuda, empezaría por las fotos, la tipografía y la portada. Probá esos cambios en la página que más consultas recibe antes de rehacer el sitio."],
  ["Recibo visitas, pero pocas consultas","Ajustar el recorrido","Probá pedir un presupuesto desde el celular. ¿Podés hacerlo desde la página por la que entraste? Revisar el formulario y el lugar del botón puede alcanzar. Antes de cambiar todo, medimos dónde se corta la consulta."],
  ["Mi web muestra una empresa que ya cambió","Rediseñar la estructura","Anotá los tres trabajos que querés vender este año. Si para mostrarlos todavía tenés que mandar un PDF por WhatsApp, conviene reorganizar el menú y armar una página por servicio con ejemplos propios."],
  ["Actualizar el sitio se volvió imposible","Evaluar una migración","Elegí una tarea frecuente, como cambiar un precio. Revisamos si se resuelve con permisos o una mejora del editor. Si la plataforma quedó sin soporte, planificamos cómo trasladar los datos y conservar las direcciones."]
];

export function Guide(){
  const [selected,select]=useState(0);
  const [symptom,title,description]=choices[selected];
  const msg="Hola, Ideamos. Quiero revisar mi web. "+symptom+". ¿Podemos evaluar por dónde empezar?";
  return <section className={s.guide} id="orientacion"><div className={s.grid}>
    <div><p className={s.label}>Cuándo conviene rediseñar</p><h2>Quizás no necesitás una web nueva.</h2>
      <div role="group" aria-label="Elegí una situación">{choices.map(([option],i)=><button key={option} aria-pressed={selected===i} onClick={()=>select(i)}>{option}</button>)}</div>
    </div>
    <div className={s.answer}><div className={s.change} key={selected}>
      <span>Hoy</span><b>{["Foto desactualizada","Contacto al pie","Un PDF con todos los servicios","Cada cambio depende de un tercero"][selected]}</b>
      <span>Qué probaríamos</span><b>{["Una portada con tu último trabajo","Pedir precio desde la ficha","Una página por especialidad","Un editor para tu equipo"][selected]}</b>
    </div><div key={title} aria-live="polite" aria-atomic="true"><p className={s.label}>Por dónde empezar</p><h3>{title}</h3><p>{description}</p></div>
      <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Consultar por mi caso</a>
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
