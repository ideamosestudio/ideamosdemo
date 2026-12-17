"use client";

import {useEffect,useRef,useState} from "react";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import ArrowIcon from "../../components/ArrowIcon";
import s from "./page.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const whatsapp=(message:string)=>"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message);
export function Boot(){
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    if(!window.matchMedia("(prefers-reduced-motion: no-preference)").matches)return;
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
  return ready?<><div className={s.display} aria-hidden="true"><div/><span/></div>
    <div className={s.pointer} aria-hidden="true"/></>:null;
}
const notes=[
 ["Portada","El camión en obra muestra de entrada qué vende Redmix. En el celular, el título ahora entra completo."],
 ["Servicios","El nuevo título distingue el hormigón elaborado del alquiler de bomba. El comprador puede reconocer su pedido sin abrir el menú."],
 ["Presupuesto","El botón principal invita a pedir un presupuesto. Quien todavía está evaluando al proveedor puede conocer la empresa."]
] as const;
export function Compare(){
  const [before,setBefore]=useState(44);
  const [phone,setPhone]=useState(false);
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
      <div className={s.slider} data-phone={phone} data-mark={before===0?note:undefined}>
        {["despues","antes"].map((version,i)=>{
          const url=base+(phone?"/media/rediseno/":"/media/redmix-")+version;
          return <img key={url} src={url+".webp"} srcSet={phone?undefined:url+"-640.webp 640w, "+url+".webp 1366w"} sizes={phone?undefined:expanded?"96vw":"(max-width:850px) 90vw, 50vw"} width={phone?780:1366} height={phone?1620:768} alt={i?"Primera portada con el logo de Redmix en 3D":"Portada renovada con camión en obra y acceso al presupuesto"} loading="lazy" style={i?{clipPath:"inset(0 "+(100-before)+"% 0 0)"}:undefined}/>;
        })}
        <span style={{left:before+"%"}} aria-hidden="true"><b><svg width="24" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 4 4 9m0 0 5 5m6-10 5 5-5 5"/></svg></b></span>
        <input type="range" aria-label="Comparar las portadas de Redmix" aria-valuetext={before+"% de la primera portada"} value={before} onChange={e=>setBefore(+e.target.value)}/>
      </div>
      <figcaption><button onClick={()=>setBefore(100)}>Antes</button><span>Deslizá para comparar</span><button onClick={()=>setBefore(0)}>Después</button></figcaption>
    </figure>
    <div className={s.notes}>{notes.map(([name],i)=><button key={name} aria-pressed={i===note} onClick={()=>{setNote(i);setBefore(0)}}>{name}</button>)}</div>
    <p aria-live="polite">{notes[note][1]}</p>
  </>;
  return <div className={s.compare}>{content}<dialog className={s.zoom} data-mobile={phone} ref={dialog} aria-label="Redmix en pantalla completa" onClose={()=>expand(false)}>{expanded&&content}</dialog></div>
}
const choices=[
  ["Recibo visitas, pero pocas consultas","Ajustar el recorrido","Probá pedir un presupuesto desde el celular. ¿Podés hacerlo desde la página por la que entraste? Revisar el formulario y el lugar del botón puede alcanzar. Antes de cambiar todo, medimos dónde se corta la consulta."],
  ["Mi web muestra una empresa que ya cambió","Rediseñar la estructura","Anotá los tres trabajos que querés vender este año. Si para mostrarlos todavía tenés que mandar un PDF por WhatsApp, conviene reorganizar el menú y armar una página por servicio con ejemplos propios."],
  ["Actualizar el sitio se volvió imposible","Evaluar una migración","Elegí una tarea frecuente, como cambiar un precio. Revisamos si se resuelve con permisos o una mejora del editor. Si la plataforma quedó sin soporte, planificamos cómo trasladar los datos y conservar las direcciones."]
];

export function Guide(){
  const [selected,select]=useState(0);
  const [symptom,title,description]=choices[selected];
  const msg="Hola, Ideamos. Quiero revisar mi web. "+symptom+". ¿Podemos evaluar por dónde empezar?";
  return <section className={s.guide} id="orientacion"><div className={s.grid}>
    <div><p className={s.label}>Guía de decisión</p><h2>¿Qué te pasa con tu web?</h2>
      <div role="group" aria-label="Elegí una situación">{choices.map(([option],i)=><button key={option} aria-pressed={selected===i} onClick={()=>select(i)}>{option}<span aria-hidden="true"><ArrowIcon/></span></button>)}</div>
    </div>
    <div className={s.answer}><div aria-live="polite" aria-atomic="true"><p className={s.label}>Por dónde empezar</p><h3>{title}</h3><p>{description}</p></div>
      <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Consultar por mi caso <span aria-hidden="true"><ArrowIcon/></span></a>
    </div>
  </div></section>
}

