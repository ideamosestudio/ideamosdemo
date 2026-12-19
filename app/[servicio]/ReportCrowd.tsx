"use client";
import {useEffect,useRef,type ReactNode} from "react";
import s from "./report.module.css";

export default function ReportCrowd({children}:{children:ReactNode}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const node=ref.current;
  if(!node || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){
    node.setAttribute("data-visible","");
    observer.disconnect();
   }
  },{threshold:0.55});
  observer.observe(node);
  return ()=>observer.disconnect();
 },[]);
 return <div ref={ref} className={s.crowd} aria-hidden="true">{children}</div>
}
