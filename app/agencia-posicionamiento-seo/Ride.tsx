"use client";
import {useEffect,useRef} from "react";
import x from "./organic.module.css";
import m from "./street.module.css";

const passers=[
 [29,152,65,1,"#ac6031","#f6cd90"],
 [155,157,39,-1,"#283746","#558296"],
 [250,157,62,1,"#223446","#d06a38"],
 [374,151,44,-1,"#785641","#f7e6c8"],
 [365,153,44,-1,"#673a27","#cf9568"]
] as const;

function Pedestrians(){
 return <g opacity=".93">{passers.map(([left,top,distance,facing,trousers,coat],i)=>
  <g key={i} transform={`translate(${left} ${top}) scale(${facing} 1)`}>
   <g className={m.walk} style={{"--walk":distance+"px",animationDuration:distance/(i===1?10.4:i===2?9.7:9)+"s",animationDelay:[-1,-2,-4,-2,-2][i]+"s"} as React.CSSProperties}>
    <ellipse cx="1" rx="6" ry="1.1" fill="#362412" opacity=".2"/>
    <g className={m.body}>
     {[0,1].map(k=><g key={k} transform="translate(0 -12)">
      <g className={k?m.forward:m.back}>
       <path d="M0 0L.5 5.5 -1 11" stroke={trousers} strokeWidth="2.35"/>
       <path d="M-1 11h2" stroke="#352519" strokeWidth="1.2"/>
      </g>
     </g>)}
     <path d="M0-21Q-3-21-3-11H3L2-19Z" fill={coat}/>
     <path d="M1-21v-2" stroke="#c88760" strokeWidth="1.6"/>
     <circle cy="-23" cx=".5" r="2.1" fill="#df9a67"/>
     <path d="M2.6-24Q1-26-1-25Q-3-24-1-21L0-23Z" fill="#3b2620"/>
     {i%2===0?<path d="M-1-24Q-3-23-3-19" stroke="#432b21" strokeWidth="1.8"/>:<rect x="-4.6" y="-19" width="3.2" height="7.7" rx="1.4" fill="#463d39"/>}
     <g transform="translate(0 -19)"><g className={m.back}>
      <path d="M0 0 -1 4 1 7" stroke="#0002" strokeWidth="2.55"/>
      <path d="M0 0 -1 4 1 7" stroke={coat} strokeWidth="1.8"/><circle cx="1" cy="7" r=".86" fill="#ca8251"/>
     </g></g>
    </g>
   </g>
  </g>)}</g>
}

