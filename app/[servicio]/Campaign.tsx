"use client";
import ContactLeadForm from "../../components/ContactLeadForm";
import {useEffect,useRef,useState} from "react";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {useCampaign} from "./CampaignScope";

import c from "./campaign.module.css";

const frames=[
 ["Búsqueda de ejemplo","Desayunos en Palermo","M10 3a7 7 0 1 0 .01 14A7 7 0 0 0 10 3m5 12 6 6"],
 ["Anuncio de ejemplo","Desayunos a domicilio","M3 5h18v14H3zM7 10h10m-10 4h6"],
 ["WhatsApp","¿Entregan en Palermo?","M5 18 3 22l6-2a9 9 0 1 0-4-2Z M8 10h8m-8 4h5"],
 ["Pedido confirmado","20 desayunos para mañana","M3 7h18v13H3zM8 7V5a4 4 0 0 1 8 0v2m-8 6 3 3 5-5"]
];
export function Story(){
 const [paused,pause]=useState(false);
 return <div className={c.movie} data-stop={paused}>
  <div aria-hidden="true">{frames.map(([label,text,path],i)=><div key={label} style={{animationDelay:i*3.5+"s"}}>
   <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>
   <span><small>{label}</small>{text}</span>
  </div>)}</div>
  <button type="button" onClick={()=>pause(!paused)} aria-label={paused?"Reanudar secuencia":"Pausar secuencia"}>
   <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d={paused?"M3 1 13 7 3 13Z":"M3 2h3v10H3zm5 0h3v10H8z"}/></svg>
  </button>
 </div>
}

const messages=[
 ["Quiero empezar a anunciarme","Quiero lanzar mi primera campaña. ¿Qué presupuesto me recomiendan para mi zona?"],
 ["Ya invierto y quiero mejorar","Ya tengo campañas activas. ¿Podemos revisar qué búsquedas me traen ventas y cuánto estoy pagando por cada una?"],
 ["Quiero saber si me conviene","Quiero evaluar si Google Ads me conviene. ¿Podemos estimar cuántas ventas necesito para cubrir la inversión?"]
];
export function ContactChoice(){
 const {choice,setChoice:set,note,business}=useCampaign()!;
 const email=useRef<HTMLDialogElement>(null);
 const message="Hola, Ideamos. "+messages[choice][1]+note;
 return <div className={c.contact} id="propuesta">
  <h3>¿En qué punto estás?</h3>
  {business&&<p className={c.business}>{business}</p>}
  <div role="group" aria-label="Tu situación">{messages.map(([label],i)=>
   <button key={label} type="button" aria-pressed={choice===i} onClick={()=>set(i)}>
    <svg aria-hidden="true" className={c.tick} width="25" height="25" viewBox="0 0 24 24" fill="none">
      <path d="m6 12 4 4 8-9" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>{label}
   </button>)}</div>
  <div className={c.channels} id="revisar-consulta">
  <a className="orange-cta" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)} aria-label="Quiero una propuesta por WhatsApp">Quiero una propuesta
   <svg aria-hidden="true" width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 17 17 3M4 3h13v13"/></svg>
  </a>
  <button type="button" className={c.emailLink} aria-haspopup="dialog" onClick={()=>email.current?.showModal()}>Consultar por email</button>
  </div>
  <dialog ref={email} className={c.emailBox} data-lenis-prevent="" aria-labelledby="email-title">
   <button type="button" aria-label="Cerrar" className={c.closeEmail} onClick={()=>email.current?.close()}>×</button>
   <h3 id="email-title">Consultar por email</h3>
   <p>{messages[choice][0]}{note}</p>
   <ContactLeadForm service="ads" context={message}/>
  </dialog>
 </div>
}

const numberAR=new Intl.NumberFormat("es-AR",{maximumFractionDigits:2});
const pesos=(cents:number)=>"$"+numberAR.format(cents/100);

