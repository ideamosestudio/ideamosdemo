"use client";

import {useState, type ReactNode} from "react";
import s from "./adComparison.module.css";

const views = [
  {label:"Sin filtro de zona", count:6, icon:<><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
    note:"Sin limitar la zona, suponemos que solo 6 de las 24 oficinas están dentro del radio de entrega."},
  {label:"Con filtro de zona", count:12, icon:<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
    note:"Con la misma pauta, las consultas de tu zona pasan de 6 a 12. En este ejemplo, cada una cuesta la mitad."},
  {label:"Ventas concretadas", count:6, icon:<><rect x="3" y="6" width="18" height="15" rx="3"/><path d="M8 6V4c0-2 8-2 8 0v2m-8 7 3 3 5-6"/></>,
    note:"Si 6 de las 12 oficinas hacen un pedido, cerrás el 50 %. Compará la pauta por venta con tu margen y sumá los honorarios."}
];
const money=(value:number)=>"$"+value.toLocaleString("es-AR");
const spend=90000;
type Props={scope:string;cost:string;compare:string;action:string;extra:ReactNode};

export default function AdComparison({scope,cost,compare,action,extra}:Props){
  const [index,select]=useState(0);
  const view=views[index];
  const sales=index===2;
  const contacts=sales?views[1].count:view.count;
  return <div className={s.board} data-ad-comparison="">
    <div className={s.left}>
      <span className={s.eyebrow}>Simulación por zona</span>
      <h2>{scope}</h2>
      <p>La panadería invierte <strong>{money(spend)}</strong> en Google Ads y recibe <strong>24 mensajes</strong>. Compará cuánto te cuesta llegar a quienes están en tu zona.</p>
      <div role="group" aria-label="Comparar resultados" className={s.options}>
        {views.map(({label,icon,count},i)=>
          <button type="button" key={label} aria-controls="respuesta-inversion" aria-pressed={i===index} onClick={()=>select(i)}>
            <svg viewBox="0 0 24 24" width="25" height="25" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
            {label}
            <small>{count} {i===2?"ventas":"de tu zona"}</small>
          </button>)}
      </div>
    </div>
    <div className={s.result} id="respuesta-inversion">
      <div aria-live="polite" aria-atomic="true">
        <div className={s.top}>
          <img alt="" loading="lazy" width="180" height="140" src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/escena-ads.webp"}/>
          <h3>{sales?"Pauta por venta":"Costo por consulta de tu zona"}</h3>
          <strong>{money(spend/view.count)}</strong>
          <span>{money(spend)} ÷ {view.count} {sales?"ventas":"consultas"}</span>
        </div>
        <div className={s.chart}>
          <div><b>{sales?"Compraron":"En tu zona"}</b><strong>{view.count} de {sales?contacts:24}</strong></div>
          <div className={s.track} aria-hidden="true"><span style={{width:(100*view.count/(sales?contacts:24))+"%"}}/></div>
          <div><span>{sales?"Sin compra":"Fuera de tu zona"}</span><b>{(sales?contacts:24)-view.count}</b></div>
        </div>
        <p>{view.note}</p>
      </div>
      <details>
        <summary>Inversión y plazos</summary>
        <p>{cost}</p><p>{compare}</p>{extra}
      </details>
      <div className={s.actions}>
        <a href="#propuesta-inicial">{action}</a>
        <button type="button" aria-haspopup="dialog" onClick={()=>document.querySelector<HTMLDialogElement>('header dialog[data-demo="ads"]')?.showModal()}>Explorar anuncio
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg>
        </button>
      </div>
    </div>
  </div>
}
