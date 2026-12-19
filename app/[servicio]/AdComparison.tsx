"use client";

import {useState, type ReactNode} from "react";
import s from "./adComparison.module.css";

const views = [
 {label:"Sin ajustar",count:6,sales:2,note:"El anuncio llega a toda la ciudad. De 24 consultas, solo 6 están en la zona de reparto y 2 terminan en pedidos."},
 {label:"Por zona",count:10,sales:4,note:"Limitamos los anuncios a los barrios con entrega. En este escenario, 10 consultas son de la zona y 4 terminan en pedidos."},
 {label:"Zona y oferta",count:12,sales:6,note:"Sumamos precios y horarios al anuncio y excluimos cursos y empleos. De 12 consultas útiles, 6 terminan en pedidos."}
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
      <span className={s.simulationLabel}>Panadería · Simulación mensual</span>
      <h2>{scope}</h2>
      <p>La misma pauta de <strong>$90.000</strong>, tres campañas posibles. Mové el control para comparar cuánto cuesta conseguir un pedido.</p>
      <input className={s.slider} style={{backgroundSize:index*50+"% 4px,100% 4px"}} type="range" min="0" max="2" step="1" value={index} aria-label="Ajustes de la campaña" aria-valuetext={view.label} onChange={e=>select(+e.target.value)}/>
      <div role="group" aria-label="Comparar resultados" className={s.stops}>
        {views.map(({label},i)=><button type="button" key={label} aria-controls="respuesta-inversion" aria-pressed={i===index} onClick={()=>select(i)}>{label}</button>)}
      </div>
      <div className={s.price}>
        <h3>¿El clic más barato te conviene?</h3>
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
        <small aria-live="polite">{perSale?"Con un pedido por grupo, el clic de $900 cuesta el triple y ahorra $12.000 por venta.":"Supongamos que cada grupo genera un pedido. Compará ahora el costo por venta."}</small>
      </div>
    </div>
    <div className={s.result} id="respuesta-inversion">
      <div aria-live="polite" aria-atomic="true">
        <div className={s.top}>
          <img alt="" loading="lazy" width="180" height="140" src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/escena-ads.webp"}/>
          <h3>Publicidad por venta</h3>
          <strong>{money(spend/view.sales)}</strong>
          <span>{money(spend)} ÷ {view.sales} pedidos</span>
        </div>
        <div className={s.chart}>
         {[["Mensajes",24],["Consultas útiles",view.count],["Ventas",view.sales]].map(([label,n])=><div key={label} className={s.bar}><span>{label}</span><div className={s.track}><span style={{width:(Number(n)/24*100)+"%"}}/></div><b>{n}</b></div>)}
        </div>
        <p>{view.note}</p>
      </div>
      <details>
        <summary>Inversión y plazos</summary>
        <p>{cost}</p><p>{compare}</p>{extra}
      </details>
      <div data-ads-actions="" className={s.actions}>
        <a href="#contacto-servicio">{action}</a>
        <button type="button" aria-haspopup="dialog" onClick={()=>document.querySelector<HTMLDialogElement>('header dialog[data-demo="ads"]')?.showModal()}>Explorar anuncio
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg>
        </button>
      </div>
    </div>
  </section>
}
