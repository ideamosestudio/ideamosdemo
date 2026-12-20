"use client";
import {useState} from "react";
import {Icon} from "./Art";
import x from "./organic.module.css";

export function Ride({step}:{step:number}){
 const points=[[32,174],[89,182],[146,180],[200,160]];
 const [left,top]=points[step];
 return <svg className={x.ride} viewBox="0 0 400 200" aria-hidden="true">
  <ellipse cx="200" cy="127" rx="43" ry="33" className={x.glow} opacity={step*.27}/>
  <path d="M32 174 Q59 181 89 182 T146 180 Q181 177 200 160" pathLength="3" strokeDasharray={step+" 4"} stroke="#ee6509" fill="none" strokeWidth="2.5"/>
  <g className={x.rider} style={{transform:"translate("+left+"px,"+top+"px)"}}>
   <ellipse rx="26" ry="2.3" fill="#301706" opacity=".24"/>
   <g transform="translate(0 -10)" fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[-15,15].map(cx=><g key={cx} transform={"translate("+cx+" 0)"}><circle r="10" fill="#ffffff99" stroke="#292526" strokeWidth="2.3"/><g className={x.spokes} style={{transform:"rotate("+step*315+"deg)"}} stroke="#494542" strokeWidth=".6"><path d="M-9 0H9M0-9V9M-6-6 6 6M6-6-6 6"/></g></g>)}
    <path d="M-15 0 -5-14 0 0Z M-5-14H10L0 0M15 0 9-18" stroke="#fb5b05" strokeWidth="2.7"/>
    <path d="M-9-15H-3M8-18H14L13-15M0 0l4 5h2" stroke="#201e20" strokeWidth="2"/>
    <circle r="2.5" fill="#292422"/>
    <path d="M-6-16 -10-8 -3 0" stroke="#464349" strokeWidth="4"/>
    <path d="M-6-16 2-28" stroke="#e75804" strokeWidth="8"/>
    <path d="M3-27 7-20 12-18" stroke="#232427" strokeWidth="3"/>
    <circle cx="6" cy="-33" r="4.3" fill="#48281c"/>
    <path d="M1-33Q4-42 12-34Z" fill="#ff791d" stroke="#fff" strokeWidth=".8"/>
    <path d="M-6-15 4-10 2 2" stroke="#18191a" strokeWidth="4"/>
   </g>
  </g>
  {step===3&&<g className={x.complete} transform="translate(200 65)">
   <circle r="14" fill="#fa7015" stroke="white" strokeWidth="2"/>
   <path d="m-6 0 4 4 8-9" stroke="white" strokeWidth="3" fill="none"/>
   {Array.from({length:10},(_,i)=><path key={i} d="M0-20V-27" transform={"rotate("+36*i+")"} stroke="#e36004" strokeWidth="2.2" strokeLinecap="round"/>)}
  </g>}
 </svg>
}

const previews=[
 ["Acceso de Google","Inicio","Catálogo","Ficha del producto"],
 ["Resultado de búsqueda","aberturas a medida","Catálogo general","Materiales, medidas y cotización"],
 ["Perfil de Empresa","Flores, Buenos Aires","Horario sin informar","Abierto el sábado"],
 ["Ficha de producto","Categoría","Medida sin especificar","160 × 200 cm"],
 ["Directorio de la marca","Distribuidor","Sin referencia","Ficha oficial enlazada"],
 ["Información para asistentes","¿Incluyen embalaje?","Sin especificar","Sí, dentro de CABA"]
];
export function Preview({index,before,after}:{index:number;before:string;after:string}){
 const [improved,set]=useState(true);
 const [label,note,old,next]=previews[index];
 return <div className={x.preview}>
  <div className={x.switches} role="group" aria-label={"Comparar ejemplo de "+label}>
   {["Antes","Después"].map((title,i)=><button key={title} aria-pressed={improved===!!i} onClick={()=>set(!!i)}>{title}</button>)}
  </div>
  <div className={x.sample} aria-live="polite" key={String(improved)}>
   <small>{label} · Ejemplo</small>
   {index===0?<div className={x.network}>{[note,old,next].map((v,i)=><span key={v} data-off={i===2&&!improved}>{v}</span>)}</div>:
    <div className={x.sampleLine}>
     <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d={["","M10 3a7 7 0 1 0 .1 14A7 7 0 0 0 10 3m5 12 6 6","M12 22S4 13 4 9a8 8 0 1 1 16 0q0 5-8 13ZM9 9a3 3 0 1 1 6 0 3 3 0 1 1-6 0","M3 7h18v14H3ZM8 9V6a4 4 0 1 1 8 0v3","M12 2 3 6q0 12 9 16 9-4 9-16ZM8 11l3 3 5-6","M3 4h18v13H9l-6 4ZM7 9h10M7 12h6"][index]}/>
     </svg>{note}</div>}
   <strong data-search={index===1}>{improved?after:before}</strong>
   {index!==0&&<span>{improved?next:old}</span>}
  </div>
 </div>
}

export function AssistantExample(){
 const [full,set]=useState(true);
 return <div className={x.answer}>
  <Icon name="ia"/><span className={x.kicker}>Ejemplo ilustrativo</span>
  <h3>“¿Instalan aires en Belgrano? ¿Qué incluye el precio?”</h3>
  <div className={x.switches} role="group" aria-label="Información disponible en la web">
   <button aria-pressed={!full} onClick={()=>set(false)}>Web genérica</button>
   <button aria-pressed={full} onClick={()=>set(true)}>Web detallada</button>
  </div>
  <div aria-live="polite" key={String(full)} className={x.exchange}>
   <small>Lo que dice la web</small>
   <p>{full?"Instalación en Belgrano con soportes y hasta 3 metros de cañería. El metro adicional se cotiza aparte.":"Instalamos equipos de aire acondicionado. Consultanos por nuestros servicios."}</p>
   <small>Una posible respuesta de IA</small>
   <p>{full?"Sí, trabajan en Belgrano. El precio incluye soportes y 3 metros de cañería. Si necesitás más, pedí una cotización adicional.":"El sitio ofrece instalación, pero no aclara si llega a Belgrano ni qué materiales cubre el precio."}</p>
  </div>
 </div>
}
