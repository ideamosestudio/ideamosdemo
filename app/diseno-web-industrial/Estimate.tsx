import {planPrices} from "../../lib/plan-prices";
import s from "./estimate.module.css";

export function reference(plan:number){
 const item=planPrices[plan];
 return item.name+" · "+item.detail+" · desde "+item.price+" ARS";
}

export default function Estimate({plan,choose,features}:{plan:number;choose:(value:number)=>void;features:string[]}){
 const item=planPrices[plan];
 const level=features.length>1||features.some(f=>/gestión|distribuidores|simulador|por cliente|portal|privados|interactivo/i.test(f))?3:features.length||plan>1?2:1;
 return <div className={s.estimate}>
   <label>Base para tu presupuesto
    <select data-plan="industrial" value={plan} onChange={e=>choose(+e.target.value)}>
      {planPrices.map((p,i)=><option value={i} key={p.name}>{["Página única","Web · hasta 4 páginas","Tienda · hasta 10 categorías","Tienda · hasta 40 categorías"][i]}</option>)}
    </select>
   </label>
   <div aria-live="polite">
    <div className={s.price}>Desde {item.price} ARS</div>
    <div className={s.level}><span aria-hidden="true">{[1,2,3].map(n=><i key={n} data-on={n<=level}/>)}</span>Complejidad {["","baja","media","alta"][level]}</div>
    <div className={s.note}>Referencia del plan {item.name}. {features.length?"Las funciones que marcaste se cotizan aparte.":"El valor final depende del alcance."}</div>
    <div className={s.steps}>{level===3?"Relevamiento · Prototipo · Integración · Pruebas":"Contenido · Diseño · Desarrollo · Pruebas"}</div>
   </div>
 </div>;
}