function Amount({label,value,onChange,currency=true}:{currency?:boolean;label:string;value:string;onChange:(v:string)=>void}){
 const [editing,edit]=useState(false);
 return <label>{label}
  <span>{currency&&<b aria-hidden="true">$</b>}
   <input type="text" inputMode={currency?"decimal":"numeric"} autoComplete="off"
    value={editing||!value?value:numberAR.format(Number(value.replace(",",".")))}
    onFocus={e=>e.currentTarget.select()} onBlur={()=>edit(false)}
    onChange={e=>{
     const next=e.target.value.replace(/[$\s]/g,"").replace(/\.(?=\d{3}(?:\.|,|$))/g,"");
     if(!currency&&!/^\d{0,4}$/.test(next))return;
     if(/^(?:\d{1,9}(?:[.,]\d{0,2})?)?$/.test(next)){edit(true);onChange(next);}
    }}/>
  </span>
 </label>
}
export function BreakEven({goal,onEstimate}:{goal:boolean;onEstimate:(estimate:string)=>void}){
 const {spend,setSpend,margin,setMargin,note}=useCampaign()!;
 const [orders,setOrders]=useState("5");
 const [keep,setKeep]=useState("150000");
 const budget=Math.round(Number(spend.replace(",","."))*100);
 const unit=Math.round(Number(margin.replace(",","."))*100);
 const remaining=Math.round(Number(keep.replace(",","."))*100);
 const ceiling=Number(orders)*unit-remaining;
 const valid=unit>0&&(goal?Number(orders)>0&&keep!==""&&ceiling>0:budget>0);
 const count=valid?Math.ceil(budget/unit):0;
 const total=count*unit;
 const sales=numberAR.format(count)+(count===1?" venta":" ventas");
 const summary=goal?
  orders+" ventas de "+pesos(unit)+" de margen cada una. Quiero conservar "+pesos(remaining)+". Tope para publicidad y gestión "+pesos(ceiling):
  pesos(budget)+" de pauta mensual y "+pesos(unit)+" de margen por venta. Necesito "+sales+" para cubrir la publicidad";
 useEffect(()=>onEstimate(valid?summary:""),[valid,summary,onEstimate]);
 return <>
  <div className={c.inputs}>
   {goal?<Amount label="Ventas al mes" currency={false} value={orders} onChange={setOrders}/>:
   <Amount label="Publicidad mensual" value={spend} onChange={setSpend}/>}
   <Amount label="Margen por venta" value={margin} onChange={setMargin}/>
   {goal&&<Amount label="Quiero conservar al mes" value={keep} onChange={setKeep}/>}
   <small>El margen es lo que te queda por venta después de pagar el producto o prestar el servicio.</small>
   {!goal&&budget>=31&&<div className={c.daily}>
    <div>Presupuesto diario promedio <b>{budget>=3040?"≈ "+pesos(Math.round(budget/3040)*100):pesos(Math.floor(budget*10/304))}</b></div>
    <small>Dividimos la pauta mensual por 30,4. Google puede gastar más o menos según el día. Podés ajustar el presupuesto o pausar la campaña.</small>
   </div>}
  </div>
  <div className={c.receipt} role="status" aria-atomic="true">
   <div className={c.sheet}>
    <div className={c.receiptLabel}>{goal?"Tope mensual para publicidad y gestión":"Tu punto de equilibrio"}</div>
    {goal?valid?<><strong>{pesos(ceiling)}</strong>
     <dl><div><dt>{orders} × {pesos(unit)} de margen</dt><dd>{pesos(Number(orders)*unit)}</dd></div>
     <div><dt>Querés conservar</dt><dd>− {pesos(remaining)}</dd></div>
     <div><dt>Disponible por venta</dt><dd>{pesos(Math.floor(ceiling/Number(orders)))}</dd></div></dl>
     <small>Para saber cuánto podés destinar a Google, restá los honorarios de este tope. El cálculo supone que alcanzás tu meta de ventas y no incluye impuestos.</small>
    </>:<div>{Number(orders)&&unit&&keep!==""?"El margen total no alcanza para reservar ese importe y pagar la campaña.":"Completá las ventas, el margen y cuánto querés conservar."}</div>:
    valid?<>
     <strong>{sales}</strong>
     <div>para cubrir la publicidad del mes</div>
     <div className={c.track} aria-hidden="true"><div style={{width:budget/total*100+"%"}}/></div>
     <dl>
      <div><dt>{numberAR.format(count)} × {pesos(unit)} de margen</dt><dd>{pesos(total)}</dd></div>
      <div><dt>Publicidad</dt><dd>− {pesos(budget)}</dd></div>
      <div><dt>Te quedan</dt><dd>{pesos(total-budget)}</dd></div>
     </dl>
     <small>{total===budget?"Cubrís justo la pauta. Necesitás más ventas para pagar los honorarios y los impuestos.":"Si los honorarios y los impuestos superan "+pesos(total-budget)+", necesitás vender más para cubrirlos."}</small>
    </>:<div>Ingresá un presupuesto y un margen mayores que cero.</div>}
   {valid&&<a className={c.review+" orange-cta"} target="_blank" rel="noreferrer" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. ¿Podemos revisar este cálculo mensual en pesos? "+summary+"."+note)}>Revisar estos números con Ideamos<svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 17 17 3M4 3h13v13"/></svg></a>}
   </div>
  </div>
 </>
}
