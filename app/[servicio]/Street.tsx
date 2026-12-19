"use client";
import {useRef,useState} from "react";
import {useCampaign} from "./CampaignScope";
import Bakery from "./Bakery";
import s from "./street.module.css";

export default function Street(){
 const {offer,setOffer,place,setPlace}=useCampaign()!;
 const board=useRef<HTMLDivElement>(null);
 const [paused,setPaused]=useState(false);
 const [picks,setPicks]=useState<number[]>([]);
 const service=offer.trim()||"Panadería",zone=place.trim()||"Palermo";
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
   const panel=board.current;
   if(panel){
     const rect=panel.getBoundingClientRect();
     const height=window.innerHeight;
     const top=window.innerWidth<=850?64:84;
     if(rect.height<=height-top && (rect.top<top-2 || rect.bottom>height)){
       window.scrollBy({top:rect.top-top,behavior:"instant"});
     }else if(rect.height>height-top && rect.bottom>height && rect.height<=height-top+75){
       // En pantallas bajas dejamos el título arriba y la vidriera fija.
       window.scrollBy({top:rect.bottom-height,behavior:"instant"});
     }
   }
   setPicks(prev=>prev.includes(i)?prev.filter(v=>v!==i):prev.length===2?[prev[1],i]:[...prev,i])
 }
 const plan=[
  "Ideamos · Plan inicial de búsquedas en Google Ads",service+" en "+zone,
  "1. Probar estas búsquedas",queries[1][0],queries[3][0],
  "2. Revisar exclusiones según la oferta","curso, trabajo, tutorial gratis",
  "3. Revisar la página de destino","Mostrar la zona, la oferta y cómo pedir precio.",
  "4. Medir cada consulta hasta la venta","Registrar búsqueda, costo, presupuesto enviado y venta cerrada.",
  "Simulación orientativa. Validar costos y demanda antes de invertir."
 ].join("\n");
 return <section id="cuadra" className={s.street} aria-labelledby="street-title">
  <div className={s.spread}>
   <div className={s.board} ref={board} tabIndex={-1}>
    <h2 id="street-title">¿Qué clics traen clientes?</h2>
    <div className={s.stage}>
    <div className={s.block}>
      <Bakery paused={paused} left={picks.includes(1)} right={picks.includes(3)}/>
     {queries.map(([q],i)=><button className={s.pin} key={i} type="button" aria-label={q} aria-pressed={picks.includes(i)} onClick={()=>toggle(i)}>{i+1}</button>)}
    </div>
    <div className={s.counter} aria-live="polite">
      <span>{good} {good===1?"posible cliente":"posibles clientes"}</span>
      <small>Simulación · {picks.length} de 2 clics</small>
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
        {ready?<><strong>{good===2?"Dos posibles clientes.":good===1?"Un posible cliente.":"Ninguno busca comprar."}</strong> Priorizá zona y precio.</>:current===undefined?"Tocá la lista o los números y mirá quién entra al local.":queries[current][1]}
      </div>
    </div>
   </div>
   <div className={s.tools}>
    <details>
     <summary>{offer||place?"Editar mi negocio":"Probá con tu negocio"}</summary>
    <div className={s.ad}><small>Ejemplo de anuncio</small><strong>{service} en {zone}</strong>Consultá precios y disponibilidad por WhatsApp.</div>
    <div>
      <div className={s.fields}>
       <label>Producto o servicio<input value={offer} placeholder="Panadería" maxLength={48} onChange={e=>{setOffer(e.target.value);setPicks([])}}/></label>
       <label>Zona<input value={place} placeholder="Palermo" maxLength={32} onChange={e=>{setPlace(e.target.value);setPicks([])}}/></label>
      </div>
    </div>
     <button type="button" className={s.apply+" orange-cta"} onClick={e=>{
       e.currentTarget.closest("details")?.removeAttribute("open");
       board.current?.focus({preventScroll:true});
       board.current?.scrollIntoView({block:"start",behavior:"instant"});
     }}>Ver mis búsquedas</button>
    </details>
    <a download="mi-plan-google-ads.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(plan.replace(/[\uD800-\uDFFF]/gu, ""))}>Descargar plan (.txt)</a>
   </div>
  </div>
 </section>
}
