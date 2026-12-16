"use client";
import {useState} from "react";
import Glyph from "./Glyph";
import s from "./topics.module.css";

const topics=["Todas","Proyecto","Costos","Gestión"];
const icons=["grid","scope","price","settings"] as const;

export default function Topics({target}:{target:string}){
 const [active,setActive]=useState(0);
 function filter(topic:number){
   setActive(topic);
   document.getElementById(target)?.querySelectorAll<HTMLDetailsElement>("details[data-topic]").forEach(el=>{
     el.hidden=topic!==0 && Number(el.dataset.topic)!==topic;
     if(el.hidden)el.open=false;
   });
 }
 return <div role="group" aria-label="Filtrar preguntas" className={s.topics}>
   {topics.map((title,i)=><button type="button" key={title} aria-controls={target} aria-pressed={active===i} onClick={()=>filter(i)}>
     <Glyph icon={icons[i]}/>{title}
   </button>)}
 </div>;
}