const route="M36 173 C93 183 157 188 201 166";
function leg(angle:number){
 const px=4.7*Math.cos(angle),py=4.7*Math.sin(angle);
 // Two equal leg segments, with knee ahead of the hip and ankle.
 const dx=px+3,dy=py+16, bend=Math.sqrt(Math.max(0,121/(dx*dx+dy*dy)-.25));
 return {px,py,path:`M-5 -17 L${-5+dx/2+dy*bend} ${-17+dy/2-dx*bend} L${px-2} ${py-1}`};
}
export function Ride({step}:{step:number}){
 const root=useRef<SVGSVGElement>(null);
 const progress=useRef(0);
 useEffect(()=>{
  const svg=root.current!;
  const bike=svg.querySelector<SVGGElement>("[data-bike]")!;
  const spokes=svg.querySelectorAll("[data-wheel]");
  const legs=svg.querySelectorAll("[data-leg]");
  const shoes=svg.querySelectorAll("[data-shoe]");
  const trail=svg.querySelector<SVGPathElement>("[data-trail]")!;
  const distance=trail.getTotalLength();
  const start=progress.current, startTime=performance.now();
  const duration=matchMedia("(prefers-reduced-motion:reduce)").matches?0:Math.abs(step-start)*820;
  let id=0;
  function draw(time:number){
   const t=duration?Math.max(0,Math.min(1,(time-startTime)/duration)):1;
   const v=start+(step-start)*t*t*(3-2*t);
   progress.current=v;
   const traveled=distance*v/3;
   const {x:cx,y:cy}=trail.getPointAtLength(traveled);
   trail.setAttribute("stroke-dasharray",v+" 4");
   bike.setAttribute("transform",`translate(${cx} ${cy}) scale(1.09)`);
   spokes.forEach(el=>el.setAttribute("transform",`rotate(${traveled*180/(Math.PI*11.95*1.09)})`));
   legs.forEach((el,j)=>{
    const {path,px,py}=leg(v*2*Math.PI+1.03+j*Math.PI);
    el.setAttribute("d",path);
    shoes[j].setAttribute("transform",`translate(${px} ${py})`);
   });
   if(t<1)id=requestAnimationFrame(draw);
  }
  draw(startTime);
  return ()=>cancelAnimationFrame(id);
 },[step]);
 return <svg ref={root} className={x.ride} viewBox="0 0 400 200" aria-hidden="true">
  <metadata>Ideamos · https://ideamos.com.ar/</metadata>
  <defs>
   <linearGradient id="jacket" x2=".7" y2="1"><stop stopColor="#ffcc60"/><stop offset=".46" stopColor="#ff7000"/><stop offset="1" stopColor="#ba3204"/></linearGradient>
   <linearGradient id="rubber" x2=".25" y2="1"><stop stopColor="#445262"/><stop offset="1" stopColor="#11141e"/></linearGradient>
   <radialGradient id="lamp"><stop stopColor="#fffadb"/><stop offset="1" stopColor="#ffae16" stopOpacity="0"/></radialGradient>
  </defs>
  <ellipse cx="200" cy="127" rx="43" ry="33" className={x.glow} opacity={step*.24}/>
  <Pedestrians/>
  <path data-trail="" d={route} pathLength="3" strokeDasharray="0 4" stroke="#ee6509" fill="none" strokeWidth="2.3"/>
  <g data-bike="" className={m.bike} transform="translate(36 173) scale(1.09)">
   <ellipse rx="33" ry="2.1" fill="#231815" opacity=".24"/>
   <g transform="translate(0 -11.8)" strokeLinejoin="round">
    {[-16,16].map(cx=><g key={cx} transform={`translate(${cx} 0)`}>
     <circle r="11" fill="#ffffff62" stroke="#151820" strokeWidth="1.9"/>
     <circle r="10" stroke="#ab9d8a" strokeWidth=".6"/>
     <g data-wheel="">{Array.from({length:8},(_,i)=><path key={i} d="M0-10V10" transform={`rotate(${22.5*i})`} stroke="#595954" strokeWidth=".28"/>)}
      <path d="M-8-6A10 10 0 0 1 2-9.8" stroke="#ff8000" strokeWidth="1.1"/>
     </g>
     <circle r="1.8" fill="#e9e8df" stroke="#161b25" strokeWidth="1"/>
    </g>)}
    <path data-leg="" stroke="#393b48" strokeWidth="4.2"/><path data-shoe="" d="M-3-2H0L3 0H-3Z" fill="#111824"/>
    <path d="M-16 0H0L-5-14ZM-5-14L10-16 0 0M16 0 10-16" stroke="#842f06" strokeWidth="2.6"/>
    <path d="M-16 0H0L-5-14ZM-5-14L10-16 0 0M16 0 10-16" stroke="#ff780a" strokeWidth="1.8"/>
    <path d="M-5-14l-1-4m-3 0h7m12 2-1-4h6q3 0 1 3" stroke="#18222b" strokeWidth="1.7"/>
    <path d="M-16-1 0-2.5M-16 1 0 2.5" stroke="#363534" strokeWidth=".6"/>
    <circle r="2.6" fill="#15171b" stroke="#aaa" strokeWidth=".7"/>
    <path d="M-6-18Q-8-20 0-32L6-30 0-21-2-17Z" fill="url(#jacket)" stroke="#a5440b" strokeWidth=".5"/>
    <path d="M-7-23l6 2" stroke="#fff1b8" strokeWidth="1.4"/>
    <path d="M2-30 -4-20-11-23Q-10-32-4-33Z" fill="url(#rubber)" stroke="#181622" strokeWidth=".8"/>
    <path d="M-8-26l4 1" stroke="#f79734" strokeWidth="1.1"/>
    <path d="M4-29 7-24 13-20" stroke="#222431" strokeWidth="3.1"/>
    <path d="M3-30l4 6" stroke="url(#jacket)" strokeWidth="4"/>
    <path d="M5-31l2-3" stroke="#a35c36" strokeWidth="3.6"/>
    <path d="M4-37Q3-33 8-31L10-31 11-36Z" fill="#e9985c"/>
    <path d="M6-36q-3-4-6-1l-6 1q5 4 9 1l3 3Z" fill="#38211b"/>
    <path d="M7-35l4 .5" stroke="#192331" strokeWidth="1.8"/>
    <path d="M1-36Q5-45 12-36L5-35Z" fill="url(#jacket)" stroke="#fff2ca" strokeWidth=".65"/>
    <path d="M5-39l-1 1m4-1-1 1" stroke="#743b21" strokeWidth=".85"/>
    <path data-leg="" stroke="url(#rubber)" strokeWidth="4.7"/>
    <g data-shoe=""><path d="M-4-2H-1L3 0H-4Z" fill="#ff6709"/><path d="M-4 0H3" stroke="#fff" strokeWidth=".95"/></g>
    <circle cx="13" cy="-17" r="5" fill="url(#lamp)"/><circle cx="13" cy="-17" r="1.2" fill="white"/>
   </g>
  </g>
  {step===3&&<g className={x.complete} transform="translate(200 65)">
   <circle r="19" fill="#ff812a" opacity=".22"/>
   <circle r="14" fill="#e75d0a" stroke="white" strokeWidth="2"/>
   <path d="M-6.3 0.45 -1.8 4.5 6.3 -4.5" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </g>}
 </svg>
}
