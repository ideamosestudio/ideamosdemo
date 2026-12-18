"use client";
import {useState,useRef,useEffect} from "react";
import s from "./directory.module.css";

const groups = [
  ["Todos"],
  ["Industria","krk-latinoamericana","almat","mr-ingenieria-estructural","redmix","cylsa"],
  ["Venta online","raisa-joyas","el-pampa-hogar"],
  ["Servicios","exelsia","vanesa-klimaszewski","mr-ingenieria-estructural"],
  ["Arquitectura e interiores","almat","bogan","mr-ingenieria-estructural"],
  ["Renovación web","redmix","almat"]
];
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
type Project={slug:string;name:string;category:string;question:string;image:string};
function Preview({item:p,active,show}:{item:Project;active:boolean;show:(v:string)=>void}){
 const video=useRef<HTMLVideoElement>(null);
 const [failed,fail]=useState(false);
 useEffect(()=>{
   const clip=video.current;
   if(!clip||!active)return;
   const observer=new IntersectionObserver(([entry])=>{
     if(!entry.isIntersecting)show("");
   });
   observer.observe(clip);
   return ()=>observer.disconnect();
 },[active,show]);
 return <article onPointerEnter={e=>{
    if(e.pointerType==="mouse"&&matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches&&
      !(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData)show(p.slug);
 }} onPointerLeave={e=>{if(e.pointerType==="mouse"&&active)show("")}}>
   <div className={s.preview}>
     <img srcSet={base+"/portfolio/assets/thumb-"+p.image+".webp 480w, "+base+"/portfolio/assets/thumbLarge-"+p.image+".webp 1100w"} sizes="(max-width:860px) 86vw, 48vw" loading="lazy" alt={"Portada de "+p.name} width="1200" height="833" src={base+"/portfolio/assets/thumbLarge-"+p.image+".webp"}/>
     {active&&!failed&&<video aria-hidden="true" ref={video} muted autoPlay playsInline onError={()=>fail(true)} onEnded={()=>show("")} src={base+"/media/recorridos/"+p.image+".mp4"}/>}
     {!failed&&<button type="button" aria-label={(active?"Detener vista de ":"Reproducir vista de ")+p.name} onClick={()=>show(active?"":p.slug)}>{active?"Detener":"Ver recorrido"}</button>}
   </div>
   <a href={base+"/casos-de-exito/"+p.slug+"/"}><b>{p.name}</b><small>{p.category}<span>{p.question}</span></small></a>
 </article>
}
export default function Directory({items}:{items:Project[]}){
 const [filter,select]=useState(0),[active,show]=useState("");
 const visible=items.filter(p=>!filter||groups[filter].includes(p.slug));
 return <section id="proyectos" className={s.index}><h2>Proyectos por rubro<span>.</span></h2>
 <div role="group" aria-label="Filtrar proyectos" className={s.filters}>{groups.map(([label],i)=><button key={label} aria-pressed={i===filter} onClick={()=>{select(i);show("")}}>{label}</button>)}</div>
 <div className={s.count} role="status">{visible.length} de {items.length} proyectos</div>
 <div className={s.grid} key={filter}>{visible.map(p=><Preview key={p.slug} item={p} active={active===p.slug} show={show}/>)}</div></section>
}
