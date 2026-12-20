"use client";
import {useState} from "react";
import {Icon} from "./Art";
import x from "./organic.module.css";

export function Ride({step}:{step:number}){
 const points=[[32,174],[89,182],[146,180],[200,160]];
 const [left,top]=points[step];
 return <svg className={x.ride} viewBox="0 0 400 200" aria-hidden="true">
  <ellipse cx="200" cy="127" rx="43" ry="33" className={x.glow} opacity={step*.27}/>
  <path d="M32 174 Q59 181 89 182 T146 180 Q181 177 200 160" pathLength="3" strokeDasharray={step+" 4"} stroke="#ee6509" fill="none" strokeWidth="2.5"/>
  <g className={x.rider} style={{transform:"translate("+left+"px,"+top+"px)"}}>
   <ellipse rx="26" ry="2.3" fill="#301706" opacity=".24"/>
   <g transform="translate(0 -10)" fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[-15,15].map(cx=><g key={cx} transform={"translate("+cx+" 0)"}><circle r="10" fill="#ffffff99" stroke="#292526" strokeWidth="2.3"/><g className={x.spokes} style={{transform:"rotate("+step*315+"deg)"}} stroke="#494542" strokeWidth=".6"><path d="M-9 0H9M0-9V9M-6-6 6 6M6-6-6 6"/></g></g>)}
    <path d="M-15 0 -5-14 0 0Z M-5-14H10L0 0M15 0 9-18" stroke="#fb5b05" strokeWidth="2.7"/>
    <path d="M-9-15H-3M8-18H14L13-15M0 0l4 5h2" stroke="#201e20" strokeWidth="2"/>
    <circle r="2.5" fill="#292422"/>
    <path d="M-6-16 -10-8 -3 0" stroke="#464349" strokeWidth="4"/>
    <path d="M-6-16 2-28" stroke="#e75804" strokeWidth="8"/>
    <path d="M3-27 7-20 12-18" stroke="#232427" strokeWidth="3"/>
    <circle cx="6" cy="-33" r="4.3" fill="#48281c"/>
    <path d="M1-33Q4-42 12-34Z" fill="#ff791d" stroke="#fff" strokeWidth=".8"/>
    <path d="M-6-15 4-10 2 2" stroke="#18191a" strokeWidth="4"/>
   </g>
  </g>
  {step===3&&<g className={x.complete} transform="translate(200 65)">
   <circle r="14" fill="#fa7015" stroke="white" strokeWidth="2"/>
   <path d="m-6 0 4 4 8-9" stroke="white" strokeWidth="3" fill="none"/>
   {Array.from({length:10},(_,i)=><path key={i} d="M0-20V-27" transform={"rotate("+36*i+")"} stroke="#e36004" strokeWidth="2.2" strokeLinecap="round"/>)}
  </g>}
 </svg>
}

