"use client";

import {useState, type ReactNode} from "react";
import s from "./adComparison.module.css";

const views = [
 {label:"Sin ajustar",count:6,sales:2,note:"El anuncio llega a toda la ciudad. Solo 6 consultas vienen de zonas donde atendés."},
 {label:"Por zona",count:10,sales:4,note:"Al mostrar el anuncio en los barrios que atendés, recibís 10 consultas de tu zona."},
 {label:"Zona y oferta",count:12,sales:6,note:"Al sumar precios y horarios al anuncio, 12 personas consultan por una oferta que les sirve."}
];
const money=(value:number)=>"$"+value.toLocaleString("es-AR");
const spend=90000;
type Props={scope:string;cost:string;compare:string;action:string;extra:ReactNode};

export default function AdComparison({scope,cost,compare,action,extra}:Props){
  const [index,select]=useState(0);
  const view=views[index];
  const [perSale,showSales]=useState(true);


  return <section id="ejemplo" className={s.board} data-ad-comparison="">
    <div className={s.left}>
      <span className={s.simulationLabel}>Google Ads · Ejemplo mensual</span>
      <h2>{scope}</h2>
      <p>Mismo presupuesto de <strong>$90.000</strong> y 24 consultas. Elegí un escenario y compará cuánto te cuesta cada venta.</p>
      <input className={s.slider} style={{backgroundSize:index*50+"% 4px,100% 4px"}} type="range" min="0" max="2" step="1" value={index} aria-label="Ajustes de la campaña" aria-valuetext={view.label} onChange={e=>select(+e.target.value)}/>
      <div role="group" aria-label="Comparar resultados" className={s.stops}>
        {views.map(({label,sales},i)=><button type="button" key={label} aria-controls="respuesta-inversion" aria-pressed={i===index} onClick={()=>select(i)}>{label}<small>{sales} ventas</small></button>)}
      </div>
      <p className={s.note} aria-live="polite">{view.note}</p>
    </div>
    <div className={s.result} id="respuesta-inversion">
      <div aria-live="polite" aria-atomic="true">
        <div className={s.top}>
          <img alt="" loading="lazy" width="180" height="140" src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/escena-ads.webp"}/>
          <h3>Costo por venta</h3>
          <strong key={view.sales}>{money(spend/view.sales)}</strong>
          <span>{money(spend)} ÷ {view.sales} ventas</span>
        </div>
        <div className={s.chart}>
         {[["Consultas",24],["Consultas útiles",view.count],["Ventas",view.sales]].map(([label,n])=><div key={label} className={s.bar}><span>{label}</span><div className={s.track}><span style={{width:(Number(n)/24*100)+"%"}}/></div><b>{n}</b></div>)}
        </div>

      </div>
      <div data-ads-actions="" className={s.actions}>
        <a href="#contacto-servicio">{action}</a>
        <button type="button" aria-haspopup="dialog" onClick={()=>document.querySelector<HTMLDialogElement>('header dialog[data-demo="ads"]')?.showModal()}>Explorar anuncio
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg>
        </button>
      </div>
    </div>
    <div className={s.more}>
      <details className={s.price}>
        <summary>¿El clic más barato te conviene?</summary>
        <div data-ads-switch="" role="group" aria-label="Comparar costos">
          {["Por clic","Por venta"].map((label,i)=><button type="button" key={label} aria-pressed={perSale===!!i} onClick={()=>showSales(!!i)}>{label}</button>)}
        </div>
        {[[300,100],[900,20]].map(([cost,clicks])=>{
          const value=perSale?cost*clicks:cost;
          return <div key={cost} className={s.row}>
            <span>{money(cost)} × {clicks} clics</span>
            <i aria-hidden="true"><i style={{width:value/(perSale?30000:900)*100+"%"}}/></i>
            <b>{money(value)}</b>
          </div>
        })}
        <small aria-live="polite">{perSale?"Si cada grupo genera una venta, pagar $900 por clic te ahorra $12.000 por venta.":"Supongamos que cada grupo genera una venta. Compará ahora el costo por venta."}</small>
      </details>
      <details>
        <summary>Inversión y plazos</summary>
        <p>{cost}</p><p>{compare}</p>{extra}
      </details>
    </div>
  </section>
}
