"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import type {Model,studio} from "./studio";
import s from "./sector.module.css";

export default function Viewer({model,children,onPart}:{model:Model;children:ReactNode;onPart?:(index:number)=>void}){
  const canvas=useRef<HTMLCanvasElement>(null);
  const api=useRef<ReturnType<typeof studio>|null>(null);
  const current=useRef(model);
  const [zoomed,zoom]=useState(false);
  const [ready,setReady]=useState(false);
  useEffect(()=>{current.current=model;api.current?.update(model)},[model]);
  useEffect(()=>{
    let cancelled=false;
    const el=canvas.current!;
    const observer=new IntersectionObserver(async ([entry])=>{
      if(!entry.isIntersecting)return;
      observer.disconnect();
      try {
        if(!window.WebGL2RenderingContext)return;
        const {studio}=await import("./studio");
        if(cancelled)return;
        api.current=studio(el,current.current,onPart);
        setReady(true);
      } catch { /* Keep the static view and its reserved height. */ }
    });
    observer.observe(el);
    return ()=>{cancelled=true;observer.disconnect();api.current?.dispose();api.current=null};
  },[onPart]);
  return <div className={s.viewer}>
    <canvas ref={canvas} tabIndex={ready?0:-1} aria-label="Modelo 3D. Girá con el dedo o las flechas del teclado." style={{visibility:ready?"visible":"hidden"}}/>
    {!ready&&<div className={s.fallback}>{children}</div>}
    {ready&&<div><span>{onPart?"Tocá una pieza o arrastrá":"Arrastrá para girar"}</span><button aria-pressed={zoomed} onClick={()=>{api.current?.zoom(zoomed?1:1.36);zoom(!zoomed)}}>{zoomed?"Alejar":"Acercar"}</button><button onClick={()=>{zoom(false);api.current?.reset()}}>Restablecer vista</button></div>}
  </div>;
}