const previews=[
 ["Acceso de Google","Inicio","Catálogo","Ficha del producto"],
 ["Resultado de búsqueda","aberturas a medida","Catálogo general","Materiales, medidas y cotización"],
 ["Perfil de Empresa","Flores, Buenos Aires","Horario sin informar","Abierto el sábado"],
 ["Ficha de producto","Categoría","Medida sin especificar","160 × 200 cm"],
 ["Directorio de la marca","Distribuidor","Sin referencia","Ficha oficial enlazada"],
 ["Información para asistentes","¿Incluyen embalaje?","Sin especificar","Sí, dentro de CABA"]
];
function Illustration({index,active}:{index:number;active:boolean}){
 const ink="url(#tone-"+index+")";
 return <svg className={x.scene} viewBox="0 0 300 74" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="#392b23">
  <defs>
   <linearGradient id={"tone-"+index} x2="35%" y2="100%">
    <stop stopColor={active?"#ffae52":"#bfb7af"}/><stop offset="1" stopColor={active?"#d84700":"#736c65"}/>
   </linearGradient>
  </defs>
  {index===0&&<>
   <path d="M54 38H245" stroke="#ddd5ca" strokeDasharray="4 6"/>
   <path className={x.signal} strokeWidth="4" strokeDasharray="1" d={active?"M54 38H245":"M54 38H150"} stroke={ink} pathLength="1"/>
   {[54,150,245].map(cx=><g key={cx}><rect x={cx-18} y="18" width="36" height="40" rx="6" fill="white"/><rect x={cx-17} y="19" width="34" height="9" rx="4" stroke="none" fill={ink}/><path d={`M${cx-10} 36h20m-20 7h12m-12 7h7`}/></g>)}
   <circle cx="261" cy="54" r="12" fill={ink} stroke="white"/><path d={active?"M255 54l4 4 8-9":"M256 54h10"} stroke="white"/>
  </>}
  {index===1&&<>
   <rect x="27" y="6" width="246" height="62" rx="8" fill="white" stroke="#ebdece"/>
   <circle cx="47" cy="21" r="6" fill={ink} stroke="none"/>
   <path d="M62 21h61M42 50h155M42 59h117" stroke="#cfc6bd" strokeWidth="5"/>
   <path d={active?"M42 37H206":"M42 37H98"} pathLength="1" stroke="#2058a3" strokeWidth="7"/>
   {active&&<path d="m220 34 8 28 5-10 11-4z" fill={ink}/>}
  </>}
  {index===2&&<>
   <path fill="#ccbba7" stroke="none" d="M6 55 40 12 286 7 258 74 6 66Z"/>
   <path fill="#ece6da" stroke="none" d="M6 60 40 6 286 2 258 68Z"/>
   <path fill="#c9d6b9" stroke="none" d="M175 8h40l-17 22h-39zM68 44h42l-7 16H50Z"/>
   <path d="M12 55 276 14M63 6 32 60M148 5 115 64M225 3 196 66M63 6l124 58M218 67l50-62" stroke="white" strokeWidth="7"/>
   <path d="M58 49 129 39 126 24 175 49" pathLength="1" stroke={ink} strokeWidth="4" strokeDasharray={active?"1":".05 .05"}/>
   {[42,94,214].map((v,i)=><g key={v} transform={"translate("+v+" "+(i===2?37:13)+")"} stroke="none"><path fill="#948571" d="M0 10h24v14H0z"/><path fill="#bdae96" d="M24 10l9-8v14l-9 8z"/><path fill="#fff6e9" d="M0 10 9 2h24l-9 8z"/></g>)}
   {active&&<g><ellipse cx="175" cy="50" rx="14" ry="4" fill="#a13a0033" stroke="none"/><path d="M175 49Q145 16 175 7Q205 16 175 49" fill={ink} stroke="white"/><circle cx="175" cy="21" r="5" fill="white" stroke="none"/></g>}
  </>}
  {index===3&&<>
   <rect x="34" y="2" width="232" height="70" rx="11" fill="white" stroke="#e3d7c9"/>
   <rect x="44" y="8" width="106" height="58" rx="6" fill="#f6ede2" stroke="none"/>
   {[0,1,2].map(i=><g key={i} transform={"translate(0 "+(2-i)*10+")"}>
    <path d="M62 22 93 12 132 20 102 32Z" fill="#fffaf0" stroke="#b99e86"/>
    <path d="M62 22v9l40 10 30-12v-9l-30 12Z" fill={["#536571",ink,"#e6cfad"][i]} stroke="#967f6a"/>
   </g>)}
   <path d="M174 19h65m-65 11h40" stroke="#86786d" strokeWidth="5"/>
   {active&&[180,204,228].map((cx,i)=><circle key={cx} cx={cx} cy="52" r="8" fill={["#ead9bf","#475760",ink][i]} stroke="none"/>)}
  </>}
  {index===4&&<>
   {[45,93,207,255].map((cx,i)=><g key={cx}><path d={`M150 37L${cx} ${i%2?55:18}`} className={x.signal} pathLength="1" stroke={active?ink:"#ddd6cf"} strokeDasharray={active?"1":".06 .06"}/><circle cx={cx} cy={i%2?55:18} r="12" fill={active?"#ffdab8":"#eee"} stroke={active?ink:"#ddd"}/><path d={`M${cx-5} ${i%2?53:16}h10m-10 4h6`} stroke="#786657"/></g>)}
   <circle cx="150" cy="37" r="21" fill="#27221f"/><path d={active?"M139 37l8 8 14-17":"M143 37h14"} stroke="white" strokeWidth="3"/>
  </>}
  {index===5&&<>
   <path d="M43 7h98q9 0 9 9v14q0 9-9 9H60L44 49V39q-9 0-9-9V16q0-9 8-9Z" fill="#292624"/><path d="M51 18h80M51 28h53" stroke="white" strokeWidth="5"/>
   <path d="M174 26h83q10 0 10 10v12q0 9-8 9v10l-14-10h-71q-10 0-10-10V36q0-10 10-10Z" stroke="none" fill={ink}/>
   <path d={active?"M178 39h75m-75 9h44":"M178 42h5m6 0h5m6 0h5"} pathLength="1" stroke="white" strokeWidth="4"/>
  </>}
 </svg>
}

