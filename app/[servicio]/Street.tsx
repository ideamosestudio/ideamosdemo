"use client";
import {useState} from "react";
import s from "./street.module.css";

function Block({lights}:{lights:boolean[]}) {
 return <svg viewBox="0 0 540 190" aria-hidden="true" className={s.block}>
  <defs><linearGradient id="shopLight" x2="0" y2="1"><stop stopColor="#ff802e"/><stop offset="1" stopColor="#ffdda0"/></linearGradient></defs>
  <g stroke="#738585" strokeWidth=".9" fill="none">
   {[0,110,320,430].map((x,i)=><g key={x} transform={'translate('+x+' 0)'}>
    <path d={i%2?'M1 162V21H109V162M1 26H109':'M1 162V47H109V162M1 52H109'}/>
    {[12,44,76].map(a=><g key={a}><rect x={a} y={i%2?36:63} width="21" height={i%2?48:21}/><path d={`M${a-3} 87h27m-16 -24v21`}/></g>)}
    <path d="M6 99H104v17H6zM10 162v-40h57v40m7 0v-40h25v40M39 122v40"/>
   </g>)}
   <path d="M0 162H540M0 170H540M0 184H540" strokeDasharray="540 0 38 9"/>
  </g>
  <g stroke="#ff8439" strokeWidth="1.6" fill="#fafaf4">
   <path d="M111 162V9H319V162ZM107 9h216V3H107zM111 64H319"/>
   {[126,174,222,270].map((x,i)=><rect key={x} x={x} y="20" width="33" height="32" fill={lights[i]?'url(#shopLight)':'#b4cbcd'}/>)}
   <path d="M123 162V98H243V162M252 162V98H307V162" fill="url(#shopLight)"/>
   <path stroke="#28180e" strokeWidth="3" d="M163 98v64m40 0V98m58 35v10M124 151H243"/>
   {Array.from({length:12},(_,i)=><path key={i} d={`M${113+i*17} 74h17l${i-5} 25q-9 13-18 0Z`} fill={i%2?'#201b17':'#ff8035'}/>)}
   <path d="M113 72H317"/>
  </g>
  <g transform="translate(-136 -20)" fill="#ff812f"><path d="M385 65a14 14 0 1 1 28 0q0 9-14 23-14-14-14-23"/><circle cx="399" cy="65" r="5" fill="#141312"/></g>
 </svg>
}
const money=(n:number)=>n.toLocaleString("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:2});
export default function Street(){
 const [offer,setOffer]=useState(""),[place,setPlace]=useState("");
 const [picks,setPicks]=useState<number[]>([]);
 const [margin,setMargin]=useState("60000"),[rate,setRate]=useState("20");
 const service=offer.trim()||"Panadería artesanal",zone=place.trim()||"Palermo";
 const queries=[
  ["Curso de "+service.toLocaleLowerCase("es-AR"),"Quiere aprender. Si no vendés cursos, excluí la palabra “curso”."],
  [service+" en "+zone,"Busca una opción en tu zona. Conviene mostrarle dónde atendés."],
  ["Trabajo en "+service.toLocaleLowerCase("es-AR"),"Busca empleo. Podés excluir “trabajo” de esta campaña."],
  ["Precios de "+service.toLocaleLowerCase("es-AR")+" en "+zone,"Está comparando precios. Dale una forma rápida de pedir presupuesto."],
  [service+" tutorial gratis","Busca instrucciones gratuitas. Es menos probable que quiera contratarte."]
 ];
 const ready=picks.length===2,good=picks.filter(i=>i===1||i===3).length;
 const cap=Number(margin)*Number(rate)/100;
 const valid=Number(margin)>0&&Number(rate)>0&&Number(rate)<=100&&Number.isFinite(cap);
 const plan=[
  "Ideamos · Plan inicial de búsquedas en Google Ads",service+" en "+zone,
  "1. Probar estas búsquedas",queries[1][0],queries[3][0],
  "2. Revisar exclusiones según la oferta","curso, trabajo, tutorial gratis",
  "3. Revisar la página de destino","Mostrar la zona, la oferta y cómo pedir precio.",
  "4. Medir cada consulta hasta la venta","Registrar búsqueda, costo, presupuesto enviado y venta cerrada.",
  valid?"Margen por venta de "+money(+margin)+" y cierre del "+rate+"%. Límite por consulta antes de honorarios y otros gastos: "+money(cap):"",
  "Simulación orientativa. Validar costos y demanda antes de invertir."
 ].join("\n");
 return <section id="cuadra" className={s.street} aria-labelledby="street-title">
  <div className={s.spread}>
   <div>
    <span className={s.kicker}>Probá cómo elegimos las búsquedas</span>
    <h2 id="street-title">¿Por qué clics vale la pena pagar?</h2>
    <p>{offer.trim()||place.trim()?"Si alguien busca empleo y hace clic en tu anuncio, también pagás por esa visita. Probá qué búsquedas te conviene elegir para tu negocio.":"Imaginá que vendés pan en Palermo. Si alguien busca trabajo en una panadería y hace clic en tu anuncio, también pagás por esa visita."}</p>
    <Block lights={[!!offer,!!place,picks.length>0,ready]}/>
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
    <details><summary>¿Cuánto puedo pagar por consulta?</summary>
     <div className={s.fields}>
      <label>Margen por venta ($)<input type="number" min="0" value={margin} onChange={e=>setMargin(e.target.value)}/></label>
      <label>Consultas que cerrás (%)<input type="number" min="0" max="100" value={rate} onChange={e=>setRate(e.target.value)}/></label>
     </div>
     <output>{valid?money(cap)+" por consulta":"Ingresá un margen positivo y un porcentaje mayor a 0 y hasta 100."}</output>
     <p>Multiplicamos lo que te queda por venta antes de publicidad por tu tasa de cierre. Ese es el límite para cubrir la pauta. Para ganar y pagar honorarios, apuntá más abajo.</p>
    </details>
    <a download="mi-plan-google-ads.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(plan.replace(/[\uD800-\uDFFF]/gu, ""))}>Descargar plan de búsquedas (.txt)</a>
   </div>
  </div>
 </section>
}
