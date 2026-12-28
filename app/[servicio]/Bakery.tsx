import {useEffect, useRef} from "react";
import s from "./bakery.module.css";

const facade=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/cuadra-ads.webp";
const facadeSizes = {
  srcSet: facade.replace(".webp","-1000.webp")+" 1000w, "+facade+" 1440w",
  sizes: "(max-width: 540px) 121vw, (max-width: 980px) 100vw, min(70vw, 1080px)"
};

// All coordinates follow the original architectural rendering.
function Visitor({right,enter=false,neighbor=false,job=false,paused}:{right:boolean;enter?:boolean;neighbor?:boolean;job?:boolean;paused:boolean}){
  const person=useRef<SVGGElement>(null);
  const door=useRef<SVGGElement>(null);
  const progress=useRef(0);
  const start=job?1128:neighbor?(right?380:392):(right?663:605);
  const ground=job?759:neighbor?744:754;
  const height=job?1.14:neighbor?1.1:1.22;

  // Keep the same figure and reverse from its current position on a quick edit.
  useEffect(()=>{
    const node=person.current;
    if(!node||neighbor)return;
    const target=enter?1:0;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0,last=performance.now();
    function move(now:number){
      const step=paused||reduced.matches?1:Math.min(60,now-last)/2350;
      last=now;
      const t=progress.current=enter?Math.min(target,progress.current+step):Math.max(target,progress.current-step);
      const along=Math.min(1,t/.77);
      const depth=Math.max(0,(t-.77)/.23);
      const x=start+(955-start)*along;
      const y=ground-14*along-36*depth;
      const size=height-.13*along-.38*depth;
      const direction=enter||t===0||t===1?1:-1;
      node?.setAttribute("transform",`translate(${x} ${y}) scale(${size*direction} ${size})`);
      node?.setAttribute("data-motion",t===0?"browsing":t===1?"inside":"walking");
      const opening=Math.max(0,Math.min(1,(t-.56)/.15,(1-t)/.1));
      door.current?.setAttribute("opacity",String(opening));
      if(t!==target)frame=requestAnimationFrame(move);
    }
    move(last);
    return ()=>cancelAnimationFrame(frame);
  },[enter,neighbor,paused,start,height,ground]);

  return <g transform={right?"translate(1956 0) scale(-1 1)":undefined}>
    {!neighbor&&<g ref={door} opacity="0">
      <rect x="931" y="586" width="46" height="138" fill="url(#entryLight)"/>
      <path d="M932 587v137M976 587v137" stroke="#663614" strokeWidth="4"/>
    </g>}
    <g ref={person} className={s.walk} data-motion="browsing" data-neighbor={neighbor} data-right={right} transform={`translate(${start} ${ground}) scale(${height})`}>
      <ellipse cy="-1" cx="-9" rx="31" ry="5" opacity=".4" fill="#64340d"/>
      <g className={s.body}>
        {[false,true].map(back=><g key={String(back)} className={back?s.far:s.near}>
          <path fill={back?"#272c31":"url(#trousers)"} d="M-9-53h17L5-28 1-6l-9 1 1-23Z"/>
          <path fill="#22272b" d="M-8-8h10Q5-4 11-4l2 4H-9Z"/>
        </g>)}
        <path d="M-6-91h12v14H-6z" fill="#bc9877"/>
        <path d="M-12-82Q-3-88 8-82Q14-78 11-63L15-48Q1-43-14-47L-12-64Z" fill={job?"#41504d":neighbor?(right?"#325865":"#8e5246"):right?"url(#coat)":"url(#jacket)"} stroke="#45372f" strokeWidth="1.4"/>
        <g className={s.head}>
        <path d="M-7-89Q-12-96-6-103T8-104L11-97 14-94 11-93 10-87 4-86Z" fill="#edc493"/>
        <path d="M-6-87Q-14-98-8-105Q0-112 11-105L12-100 4-99 1-92Z" fill="#302824"/>
        {right&&!job&&<path d="M-6-103Q-18-106-15-93L-19-83Q-8-84-6-103" fill="#442f27"/>}
        {job&&<path d="M-5-85l7 4 6-4 2 6-6 3-11-3Z" fill="#e9c295"/>}
        {neighbor&&!right&&<path d="M-11-99q0-19 22-5l5 5Z" fill="#db914a"/>}
        </g>
        {neighbor&&<path d="M-10-80L5-57m-9 0h16v12H-4Z" fill="#554134" stroke="#402e22" strokeWidth="3"/>}
        <g className={s.arm}>
          <path d="M-4-77L-6-61 1-46" fill="none" stroke={job?"#57645d":neighbor?(right?"#467280":"#ae7666"):right?"#b46429":"#ddd6c8"} strokeWidth="9" strokeLinecap="round"/>
          <circle cy="-43" cx="2" r="4" fill="#c39064"/>
        </g>
      </g>
    </g>
  </g>
}

export default function Bakery({left,right,paused}:{left:boolean;right:boolean;paused:boolean}){
  return <div className={s.scene} data-dusk={Number(left)+Number(right)} data-paused={paused} aria-hidden="true">
    <img src={facade} {...facadeSizes} width="1440" height="600" alt="" loading="lazy" decoding="async"/>
    <div className={s.warmth}><img src={facade} {...facadeSizes} width="1440" height="600" alt="" loading="lazy"/></div>
    <div className={s.shade} data-on={left}><img src={facade} {...facadeSizes} width="1440" height="600" alt="" loading="lazy"/></div>
    <div className={s.shade} data-on={right}><img src={facade} {...facadeSizes} width="1440" height="600" alt="" loading="lazy"/></div>
    <svg viewBox="0 0 1942 809" preserveAspectRatio="none">
      <defs>
        <radialGradient id="shopBulb"><stop stopColor="#fffddd"/><stop offset=".25" stopColor="#ffcf4e" stopOpacity=".7"/><stop offset="1" stopColor="#ff9500" stopOpacity="0"/></radialGradient>
        <linearGradient id="entryLight" x2="0" y2="1"><stop stopColor="#75390d"/><stop offset="1" stopColor="#ffcf72"/></linearGradient>
        <linearGradient id="coat"><stop stopColor="#8b4825"/><stop offset="1" stopColor="#ffa54d"/></linearGradient>
        <linearGradient id="jacket"><stop stopColor="#7f8283"/><stop offset="1" stopColor="#fff9ec"/></linearGradient>
        <linearGradient id="trousers"><stop stopColor="#16191c"/><stop offset="1" stopColor="#57595e"/></linearGradient>
      </defs>
      {[left,right].map((on,i)=><g key={i} className={s.light} data-on={on} fill="url(#shopBulb)">
        <path d={i?"M990 721h154l142 65H990Z":"M960 721H807l-142 65h295Z"} opacity=".5"/>
        <ellipse cx={i?1080:876} cy="658" rx="126" ry="133" opacity=".38"/>
        <circle cx={i?1094:865} cy="605" r="61"/>
        <ellipse cx={i?1100:860} cy="739" rx="137" ry="37" opacity=".72"/>
      </g>)}
      <Visitor right={false} neighbor paused={paused}/>
      <Visitor right neighbor paused={paused}/>
      <Visitor right neighbor job paused={paused}/>
      <Visitor right={false} enter={left} paused={paused}/>
      <Visitor right enter={right} paused={paused}/>
    </svg>
  </div>
}
