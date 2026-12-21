"use client";
import ServiceIcon from "../../components/ServiceIcon";
import {changes,types,useIntent} from "./Intent";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {measure} from "../diseno-web-industrial/Journey";
import BudgetDetail from "./BudgetDetail";
import s from "./page.module.css";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const drawings=["layers","edit","search","settings","flow"] as const;
export function Scope(){
 const {draft,edit,brief,unit,plan}=useIntent();
 const {type,pages,changes:picked,problem}=draft;
 const msg="Hola, Ideamos. ¿Me pasan un presupuesto y un plazo para el rediseño?"+brief;
 const advice=[
  "Podemos empezar por la portada y conservar las páginas que ya generan consultas.",
  "Primero revisamos dónde se frena el pedido de presupuesto desde el celular.",
  "Revisamos qué servicios necesitan página propia y qué textos se pueden aprovechar.",
  "Evaluamos si podés editar tu sitio actual o si conviene cambiar el administrador."
 ];
 return <><div className={s.quote}>
  <div>
   <p className={s.label}>Inversión y plazos</p>
   <h2>¿Cuánto cuesta <span>rediseñar tu web?</span></h2>
   <p className={s.budgetIntro}>{advice[problem]??"Revisamos qué vale la pena conservar y qué conviene cambiar. Te pasamos un presupuesto con el costo y el plazo de cada etapa."}</p>
   <div className={s.sizing}>
    <label>Tipo de web<select value={type} onChange={e=>{edit({type:Number(e.target.value),pages:"",report:"",revision:draft.revision+1});measure("scope_type",{choice:Number(e.target.value)})}}>
      <option value={-1}>Elegí una opción</option>
      {types.map((name,i)=><option key={name} value={i}>{name}</option>)}
    </select></label>
    <label>Cantidad de {unit}<input inputMode="numeric" disabled={type<0} value={pages} placeholder={type===1?"Ej. 10":"Ej. 4"} onChange={e=>{if(/^(?:[1-9]\d{0,5})?$/.test(e.target.value))edit({pages:e.target.value})}}/></label>
   </div>
   <div className={s.reference} aria-live="polite">
    {plan?<><small>{plan.name} · sitio nuevo desde</small><strong>{plan.price} ARS</strong><p>Este precio es por un sitio nuevo. Cotizamos el rediseño de tu web por separado.</p></>:<p>{pages?"Para ese tamaño necesitamos revisar tu sitio antes de estimar el costo.":"Completá los dos campos para comparar con el precio de un sitio nuevo."}</p>}
    <a className={s.textLink} href={base+"/precios/"}>Ver planes de sitios nuevos</a>
   </div>
  </div>
  <div className={s.scope}>
   <h3>¿Qué querés renovar?</h3>
   <p aria-live="polite">{picked.length===0?"Podés elegir varias opciones.":picked.length===1?"Elegiste una opción. Podés sumar otras.":`Elegiste ${picked.length} opciones para tu consulta.`}</p>
   <div className={s.optionsList} role="group" aria-label="Alcance del rediseño">
     {changes.map(([name,detail],i)=><label key={name}>
       <input type="checkbox" checked={picked.includes(i)}
         onChange={()=>edit({changes:picked.includes(i)?picked.filter(j=>i!==j):[...picked,i]})}/>
       <ServiceIcon name={drawings[i]} size={40}/>
       <span><strong>{name}</strong><small>{detail}</small></span>
     </label>)}
   </div>
   <a className={s.cta+" site-cta"} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Cotizar por WhatsApp</a>
  </div>
 </div>
 <BudgetDetail/>
 </>
}
