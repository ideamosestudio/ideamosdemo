"use client";
import {useEffect} from "react";
import {conserveMotion} from "../diseno-web-industrial/motion";
import s from "./page.module.css";
import migration from "./migration.module.css";

export default function Motion(){
  useEffect(()=>{
    const hero=document.getElementById("hero");
    const key=hero?.querySelector<HTMLElement>("."+s.renew);
    const root=hero?.closest("main");
    if(!root||!key||!hero||conserveMotion())return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0;
    const reset=()=>{
      key.style.removeProperty("--tilt");
      key.style.removeProperty("--turn");
      key.style.removeProperty("--shine");
    };
    const aim=(event:PointerEvent)=>{
      if(event.pointerType!=="mouse"||reduced.matches)return;
      const box=hero.getBoundingClientRect();
      const x=event.clientX/box.width-.65;
      const y=(event.clientY-box.top)/box.height-.5;
      key.style.setProperty("--tilt",(-16*y)+"deg");
      key.style.setProperty("--turn",(19*x)+"deg");
      key.style.setProperty("--shine",50+x*64+"%");
    };
    const layers=Array.from(root.querySelectorAll<HTMLElement>("."+s.renew+",."+s.answer+",."+migration.stage+",."+s.finale));
    const active=new Set<HTMLElement>();
    function paint(){
      frame=0;
      const height=window.innerHeight;
      for(const el of active){
        const r=el.getBoundingClientRect();
        const progress=Math.min(1,Math.max(-1,(height-2*r.top-r.height)/(height+r.height)));
        el.style.setProperty("--drift",progress.toFixed(3));
      }
    }
    function schedule(){
      if(!frame&&active.size&&!reduced.matches)frame=requestAnimationFrame(paint);
    }
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const el=entry.target as HTMLElement;
        if(entry.isIntersecting){
          el.dataset.seen="true";
          if(layers.includes(el))active.add(el);
          else observer.unobserve(el);
        }else active.delete(el);
      }
      schedule();
    },{threshold:.08});
    const elements=[...layers,...root.querySelectorAll<HTMLElement>("section h2,."+s.compare+",."+s.stories+",."+s.optionsList)];
    elements.forEach(el=>observer.observe(el));
    const change=()=>{
      root.classList.toggle(s.motion,!reduced.matches);
      if(reduced.matches)reset();
      schedule();
    };
    function press(){
      if(reduced.matches)return;
      key?.animate([{scale:"1"},{scale:".94",offset:.2},{scale:"1.08"},{scale:"1"}],{duration:740,easing:"ease-out"});
      hero?.querySelector("em")?.animate([{color:"#ff691c"},{color:"#fff",textShadow:"0 0 28px #ff853e"},{color:"#ff691c"}],{duration:660});
    }
    key.addEventListener("click",press);
    change();
    hero.addEventListener("pointermove",aim);
    hero.addEventListener("pointerleave",reset);
    window.addEventListener("scroll",schedule,{passive:true});
    reduced.addEventListener("change",change);
    return ()=>{
      key.removeEventListener("click",press);
      observer.disconnect();
      cancelAnimationFrame(frame);
      root.classList.remove(s.motion);
      elements.forEach(el=>{delete el.dataset.seen;el.style.removeProperty("--drift")});
      hero.removeEventListener("pointermove",aim);
      hero.removeEventListener("pointerleave",reset);
      window.removeEventListener("scroll",schedule);
      reduced.removeEventListener("change",change);
      reset();
    };
  },[]);
  return null;
}
