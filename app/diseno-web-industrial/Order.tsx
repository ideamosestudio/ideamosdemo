"use client";
import {useState} from "react";
import Glyph from "./Glyph";
import s from "./order.module.css";

const examples:Record<string,[string,string,string,string]>={
 industrial:["¿Cuánto sale un rodillo?","Acero","600 mm","12 unidades"],
 metalurgicas:["¿Me pasan precio por unos soportes?","Inoxidable · 3 mm","80 soportes","Corte y plegado"],
 constructoras:["¿Hacen ampliaciones?","Pilar","2.400 m²","Planta activa"],
 "empresas-de-ingenieria":["Necesito un ingeniero. ¿Me llaman?","Rosario","Estructura metálica","Cálculo y planos"],
 "fabricantes-de-maquinaria":["¿Cuánto cuesta una cinta?","Cereal","40 t/h","18 metros"],
 "proveedores-industriales":["¿Tienen cubiertas?","295/80 R22.5","12 unidades","Neuquén"],
 logistica:["¿Cuánto sale un envío?","8 pallets","Moreno a CABA","Cada martes"]
};

export default function Order({slug,example,values}:{slug:string;example:string;values?:string[]}){
 const [after,setAfter]=useState(true);
 const [before,...specs]=examples[slug];
 return <div id="antes-despues" className={s.order}>
   <div className={s.header}>
     <strong>{values?"Vista previa del pedido":"Lo que recibe ventas"}</strong>
     <div role="group" aria-label="Comparar consultas">
       {["Antes","Después"].map((label,i)=><button type="button" key={label} aria-pressed={after===!!i} onClick={()=>setAfter(!!i)}>{label}</button>)}
     </div>
   </div>
   <div aria-live="polite" aria-atomic="true">
     <div key={String(after)} className={s.message}><Glyph icon="chat"/><span>“{after?example:before}”</span></div>
     <div className={s.tags}>{(values??specs).map((value,i)=><span key={value} data-ready={after}>
       <Glyph icon={after?"check":"search"}/>{after?value:["¿Qué necesita?","¿Cuánto?","¿Qué condiciones?"][i]}
     </span>)}</div>
   </div>
   <small>Ejemplo de consulta · {after?"Con los datos que pide la web":"Con un botón de contacto genérico"}</small>
 </div>
}
