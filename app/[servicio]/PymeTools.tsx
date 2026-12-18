"use client";

import {useState,useEffect,useRef,type ReactNode} from "react";
import {planPrices} from "../../lib/plan-prices";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import s from "./pyme.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";

export function Comparison(){
 const [split,setSplit]=useState(46);
 const pane=useRef<HTMLDivElement>(null);
 const manual=useRef(false);
 const move=(v:number)=>{manual.current=true;setSplit(v)};
 useEffect(()=>{
  const el=pane.current;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  if(!el||reduced.matches||!("IntersectionObserver" in window))return;
  let frame=0;
  const observer=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting||manual.current)return;
   observer.disconnect();
   const start=performance.now();
   const sweep=(now:number)=>{
    if(manual.current||reduced.matches)return;
    const t=Math.min(1,(now-start)/1850);
    // Reveal the finished page and leave both versions available for comparison.
    setSplit(Math.round(46-35*Math.sin(t*Math.PI)**2));
    if(t<1)frame=requestAnimationFrame(sweep);
   };
   frame=requestAnimationFrame(sweep);
  },{threshold:.6});
  observer.observe(el);
  return ()=>{observer.disconnect();cancelAnimationFrame(frame)};
 },[]);
 return <div className={s.compare}>
  <div>
   <small>Supercoffee · Cafetería</small>
   <h2>¿Qué ve tu cliente antes de elegirte?</h2>
   <p>En Supercoffee, una cafetería, pusimos la carta y el contacto en la portada. Así, quien está por decidir dónde ir puede ver qué ofrecen y consultar en el momento. Deslizá para ver cómo pasamos del boceto ilustrativo a la web publicada.</p>
   <a href="https://estudioideamos.github.io/supercoffee/">Visitar Supercoffee</a>
  </div>
  <div>
   <div className={s.wipe} ref={pane} onPointerDown={()=>{manual.current=true}} onFocus={()=>{manual.current=true}}>
    <img src={base+"/portfolio/assets/cover-supercoffee.webp"} width="1100" height="764" loading="lazy" alt="Portada de Supercoffee con el café servido"/>
    <svg viewBox="0 0 550 382" aria-hidden="true" style={{clipPath:"inset(0 "+(100-split)+"% 0 0)"}}>
     <path fill="#f4f0e8" d="M0 0h550v382H0z"/>
     <g fill="#484542"><circle cx="47" cy="28" r="12"/><path d="M310 21h43v6h-43zM370 21h43v6h-43zM433 17h70v15h-70z"/>
      <text x="43" y="157" fontSize="32" fontWeight="700">Café, tiempo</text><text x="43" y="194" fontSize="32" fontWeight="700">y oficio.</text>
      <path opacity=".4" d="M45 218h166v5H45zM45 231h135v5H45z"/><rect x="45" y="257" width="96" height="31" rx="15"/>
      <text x="63" y="277" fontSize="12" fill="white">Ver carta</text></g>
     <g stroke="#97918a" fill="none"><path d="M0 53H550M268 80H518V341H268ZM268 80L518 341M518 80L268 341"/></g>
    </svg>
    <i aria-hidden="true" style={{left:split+"%"}}/>
    <input type="range" value={split} min="0" max="100" onChange={e=>move(+e.target.value)}
     aria-label="Comparar boceto y web de Supercoffee" aria-valuetext={split+"% del boceto ilustrativo"}/>
   </div>
   <div className={s.legend}><button onClick={()=>move(100)}>Boceto</button><span>Deslizá para comparar</span><button onClick={()=>move(0)}>Web final</button></div>
  </div>
 </div>
}

const questions=[
 ["¿Qué querés mostrar?", "Un servicio o una campaña","Varias especialidades","Un catálogo de productos"],
 ["¿Cómo querés cerrar la venta?", "Por WhatsApp","Con un pedido de presupuesto","Con carrito y pago online"],
 ["¿Qué tenés hoy?", "Solo redes sociales","Una web para renovar","Arranco de cero"]
];

