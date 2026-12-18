import { useState } from "react";
import s from "./campaignPanels.module.css";

const pesos = (value:number) => (value < -.005 ? "−" : "")+"$ "+Math.abs(value).toLocaleString("es-AR",{maximumFractionDigits:2});
const decimal = (value:number) => value.toLocaleString("es-AR",{maximumFractionDigits:2});

type Scenario = {
  clicks:number; spend:number; fees:number; leads:number; rate:number; margin:number;
};

export function Forecast({mode, clicks, spend, fees, leads, rate, margin}:Scenario & {mode:"budget"|"sales"}) {
  const budget=mode==="budget";
  const factors=budget?[0,.5,1,1.5,2]:[.75,1,1.25];
  const base=budget?2:1;
  const [index,select]=useState(base);
  const rows=factors.map(f=>{
    const cost=budget?spend*f:spend;
    const close=budget?rate:Math.min(100,rate*f);
    const sales=leads*(budget?f:1)*close/100;
    return {sales,balance:sales*margin-cost-fees,label:budget?pesos(cost):decimal(close)+"%"};
  });
  const limit=Math.max(.01,...rows.map(row=>Math.abs(row.balance)));
  const choice=rows[index];
  const delta=choice.balance-rows[base].balance;
  const contribution=rows[base].balance+fees;
  const maxClick=clicks>0 ? (choice.sales*margin-fees)/clicks : 0;
  const insight=budget
    ? contribution>0 && fees>0
      ? "Con este rendimiento, cubrís la inversión desde "+pesos(fees*spend/contribution)+" de pauta."
      : contribution<=0 && spend>0 ? "Con estas tasas, aumentar la pauta no mejora el saldo." : ""
    : maxClick>0 ? "Con este cierre y la misma cantidad de clics, podés pagar hasta "+pesos(maxClick)+" por clic para cubrir la inversión." : "";
  return <details className={s.forecast}>
    <summary>{budget?"¿Qué pasa si cambia la inversión?":"Comparar escenarios de cierre"}</summary>
    <div role="group" className={s.plot} aria-label={budget?"Pauta mensual":"Tasa de cierre"}>
      <p>{budget?"Elegí una pauta para comparar el saldo mensual. Mantenemos el costo por clic y las tasas de conversión.":"Probá qué pasa si cerrás un 25% más o menos de tus consultas útiles, con la misma pauta."}</p>
      <div className={s.axis}><b>{budget?"Pauta":"Cierre"}</b><b>Saldo estimado</b></div>
      {rows.map(({label,balance},i)=>
        <button key={i} type="button" className={s.scenario} aria-pressed={index===i} onClick={()=>select(i)}>
          <span>{label}{i===base&&<small>Base</small>}{index===i&&<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16"><path d="M2 8l4 4 8-9" stroke="#ff9256" strokeWidth="2" fill="none"/></svg>}</span>
          <strong>{pesos(balance)}</strong>
          <i aria-hidden="true"><u style={{width:Math.abs(balance)/limit*50+"%",[balance<0?"right":"left"]:"50%"}}/></i>
        </button>)}
      <div className={s.impact} aria-live="polite">
        <strong>{decimal(choice.sales)} {choice.sales===1?"venta estimada":"ventas estimadas"}</strong>
        <p>{index===base?"Escenario base con los valores que ingresaste.":Math.abs(delta)<.005?"El saldo se mantiene igual.":"El saldo mensual "+(delta>0?"mejora ":"baja ")+pesos(Math.abs(delta))+" frente a la base."}</p>
      </div>
      <p>{insight || "El saldo descuenta la pauta y los honorarios del margen total de tus ventas."}</p>
    </div>
  </details>;
}

const guide=[
  ["Pauta y costo por clic","En Google Ads, elegí un mes y buscá cuánto gastaste y el costo promedio por clic.","Mismo período para todos los datos"],
  ["Consultas útiles","Si de 100 clics te escriben 5 personas, ingresá 5%. Si 3 de esas 5 piden algo que vendés, el 60% son consultas útiles.","3 de 5 consultas · 60%"],
  ["Margen y cierre","Al precio de venta restale los costos directos, sin descontar publicidad. Si vendés a 1 de cada 4 interesados calificados, tu cierre es del 25%.","1 de 4 consultas útiles · 25%"]
];

function Mark({index}:{index:number}){
  return <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    {index===0?<><rect x="3" y="6" width="33" height="26" rx="4"/><path d="M3 13h33M8 9.5h1m3 0h1M9 26l6-7 5 4 6-6"/><path d="M22 20l14 5-6 2 4 7-4 2-4-7-4 4z" fill="#ff742b"/></>:index===1?<><path d="M5 6h22a3 3 0 013 3v14a3 3 0 01-3 3H15l-8 7v-7H5a3 3 0 01-3-3V9a3 3 0 013-3zM9 13h14M9 19h7"/><circle cx="28" cy="27" r="9" fill="#ff742b"/><path d="M24 27l3 3 5-6"/></>:<><path d="M4 33h32M7 33V22h6v11m5 0V17h6v16"/><path fill="#ff742b" d="M29 33V12h6v21z"/><path d="M4 16l9-8 6 3L27 3m-6 0h6v6"/></>}
  </svg>
}

export function Resources({spend,fees,leads,margin,rate,valid}:Scenario & {valid:boolean}){
  const [tab,choose]=useState(0);
  const sales=leads*rate/100;
  const report=[
    ["Inversión","Cuánto destinás a la campaña",pesos(spend+fees),"Pauta y honorarios","Separamos el gasto en Google de la gestión. Revisamos qué búsquedas consumen presupuesto sin generar pedidos."],
    ["Consultas","Qué oportunidades llegan a ventas",decimal(leads),"Consultas útiles","Contrastamos las consultas con tu equipo. Identificamos cuáles pueden convertirse en ventas y cuáles llegan fuera de zona o por otro servicio."],
    ["Próximo mes","Dónde conviene ajustar",pesos(sales*margin-spend-fees),"Saldo estimado","Revisamos los pedidos confirmados antes de mover la inversión. Definimos qué búsquedas excluir y qué anuncio o página probar."]
  ];
  const [,title,value,caption,copy]=report[tab];
  return <div className={s.resources}>
    <details>
      <summary>¿Qué datos necesito?</summary>
      <dl>{guide.map(([term,body,example],i)=><div key={term}>
        <dt><Mark index={i}/>{term}</dt><dd>{body}</dd><dd>{example}</dd>
      </div>)}</dl>
    </details>
    <details>
      <summary>Qué revisamos en el informe mensual</summary>
      <div className={s.report}>
        <div role="group" aria-label="Sección del informe">
          {report.map(([label],i)=><button key={label} type="button" aria-pressed={i===tab} onClick={()=>choose(i)}>{label}</button>)}
        </div>
        <article aria-live="polite">
          <div><small>Simulación mensual</small><b>{valid?value:"—"}</b>{valid?caption:"Revisá tus datos"}</div>
          <div><h3>{title}</h3><p>{copy}</p></div>
        </article>
      </div>
    </details>
  </div>
}
