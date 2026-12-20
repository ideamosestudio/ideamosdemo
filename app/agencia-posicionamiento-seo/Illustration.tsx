import x from "./organic.module.css";
import m from "./motion.module.css";

const captions=[
 ["Ficha de producto","Acceso bloqueado","Acceso permitido"],
 ["Ventanas","Sin especificar","Aluminio a medida"],
 ["Veterinaria · Flores","¿Abre el sábado?","Sábados de 9 a 13"],
 ["Sábanas de algodón","¿Hay de mi medida?","160 × 200 · En stock"],
 ["Distribuidor","Sin referencia","En el directorio"],
 ["¿Incluye embalaje?","Faltan datos","Sí, en CABA"]
];

export function Illustration({index,active}:{index:number;active:boolean}){
 const id="mini"+index;
 const paint=(name:string)=>"url(#"+id+name+")";
 const orange=paint("amber"),dark=paint("ink"),steel=paint("steel"),paper=paint("paper");
 const light=active?"#ff943c":"#bfb7ae";
 const [title,before,after]=captions[index];
 return <svg className={x.scene} viewBox="0 0 400 100" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
  <defs>
   {Object.entries({
    amber:["#fff0bc","#ffad4a","#f16a0a","#a33804"],
    ink:["#646772","#333337","#252223","#100e0e"],
    steel:["#ffead2","#827c77","#efddca","#514944"],
    paper:["#fffaf0","#f8e0c7","#cba782"]
   }).map(([name,colors])=><linearGradient key={name} id={id+name} x2=".16" y2="1">
    {colors.map((c,i)=><stop key={c} offset={i/(colors.length-1)} stopColor={c}/>)}
   </linearGradient>)}
   <radialGradient id={id+"shadow"}><stop stopOpacity=".84"/><stop offset="1" stopOpacity="0"/></radialGradient>
  </defs>
  <ellipse cx="91" cy="91" rx="91" ry="8" fill={paint("shadow")}/>
  <path d="M125 50H196" stroke="#ffddbb66" strokeDasharray="2 5"/>
  <path className={m.wire} d="M125 50H196" pathLength="1" stroke={light} strokeWidth="2"/>
  {index===0&&<>
   {[0,1,2].map(i=><g key={i} transform={"translate(20 "+(9+23*i)+")"}>
    <g className={m.stack} style={{animationDelay:(2-i)*.14+"s"}}>
     <path d="M0 10 25 0H113L89 10Z" fill={steel}/>
     <path d="M89 10 113 0V21L89 31Z" fill="#19191b" stroke="#877466"/>
     <rect y="10" width="89" height="21" rx="4" fill={dark} stroke={steel}/>
     {Array.from({length:11},(_,n)=><path key={n} d={"M"+(9+n*4)+" 16v9"} stroke="#0e0e10" strokeWidth="2"/>)}
     <circle cx="78" cy="20" r="3" fill={light} className={m.led}/><circle cx="67" cy="20" r="2" fill="#ffefc3"/>
    </g>
   </g>)}
   <g className={m.lock}><path d="M108 64V43a14 14 0 1 1 28 0V56" stroke={steel} strokeWidth="7" className={active?m.unlock:undefined}/>
    <rect x="100" y="53" width="44" height="34" rx="7" fill={active?orange:steel} stroke="#fff2cd"/>
    <circle cx="122" cy="67" r="5" fill="#251d17"/><path d="M122 69v8" stroke="#251d17" strokeWidth="4"/>
   </g>
  </>}
  {index===1&&<>
   <rect x="30" y="11" width="104" height="72" rx="2" fill={dark} stroke={steel} strokeWidth="5"/>
   {[36,85].map(v=><g key={v}>
    <rect x={v} y="17" width="43" height="60" fill="#59626a" stroke={steel} strokeWidth="3"/>
    <path d={"M"+v+" 57l32-40h11v9l-42 53Z"} fill="#fff" opacity=".21"/>
    <path d={"M"+v+" 58l14-9 8 4 21-11v35h-43Z"} fill="#222327" opacity=".54"/>
    <path d={"M"+(v+5)+" 42v10"} stroke={orange} strokeWidth="4"/>
   </g>)}
   <path d="M21 84H143L151 90H14Z" fill={steel}/>
   {active&&<g stroke="#ffae5a" strokeWidth="2" className={m.measure}><path d="M22 5v74M17 5h10M17 79h10M145 5v74M140 5h10M140 79h10"/><path d="M32 4h102" strokeDasharray="4 4"/></g>}
   <g className={m.tape}><rect x="111" y="59" width="39" height="32" rx="10" fill={orange} stroke="#ffe1bf"/><circle cx="131" cy="75" r="11" fill={dark} stroke={steel}/><path d="M126 75h10" stroke="white" strokeWidth="2"/></g>
   {active&&<g className={m.extend}><path d="M30 84h82" stroke="#ffc55a" strokeWidth="10"/>{Array.from({length:14},(_,n)=><path key={n} d={"M"+(31+n*6)+" 79v"+(n%2?3:6)} stroke="#2b1f1a"/>)}</g>}
  </>}
  {index===2&&<>
   <path d="M3 82 37 26 172 33 138 96Z" fill="#94806a"/>
   <path d="M3 78 37 22 172 29 138 92Z" fill={paper}/>
   <path d="M15 72 155 54M66 26 34 80M127 29 97 86M51 30 126 88" stroke="#fffaf4" strokeWidth="7"/>
   <path className={m.route} d={active?"M25 72 48 69 60 49 79 65 116 60":"M25 72 48 69 60 49"} pathLength="1" stroke={active?"#e15600":"#796854"} strokeWidth="4"/>
   <circle cx="25" cy="72" r="6" fill={dark} stroke="white" strokeWidth="2"/>
   <g className={m.pin}><path d="M116 62C105 50 93 38 93 26a23 23 0 1 1 46 0c0 12-12 24-23 36Z" fill={active?orange:dark} stroke="#ffe1b7" strokeWidth="1.5"/>
    <path d="M108 33Q116 15 124 33Q125 39 116 36Q107 39 108 33" fill="white"/>
    {[105,112,120,127].map((cx,j)=><ellipse key={cx} cx={cx} cy={j===0||j===3?24:18} rx="3" ry="4" fill="white"/>)}
   </g>
  </>}
  {index===3&&<>
   {["#7e8792",orange,paper].map((color,i)=><g key={color} transform={"translate(20 "+(47-i*19)+")"}>
    <g className={m.fold} style={{animationDelay:i*.23+"s"}}>
     <path d="M3 17 49 0Q52-1 60 1L127 14 80 32Z" fill={i===1?"#ffa569":"#fff0d9"}/>
     <path d="M3 17L80 30 127 14Q137 22 127 29L80 46 3 32Q-4 26 3 17Z" fill={color} stroke="#efd0b6"/>
     <path d="M6 25 80 38 126 22" stroke="#41281c" opacity=".55" strokeDasharray="2 3"/>
     <path d="M79 31q-6 6 0 14" stroke="#fff8e9"/>
    </g>
   </g>)}
   <g className={m.band}><path d="M110 15 63 33v56l-19-4V30L91 12Z" fill={dark} stroke={steel}/><path d="M48 52l6 7 5-6M48 60l6 7 5-6" stroke="#ffc27a" strokeWidth="2"/></g>
  </>}
  {index===4&&<>
   <g className={m.page}>
    <rect x="26" y="5" width="101" height="86" rx="7" fill={dark} stroke={steel} strokeWidth="2"/>
    <rect x="34" y="12" width="85" height="71" rx="3" fill={paper}/>
    <path d="M44 25h39" stroke="#5f4332" strokeWidth="5"/>
    {[39,51,63,75].map(y=><path key={y} d={"M45 "+y+"h5m6 0h48"} stroke="#886f5e" strokeWidth="3"/>)}
    {active&&<rect className={m.extend} x="39" y="45" width="74" height="12" rx="3" fill="#ff801c99"/>}
   </g>
   <g className={m.seal}>
    <path d="M111 63 98 92l15-6 8 10 8-24 11 20 4-12 13 3-14-29Z" fill={active?orange:dark}/>
    <circle cx="127" cy="51" r="27" fill={active?orange:steel} stroke="#ffdeb0"/>
    <circle cx="127" cy="51" r="21" fill={dark} stroke="#fff2d9" strokeDasharray="1 3"/>
    <path d={active?"M116 51l8 8 14-17":"M118 51h18"} stroke={light} strokeWidth="5"/>
   </g>
  </>}
  {index===5&&<>
   <path d="M5 49h41M21 60h33M9 70h27" stroke="#fcae62" strokeWidth="2" className={m.speed}/>
   <g className={m.truck}>
    <path d="M106 39h27l20 23v19H43V65h63Z" fill={orange} stroke="#ffd4aa"/>
    <path d="M115 44h15l14 17h-29Z" fill={dark} stroke="#fff2dc"/>
    <rect x="36" y="28" width="73" height="47" rx="4" fill={dark} stroke={steel}/>
    {[61,132].map(v=><g key={v}><circle cx={v} cy="81" r="12" fill="#161414" stroke="#776858"/><circle cx={v} cy="81" r="6" fill={steel}/></g>)}
    <path d="M145 69h9" stroke="white" strokeWidth="3"/>
    {[0,1,2].map(i=><g key={i} transform={i===0?"translate(44 49)":i===1?"translate(74 49)":"translate(59 27)"}>
     <g className={m.pack} style={{animationDelay:(i*.2+.5)+"s"}}><rect width="27" height="21" rx="2" fill={active?orange:steel} stroke="#352318"/><path d="M11 1h5v9l-2-2-3 2Z" fill="#fff2ce"/></g>
    </g>)}
   </g>
  </>}
  <g className={m.message}>
   <rect x="184" y="15" width="212" height="70" rx="17" fill={dark} stroke={steel}/>
   <text x="200" y="42" fontSize="16" fill="#fff5e7">{title}</text>
   <g className={m.response}>
    <circle cx="209" cy="63" r="10" fill={active?orange:steel}/>
    <path d={active?"M204 63l4 4 6-8":"M205 63h8"} stroke="#221912" strokeWidth="2.4"/>
    <text x="226" y="69" fontWeight="700" fontSize="16" fill={active?"#ffbc79":"#ede6df"}>{active?after:before}</text>
   </g>
  </g>
 </svg>
}