export function Advisor(){
 const [answers,setAnswers]=useState(["","",""]);
 const [margin,setMargin]=useState("");
 const [chosen,choose]=useState<number|null>(null);
 const [offer,sale,current]=answers;
 const ready=answers.every(Boolean);
 const checkout=sale===questions[1][3];
 const catalog=offer===questions[0][3]&&!checkout;
 const [extended,extend]=useState(false);
 const index=checkout?(extended?3:2):offer===questions[0][1]?0:1;
 const plan=planPrices[index];
 const label=catalog?"Catálogo con solicitud de presupuesto":plan.name;
 const explanation=catalog?"Organizamos las fichas por categoría y pedimos cantidades antes de cotizar. El valor depende de la cantidad de productos y de cómo los cargás.":
 checkout&&extended?"La tienda pyme contempla hasta 40 categorías. Si necesitás más, revisamos el catálogo antes de cotizar.":checkout?"Tu cliente puede elegir, pagar y dejar los datos de entrega. La tienda base contempla hasta diez categorías.":
 index===0?"Concentrá el servicio, un trabajo y el contacto en una sola página para compartir.":"Dale a cada especialidad su propio enlace para que el cliente llegue al servicio que busca. Este plan contempla hasta cuatro páginas.";
 const note=current===questions[2][2]?" Primero revisemos qué páginas de tu sitio conviene conservar.":current===questions[2][1]?" Podés empezar con fotos y consultas de tus redes.":" Empecemos con un pedido típico de tu negocio.";
 const message=["Hola, Ideamos. Quiero una propuesta para mi pyme.",...answers.map((a,i)=>questions[i][0]+" "+a+"."),"Me interesa la opción «"+label+"»."].join("\n");
 const selected=chosen??(ready&&!catalog?index:0);
 const amount=Number(planPrices[selected].price.replace(/[^0-9]/g,""));
 const normalized=margin.trim().replace(/^\d{1,3}(?:\.\d{3})+$/,value=>value.replaceAll(".",""));
 const profit=Number(normalized);
 const valid=/^\d{1,12}$/.test(normalized)&&profit>0;
 const sales=valid?Math.ceil(amount/profit):0;
 return <div className={s.tools}>
  <div id="orientador" className={s.quiz}>
   <div><small>Tu propuesta · 3 preguntas</small><h2>¿Por dónde arranco?</h2>
    <p>Contanos cómo vendés. Te sugerimos una primera etapa y te dejamos la consulta lista para revisar en WhatsApp.</p>
    <div className={s.steps} aria-hidden="true">{answers.map((answer,i)=><i key={i} data-done={!!answer}/>)}</div>
   </div>
   <div>{questions.map(([question,...options],i)=><label key={question}>{question}
    <select value={answers[i]} onChange={e=>{
     const next=answers.slice();next[i]=e.target.value;setAnswers(next);choose(null);
    }}><option value="">Elegí una opción</option>{options.map(option=><option key={option}>{option}</option>)}</select>
   </label>)}
    <div aria-live="polite">{ready&&<div className={s.recommend}>
     {checkout&&<label>Familias de productos<select value={extended?"1":"0"} onChange={e=>{extend(e.target.value==="1");choose(null)}}><option value="0">Hasta 10 categorías</option><option value="1">Entre 11 y 40 categorías</option></select></label>}
     <h3>{label}</h3><p>{explanation}{note}</p>
     <p>{catalog?"Después podés agregar precios por cliente y reposición de pedidos.":checkout?"Empezá con un grupo de productos. Cuando aumenten los pedidos, evaluá conectar el stock con tu sistema.":"Publicá primero tus trabajos y un contacto claro. Más adelante podés sumar un cotizador para los pedidos más frecuentes."}</p>
     <strong>{catalog?"Cotización a medida":"Desde "+plan.price}</strong>
     <a href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Pedir esta propuesta</a>
    </div>}</div>
   </div>
  </div>
  <div className={s.calculator} id="recupero">
   <div><small>Simulador de inversión</small><h2>¿Cuántas ventas más necesitás para recuperar la inversión?</h2>
    <p>Elegí un plan e ingresá cuánto te queda después de cubrir los costos de cada venta. Si vendés a $100.000 y tus costos son $60.000, escribí 40000. Estos datos quedan en tu dispositivo.</p></div>
   <div className={s.receipt}>
    <label>Inversión inicial<select value={selected} onChange={e=>choose(+e.target.value)}>{planPrices.map((p,i)=><option key={p.name} value={i}>{p.name} · {p.price}</option>)}</select></label>
    <label>¿Cuánto te queda por venta? (ARS)<input type="text" inputMode="numeric" maxLength={12} value={margin} placeholder="Ej. 40000" onChange={e=>setMargin(e.target.value)} aria-invalid={!!margin&&!valid}/></label>
    <output aria-live="polite">{valid?<><b>{sales.toLocaleString("es-AR")}</b>{sales===1?"venta adicional":"ventas adicionales"}</>:margin?"Ingresá un monto mayor a cero, sin decimales.":"Ingresá tu ganancia para calcular."}</output>
    <p>Dividimos el costo inicial de la web por lo que te queda de cada venta. Redondeamos hacia arriba. El cálculo no incluye gastos mensuales ni predice ventas.</p>
    {valid&&<a className={s.consult} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Estuve evaluando el plan "+planPrices[selected].name+". ¿Me cuentan qué incluye y cuánto cuesta para mi negocio?")}>Consultar por este plan</a>}
   </div>
  </div>
 </div>
}

export function Logos({children}:{children:ReactNode}){
 const [paused,pause]=useState(true);
 useEffect(()=>{
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const change=()=>pause(motion.matches);
  change();
  motion.addEventListener("change",change);
  return ()=>motion.removeEventListener("change",change);
 },[]);
 return <div className={s.logos} data-paused={paused} role="group" aria-label="Clientes de Ideamos">
  <div aria-hidden="true">{children}</div>
  <button onClick={()=>pause(!paused)} aria-label={(paused?"Reanudar":"Pausar")+" carrusel de logos"}>
   <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={paused?"M6 4v16l14-8Z":"M5 4h5v16H5zM14 4h5v16h-5z"}/></svg>
  </button>
 </div>
}

export function PreviewEditor(){
 const [title,setTitle]=useState("Lámparas a medida");
 const [time,setTime]=useState("Entregas en 20 días");
 return <div className={s.editor}>
  <div>
    <h3>Actualizá un servicio</h3>
    <p>Probá cambiar el título o el plazo de entrega. Es una vista previa local. Los campos editables se definen al armar tu sitio.</p>
    <label>Servicio<input value={title} maxLength={65} onChange={e=>setTitle(e.target.value)}/></label>
    <label>Disponibilidad<input value={time} maxLength={56} onChange={e=>setTime(e.target.value)}/></label>
  </div>
  <div style={{backgroundImage:"linear-gradient(0deg,#000e,transparent),url("+base+"/media/edicion/vidriera.webp)"}}>
    <small>Vista previa</small><strong>{title.trim()||"Tu servicio"}</strong><span>{time.trim()||"Consultar disponibilidad"}</span>
  </div>
 </div>
}
