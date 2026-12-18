"use client";

import dynamic from "next/dynamic";
const ProjectView=dynamic(()=>import("../ProjectView"),{ssr:false});
import {useState} from "react";
import s from "./sector.module.css";

const base=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/portfolio/assets/";
export default function Showcase({id,name}:{id:string;name:string}){
  const [open,setOpen]=useState(false);
  const preview=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/sectores/preview/"+id;
  const large=base+"thumbLarge-"+id+".webp";
  const sources=base+"thumb-"+id+".webp 480w, "+preview+".webp 720w, "+large+(id==="krk-latinoamericana"?" 1100w":" 1200w");
  return <>
    <button type="button" className={s.devices} aria-label={(id==="almat"?"Ampliar el diseño de ":"Ampliar y comparar el diseño de ")+name} onClick={()=>setOpen(true)}>
      <span className={s.screen}><img src={large} srcSet={sources} sizes="(max-width:850px) 80vw, (max-width:1460px) 37vw, 540px" decoding="async" loading="lazy" fetchPriority="low" width="1200" height="833" alt={"Sitio web de "+name}/></span>
      <span className={s.phone}><img src={preview+"-phone.webp"} loading="lazy" fetchPriority="low" width="585" height="1266" alt="Versión móvil"/></span>
      <span className={s.zoom}>{id==="almat"?"Ampliar proyecto":"Ampliar y comparar"}</span>
    </button>
    {open&&<ProjectView id={id} onClose={()=>setOpen(false)}/>}
  </>;
}
