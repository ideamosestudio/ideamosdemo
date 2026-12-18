"use client";
import {useState} from "react";
import s from "./page.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
export default function Shop(){
 const [night,setNight]=useState(false);
 return (
    <div className={s.shop} data-night={night}>
     <div data-relief="" aria-hidden="true">
      <img alt="" width="1200" height="1200" fetchPriority="high"
       src={base+"/media/portadas/vidriera-1200.webp"}
       srcSet={base+"/media/portadas/vidriera-640.webp 640w, "+base+"/media/portadas/vidriera-1200.webp 1200w"}
       sizes="(max-width:800px) 88vw, (min-width:1450px) 660px, 46vw"/>
      <i style={{backgroundImage:"url("+base+"/media/portadas/vidriera-noche.webp)"}}/><b/>
     </div>
     <button className={s.clock} type="button" aria-pressed={night} aria-label="Simular una consulta fuera de horario" onClick={()=>setNight(!night)}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
       {night?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></>:<path d="M21 14A9.2 9.2 0 0 1 10 3a9.2 9.2 0 1 0 11 11ZM17 3v6m-3-3h6"/>}
      </svg>
      {night?"Volver al día":"Ver fuera de horario"}
     </button>
     <aside aria-live="polite">{night&&<div className={s.order}>
      <small>Ejemplo de consulta <time>22:14</time></small>
      <p>Hola, vi la lámpara de pie en su web. ¿Cuánto cuesta con envío a Palermo?</p>
      <span>Tu local cerró. Tu web sigue recibiendo consultas.</span>
     </div>}</aside>
    </div>
 );
}
