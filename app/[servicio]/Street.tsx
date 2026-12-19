"use client";
import {useRef,useState} from "react";
import Bakery from "./Bakery";
import s from "./street.module.css";

export default function Street(){
 const board=useRef<HTMLDivElement>(null);
 const [paused,setPaused]=useState(false);
 const [picks,setPicks]=useState<number[]>([]);
 const service="Panadería",zone="Palermo";
 const queries=[
  ["Curso de "+service.toLocaleLowerCase("es-AR"),"Quiere aprender. Si no vendés cursos, excluí la palabra “curso”."],
  [service+" en "+zone,"Busca una opción en tu zona. Conviene mostrarle dónde atendés."],
  ["Trabajo en "+service.toLocaleLowerCase("es-AR"),"Busca empleo. Podés excluir “trabajo” de esta campaña."],
  ["Precios de "+service.toLocaleLowerCase("es-AR")+" en "+zone,"Está comparando precios. Dale una forma rápida de pedir presupuesto."],
  [service+" tutorial gratis","Busca instrucciones gratuitas. Es menos probable que quiera contratarte."]
 ];
 const ready=picks.length===2,good=picks.filter(i=>i===1||i===3).length;
 const current=picks[picks.length-1];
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
    <div className={s.title}><h2 id="street-title">¿Qué clics traen clientes?</h2></div>
    <div className={s.stage}>
    <div className={s.block}>
      <Bakery paused={paused} left={picks.includes(1)} right={picks.includes(3)}/>
     {queries.map(([q],i)=><button className={s.pin} key={i} type="button" aria-label={q} aria-pressed={picks.includes(i)} onClick={()=>toggle(i)}>{i+1}</button>)}
    </div>
    <div className={s.counter} aria-live="polite">
      <span><strong>{good}</strong> {good===1?"posible cliente":"posibles clientes"}</span>
      <small><i aria-hidden="true" data-on={picks.length>0}/><i aria-hidden="true" data-on={ready}/>{picks.length} de 2 clics</small>
      <button type="button" onClick={()=>setPaused(!paused)} className={s.pause} aria-label={paused?"Activar animación":"Pausar animación"} title={paused?"Activar animación":"Pausar animación"}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d={paused?"M4 2L14 8 4 14Z":"M3 2h3v12H3zM10 2h3v12h-3z"}/></svg>
      </button>
    </div>
    </div>
    <div className={s.game}>
      <div className={s.progress}>
        <h3>Elegí dos búsquedas</h3>
        <button type="button" disabled={!picks.length} onClick={()=>setPicks([])}>Reiniciar</button>
      </div>
      {queries.map(([q],i)=><button type="button" key={i} aria-pressed={picks.includes(i)} onClick={()=>toggle(i)}>
        <span className={s.index} aria-hidden="true">{i+1}</span>
        <span>{q}</span><b aria-hidden="true">{picks.includes(i)?"✓":""}</b>
      </button>)}
      <div className={s.feedback} aria-live="polite">
        {ready?<><strong>{good===2?"Dos posibles clientes.":good===1?"Un posible cliente.":"Ninguno busca comprar."}</strong> Priorizá zona y precio.</>:current===undefined?"¿Por qué búsquedas pagarías un clic? Tocá dos números y mirá quién entra.":queries[current][1]}
      </div>
    </div>
   </div>
  </div>
 </section>
}
