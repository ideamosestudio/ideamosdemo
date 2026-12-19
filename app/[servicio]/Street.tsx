"use client";
import {useEffect,useRef,useState} from "react";
import Bakery from "./Bakery";
import s from "./street.module.css";

export default function Street(){
 const board=useRef<HTMLDivElement>(null);
 const [paused,setPaused]=useState(false);
 const [picks,setPicks]=useState<number[]>([]);
 const queries=[
  ["Curso de panadería","Busca un curso para aprender."],
  ["Panadería en Palermo","Quiere comprar cerca."],
  ["Trabajo en panadería","Busca empleo en el local."],
  ["Precio de medialunas","Compara precios antes de pedir."],
  ["Cómo hacer pan casero","Busca una receta para hacer en casa."]
 ];
 const ready=picks.length===2,good=picks.filter(i=>i===1||i===3).length;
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
      <div className={s.feedback} aria-live="polite" aria-atomic="true">
        {!picks.length&&"Tocá un número o una búsqueda para ver quién entra."}
        {picks.map(i=><div className={s.reason} key={i}>
          <span data-match={i===1||i===3}>{i+1}</span>{queries[i][1]}
        </div>)}
        {ready&&<div className={s.advice}>
          <svg width="30" height="32" viewBox="0 0 32 34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M10 22c0-4-4-5-4-10a10 10 0 1 1 20 0c0 5-4 6-4 10Z" fill="#ff872e" fillOpacity=".14"/>
            <path d="M11 26h10m-8 4h6M16 22v-7m-4-3 4 3 4-3" />
            <path d="M10 11q1-4 5-5" stroke="white"/>
          </svg>
          <div><strong>La elección de Ideamos <span>2</span><span>4</span></strong>
          La zona y el precio indican intención de compra.</div>
        </div>}
      </div>
    </div>
   </div>
  </div>
 </section>
}
