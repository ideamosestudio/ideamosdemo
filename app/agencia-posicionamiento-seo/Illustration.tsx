import {Inset} from "./Inset";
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
  <metadata>Ideamos · https://ideamos.com.ar/</metadata>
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
   <pattern id={id+"cloth"} width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0h3M0 0v3" stroke="#543312" strokeOpacity=".22" strokeWidth=".7"/></pattern>
   <linearGradient id={id+"glass"} x2="0" y2="1"><stop stopColor="#493559"/><stop offset=".6" stopColor="#ff9651"/><stop offset="1" stopColor="#ffedbe"/></linearGradient>
   <g id={id+"tree"}><path d="M0 0v-12" stroke="#58432c" strokeWidth="2"/><ellipse cy="-13" rx="6" ry="8" fill="#5d643f"/><ellipse cx="-2" cy="-16" rx="4" ry="5" fill="#b5b76b"/></g>
   <g id={id+"building"}>
    <path d="M0 0v-14h22V0Z" fill={dark}/><path d="M22 0l7-6v-14l-7 6Z" fill="#8d705a"/>
    <path d="M0-14l7-6h22l-7 6Z" fill={paper}/>
    <path d="M4-10h3v5H4zm6 0h3v5h-3zm6 0h3v5h-3z" fill="#ffbf69"/>
   </g>
  </defs>
  <ellipse cx="91" cy="91" rx="91" ry="8" fill={paint("shadow")}/>
  <path d="M125 50H196" stroke="#ffddbb66" strokeDasharray="2 5"/>
  <path className={m.wire} d="M125 50H196" pathLength="1" stroke={light} strokeWidth="2"/>
  {index===0&&<>
   <g stroke="#cb813f" opacity=".75" className={m.circuit}>
    {[0,1,2].map(n=><path key={n} d={"M46 "+(21+n*23)+"h-27l-10 9v12l14 7H58"} />)}
   </g>
   {[0,1,2].map(i=><g key={i} transform={"translate(20 "+(9+23*i)+")"}>
    <g className={m.stack} style={{animationDelay:(2-i)*.14+"s"}}>
     <path d="M0 10 25 0H113L89 10Z" fill={steel}/>
     <path d="M89 10 113 0V21L89 31Z" fill="#19191b" stroke="#877466"/>
     <rect y="10" width="89" height="21" rx="4" fill={dark} stroke={steel}/>
     {Array.from({length:11},(_,n)=><path key={n} d={"M"+(9+n*4)+" 16v9"} stroke="#0e0e10" strokeWidth="2"/>)}
     <circle cx="78" cy="20" r="3" fill={light} className={m.led}/><circle cx="67" cy="20" r="2" fill="#ffefc3"/>
    </g>
   </g>)}
   <g className={m.laser}><path d="M18 21h96" stroke="#ff9630" strokeWidth="6" opacity=".32"/><path d="M18 21h96" stroke="#ffebc7" strokeWidth="1.7"/></g>
   {[0,1,2].map(i=><g key={i} transform={"translate(116 "+(22+i*23)+")"}>
    <path d="M0 0l11-5m-11 9 11-5m-11 9 11-5" stroke="#97928b"/></g>)}
   <g className={m.lock}><path d="M108 64V43a14 14 0 1 1 28 0V56" stroke={steel} strokeWidth="7" className={active?m.unlock:undefined}/>
    <rect x="100" y="53" width="44" height="34" rx="7" fill={active?orange:steel} stroke="#fff2cd"/>
    <circle cx="122" cy="67" r="5" fill="#251d17"/><path d="M122 69v8" stroke="#251d17" strokeWidth="4"/>
   </g>
  </>}
  {index===1&&<>
   <rect x="30" y="11" width="104" height="72" rx="2" fill={dark} stroke={steel} strokeWidth="5"/>
   {[36,85].map(v=><g key={v}>
    <rect x={v} y="17" width="43" height="60" fill={paint("glass")}  stroke={steel} strokeWidth="3"/>
    {v===36&&<circle cx="65" cy="35" r="7" fill="#fff5d4" className={m.sun}/>}
    {[0,1,2,3].map(j=><g key={j} transform={"translate("+(v+2+j*10)+" 74)"}>
     <rect width="9" height={16+j*4} y={-16-j*4} fill={j%2?"#4d414c":"#344353"}/>
     <path d={"M2 "+(-12-j*4)+"h1m2 0h1m-4 4h1m2 0h1"} stroke="#ffdb8a" strokeWidth="1.8"/>
    </g>)}
    <path d={"M"+v+" 57l32-40h11v9l-42 53Z"} fill="#fff" opacity=".21"/>
    <path d={"M"+v+" 58l14-9 8 4 21-11v35h-43Z"} fill="#222327" opacity=".54"/>
    <path d={"M"+(v+5)+" 42v10"} stroke={orange} strokeWidth="4"/>
   </g>)}
   <path d="M35 43h44m6 0h44" stroke={steel} strokeWidth="3"/>
   <g className={m.blind}>{Array.from({length:8},(_,i)=><rect x="35" key={i} y={15+i*6} width="94" height="6" fill={steel}/>)}</g>
   <path d="M21 84H143L151 90H14Z" fill={steel}/>
   {active&&<g stroke="#ffae5a" strokeWidth="2" className={m.measure}><path d="M22 5v74M17 5h10M17 79h10M145 5v74M140 5h10M140 79h10"/><path d="M32 4h102" strokeDasharray="4 4"/></g>}
   <g className={m.tape}><rect x="111" y="59" width="39" height="32" rx="10" fill={orange} stroke="#ffe1bf"/><circle cx="131" cy="75" r="11" fill={dark} stroke={steel}/><path d="M126 75h10" stroke="white" strokeWidth="2"/></g>
   {active&&<g className={m.extend}><path d="M30 84h82" stroke="#ffc55a" strokeWidth="10"/>{Array.from({length:14},(_,n)=><path key={n} d={"M"+(31+n*6)+" 79v"+(n%2?3:6)} stroke="#2b1f1a"/>)}</g>}
  </>}
  {index===2&&<>
   <path d="M3 82 37 26 172 33 138 96Z" fill="#94806a"/>
   <path d="M3 78 37 22 172 29 138 92Z" fill={paper}/>
   <path d="M15 72 155 54M66 26 34 80M127 29 97 86M51 30 126 88" stroke="#fffaf4" strokeWidth="7"/>
   <path d="M32 37 85 40 64 54 23 59Z" fill="#b1bf7c"/>
   <path d="M66 77 93 69 112 86 72 84Z" fill="#a2b375"/>
   <use href={"#"+id+"building"} x="36" y="35"/><use href={"#"+id+"building"} x="132" y="47"/>
   <use href={"#"+id+"tree"} x="29" y="51"/><use href={"#"+id+"tree"} x="78" y="40"/><use href={"#"+id+"tree"} x="139" y="74"/>
   <g className={m.radar}><ellipse cx="116" cy="60" rx="19" ry="8" fill="#ff790944" stroke="#e26b15"/></g>
   <path className={m.route} d={active?"M25 72 48 69 60 49 79 65 116 60":"M25 72 48 69 60 49"} pathLength="1" stroke={active?"#e15600":"#796854"} strokeWidth="4"/>
   <circle cx="25" cy="72" r="6" fill={dark} stroke="white" strokeWidth="2"/>
   <g className={active?m.travel:m.halt}><circle r="5" fill="#ff690b" stroke="#fff8eb" strokeWidth="2"/></g>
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
     <path d="M3 17 49 0 127 14V29L80 46 3 32Z" fill={paint("cloth")}/>
     <path d="M6 19 78 32 125 16M8 30 78 43 126 27" stroke="white" strokeWidth=".8" opacity=".68"/>
     <path d="M116 21q7-3 8 0t-8 5l-30 10" stroke="#66412b" opacity=".55"/>
     <path d="M6 25 80 38 126 22" stroke="#41281c" opacity=".55" strokeDasharray="2 3"/>
     <path d="M79 31q-6 6 0 14" stroke="#fff8e9"/>
    </g>
   </g>)}
   <g className={m.tag}><path d="M99 59l20-9 4 11-20 9Z" fill="#fff4da" stroke="#826449"/><path d="M104 61l11-5m-10 8 8-4" stroke="#715340"/></g>
   <g className={m.band}><path d="M110 15 63 33v56l-19-4V30L91 12Z" fill={dark} stroke={steel}/><path d="M48 52l6 7 5-6M48 60l6 7 5-6" stroke="#ffc27a" strokeWidth="2"/></g>
  </>}
  {index===4&&<>
   <g className={m.page}>
    <rect x="26" y="5" width="101" height="86" rx="7" fill={dark} stroke={steel} strokeWidth="2"/>
    <rect x="34" y="12" width="85" height="71" rx="3" fill={paper}/>
    <path d="M40 18h73v59H40Z" stroke="#bd894d" strokeDasharray="1 2"/>
    <path d="M48 5v12M105 5v12" stroke={steel} strokeWidth="6"/>
    <path d="M92 24l8-4 8 4v6H92Z" fill={dark}/><path d="M96 24v6m4-6v6m4-6v6" stroke="#ffd499"/>
    <path d="M44 25h39" stroke="#5f4332" strokeWidth="5"/>
    {[39,51,63,75].map(y=><path key={y} d={"M45 "+y+"h5m6 0h48"} stroke="#886f5e" strokeWidth="3"/>)}
    {active&&<rect className={m.extend} x="39" y="45" width="74" height="12" rx="3" fill="#ff801c99"/>}
   </g>
   <g className={m.seal}>
    <path d="M111 63 98 92l15-6 8 10 8-24 11 20 4-12 13 3-14-29Z" fill={active?orange:dark}/>
    {Array.from({length:24},(_,j)=><path key={j} transform={"rotate("+j*15+" 127 51)"} d="M123 26l4-6 4 6" fill={active?orange:steel}/>)}
    <circle cx="127" cy="51" r="27" fill={active?orange:steel} stroke="#ffdeb0"/>
    <circle cx="127" cy="51" r="21" fill={dark} stroke="#fff2d9" strokeDasharray="1 3"/>
    <path d={active?"M116 51l8 8 14-17":"M118 51h18"} stroke={light} strokeWidth="5"/>
   </g>
  </>}
  {index===5&&<>
   <g opacity=".7" className={m.city}>
    {[0,1,2,3,4].map(i=><g key={i} transform={"translate("+(13+29*i)+" 72)"}>
     <rect width="26" y={-45-i%3*8} height={45+i%3*8} fill={dark}/>
     <path d={"M5 "+(-39-i%3*8)+"h16m-16 7h16m-16 7h16m-16 7h16"} stroke="#e29552" strokeDasharray="3 4" strokeWidth="3"/>
    </g>)}
   </g>
   <path d="M7 94h159" stroke="#e8aa78" strokeDasharray="12 5"/>
   <path d="M5 49h41M21 60h33M9 70h27" stroke="#fcae62" strokeWidth="2" className={m.speed}/>
   <g className={m.truck}>
    <path d="M106 39h27l20 23v19H43V65h63Z" fill={orange} stroke="#ffd4aa"/>
    <path d="M115 44h15l14 17h-29Z" fill={dark} stroke="#fff2dc"/>
    <rect x="36" y="28" width="73" height="47" rx="4" fill={dark} stroke={steel}/>
    {[61,132].map(v=><g key={v}><circle cx={v} cy="81" r="12" fill="#161414" stroke="#776858"/><circle cx={v} cy="81" r="6" fill={steel}/></g>)}
    <path d="M116 66h7m21-5 5-5m0-3v7M32 77h18m95 0h12" stroke={steel} strokeWidth="3"/>
    <path d="M119 47h9l-9 10m9 0 4-5" fill="#b9d6eb" opacity=".6"/>
    <path d="M36 69h-3v-7" stroke="#ff5537" strokeWidth="3"/>
    {[61,132].map(x=><g key={x} transform={"translate("+x+" 81)"}><g className={m.wheel}>
     <path d="M-5 0H5M0-5V5" stroke="#38302c" strokeWidth="1.8"/><circle r="2" fill={orange}/>
    </g></g>)}
    <path d="M145 69h9" stroke="white" strokeWidth="3"/>
    {[0,1,2].map(i=><g key={i} transform={i===0?"translate(44 49)":i===1?"translate(74 49)":"translate(59 27)"}>
     <g className={m.pack} style={{animationDelay:(i*.2+.5)+"s"}}><rect width="27" height="21" rx="2" fill={active?orange:steel} stroke="#352318"/><path d="M2 15h8m-8 3h5m12-5v5m3-5v5" stroke="#774224"/><path d="M11 1h5v9l-2-2-3 2Z" fill="#fff2ce"/></g>
    </g>)}
   </g>
  </>}
  <Inset index={index} id={id} active={active} title={title} status={active?after:before}/>
 </svg>
}
