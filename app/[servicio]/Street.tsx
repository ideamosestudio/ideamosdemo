"use client";
import {useEffect,useRef,useState} from "react";
import Bakery from "./Bakery";
import s from "./street.module.css";

export default function Street(){
 const board=useRef<HTMLDivElement>(null);
 const [paused,setPaused]=useState(false);
 const [picks,setPicks]=useState<number[]>([]);
 const queries=[
  ["Curso de panadería","Quiere aprender a hacer pan."],
  ["Panadería en Palermo","Busca un local cerca para comprar."],
  ["Trabajo en panadería","Busca empleo en el local."],
  ["Precio de medialunas","Compara precios antes de hacer un pedido."],
  ["Cómo hacer pan casero","Quiere una receta para cocinar en casa."]
 ];
 const ready=picks.length===2,good=picks.filter(i=>i===1||i===3).length;
 const current=picks[picks.length-1];
 useEffect(()=>{
   if(!picks.length||window.innerWidth>850)return;
   const feedback=board.current?.querySelector("."+s.feedback);
   if(feedback&&feedback.getBoundingClientRect().bottom>window.innerHeight){
     feedback.scrollIntoView({block:"nearest",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
   }
 },[picks]);
 function toggle(i:number){
   const scene=board.current?.querySelector("."+s.block);
   if(scene&&window.innerWidth>850){
     const {top,bottom,height}=scene.getBoundingClientRect();
     const available=window.innerHeight-80;
     if(height<=available&&(top<76||bottom>window.innerHeight)){
       window.scrollBy({top:top-76-(available-height)/2,behavior:"instant"});
     }
   }
   setPicks(prev=>prev.includes(i)?prev.filter(v=>v!==i):prev.length===2?[prev[1],i]:[...prev,i])
 }
 return <section id="cuadra" className={s.street} aria-labelledby="street-title">
  <div className={s.spread}>
   <div className={s.board} ref={board}>
    <div className={s.title}><h2 id="street-title">¿Quién entraría a tu negocio?</h2><p>Tenés presupuesto para dos clics. Elegí en qué búsquedas invertirías y mirá qué pasa.</p></div>
    <div className={s.stage}>
    <div className={s.block}>
      <Bakery paused={paused} left={picks.includes(1)} right={picks.includes(3)}/>
     {queries.map(([q],i)=><button className={s.pin} key={i} type="button" aria-label={q} aria-pressed={picks.includes(i)} onClick={()=>toggle(i)}>{i+1}</button>)}
    </div>
    <div className={s.counter} aria-live="polite">
      <span><strong key={good}>{good}</strong> {good===1?"posible cliente":"posibles clientes"}</span>
      <small><i aria-hidden="true" data-on={picks.length>0}/><i aria-hidden="true" data-on={ready}/>{picks.length} de 2 clics</small>
      <button type="button" onClick={()=>setPaused(!paused)} className={s.pause} aria-label={paused?"Activar animación":"Pausar animación"} title={paused?"Activar animación":"Pausar animación"}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d={paused?"M4 2L14 8 4 14Z":"M3 2h3v12H3zM10 2h3v12h-3z"}/></svg>
      </button>
    </div>
    </div>
    <div className={s.game}>
      <div className={s.progress}>
        <h3>Tu panadería en Palermo</h3>
        <button type="button" disabled={!picks.length} onClick={()=>setPicks([])}>Reiniciar</button>
      </div>
      {queries.map(([q],i)=><button type="button" key={i} aria-pressed={picks.includes(i)} onClick={()=>toggle(i)}>
        <span className={s.index} aria-hidden="true">{i+1}</span>
        <span>{q}</span><b aria-hidden="true">{picks.includes(i)?"✓":""}</b>
      </button>)}
      <div className={s.feedback} aria-live="polite">
        {ready&&<div>{picks.map(i=><span key={i}>{i+1} · {queries[i][1]}</span>)}</div>}
        {ready?<><strong>Ideamos elegiría 2 y 4.</strong> Son las búsquedas con más intención de compra.</>:current===undefined?"Tocá un número o una búsqueda para ver quién entra.":queries[current][1]}
      </div>
    </div>
   </div>
  </div>
 </section>
}
