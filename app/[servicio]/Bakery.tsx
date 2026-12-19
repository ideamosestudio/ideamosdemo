import s from "./bakery.module.css";

const facade=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/cuadra-ads.webp";

// All coordinates follow the original architectural rendering.
function Visitor({right}:{right:boolean}){
  return <g transform={right?"translate(1956 0) scale(-1 1)":undefined}>
    <g className={s.door}>
      <rect x="931" y="586" width="46" height="138" fill="url(#entryLight)"/>
      <path d="M932 587v137M976 587v137" stroke="#663614" strokeWidth="4"/>
    </g>
    <g className={s.walk}>
      <ellipse cy="-1" cx="-9" rx="31" ry="5" opacity=".4" fill="#64340d"/>
      <g className={s.body}>
        {[false,true].map(back=><g key={String(back)} className={back?s.far:s.near}>
          <path fill={back?"#272c31":"url(#trousers)"} d="M-9-53h17L5-28 1-6l-9 1 1-23Z"/>
          <path fill="#22272b" d="M-8-8h10Q5-4 11-4l2 4H-9Z"/>
        </g>)}
        <path d="M-6-91h12v14H-6z" fill="#bc9877"/>
        <path d="M-12-82Q-3-88 8-82Q14-78 11-63L15-48Q1-43-14-47L-12-64Z" fill={right?"url(#coat)":"url(#jacket)"} stroke="#45372f" strokeWidth="1.4"/>
        <path d="M-7-89Q-12-96-6-103T8-104L11-97 14-94 11-93 10-87 4-86Z" fill="#edc493"/>
        <path d="M-6-87Q-14-98-8-105Q0-112 11-105L12-100 4-99 1-92Z" fill="#302824"/>
        {right&&<path d="M-6-103Q-18-106-15-93L-19-83Q-8-84-6-103" fill="#442f27"/>}
        <g className={s.arm}>
          <path d="M-4-77L-6-61 1-46" fill="none" stroke={right?"#b46429":"#ddd6c8"} strokeWidth="9" strokeLinecap="round"/>
          <circle cy="-43" cx="2" r="4" fill="#c39064"/>
        </g>
      </g>
    </g>
  </g>
}

export default function Bakery({left,right}:{left:boolean;right:boolean}){
  return <div className={s.scene} aria-hidden="true">
    <img src={facade} width="1440" height="600" alt="" loading="lazy" decoding="async"/>
    <div className={s.shade} data-on={left}><img src={facade} width="1440" height="600" alt="" loading="lazy"/></div>
    <div className={s.shade} data-on={right}><img src={facade} width="1440" height="600" alt="" loading="lazy"/></div>
    <svg viewBox="0 0 1942 809" preserveAspectRatio="none">
      <defs>
        <radialGradient id="shopBulb"><stop stopColor="#fffddd"/><stop offset=".25" stopColor="#ffcf4e" stopOpacity=".7"/><stop offset="1" stopColor="#ff9500" stopOpacity="0"/></radialGradient>
        <linearGradient id="entryLight" x2="0" y2="1"><stop stopColor="#75390d"/><stop offset="1" stopColor="#ffcf72"/></linearGradient>
        <linearGradient id="coat"><stop stopColor="#8b4825"/><stop offset="1" stopColor="#ffa54d"/></linearGradient>
        <linearGradient id="jacket"><stop stopColor="#7f8283"/><stop offset="1" stopColor="#fff9ec"/></linearGradient>
        <linearGradient id="trousers"><stop stopColor="#16191c"/><stop offset="1" stopColor="#57595e"/></linearGradient>
      </defs>
      {[left,right].map((on,i)=><g key={i} className={s.light} data-on={on} fill="url(#shopBulb)">
        <circle cx={i?1094:865} cy="605" r="61"/>
        <ellipse cx={i?1100:860} cy="739" rx="137" ry="37" opacity=".72"/>
      </g>)}
      {left&&<Visitor right={false}/>}
      {right&&<Visitor right/>}
    </svg>
  </div>
}
