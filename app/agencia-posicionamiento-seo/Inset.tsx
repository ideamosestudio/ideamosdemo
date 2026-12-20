import m from "./motion.module.css";

type Props={index:number;active:boolean;title:string;status:string;id:string};
export function Inset({index,active,title,status,id}:Props){
 const ink="url(#"+id+"ink)", silver="url(#"+id+"steel)", amber="url(#"+id+"amber)";
 const light=active?"#ffb566":"#dbd6d1";
 const code=["HTTP","BUSCAR","HORARIO","STOCK","REGISTRO","IA"][index];
 const second=index===5?75:68;
 return <g className={m.message}>
  {index===0&&<>
   <rect x="183" y="5" width="214" height="90" rx="9" fill="#121619" stroke={silver}/>
   <path d="M184 24h212" stroke="#545557"/>
   {[193,200,207].map(x=><circle key={x} cx={x} cy="15" r="2" fill={light}/>)}
   <path d="m371 11-4 4 4 4m11-8 4 4-4 4m-8 1 4-10" stroke="#dbd5ce"/>
   <text x="216" y="19" fill={light} fontSize="11">{code} {active?"200":"403"}</text>
   <g className={m.stream}>{Array.from({length:35},(_,i)=><rect key={i} x={194+i*5.5} y="81" width="3" height="5" fill={active||i<13?light:"#353334"}/>)}</g>
  </>}
  {index===1&&<>
   <rect x="180" y="12" width="217" height="76" rx="13" fill="#fffbf6" stroke={silver}/>
   <rect x="188" y="20" width="201" height="28" rx="14" fill="#ebe4dc"/>
   <circle cx="368" cy="32" r="6" stroke="#6f5239" strokeWidth="2"/><path d="M373 37l5 5" stroke="#6f5239" strokeWidth="2"/>
   <path className={m.caret} d="M277 26v16" stroke="#c95700" strokeWidth="2"/>
   <path className={m.stream} d="M226 75H370" stroke="#ff9e50" strokeWidth="3"/>
  </>}
  {index===2&&<>
   <rect x="184" y="10" width="212" height="80" rx="10" fill="#fff7eb"/>
   <path d="M184 44V20q0-10 10-10h192q10 0 10 10v24Z" fill={ink} stroke={silver}/>
   {[206,372].map(x=><path key={x} d={"M"+x+" 5v12"} stroke={silver} strokeWidth="5"/>)}
   <circle cx="206" cy="63" r="13" fill="#322a26" stroke="#db7c30" strokeWidth="2"/>
   <path d="M206 63v-9" className={m.hands} stroke="white" strokeWidth="1.8"/>
   <path d="M206 63l6-3" stroke={light} strokeWidth="2"/>
  </>}
  {index===3&&<>
   <path d="M177 50 207 12H389Q396 12 396 19V81Q396 88 389 88H207Z" fill="#fff2db" stroke={silver}/>
   <path d="M211 17H390V83H211L184 50Z" stroke="#b8875c" strokeDasharray="2 3"/>
   <circle cx="196" cy="50" r="5" fill="#271912" stroke={silver} strokeWidth="2"/>
   <path d="M196 50Q169 28 138 51Q170 70 196 50" stroke="#b39877"/>
   <g className={m.stream}>{Array.from({length:29},(_,j)=><path key={j} d={"M"+(224+5*j)+" 21v6"} stroke="#74543c" strokeWidth={1+(j*j%5)*.5}/>)}</g>
  </>}
  {index===4&&<>
   <rect x="183" y="8" width="212" height="84" rx="6" fill={ink} stroke={silver}/>
   <rect x="189" y="14" width="200" height="72" rx="3" stroke="#b69b7766"/>
   <path d="M199 49h180M199 21h44m91 0h45" stroke="#ecbe8677"/>
   {[0,1,2,3,4].map(j=><path key={j} className={m.star} style={{animationDelay:.6+j*.13+"s"}} transform={"translate("+(262+13*j)+" 21)"} d="M0-5 1-1 5-1 2 1 3 5 0 3-3 5-2 1-5-1-1-1Z" fill={active?amber:"#928780"}/>)}
  </>}
  {index===5&&<>
   <path d="M196 5H380q11 0 11 11v16q0 11-11 11H200l-14 7V15q0-10 10-10Z" fill={ink} stroke={silver}/>
   <g className={m.chat}>
    <path d="M224 51h158q13 0 13 12v30l-12-5H224q-12 0-12-11V63q0-12 12-12Z" fill={active?amber:silver} stroke="#ffe9cf"/>
    <path d="M190 54Q191 68 202 69Q191 70 190 84Q189 70 178 69Q189 68 190 54M202 47Q203 54 208 55Q203 56 202 63Q201 56 196 55Q201 54 202 47" fill="#ffd498"/>
   </g>
   <g className={m.typing}>{[262,279,296].map((x,i)=><circle key={x} cx={x} cy="70" r="4" className={m.dot} style={{animationDelay:i*.14+"s"}} fill="#ffe4c9"/>)}</g>
  </>}
  <text x={[198,201,200,217,199,199][index]} y={[43,40,37,45,43,30][index]} fontSize="16" fill={index===1||index===3?"#322920":"#fff5e7"}>{title}</text>
  <g className={m.response}>
   {index!==2&&index!==3&&<g transform={index===5?"translate(24 7)":undefined}><circle cx="207" cy="62" r="10" fill={index===5?ink:active?amber:silver}/>
    <path d={active?"M202 62l4 4 6-8":"M203 62h8"} stroke={index===5?"white":"#221912"} strokeWidth="2.4"/></g>}
   <text x={[225,224,227,217,224,249][index]} y={second} fontWeight="700" fontSize="16" fill={index===0||index===4?light:index===1?"#184a98":"#34251c"}>{status}</text>
  </g>
 </g>
}
