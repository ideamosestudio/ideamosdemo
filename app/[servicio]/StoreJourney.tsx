"use client";

import {useState} from "react";
import s from "./journey.module.css";

const stages = [
  ["23:10", "Elige del catálogo", "Ve fotos, precios y colores disponibles. Si encuentra lo que busca, lo suma al carrito sin esperar una respuesta por WhatsApp."],
  ["23:12", "Sabe cuánto va a pagar", "Compara el envío a domicilio con el retiro en el local. Ve el total antes de pagar con tarjeta o por transferencia."],
  ["09:00", "Preparás el pedido", "En el panel de WooCommerce ves qué se vendió, si cobraste y cómo entregarlo. Desde ahí también cambiás fotos, precios y stock."]
];
const colors = ["Mandarina","Petróleo","Arena"];

function Bottle({color}:{color:number}) {
  return <svg className={s.bottle} viewBox="0 0 180 252" aria-hidden="true">
    <defs>
      <linearGradient id="finish">
        <stop stopColor="#160e08" stopOpacity=".55"/><stop offset=".12" stopColor="#fff" stopOpacity=".1"/>
        <stop offset=".25" stopColor="#fff" stopOpacity=".4"/><stop offset=".53" stopColor="#fff" stopOpacity="0"/>
        <stop offset=".92" stopColor="#120b06" stopOpacity=".46"/><stop offset="1" stopColor="#fff" stopOpacity=".15"/>
      </linearGradient>
      <pattern id="ribs" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M1 0v3" stroke="#111"/></pattern>
    </defs>
    <g transform="rotate(14 90 126)">
      <path d="M68 34C62 -4 118 -4 112 34" stroke="#232222" strokeWidth="9" fill="none"/>
      <path d="M68 32C64 -4 116 -4 112 32" stroke="#706e69" strokeWidth="1.6" fill="none"/>
      <rect x="60" y="32" width="60" height="36" fill="#999" rx="6"/>
      <rect x="60" y="32" width="60" height="36" fill="url(#finish)" rx="6"/>
      <rect x="55" y="29" width="70" height="30" rx="5" fill="#393837"/>
      <rect x="55" y="29" width="70" height="30" rx="5" fill="url(#ribs)"/>
      <rect x="55" y="29" width="70" height="30" rx="5" fill="url(#finish)"/>
      <path d="M60 64H120Q121 71 129 78Q135 84 135 97V226Q135 240 122 240H58Q45 240 45 226V97Q45 84 51 78Q59 71 60 64" fill={["#ff641a","#267577","#e4d5b6"][color]}/>
      <path d="M60 64H120Q121 71 129 78Q135 84 135 97V226Q135 240 122 240H58Q45 240 45 226V97Q45 84 51 78Q59 71 60 64" fill="url(#finish)"/>
      <path d="M45 224Q90 228 135 224" fill="none" stroke="#0003"/>
      <path d="M77 194l10 -17 10 17m-6 -5 7 -12 10 17" stroke="#121212" strokeWidth="4" fill="none"/>
    </g>
  </svg>
}

export default function StoreJourney(){
  const [step,setStep]=useState(0);
  const [color,setColor]=useState(0);
  const [pickup,setPickup]=useState(false);
  const [transfer,setTransfer]=useState(false);
  const [confirmed,setConfirmed]=useState(false);
  const [sent,setSent]=useState(false);
  const paid=!transfer||confirmed;
  function go(next:number){
    setStep(next);
    setConfirmed(false);
    setSent(false);
  }
  return <section id="simular-compra" className={s.story} aria-labelledby="journey-title">
    <div className={s.grid}>
      <div>
        <span className={s.label}>Una venta fuera de horario</span>
        <h2 id="journey-title">Cerrás a las 19.<br/>Te compran a las 23.</h2>
        <p>Si alguien ve tu producto en Instagram a la noche, puede pasar de la publicación a la compra sin esperar hasta mañana.</p>
        <div className={s.steps}>
          {stages.map(([time,title,body],i)=><button key={time} type="button" aria-pressed={step===i} onClick={event=>{
            if(i!==step)go(i);
            if(window.innerWidth<=980)event.currentTarget.closest("section")?.querySelector("[data-order]")?.scrollIntoView({block:"center"});
          }}>
            <time>{time}</time><span>{title}<small>{body}</small></span>
          </button>)}
        </div>
      </div>
      <div>
      <div className={s.demo} data-order="">
        <div className={s.top}><span>{step===2?"Panel de WooCommerce":"Vista del cliente"}</span><span>Simulación</span></div>
        <div className={s.body} key={step} aria-live="polite">
          {step===0?<div className={s.product}>
            <div className={s.art}><Bottle color={color}/></div>
            <div><span className={s.stock}>En stock</span>
            <h3>Botella térmica</h3><span>750 ml · {colors[color]}</span>
            <div className={s.colors}>{colors.map((name,i)=><button key={name} type="button" aria-label={name} aria-pressed={color===i} onClick={()=>setColor(i)}/>)}</div>
            <strong>$45.000</strong></div>
          </div>:<>
            <div className={s.item}><div className={s.thumb}><Bottle color={color}/></div>
              <div><h3>{step===1?"Tu compra":"Pedido #1042"}</h3>Botella térmica · {colors[color]}</div></div>
            {step===1?<>
              <div className={s.pair} role="group" aria-label="Entrega">
                <button type="button" aria-pressed={!pickup} onClick={()=>setPickup(false)}>Envío · $4.000</button>
                <button type="button" aria-pressed={pickup} onClick={()=>setPickup(true)}>Retiro gratis</button>
              </div>
              <div className={s.pair} role="group" aria-label="Medio de pago">
                <button type="button" aria-pressed={!transfer} onClick={()=>setTransfer(false)}>Tarjeta</button>
                <button type="button" aria-pressed={transfer} onClick={()=>setTransfer(true)}>Transferencia</button>
              </div>
            </>:<>
              <div className={s.line}>{transfer?"Transferencia":"Tarjeta"}<b>{paid?"Pago recibido":"Por verificar"}</b></div>
              <div className={s.line}>{pickup?"Retiro en local":"Envío a domicilio"}<b>{sent?(pickup?"Listo para retirar":"Enviado"):paid?"Para preparar":"En espera"}</b></div>
              <div className={s.line}>Stock disponible<b>{paid?"3 de 4 unidades":"1 unidad reservada"}</b></div>
            </>}
            <div className={s.line}>Total<strong>{pickup?"$45.000":"$49.000"}</strong></div>
          </>}
        </div>
        <button className={s.next} type="button" onClick={()=>{
          if(step<2)go(step+1);
          else if(!paid)setConfirmed(true);
          else if(!sent)setSent(true);
          else go(0);
        }}>
          {step===0?"Elegir entrega y pago":step===1?"Simular compra":!paid?"Confirmar transferencia":sent?"Volver al catálogo":pickup?"Marcar listo para retirar":"Marcar como enviado"}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
        </button>
      </div>
      <a className={s.margin} href="#prueba">Calculá tu margen con envío gratis</a>
      </div>
    </div>
  </section>
}
