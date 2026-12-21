"use client";

import {useState,useEffect,useRef,type ReactNode} from "react";
import {useChoice} from "./PymeSelection";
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

export function Advisor(){
 const {choice,update}=useChoice();
 const [margin,setMargin]=useState("");
 const selected=choice.index??0;
 const amount=Number(planPrices[selected].price.replace(/[^0-9]/g,""));
 const normalized=margin.trim().replace(/^\d{1,3}(?:\.\d{3})+$/,value=>value.replaceAll(".",""));
 const profit=Number(normalized);
 const valid=/^\d{1,12}$/.test(normalized)&&profit>0;
 const sales=valid?Math.ceil(amount/profit):0;
 return <div className={s.tools}>
  <div className={s.calculator} id="recupero">
   <div><small>Simulador de inversión</small><h2>¿Con cuántas ventas recuperás la inversión?</h2>
    <p>Si vendés a $100.000 y tus costos son $60.000, te quedan $40.000 por venta. Probá con tu margen real. Los datos quedan en tu dispositivo.</p></div>
   <div className={s.receipt}>
    <label>Inversión inicial<select value={selected} onChange={e=>update({index:+e.target.value,summary:""})}>{planPrices.map((p,i)=><option key={p.name} value={i}>{p.name} · {p.price}</option>)}</select></label>
    <label>¿Cuánto te queda por venta? (ARS)<input type="text" inputMode="numeric" maxLength={12} value={margin} placeholder="Ej. 40000" onChange={e=>setMargin(e.target.value)} aria-invalid={!!margin&&!valid}/></label>
    <output aria-live="polite">{valid?<><b>{sales.toLocaleString("es-AR")}</b>{sales===1?"venta adicional":"ventas adicionales"}</>:margin?"Ingresá un monto mayor a cero, sin decimales.":"Ingresá tu ganancia para calcular."}</output>
    <p>Dividimos el costo inicial de la web por lo que te queda de cada venta. Redondeamos hacia arriba. El cálculo no incluye gastos mensuales ni predice ventas.</p>
    {valid&&<a className={s.consult+" site-cta"} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Estuve evaluando el plan "+planPrices[selected].name+". ¿Me cuentan qué incluye y cuánto cuesta para mi negocio?")}>Consultar por este plan</a>}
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
    <small>Edición en vivo</small><h3>Tu web, al día.</h3>
    <p>Probá cambiar el servicio o el plazo y mirá cómo lo verían tus clientes. Acordamos con vos qué vas a poder editar.</p>
    <label>Servicio<input value={title} maxLength={65} onChange={e=>setTitle(e.target.value)}/></label>
    <label>Disponibilidad<input value={time} maxLength={56} onChange={e=>setTime(e.target.value)}/></label>
  </div>
  <div aria-live="polite" style={{backgroundImage:"linear-gradient(0deg,#050301fa,#10090270 52%,transparent),url("+base+"/media/edicion/vidriera.webp)"}}>
    <small>Vista previa</small><strong>{title.trim()||"Tu servicio"}</strong><span>{time.trim()||"Consultar disponibilidad"}</span>
  </div>
 </div>
}
