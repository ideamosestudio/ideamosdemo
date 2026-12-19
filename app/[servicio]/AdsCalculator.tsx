"use client";
import {useState} from "react";
import Studio from "../../components/studio/Studio";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {useCampaign} from "./CampaignScope";
import {Resources} from "./CampaignPanels";
import s from "./adsCalculator.module.css";

const example={budget:"100000",margin:"30000",orders:"5",keep:"50000",click:"1000",contact:"20",local:"50",close:"50",fees:"0"};
type Key=keyof typeof example;
const fmt=new Intl.NumberFormat("es-AR",{maximumFractionDigits:2}).format;
const money=(n:number)=>"$"+fmt(n);
const value=(raw:string)=>Number(raw.replace(",","."));
// Redondeo exclusivo de la vista. Los cálculos conservan los valores originales.
function dailyEstimate(budget:number){
 const daily=budget/30.4;
 if(daily<0.01)return "menos de $0,01";
 const step=daily>=1000?100:daily>=100?10:daily>=10?1:0.01;
 return "aproximadamente "+money(Math.round(daily/step)*step);
}
function bounds(n:number){
 // Evita rangos espurios por errores de coma flotante.
 const nearest=Math.round(n);
 if(Math.abs(n-nearest)<=Number.EPSILON*Math.abs(n)*8)return [nearest,nearest];
 return [Math.floor(n),Math.ceil(n)];
}
function quantity(n:number){
 const [min,max]=bounds(n);
 return min===max?fmt(min):fmt(min)+"–"+fmt(max);
}
const modes=["Tengo presupuesto","No sé cuánto invertir","Ya hago publicidad"];

