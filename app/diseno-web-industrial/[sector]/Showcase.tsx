"use client";

import {useRef} from "react";
import s from "./sector.module.css";

const base=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/portfolio/assets/";
export default function Showcase({id,name}:{id:string;name:string}){
  const full=useRef<HTMLDialogElement>(null);
  const mobile=id+(["krk-latinoamericana","mr-ingenieria-estructural"].includes(id)?"-centered":"");
  const large=base+"thumbLarge-"+id+".webp";
  const sources=base+"thumb-"+id+".webp 480w, "+large+(id==="krk-latinoamericana"?" 1100w":" 1200w");
  return <>
    <button type="button" className={s.devices} aria-label={"Ampliar diseño de "+name} onClick={()=>full.current?.showModal()}>
      <span className={s.screen}><img src={large} srcSet={sources} sizes="(max-width:850px) 80vw, (max-width:1460px) 37vw, 540px" decoding="async" loading="lazy" width="1200" height="833" alt={"Sitio web de "+name}/></span>
      <span className={s.phone}><img src={base+"mobile-"+mobile+".webp"} loading="lazy" width="585" height="1266" alt="Versión móvil"/></span>
      <span className={s.zoom}>Ampliar diseño</span>
    </button>
    <dialog className={s.gallery} ref={full} aria-label={"Detalle del sitio de "+name}>
      <button type="button" onClick={()=>full.current?.close()}>Cerrar</button>
      <div className={s.screens}>
        <img src={base+"thumbLarge-"+id+".webp"} alt={name+" en escritorio"} loading="lazy" />
        <img src={base+"mobile-"+mobile+".webp"} alt={name+" en celular"} loading="lazy" />
      </div>
    </dialog>
  </>;
}
