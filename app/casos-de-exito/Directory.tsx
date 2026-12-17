"use client";
import {useState} from "react";
import s from "./directory.module.css";

const groups = [
  ["Todos"],
  ["Industria","krk-latinoamericana","almat","mr-ingenieria-estructural","redmix","cylsa"],
  ["Venta online","raisa-joyas","el-pampa-hogar"],
  ["Servicios","exelsia","vanesa-klimaszewski","mr-ingenieria-estructural"],
  ["Arquitectura e interiores","almat","bogan","mr-ingenieria-estructural"],
  ["Renovación web","redmix","almat"]
];
export default function Directory({items}:{items:{slug:string;name:string;category:string;question:string;image:string}[]}){
 const [filter,select]=useState(0);
 const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
 const visible=items.filter(p=>!filter||groups[filter].includes(p.slug));
 return <section id="proyectos" className={s.index}><h2>Proyectos por rubro<span>.</span></h2>
 <div role="group" aria-label="Filtrar proyectos" className={s.filters}>{groups.map(([label],i)=><button key={label} aria-pressed={i===filter} onClick={()=>select(i)}>{label}</button>)}</div>
 <div aria-live="polite">{visible.map(p=><a key={p.slug} href={base+"/casos-de-exito/"+p.slug+"/"}><b><img loading="lazy" alt="" width="160" height="100" src={base+"/portfolio/assets/cover-"+p.image+".webp"}/>{p.name}</b><small>{p.category}<span>{p.question}</span></small></a>)}</div></section>
}