export default function AdsCalculator(){
 const [mode,select]=useState(0);
 const [data,set]=useState(example);
 const [active,focus]=useState<Key>();
 const scope=useCampaign();
 const goal=mode===1, ads=mode===2;
 const budget=value(data.budget), margin=value(data.margin), orders=value(data.orders), keep=value(data.keep);
 const fees=ads?value(data.fees):0, click=value(data.click);
 const limit=Math.round((orders*margin-keep)*100)/100;
 const rates=[data.contact,data.local,data.close];
 const valid=margin>0 && (goal ? orders>0 && data.keep!=="" && limit>0 : budget>0) &&
   (!ads || (click>0 && data.fees!=="" && rates.every(r=>r!=="" && value(r)<=100)));
 const required=margin?Math.ceil(Math.round((budget+fees)*100)/Math.round(margin*100)):0;
 const clicks=click?budget/click:0;
 const contacts=clicks*value(data.contact)/100;
 const local=contacts*value(data.local)/100;
 const sales=goal?orders:ads?local*value(data.close)/100:required;
 const count=fmt(sales)+(sales===1?" venta":" ventas");
 const [low,high]=bounds(sales);
 const range=low!==high;
 const projection=range&&high===1?"Menos de una venta estimada":range?"Entre "+fmt(low)+" y "+fmt(high)+" ventas estimadas":count+(sales===1?" estimada":" estimadas");
 const total=Math.round(sales*margin*100)/100;
 const net=Math.round((total-budget-fees)*100)/100;
 const threshold=fmt(required)+(required===1?" venta":" ventas");
 const state=goal?"goal":!ads?"target":high<required?"loss":low<required?"close":net===0?"even":"gain";
 const outcome={
  goal:"Si alcanzás tu meta, conservás "+money(keep),
  target:"para recuperar lo invertido en anuncios",
  gain:"Recuperarías la inversión",
  even:"Recuperarías justo lo invertido",
  close:"Necesitás "+threshold+" para recuperar la inversión",
  loss:"No recuperarías la inversión"
 }[state];
 const summary=goal?count+" al mes. Quiero conservar "+money(keep)+". Tope para anuncios y gestión "+money(limit):
   money(budget)+" en anuncios. "+(ads?projection+". "+(fees?"Honorarios "+money(fees):"Sin honorarios")+". Saldo estimado "+(net<0?"−":"")+money(Math.abs(net)):
   "Necesito "+count+" para cubrir la publicidad");
 const message=summary+". Margen por venta "+money(margin)+"."+(ads?" Costo por clic "+money(click)+". Consultas "+quantity(contacts)+", de mi zona "+quantity(local)+".":"");
 function field(key:Key,label:string){
  const percent=["contact","local","close"].includes(key);
  const currency=!percent&&key!=="orders";
  const raw=data[key];
  return <label key={key}>{label}
   <span>{currency&&<i>$</i>}<input inputMode={key==="orders"?"numeric":"decimal"} autoComplete="off"
     aria-label={label+(percent?" (%)":currency?" (ARS)":"")} aria-invalid={!raw||(percent&&value(raw)>100)}
     value={active===key||!raw?raw:fmt(value(raw))}
     onFocus={e=>e.currentTarget.select()} onBlur={()=>focus(undefined)}
     onChange={e=>{
       const next=e.target.value.replace(/[$%\s]/g,"").replace(/\.(?=\d{3}(?:\.|,|$))/g,"");
       if((key==="orders"?/^\d{0,5}$/:/^(?:\d{1,9}(?:[.,]\d{0,2})?)?$/).test(next)){focus(key);set({...data,[key]:next});}
     }}/>{percent&&<i>%</i>}</span>
  </label>
 }
 const row=(name:string,amount:string)=><div><dt>{name}</dt><dd>{amount}</dd></div>;
 return <section id="prueba" data-kind="ads" className={s.calc}>
  <div className={s.inner}>
   <div id="campana" className={s.tag}>Calculadora de inversión · Pesos argentinos</div>
   <div className={s.heading}>
    <h2>{ads?"¿Cuánto te queda":goal?"¿Cuánto podés":"¿Cuántas ventas"} <em>{ads?"al mes?":goal?"invertir?":"necesitás?"}</em></h2>
    <div className={s.modes} role="group" aria-label="Tipo de cálculo">
     {modes.map((name,i)=><button type="button" key={name} aria-pressed={i===mode} onClick={()=>select(i)}>{name}</button>)}
    </div>
   </div>
   <div data-illuminate="" className={s.grid}>
    <div className={s.edit}>
     <div className={s.top}><h3>Tus números</h3><button type="button" onClick={()=>set(example)}>Restablecer ejemplo</button></div>
     <p>{ads?"Cambiá el ejemplo con los datos de un mismo mes.":goal?"Elegí cuántas ventas querés lograr y cuánto querés conservar después de pagar la campaña.":"Cambiá los importes para calcularlo con tus datos."}</p>
     <div className={s.fields}>
      {goal?field("orders","Ventas que querés lograr"):field("budget","Anuncios por mes")}
      {field("margin","Margen por venta")}
     </div>
     <p className={s.hint}>El margen es el precio de venta menos el costo del producto o servicio.</p>
     {goal&&field("keep","Cuánto querés conservar al mes")}
     {mode===0&&budget>0&&<details><summary>¿Cuánto sería por día?</summary><p>Presupuesto diario promedio de <strong>{dailyEstimate(budget)}</strong>. Google usa 30,4 días por mes y puede gastar más o menos según el día. <a href="https://support.google.com/google-ads/answer/10486637?hl=es-419">Ver los límites de inversión de Google Ads</a>.</p></details>}
     {ads&&<>
      <div className={s.fields}>{field("click","Costo por clic")}{field("fees","Honorarios del mes")}</div>
      <details><summary>¿Cómo calculamos las ventas?</summary>
       <p>Por ejemplo, de 100 clics recibís 20 consultas. Si 10 son de tu zona y 5 compran, lográs 5 ventas.</p>
       <div className={s.rates}>
        {field("contact","¿Qué porcentaje de los clics genera consultas?")}
        {field("local","¿Qué porcentaje de las consultas viene de tu zona?")}
        {field("close","¿Qué porcentaje de las consultas de tu zona termina en venta?")}
       </div>
      </details>
     </>}
    </div>
    <div className={s.panel}>
     <div className={s.result} role="status" aria-atomic="true">
      <div className={s.tag}>Estimación mensual</div>
      {!valid?<p>{goal&&margin&&orders&&data.keep!==""&&limit<=0?"Lo que querés conservar alcanza o supera el margen total. Probá con más ventas o un importe menor.":ads?"Completá los importes y revisá los porcentajes de ventas (0 a 100 %). El presupuesto, el margen y el costo por clic deben ser mayores a cero.":"Completá tus datos con un margen y una meta o presupuesto mayores a cero."}</p>:<>
       <output key={mode+":"+data.budget+":"+data.margin+":"+sales+":"+net+":"+limit} className={s.figure} aria-live="off">{goal?money(limit):ads?money(Math.abs(net)):count}</output>
       {goal&&<h3>para anuncios y honorarios</h3>}
       {ads&&<h3>{net<0?"te faltarían para cubrir la campaña":net===0?"de saldo tras pagar la campaña":"te quedarían después de la campaña"}</h3>}
       <div className={s.outcome} data-state={state}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
         <circle cx="12" cy="12" r="10"/>
         <path d={state==="loss"||state==="close"?"M12 7v6m0 4h.01":state==="even"?"M8 10h8m-8 4h8":"m7.5 12 3 3 6-6"}/>
        </svg>
        {outcome}
       </div>
       {ads&&<ol>{[[clicks,"Clics"],[contacts,"Consultas"],[local,"En tu zona"],[sales,"Ventas"]].map(([n,label])=><li key={label}><b>{quantity(Number(n))}</b>{label}</li>)}</ol>}
       {ads&&range&&<p className={s.range}><strong>{projection}.</strong> Los importes se calculan con el promedio sin redondear.</p>}
       <dl>
        {row(ads&&range?"Margen total estimado":count+" × "+money(margin),money(total))}
        {goal?row("Querés conservar","− "+money(keep)):row("Anuncios en Google","− "+money(budget))}
        {ads&&fees>0&&row("Honorarios","− "+money(fees))}
        {goal?row("Tope por venta",money(Math.floor(limit*100/orders)/100)):ads?row("Publicidad por venta",sales?money(budget/sales):"Sin ventas"):row("Te quedarían",money(net))}
       </dl>
       <small>{ads?(state==="close"?"":"Con "+threshold+" cubrís la campaña. "):goal?"Si alcanzás tu meta, restá los honorarios del tope mensual para saber cuánto destinar a Google. ":""}{goal||fees?"Sin impuestos.":"Sin honorarios ni impuestos."}</small>
      </>}
     </div>
     <div className={s.actions}>
      {valid&&<a className="orange-cta" target="_blank" rel="noreferrer" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. ¿Podemos revisar este cálculo mensual en pesos? "+message+(scope?.note??""))}><span>Revisar por WhatsApp</span><svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14 14 2M3 2h11v11" fill="none" stroke="currentColor" strokeWidth="2"/></svg></a>}
      <Studio topic="ads" editorial compact estimate={valid&&Object.keys(example).some(key=>data[key as Key]!==example[key as Key])?message:""}/>
     </div>
    </div>
   </div>
   {ads&&<Resources/>}
  </div>
 </section>
}
