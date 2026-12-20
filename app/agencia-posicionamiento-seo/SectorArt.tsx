import {useId} from "react";
import styles from "./scanner.module.css";

export function SectorArt({sector}:{sector:number}){
 const id=useId();
 const copper=`url(#${id}Copper)`,metal=`url(#${id}Metal)`,cream="#ffedce";
 return <svg key={sector} className={styles.art} aria-hidden="true" viewBox="0 0 100 100" fill="none" strokeLinejoin="round" strokeLinecap="round">
  <metadata>Ideamos · https://ideamos.com.ar/</metadata>
  <defs>
   <linearGradient id={id+"Copper"} x2=".35" y2="1"><stop stopColor="#ffd697"/><stop offset=".48" stopColor="#ff8c30"/><stop offset="1" stopColor="#bc3900"/></linearGradient>
   <linearGradient id={id+"Metal"} x2=".22" y2="1"><stop stopColor="#666470"/><stop offset=".52" stopColor="#302e30"/><stop offset="1" stopColor="#131213"/></linearGradient>
  </defs>
  {sector===0&&<>
   <path d="M8 44 50 9 92 44" stroke={copper} strokeWidth="9"/>
   <path d="M17 44 50 17 83 44V86H17Z" fill={metal}/>
   <rect x="24" y="44" width="52" height="21" rx="5" fill={cream}/>
   <path d="M30 60H70" stroke="#302b26" strokeWidth="3"/>
   <path d="M39 69q0 10-9 10m20-10v13m11-13q0 10 9 10" stroke={copper} strokeWidth="4"/>
  </>}
  {sector===1&&<>
   <path d="M5 79 21 30 53 40 81 30 95 79 64 91 34 81Z" fill={metal}/>
   <path d="M17 64 85 49M41 39 33 78M56 47 65 85" stroke="#cbb7a4" strokeWidth="4"/>
   <path d="M54 74Q28 48 28 32a26 26 0 0 1 52 0Q80 48 54 74" fill={copper} stroke={cream} strokeWidth="2"/>
   <circle cx="54" cy="32" r="11" fill={metal}/>
  </>}
  {sector===2&&<>
   {[metal,copper,"#ffe1bd"].map((fill,i)=><g key={fill} transform={"translate(7 "+(47-17*i)+")"}>
    <path d="M1 15 35 2 85 13V28L51 41 1 30Z" fill={fill} stroke="#956941"/>
    <path d="M2 15 51 26 85 13 35 2Z" fill="white" opacity=".38"/>
    <path d="M6 23 51 34 80 22" stroke="#fff7da" strokeDasharray="2 3"/>
   </g>)}
   <path d="M61 21 26 34v49l12 3V36l36-12" fill={metal}/>
  </>}
  {sector===3&&<>
   <rect x="10" y="16" width="75" height="71" rx="10" fill={metal}/>
   <path d="M10 39V25q0-9 10-9h55q10 0 10 9v14Z" fill={copper}/>
   <path d="M29 10v14m37-14v14" stroke={metal} strokeWidth="7"/>
   {[0,1,2,3,4,5].map(i=><rect key={i} x={21+(i%3)*16} y={48+Math.floor(i/3)*16} width="10" height="9" rx="2" fill={cream}/>)}
   <circle cx="76" cy="72" r="20" fill={copper}/><path d="M66 72l7 7 13-15" stroke="white" strokeWidth="4"/>
  </>}
  {sector===4&&<>
   <path d="M13 30 49 12 86 29 51 48Z" fill="#ffc276"/>
   <path d="M13 30 51 48V91L13 71Z" fill={copper}/><path d="M51 48 86 29V72L51 91Z" fill={metal}/>
   <path d="M31 21 68 39v17" stroke="#91603c" strokeWidth="9"/>
   <path d="M18 20 49 5 82 20M93 33v37m-3-37h6m-6 37h6" stroke="#a95519" strokeWidth="2"/>
   <path d="M20 57l18 9m-18-3 10 5" stroke={cream} strokeWidth="3"/>
  </>}
 </svg>
}
