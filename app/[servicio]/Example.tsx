"use client";
import {useState} from "react";
import ArrowIcon from "../../components/ArrowIcon";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import s from "./page.module.css";

const inquiries = [
 "Hola, vi que trabajan en Caballito. ¿Pueden instalar un aire de 3.000 frigorías en un quinto piso?",
 "Quiero cambiar dos ventanas corredizas por unas de aluminio con doble vidrio. ¿Les paso las medidas?",
 "Necesito 60 cajas de 30 × 20 cm con mi logo. ¿Cuánto salen y cuándo podrían entregarlas?"
];
type Props={name:string;title:string;options:[string,string,string][];art:string};
export default function Example({name,title,options,art}:Props){
 const [selected,set]=useState(0);
 const [choice,heading,body]=options[selected];
 const msg=art==="pymes"
  ? "Hola, Ideamos. En mi pyme nos preguntan seguido «"+choice+"». Me interesa esta opción para nuestra web — "+heading.toLowerCase()+". ¿Podemos cotizarla?"
  : "Hola, Ideamos. Me interesa "+name+". Vi el ejemplo «"+choice+"». Quisiera contarles mi caso.";
 return <div className={s.panel}>
  <h3>{title}</h3>
  <div className={s.controls} role="group" aria-label={title}>
   {options.map(([label],i)=><button key={label} aria-pressed={selected===i} onClick={()=>{
    set(i);
    if(navigator.doNotTrack!=="1")window.dataLayer?.push({event:"ejemplo_servicio",servicio:art,opcion:i+1});
   }}>{label}</button>)}
  </div>
  <div aria-live="polite" aria-atomic="true">
   <div key={selected} className={s.example}>
    <b>{heading}</b><p>{body}</p>
    {art==="pymes"&&<p className={s.sample}><strong>Ejemplo de mensaje que te llegaría</strong>{inquiries[selected]}</p>}
   </div>
  </div>
  <a href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(msg)}>Consultar por mi caso <ArrowIcon/></a>
 </div>
}