export function Preview({index,before,after}:{index:number;before:string;after:string}){
 const [improved,set]=useState(true);
 const [label,note,old,next]=previews[index];
 return <div className={x.preview}>
  <div className={x.switches} role="group" aria-label={"Comparar ejemplo de "+label}>
   {["Antes","Después"].map((title,i)=><button key={title} aria-pressed={improved===!!i} onClick={()=>set(!!i)}>{title}</button>)}
  </div>
  <div className={x.sample} aria-live="polite" key={String(improved)}>
   <small>{label} · Ejemplo</small>
   <Illustration index={index} active={improved}/>
   {index===0?<div className={x.network}>{[note,old,next].map((v,i)=><span key={v} data-off={i===2&&!improved}>{v}</span>)}</div>:
    <div className={x.sampleLine}>
     <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d={["","M10 3a7 7 0 1 0 .1 14A7 7 0 0 0 10 3m5 12 6 6","M12 22S4 13 4 9a8 8 0 1 1 16 0q0 5-8 13ZM9 9a3 3 0 1 1 6 0 3 3 0 1 1-6 0","M3 7h18v14H3ZM8 9V6a4 4 0 1 1 8 0v3","M12 2 3 6q0 12 9 16 9-4 9-16ZM8 11l3 3 5-6","M3 4h18v13H9l-6 4ZM7 9h10M7 12h6"][index]}/>
     </svg>{note}</div>}
   <strong data-search={index===1}>{improved?after:before}</strong>
   {index!==0&&<span>{improved?next:old}</span>}
  </div>
 </div>
}

export function AssistantExample(){
 const [full,set]=useState(false);
 const response=full?"Sí, instalan en Belgrano. Incluyen los soportes y hasta 3 metros de cañería. Si necesitás más, se cotiza aparte.":"El sitio ofrece instalación, pero no aclara si llega a Belgrano ni qué materiales cubre el precio.";
 return <div className={x.answer}>
  <Icon name="ia"/><span className={x.kicker}>Ejemplo ilustrativo</span>
  <h3>“¿Instalan aires en Belgrano? ¿Qué incluye el precio?”</h3>
  <div className={x.switches} role="group" aria-label="Información disponible en la web">
   <button aria-pressed={!full} onClick={()=>set(false)}>Web genérica</button>
   <button aria-pressed={full} onClick={()=>set(true)}>Web detallada</button>
  </div>
  <div aria-live="polite" key={String(full)} className={x.exchange}>
   <small>Lo que dice la web</small>
   <p>{full?"Instalación en Belgrano con soportes y hasta 3 metros de cañería. El metro adicional se cotiza aparte.":"Instalamos equipos de aire acondicionado. Consultanos por nuestros servicios."}</p>
   <small>Una posible respuesta de IA</small>
   <p className={x.reply}><i className={x.typing} aria-hidden="true"><i/><i/><i/></i><span className={x.reader}>{response}</span>{response.split(" ").map((word,i)=><span aria-hidden="true" key={i} className={full&&["Belgrano.","soportes","3","metros","cañería."].includes(word)?x.fact:undefined} style={{animationDelay:550+i*48+"ms"}}>{word} </span>)}</p>
  </div>
 </div>
}
