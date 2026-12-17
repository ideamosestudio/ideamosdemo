"use client";

import {useEffect, useRef, useState} from "react";
import {projects} from "../../lib/industrial-cases";
import s from "./brands.module.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const logos: Record<string,string> = {
  "krk-latinoamericana":"krk", almat:"almat", redmix:"redmix", cylsa:"cyl", "mr-ingenieria-estructural":"mr",
};

export default function BrandCarousel({sector=""}:{sector?:string}) {
 const first:Record<string,string[]>={metalurgicas:["almat","krk"],constructoras:["redmix","mr"],"fabricantes-de-maquinaria":["krk","cyl"],"empresas-de-ingenieria":["mr","krk"],"proveedores-industriales":["cyl","krk"],logistica:["cyl","redmix"]};
 const rank=(id:string)=>first[sector]?.indexOf(logos[id])??-1;
 const ordered=[...projects].sort((a,b)=>(rank(a.image)<0?9:rank(a.image))-(rank(b.image)<0?9:rank(b.image)));
  const strip = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [touching, setTouching] = useState(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(motion.matches);
    update();
    motion.addEventListener("change",update);
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    observer.observe(strip.current!);
    return () => {
      motion.removeEventListener("change",update);
      observer.disconnect();
    };
  },[]);

  useEffect(() => {
    const node = strip.current;
    if (!node || !visible || paused || touching) return;
    // Keep fractional pixels between frames and wrap at the identical second row.
    let offset = node.scrollLeft;
    let width = node.scrollWidth / 2;
    const resize = new ResizeObserver(()=>{width = node.scrollWidth / 2;});
    resize.observe(node);
    let frame = 0;
    let last = performance.now();
    function advance(now:number) {
      if (!node) return;
      const elapsed = Math.min(64, Math.max(0,now-last));
      last = now;
      offset = (offset + elapsed * width / 18000) % width;
      node.scrollLeft = offset;
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => {cancelAnimationFrame(frame); resize.disconnect();};
  },[visible,paused,touching]);

  const action = paused ? "Reanudar carrusel de logos" : "Pausar carrusel de logos";
  return <div className={s.brands} role="group" aria-roledescription="carrusel" aria-label="Clientes industriales">
    <div className={s.frame}>
      <button type="button" title={action} aria-label={action} onClick={()=>setPaused(value=>!value)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M7 4v16l13-8Z" : "M5 4h5v16H5zM14 4h5v16h-5z"}/>
        </svg>
      </button>
      <div className={s.strip} ref={strip} onTouchStart={()=>setTouching(true)}
        onTouchEnd={()=>setTouching(false)} onTouchCancel={()=>setTouching(false)}
        onScroll={()=>{if(touching) setPaused(true);}}>
        {[false,true].map(copy=><div key={String(copy)} className={s.line} aria-hidden={copy || undefined}>
          {ordered.map(project=>{
            const logo=logos[project.image];
            return <a key={logo} data-logo={logo} href={base+"/casos-de-exito/"+project.image+"/"} tabIndex={copy?-1:0}
              aria-label={"Ver caso de "+project.name+(logo==="mr"?" Estructural":"")} onFocus={event=>{
                if(!event.currentTarget.matches(":focus-visible")) return;
                setPaused(true);
                event.currentTarget.scrollIntoView({block:"nearest",inline:"center",behavior:"instant"});
              }}>
              <img src={base+"/media/industrial/"+logo+".webp"} width="145" height="50" alt="" loading="lazy" fetchPriority="low" decoding="async" />
              {logo==="mr" && <span>MR Ingeniería <small>Estructural</small></span>}
            </a>;
          })}
        </div>)}
      </div>
    </div>
  </div>;
}