const fields=[
 ["Visitas al mes",100000000],["Consultas al mes",100000000],["Ventas por cada 100 consultas",100],["Venta promedio en pesos",10000000000],["Consultas extra por mes",100000000]
] as const;
const pesos=new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0});
export function Estimate(){
 const [data,update]=useState(["1000","30","20","150000","10"]);
 const [visits,leads,rate,order,extra]=data.map(Number);
 const valid=data.every((v,i)=>v.trim()!=="" && Number.isSafeInteger(+v)&& +v>=0&& +v<=fields[i][1]) && visits>0 && leads+extra<=visits;
 const sales=rate*extra/100;
 return <section id="calculadora"><div className={s.grid}>
  <div><p className={s.label}>Simulador comercial</p><h2>¿Cuánto te cuesta seguir con tu web actual?</h2><p>Tomá un mes típico. Con las mismas visitas, ¿qué pasaría si más personas te escribieran? Cambiá los valores de ejemplo para probar tu escenario.</p>
  <div className={s.inputs}>{fields.map(([label,max],i)=><label key={label}>{label}<input type="number" inputMode="numeric" min={i?0:1} max={max} value={data[i]} onChange={e=>update(data.map((v,k)=>k===i?e.target.value:v))}/></label>)}</div></div>
  <div className={s.total} aria-live="polite">{valid?<><p className={s.label}>Facturación adicional estimada</p><strong>{pesos.format(sales*order)}</strong><p>Por mes, si cerrás {sales.toLocaleString("es-AR")} ventas adicionales en promedio.</p>
  {["Hoy","Escenario"].map((label,i)=>{const count=leads+(i?extra:0);return <div key={label}>{label} · {count} consultas ({(count/visits).toLocaleString("es-AR",{style:"percent",maximumFractionDigits:2})} de las visitas)<div><span style={{width:100*count/Math.max(1,leads+extra)+"%"}}/></div></div>})}
  <small>Multiplicamos las consultas extra por tu tasa de cierre y tu venta promedio. Es facturación bruta hipotética. El resultado real depende de la demanda y de tu equipo comercial.</small></>:<p>Completá los cinco campos con números enteros positivos o cero. Usá al menos una visita, una tasa de hasta 100 y un total de consultas que no supere las visitas.</p>}</div>
 </div></section>
}

const queries=[
 ["Industria","¿Quién fabrica piezas de acero inoxidable en lotes chicos en Rosario?","Cortamos acero inoxidable de hasta 6 mm en Rosario. Tomamos pedidos desde 10 piezas. Para cotizar, mandanos el plano.","Material, límite de espesor, ciudad y lote mínimo."],
 ["Servicios","¿Qué estudio contable atiende a monotributistas que exportan servicios?","Asesoramos a monotributistas que facturan servicios al exterior. La primera reunión es por videollamada y revisamos un comprobante juntos.","Tipo de cliente, especialidad y modalidad de atención."],
 ["Tienda","¿Dónde compro una lámpara de pie con envío a Mendoza?","La lámpara Sur mide 1,60 m. Enviamos a Mendoza y podés calcular el costo con tu código postal antes de pagar.","Producto, medidas, cobertura y forma de calcular el envío."]
];
export function SearchDemo(){
 const [i,set]=useState(0);
 return <section className={s.ai}><div className={s.grid}>
  <div><p className={s.label}>Google y búsquedas con IA</p><h2>Tu cliente ya pregunta con todos los detalles.</h2><p>Revisamos qué dicen tus fichas, tus casos y tus preguntas frecuentes. Si una condición define la compra, tiene que estar escrita donde se ofrece el servicio.</p>
  <p>Eso ayuda a las personas y a los buscadores a interpretar tu oferta. Ni Google, ni ChatGPT, ni Gemini garantizan que vayan a citar tu sitio.</p></div>
  <div className={s.example}><div className={s.notes}>{queries.map(([name],k)=><button key={name} aria-pressed={i===k} onClick={()=>set(k)}>{name}</button>)}</div>
  <div aria-live="polite" key={i}><h3>{queries[i][1]}</h3><p className={s.label}>Lo que podría decir tu web</p><p>{queries[i][2]}</p><p><b>Datos clave</b> · {queries[i][3]}</p></div><small>Ejemplo ficticio de contenido para tu página.</small></div>
 </div></section>
}

export function Contact(){
 const [url,set]=useState("");
 const [error,show]=useState(false);
 return <section className={s.close} id="revision"><div className={s.grid}><div><h2>Pasame tu web.<br/>Te digo qué cambiaría.</h2><p>A veces necesitás un rediseño completo. Otras veces, tres buenas decisiones.</p></div>
 <form onSubmit={e=>{
  e.preventDefault();
  try {
    const raw=url.trim();
    if(/\s|\\/.test(raw))throw Error();
    const site=new URL(/^https?:\/\//i.test(raw)?raw:"https://"+raw);
    if(!/^https?:$/.test(site.protocol)||site.username||site.password||!site.hostname.includes(".")||site.hostname.endsWith("."))throw Error();
    site.search="";site.hash="";
    window.location.assign(whatsapp("Hola, Ideamos. Quiero que revisen mi web. ¿Qué cambiarían en "+site.href+"?"));
  }catch{show(true)}
 }}>
  <label htmlFor="web">Dirección de tu web</label>
  <input id="web" placeholder="tuempresa.com.ar" type="text" autoComplete="url" inputMode="url" maxLength={400} value={url} aria-invalid={error} onChange={e=>{set(e.target.value);show(false)}} required/>
  {error&&<p role="alert">Revisá la dirección. Por ejemplo, ideamos.com.ar</p>}
  <button className={s.cta}>Quiero que revisen mi web <ArrowIcon/></button>
  <small>Se abre WhatsApp con tu enlace, sin parámetros. Vos decidís si enviás el mensaje.</small>
 </form></div></section>
}
