"use client";
import {useState} from "react";
import s from "./inquiry.module.css";

const messages={
 metalurgicas:["¿Me pasás precio por un corte?","Necesito 30 piezas de acero de 3 mm. Tengo el plano en DXF. ¿Llegamos al viernes?"],
 constructoras:["Quisiera cotizar una obra.","Queremos construir un depósito de 600 m² en Pilar. ¿Podemos ver obras similares y coordinar una visita?"],
 "empresas-de-ingenieria":["Necesito un cálculo.","Tenemos el anteproyecto de una nave de 800 m² en Tigre. ¿Cotizan cálculo y planos de estructura metálica?"],
 "fabricantes-de-maquinaria":["Tengo el motor parado.","Busco dos rodamientos para la serie R-210. ¿Tienen stock para retirar hoy?"],
 "proveedores-industriales":["¿Me mandás la lista de precios?","Necesito cuatro AR-300 y dos AR-440. ¿Me pasan el total con envío a Córdoba?"],
 logistica:["¿Cuánto sale un envío?","Quiero llevar 4 pallets de 400 kg cada uno desde Buenos Aires a Rosario. ¿Pueden retirar el jueves?"]
};
export default function Inquiry({slug}:{slug:keyof typeof messages}){
 const [ready,set]=useState(true);
 return <div className={s.inquiry} data-ready={ready} data-parallax-zone="">
  <img data-pan="" width="554" height="426" alt="" loading="lazy" src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/seleccion/"+slug+".webp"}/>
  <div role="group" aria-label="Comparar mensajes de ejemplo">
    {["Sin datos","Con tu web"].map((v,i)=><button key={v} type="button" aria-pressed={ready===!!i} onClick={()=>set(!!i)}>{v}</button>)}
  </div>
  <div aria-live="polite"><blockquote key={Number(ready)}>“{messages[slug][Number(ready)]}”</blockquote></div>
 </div>
}
