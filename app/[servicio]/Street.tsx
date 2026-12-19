"use client";
import {useState} from "react";
import s from "./street.module.css";

export default function Street(){
 const [offer,setOffer]=useState(""),[place,setPlace]=useState("");
 const [picks,setPicks]=useState<number[]>([]);
 const service=offer.trim()||"Panadería artesanal",zone=place.trim()||"Palermo";
 const queries=[
  ["Curso de "+service.toLocaleLowerCase("es-AR"),"Quiere aprender. Si no vendés cursos, excluí la palabra “curso”."],
  [service+" en "+zone,"Busca una opción en tu zona. Conviene mostrarle dónde atendés."],
  ["Trabajo en "+service.toLocaleLowerCase("es-AR"),"Busca empleo. Podés excluir “trabajo” de esta campaña."],
  ["Precios de "+service.toLocaleLowerCase("es-AR")+" en "+zone,"Está comparando precios. Dale una forma rápida de pedir presupuesto."],
  [service+" tutorial gratis","Busca instrucciones gratuitas. Es menos probable que quiera contratarte."]
 ];
 const ready=picks.length===2,good=picks.filter(i=>i===1||i===3).length;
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
   <div>
    <span className={s.kicker}>Probá cómo elegimos las búsquedas</span>
    <h2 id="street-title">¿Por qué clics vale la pena pagar?</h2>
    <p>{offer.trim()||place.trim()?"Si alguien busca empleo y hace clic en tu anuncio, también pagás por esa visita. Probá qué búsquedas te conviene elegir para tu negocio.":"Imaginá que vendés pan en Palermo. Si alguien busca trabajo en una panadería y hace clic en tu anuncio, también pagás por esa visita."}</p>
    <div className={s.block} data-ready={ready}>
      <img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/cuadra-ads.webp"} width="1200" height="500" loading="lazy" decoding="async" alt="Una panadería destacada entre los locales de la cuadra"/>
    </div>
    <div className={s.ad}><small>Ejemplo de anuncio</small><strong>{service} en {zone}</strong>Consultá precios y disponibilidad por WhatsApp.</div>
    <details className={s.edit}><summary>Probar con mi negocio</summary>
      <div className={s.fields}>
       <label>Producto o servicio<input value={offer} placeholder="Panadería artesanal" maxLength={48} onChange={e=>{setOffer(e.target.value);setPicks([])}}/></label>
       <label>Zona<input value={place} placeholder="Palermo" maxLength={32} onChange={e=>{setPlace(e.target.value);setPicks([])}}/></label>
      </div>
    </details>
   </div>
   <div className={s.game}>
    <div className={s.progress}><span className={s.kicker}>Tu selección</span><span>{picks.length} de 2</span></div>
    <h3>Elegí dos búsquedas</h3>
    <p>¿Quién tiene más chances de comprarte? Marcá las dos búsquedas en las que mostrarías tu anuncio.</p>
    {queries.map(([q,reason],i)=><button type="button" key={i} aria-pressed={picks.includes(i)} disabled={ready&&!picks.includes(i)} onClick={()=>setPicks(picks.includes(i)?picks.filter(v=>v!==i):[...picks,i])}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      <span>{q}{ready&&picks.includes(i)&&<small>{reason}</small>}</span><b aria-hidden="true">{picks.includes(i)?"✓":""}</b>
    </button>)}
    <div className={s.feedback} aria-live="polite">{ready?<><strong>{good===2?"Las dos búsquedas apuntan a una venta.":good===1?"Una de las dos apunta a una venta.":"Estos clics tienen poca intención de compra."}</strong>Para esta campaña priorizaríamos la zona y el precio. Así reservamos la inversión para quienes podrían comprar.<button type="button" onClick={()=>setPicks([])}>Volver a probar</button></>:picks.length?"Elegí una más para ver el resultado.":"Al elegir las dos vas a ver cuáles priorizaríamos y por qué."}</div>
   </div>
   <div className={s.plan}>
    <p>Guardá las búsquedas sugeridas y las palabras que conviene excluir para tu negocio.</p>
    <a download="mi-plan-google-ads.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(plan.replace(/[\uD800-\uDFFF]/gu, ""))}>Descargar plan de búsquedas (.txt)</a>
   </div>
  </div>
 </section>
}
