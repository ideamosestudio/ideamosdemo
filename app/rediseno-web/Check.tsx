"use client";
import {useRef,useState} from "react";
import {measure} from "../diseno-web-industrial/Journey";
import ArrowIcon from "../../components/ArrowIcon";
import s from "./page.module.css";

const items=[
 ["Propuesta","¿Alguien que entra por primera vez entiende qué vendés y para quién?","Pedile a alguien ajeno a la empresa que describa tu oferta después de mirar la portada cinco segundos. Si duda, nombrá el producto y a quién le sirve en el título."],
 ["Contacto","Desde una ficha, ¿podés pedir precio sin volver al inicio?","Agregá un acceso al presupuesto junto al producto. Probá que el mensaje llegue a ventas con el modelo elegido."],
 ["Confianza","¿Podés mostrar un trabajo parecido al último que te pidieron?","Elegí un pedido real. Mostrá el problema, una foto del trabajo terminado y la decisión que tomó tu equipo."],
 ["Celular","¿Podés completar una consulta desde el celular sin ampliar la pantalla?","Probá el formulario con una mano. Sacá los campos que ventas puede completar después y revisá que el teclado deje ver el botón."],
 ["Google e IA","¿Tu servicio tiene una página que responde qué incluye, dónde lo ofrecés y cómo contratarlo?","Publicá esas respuestas en texto visible y enlazá un caso relacionado. Así ayudás a interpretar tu oferta. Esto no garantiza que Google o una IA la recomienden."]
] as const;
export default function Check({onResult}:{onResult:(text:string)=>void}){
 const [answers,set]=useState<number[]>([]);
 const [pdf,setPdf]=useState("idle");
 async function save(){
  setPdf("loading");
  try{
   const {download}=await import("./report");
   await download(items,answers);
   setPdf("idle");measure("report_download",{steps:5});
  }catch{setPdf("error")}
 }
 const n=answers.length;
 const question=items[n];
 const missed=items.filter((_,i)=>answers[i]===1);
 const unsure=items.filter((_,i)=>answers[i]===2);
 const next=missed[0]??unsure[0];
 const title=useRef<HTMLHeadingElement>(null);
 function change(values:number[]){
   set(values);
   if(values.length===items.length){
    const list=items.flatMap(([key],i)=>values[i]?[key==="Google e IA"?key:key.toLowerCase()]:[]);
    onResult(list.length?" Quiero revisar estos puntos de mi autoevaluación — "+list.join(", ")+".":" Completé la autoevaluación y quiero revisar la calidad de las consultas.");
    measure("check_complete",{steps:items.length});
   }else onResult("");
   requestAnimationFrame(()=>title.current?.focus({preventScroll:true}));
 }
 return <div className={s.check} data-check="">
   <div className={s.track} aria-hidden="true">{items.map(([name],i)=><i key={name} data-active={i<=n}/>)}</div>
   <p className={s.label}>{question?(n+1)+" de 5 · "+question[0]:"Tu autoevaluación"}</p>
   <h3 tabIndex={-1} ref={title}>{question?question[1]:next?"Empezá por "+(next[0]==="Google e IA"?next[0]:next[0].toLowerCase())+".":"La base está bien encaminada."}</h3>
   {question?<div className={s.options}>{["Sí","No","No sé"].map((name,i)=><button key={name} type="button" onClick={()=>change([...answers,i])}>{name}</button>)}</div>:
   <><p>{next?next[2]:"Antes de invertir en un rediseño, revisá las últimas diez consultas con ventas. ¿Cuántas llegaron con los datos necesarios para cotizar?"}</p>
   {missed.length>0&&<p><b>Para mejorar</b> · {missed.map(x=>x[0]).join(", ")}</p>}
   {unsure.length>0&&<p><b>Para comprobar</b> · {unsure.map(x=>x[0]).join(", ")}</p>}
   <button type="button" className={s.download} disabled={pdf==="loading"} onClick={save}>{pdf==="loading"?"Preparando informe…":"Descargar mi plan en PDF"}</button>
   {pdf==="error"&&<p role="alert">No pudimos preparar el PDF. Volvé a intentar con conexión.</p>}
   <a href="#consulta-web" className={s.cta}>Consultar por mi resultado <ArrowIcon direction="down"/></a></>}
   {n>0&&<button type="button" className={s.back} onClick={()=>change(question?answers.slice(0,-1):[])}>{question?"Volver":"Volver a empezar"}</button>}
 </div>
}
