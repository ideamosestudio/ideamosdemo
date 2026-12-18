"use client";

import {type ReactNode,useEffect,useRef,useState} from "react";
import s from "./business.module.css";

export default function PymeGallery({children}:{children:ReactNode}){
 const box=useRef<HTMLDivElement>(null);
 const [position,setPosition]=useState({first:1,last:2,count:6});
 useEffect(()=>{
  const row=box.current?.querySelector<HTMLElement>("[data-portfolio]");
  if(!row)return;
  function sync(){
   if(!row?.clientWidth)return;
   const {left,right}=row.getBoundingClientRect();
   const visible=Array.from(row.children).flatMap((item,n)=>{
    const rect=item.getBoundingClientRect();
    const x=rect.left+rect.width/2;
    return x>=left&&x<=right?[n+1]:[];
   });
   if(visible.length)setPosition({first:visible[0],last:visible[visible.length-1],count:row.children.length});
  }
  const observer=new ResizeObserver(sync);
  observer.observe(row);
  row.addEventListener("scroll",sync,{passive:true});
  return ()=>{observer.disconnect();row.removeEventListener("scroll",sync)};
 },[]);
 const {first,last,count}=position;
 function step(direction:number){
  const row=box.current?.querySelector<HTMLElement>("[data-portfolio]");
  if(!row)return;
  const distance=row.children[1].getBoundingClientRect().left-row.children[0].getBoundingClientRect().left;
  row.scrollBy({left:direction*distance*(last-first+1),behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
 }
 return <div ref={box} className={s.gallery}>
  <div className={s.pager}>
   <span aria-live="polite">{first===last?first:first+" – "+last} de {count}</span>
   {[-1,1].map(d=><button key={d} type="button" aria-label={d===1?"Proyectos siguientes":"Proyectos anteriores"} disabled={d===1?last===count:first===1} onClick={()=>step(d)}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path transform={d===1?undefined:"rotate(180 12 12)"} d="M3 12h17M13 5l7 7-7 7"/></svg>
   </button>)}
  </div>
  {children}
 </div>
}
