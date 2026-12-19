import {useEffect,useRef} from "react";
import s from "./page.module.css";

const ink="#201f1d", paper="#fffcf6", orange="#ff711b";

function Plate({y,accent=false}:{y:number;accent?:boolean}){
  return <g transform={`translate(0 ${y})`}>
    <path fill={ink} d="M10 28 56 6l46 22v6L56 56 10 34Z"/>
    <path fill={paper} d="M10 28v6l46 22v-6Z"/>
    <path fill={accent?orange:paper} d="M10 28 56 6l46 22-46 22Z"/>
    <path d="m20 23 46 22M31 28l25-12m-16 16 25-12" strokeWidth="1.2"/>
  </g>
}

function Records({x,y,active=false}:{x:number;y:number;active?:boolean}){
  return <g transform={`translate(${x} ${y})`}>
    {[24,12,0].map(level=><g key={level} transform={`translate(0 ${level})`}>
      <path fill={active?orange:paper} d="M0 8v10a20 8 0 0 0 40 0V8Z"/>
      <ellipse cx="20" cy="8" rx="20" ry="8" fill={paper}/>
      <path d="M6 17v2m4-1v2m4-1v2"/>
    </g>)}
  </g>
}

const items=[
  {
    title:"Rediseño parcial",
    need:"Tu web ya funciona",
    copy:"Renovamos la portada o el formulario y conservamos lo que ya te trae consultas.",
    drawing:<>
      <Plate y={24}/>
      <path strokeDasharray="2 4" d="M49 34v22m28-36v22m14-15v22M63 41v22"/>
      <path fill={ink} d="m49 30 28-14 14 7v5L63 42l-14-7Z"/>
      <path fill={orange} d="m49 30 28-14 14 7-28 14Z"/>
    </>
  },
  {
    title:"Rediseño integral",
    need:"Tu negocio cambió",
    copy:"Reordenamos tu web para que sea fácil elegir un servicio y pedir precio desde el celular.",
    drawing:<><Plate y={34}/><Plate y={18} accent/><Plate y={2}/></>
  },
  {
    title:"Tienda online",
    need:"Se pierden compras",
    copy:"Probamos el carrito y el pago para detectar qué frena a tus clientes al comprar.",
    drawing:<>
      <path fill={ink} d="m17 65 39-19 49 21-42 20Z"/>
      <path fill={paper} d="m16 28 40-19 40 19v38L56 85 16 66Z"/>
      <path fill={orange} d="M56 47 96 28v38L56 85Z"/>
      <path d="m16 28 40 19m-20-9 40-19"/>
      <path fill={orange} d="m30 21 11-5 40 19v14l-11 5V40Z"/>
      <path d="m25 52 18 9m-18-4 11 5M82 65l9-4m-9 0 9-4"/>
    </>
  },
  {
    title:"Migración",
    need:"Cambiás de plataforma",
    copy:"Definimos qué datos trasladar y cómo mantener activos tus enlaces al cambiar de sitio.",
    drawing:<>
      <path d="M27 49V21q0-8 8-8h34q14 0 14 15" strokeDasharray="3 5"/>
      <path d="M26 62q0 13 14 13h35q10 0 10-13"/>
      <circle cx="54" cy="13" r="4" fill={orange}/>
      <circle cx="54" cy="75" r="4" fill={orange}/>
      <Records x={6} y={23}/><Records x={65} y={23} active/>
    </>
  }
];

export default function BudgetDetail(){
  const detail=useRef<HTMLDetailsElement>(null);
  useEffect(()=>{
    function openLinkedDetail(){
      if(detail.current && location.hash==="#detalle-presupuesto") detail.current.open=true;
    }
    openLinkedDetail();
    window.addEventListener("hashchange",openLinkedDetail);
    return ()=>window.removeEventListener("hashchange",openLinkedDetail);
  },[]);
  return <details ref={detail} id="detalle-presupuesto" className={s.scopeInfo} onToggle={event=>{
    const panel=event.currentTarget;
    if(!panel.open)return;
    const bounds=panel.getBoundingClientRect();
    if(bounds.top<85 || bounds.bottom>window.innerHeight-20){
      panel.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    }
  }}>
    <summary>¿Qué incluye el presupuesto?</summary>
    <p>Te detallamos el precio y la fecha de entrega de cada etapa.</p>
    <dl>
      {items.map(({title,need,copy,drawing})=><div key={title}>
        <dt>
          <span className={s.scopeArt}><svg width="112" height="96" viewBox="0 0 112 96" aria-hidden="true" fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{drawing}</svg></span>
          <span className={s.scopeNeed}>{need}</span>
          {title}
        </dt>
        <dd>{copy}</dd>
      </div>)}
    </dl>
  </details>
}
