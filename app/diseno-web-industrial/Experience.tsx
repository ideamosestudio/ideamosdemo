"use client";

import {createContext, useContext, useState, type ReactNode} from "react";
import {measure} from "./Journey";
import s from "./industrial.module.css";

const pitches: Record<string,string> = {
  Fabricante:"Que te encuentren por lo que fabricás y te pidan precio con medidas, material y cantidad.",
  Distribuidor:"Que tus clientes consulten su lista de precios y vuelvan a pedir en un clic.",
  "Empresa de ingeniería":"Que tus proyectos demuestren de qué sos capaz. Mostrá cómo resolviste una obra similar.",
  "Servicios industriales":"Que quien necesita un trabajo a medida pueda evaluar tu capacidad y pedirte una propuesta.",
};
export const Profile = createContext({company:"", setCompany: (value:string)=>{void value}});
export function Personalize({children}:{children:ReactNode}) {
  const [company,setCompany]=useState("");
  return <Profile.Provider value={{company,setCompany}}>{children}</Profile.Provider>;
}

export function Sector() {
  const {company,setCompany}=useContext(Profile);
  return <label className={s.sector}>
    <select value={company} aria-label="Adaptar la portada a tu actividad" onChange={e=>{
      setCompany(e.target.value);
      measure("profile",{company:e.target.value,placement:"hero"});
    }}>
      <option value="">Elegí tu actividad</option>
      {Object.keys(pitches).map(name=><option key={name}>{name}</option>)}
    </select>
  </label>;
}
export function Pitch() {
  const {company}=useContext(Profile);
  return <p className={s.lead} aria-live="polite"><span key={company}>{pitches[company] ?? "Que te encuentren cuando buscan lo que fabricás. Que entiendan por qué elegirte. Que te pidan una cotización."}</span></p>;
}

const examples = [
  ["¿Qué empresas argentinas fabrican componentes para cintas transportadoras?", "La ficha de Fábrica Sur describe rodillos de acero de 600 mm para cintas. Antes de cotizar, confirmaría si el eje es compatible con tu equipo."],
  ["¿Dónde consigo una pieza mecanizada bajo plano en Rosario?", "Taller Delta indica que trabaja acero inoxidable en Rosario. Para una serie corta, consultaría el lote mínimo y cómo compartir el plano de forma segura."],
];
export function SearchDemo() {
  const [index,choose]=useState(0);
  return <details id="busqueda-ia" className={s.expand} onToggle={e=>{if(e.currentTarget.open) measure("ai_demo",{example:index})}}>
    <summary>¿Una IA encontraría tu empresa?</summary>
    <div className={s.chat}>
      <small>Simulación · Empresas ficticias</small>
      <div aria-live="polite">
        <p>{examples[index][0]}</p>
        <p>{examples[index][1]}</p>
      </div>
      <button onClick={()=>{choose(1-index);measure("ai_demo",{example:1-index})}}>Otra búsqueda</button>
      <a href="#diagnostico" data-origin="ia">Pedir diagnóstico gratuito</a>
    </div>
  </details>;
}

export function Comparison() {
  const [split,setSplit]=useState(50);
  const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
  return <div id="comparador" className={s.compare}>
    <div>
      <p className={s.label}>Redmix · Antes y después</p>
      <h2>De la marca<br/>a la obra.</h2>
      <p>En la nueva portada, el camión en obra toma el lugar del logo en 3D y el pedido de presupuesto pasa al frente. Deslizá para comparar dos etapas del proyecto.</p>
      <a href={base+"/casos-de-exito/redmix/"} className={s.link}>Ver el caso completo</a>
    </div>
    <div className={s.wipe}>
      {["despues","antes"].map((key,i)=><img key={key} srcSet={base+"/media/redmix-"+key+"-640.webp 640w, "+base+"/media/redmix-"+key+".webp 1366w"} sizes="(max-width:850px) 90vw, 50vw" loading="lazy" decoding="async" width="1366" height="768" src={base+"/media/redmix-"+key+".webp"} alt={i?"Primera portada de Redmix con el logo en 3D":"Nueva portada de Redmix con camión y acceso a presupuesto"} style={i?{clipPath:"inset(0 "+(100-split)+"% 0 0)"}:undefined}/>)}
      <span aria-hidden="true" className={s.legend}><b>Antes</b><b>Después</b></span>
      <i style={{left:split+"%"}} aria-hidden="true"/>
      <input type="range" min="0" max="100" aria-label="Comparar versiones de Redmix" aria-valuetext={split+"% de la primera versión"} value={split}
        onChange={e=>setSplit(Number(e.target.value))} onPointerDown={()=>measure("comparison",{project:"redmix"})}/>
    </div>
  </div>;
}

const money=new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0});
export function Simulator(){
  const [values,setValues]=useState(["40","250000","20","25"]);
  const [inquiries,ticket,rate,growth]=values.map(Number);
  const extra=inquiries*growth/100*rate/100;
  const max=[1000000,100000000000,100,500];
  const valid=values.every((v,i)=>v!=="" && +v>=0 && +v<=max[i] && Number.isInteger(+v));
  return <details id="simulador" className={s.expand} onToggle={e=>{if(e.currentTarget.open)measure("simulator",{placement:"propuesta"})}}>
    <summary>¿Cuánto valdrían más consultas para tu empresa?</summary>
    <div className={s.calc}>
      <div>
        {["Consultas al mes","Venta promedio en ARS","Cierre de ventas (%)","Aumento de consultas (%)"].map((text,i)=><label key={text}>{text}
          <input type="number" inputMode="numeric" min="0" max={max[i]} step="1" value={values[i]} onChange={e=>setValues(values.map((v,n)=>i===n?e.target.value:v))}/>
        </label>)}
      </div>
      <div>
        <small>Facturación mensual adicional estimada</small>
        <output aria-live="polite">{valid?money.format(extra*ticket):"Revisá los valores"}</output>
        <p>{valid ? "Con "+(inquiries*growth/100).toLocaleString("es-AR")+" consultas más al mes y el mismo porcentaje de cierre, sumarías en promedio "+extra.toLocaleString("es-AR",{maximumFractionDigits:3})+" ventas por mes." : "Completá los cuatro campos con enteros positivos o cero. El cierre admite hasta 100% y el aumento hasta 500%."}</p>
        <small>Ejemplo hipotético. Sin descontar costos ni impuestos. Los datos se calculan en tu dispositivo.</small>
        <a href="#cotizador" data-origin="simulador">Cotizar mi web</a>
      </div>
    </div>
  </details>;
}
