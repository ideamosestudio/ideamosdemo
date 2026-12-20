"use client";
import {useState} from "react";
import {Icon} from "./Art";
import x from "./organic.module.css";


const previews=[
 ["Google","El bloqueo impide que Google lea el producto.","Google ya puede leer la ficha y evaluar si la muestra."],
 ["Búsqueda","El título no aclara qué vende el negocio.","El cliente sabe qué material ofrecés y que trabajás a medida."],
 ["Google Maps","Para saber si abre el sábado, hay que llamar.","Podés planear la visita sin llamar a la veterinaria."],
 ["Producto","Faltan las medidas y la disponibilidad.","La medida elegida está en stock y lista para enviar."],
 ["Directorio","El cliente no tiene cómo confirmar la relación.","El cliente puede consultar tu ficha en el sitio del fabricante."],
 ["Asistentes","La web no aclara si el precio incluye el embalaje.","La web confirma qué incluye el servicio y en qué zona."]
];
function Illustration({index,active}:{index:number;active:boolean}){
 const ink="url(#tone-"+index+")";
 const metal="url(#metal-"+index+")";
 return <svg className={x.scene} viewBox="0 0 300 74" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" stroke="#392b23">
  <defs>
   <linearGradient id={"tone-"+index} x2="35%" y2="100%">
    <stop stopColor={active?"#ffae52":"#bfb7af"}/><stop offset="1" stopColor={active?"#d84700":"#736c65"}/>
   </linearGradient>
   <linearGradient id={"metal-"+index} x2=".25" y2="1">
    <stop stopColor="#626773"/><stop offset=".45" stopColor="#303237"/><stop offset="1" stopColor="#141518"/>
   </linearGradient>
  </defs>
  {index===0&&<>
   <path d="M33 37H265" stroke="#f2d4b570" strokeDasharray="3 6"/>
   <path className={x.signal} strokeWidth="3" strokeDasharray="1" d={active?"M33 37H265":"M33 37H184"} stroke={active?"#ff9b40":"#bcb4ae"} pathLength="1"/>
   <g className={x.pulse} data-short={!active}><circle cx="47" cy="37" r="7" fill="#ff811f60" stroke="none"/><circle cx="47" cy="37" r="3" fill="white" stroke="none"/></g>
   {[25,126,227].map((cx,i)=><g key={cx} transform={`translate(${cx} 9)`}>
    <g className={x.pop} style={{animationDelay:i*.42+"s"}}>
     <rect x="3" y="4" width="47" height="54" rx="7" fill="#100e0e" stroke="#47291c"/>
     <rect width="47" height="54" rx="7" fill={metal} stroke="#c9b6a4" strokeWidth="1"/>
     <path d="M6 12h35" stroke="#ffffff50" strokeWidth="1"/>
     {[7,12,17].map(v=><circle key={v} cx={v} cy="6" r="1.5" fill="#ffab63" stroke="none"/>)}
     {i===0?<g stroke="#ffd2a2" strokeWidth="2.5"><circle cx="21" cy="30" r="9"/><path d="M28 37l8 8"/></g>:i===1?[0,1,2,3].map(j=><rect key={j} x={7+18*(j%2)} y={18+16*Math.floor(j/2)} width="15" height="13" rx="2" fill={j===2?ink:"#ffecd7"} stroke="none"/>):<>
      <rect x="7" y="17" width="33" height="16" rx="2" stroke="none" fill={ink}/>
      <path d="M8 40h29M8 46h18" stroke="#ffe9d8"/>
     </>}
    </g>
   </g>)}
   <g className={x.stamp}><circle cx="276" cy="56" r="13" fill={ink} stroke="white"/><path d={active?"M270 56l4 4 8-9":"M271 56h10"} stroke="white"/></g>
  </>}
  {index===1&&<>
   <rect x="25" y="5" width="245" height="64" rx="10" fill="#fffaf4" stroke="#ebdece"/>
   <circle cx="44" cy="21" r="8" fill={ink} stroke="none"/>
   <path d="M42 24l-3-4 5-4 5 4-3 4Z" stroke="#fff" strokeWidth="1.4"/>
   <path d="M62 21h61M41 51h155M41 60h113" stroke="#cfc6bd" strokeWidth="4"/>
   <path d={active?"M42 38H204":"M42 38H98"} pathLength="1" stroke="#2058a3" strokeWidth="6"/>
   <g className={x.cursor}><circle cx="217" cy="35" r="15" stroke="#ff8c36" opacity=".6"/><path d="m217 35 9 27 5-10 11-4z" fill={ink}/></g>
  </>}
  {index===2&&<>
   <path fill="#ccbba7" stroke="none" d="M6 55 40 12 286 7 258 74 6 66Z"/>
   <path fill="#ece6da" stroke="none" d="M6 60 40 6 286 2 258 68Z"/>
   <path fill="#c9d6b9" stroke="none" d="M175 8h40l-17 22h-39zM68 44h42l-7 16H50Z"/>
   <path d="M12 55 276 14M63 6 32 60M148 5 115 64M225 3 196 66M63 6l124 58M218 67l50-62" stroke="white" strokeWidth="7"/>
   <path d="M58 49 129 39 126 24 175 49" pathLength="1" stroke={active?"#f0630c":"#9b8f80"} strokeWidth="4" strokeDasharray={active?"1":".05 .05"}/>
   {[42,94,214].map((v,i)=><g key={v} transform={"translate("+v+" "+(i===2?37:13)+")"} stroke="none"><path fill={metal} d="M0 10h24v14H0z"/><path fill="#8a817a" d="M24 10l9-8v14l-9 8z"/><path fill="#fff6e9" d="M0 10 9 2h24l-9 8z"/></g>)}
   {active&&<g className={x.stamp}><ellipse cx="175" cy="50" rx="14" ry="4" fill="#a13a0033" stroke="none"/><path d="M175 49Q145 16 175 7Q205 16 175 49" fill={ink} stroke="white"/><circle cx="175" cy="21" r="5" fill="white" stroke="none"/></g>}
  </>}
  {index===3&&<>
   <rect x="34" y="2" width="232" height="70" rx="11" fill={metal} stroke="#988675"/>
   <rect x="44" y="8" width="106" height="58" rx="6" fill="#f6ede2" stroke="none"/>
   {[0,1,2].map(i=><g key={i} transform={"translate(0 "+(2-i)*10+")"}>
    <g className={x.pop} style={{animationDelay:i*.21+"s"}}><path d="M62 22 93 12 132 20 102 32Z" fill="#fffaf0" stroke="#b99e86"/>
    <path d="M62 22v9l40 10 30-12v-9l-30 12Z" fill={["#536571",ink,"#e6cfad"][i]} stroke="#967f6a"/><path d="M67 28l35 9 25-10" stroke="#fff9" strokeDasharray="2 2" strokeWidth=".8"/></g>
   </g>)}
   <path d="M174 19h65m-65 11h40" stroke="#ebddca" strokeWidth="5"/>
   {active&&[180,204,228].map((cx,i)=><circle className={x.pop} style={{animationDelay:(.55+i*.15)+"s"}} key={cx} cx={cx} cy="52" r="8" fill={["#ead9bf","#475760",ink][i]} stroke="#ffead0" strokeWidth="1"/>)}
  </>}
  {index===4&&<g stroke="#ffe7ca">
   <path d="M75 37H225" stroke={active?"#ffb461":"#a9a099"} strokeWidth="3" strokeDasharray={active?"1":".03 .045"} pathLength="1" className={x.signal}/>
   <g transform="translate(34 14)">
    <rect width="53" height="46" rx="7" fill="#fff9ef"/>
    <path d="M0 13h53M9 7h2m4 0h2m-8 15h32M9 29h21M9 36h14" stroke="#735440" strokeWidth="2.6"/>
   </g>
   <path d="M211 27 239 10 267 27ZM212 61H266M217 55h44m-38-23v18m11-18v18m11-18v18m11-18v18" strokeWidth="4"/>
   <g className={x.stamp}><path d="M150 6 176 16Q176 53 150 68Q124 53 124 16Z" fill={ink} strokeWidth="1.5"/>
   <path d="M150 12 170 20Q169 46 150 60Q131 46 130 20Z" stroke="#fff7" strokeWidth="1"/>
   <path pathLength="1" d={active?"M138 35l8 8 16-17":"M140 35h20"} stroke="white" strokeWidth="4"/></g>
  </g>}
  {index===5&&<>
   <g className={x.pop}>
    <path d="M18 5h110q9 0 9 9v19q0 9-9 9H36L20 52V42q-9 0-9-9V14q0-9 7-9Z" fill={metal} stroke="#ab9e92" strokeWidth="1"/>
    <circle cx="31" cy="23" r="12" fill="#ffefdd" stroke="none"/>
    <path d="M27 20c0-6 10-5 8 0-1 3-4 2-4 6m0 4v.1"/>
    <path d="M53 18h68M53 28h46" pathLength="1" stroke="white" strokeWidth="4"/>
   </g>
   <g className={x.replyBubble}>
    <path d="M175 22h103q10 0 10 10v20q0 9-9 9v10l-14-10h-90q-10 0-10-10V32q0-10 10-10Z" fill={ink} stroke="#fff3cb" strokeWidth="1"/>
    <path d="M179 37l10-5 10 5-10 5zM179 37v11l10 5 10-5V37M189 42v11" stroke="white" strokeWidth="1.6"/>
    <path d={active?"M210 37h62m-62 10h44":"M210 42h5m6 0h5m6 0h5"} pathLength="1" stroke="white" strokeWidth="4"/>
   </g>
  </>}
 </svg>
}

export function Preview({index,before,after}:{index:number;before:string;after:string}){
 const [improved,set]=useState(true);
 const [label,old,next]=previews[index];
 return <div className={x.preview} data-illuminate="">
  <div className={x.stage} data-active={improved}>
   <div className={x.compareBar}>
    <small>Ejemplo · {label}</small>
    <div className={x.toggle} role="group" aria-label={"Comparar ejemplo de "+label}>
     {["Antes","Después"].map((title,i)=><button key={title} aria-pressed={improved===!!i} onClick={()=>set(!!i)}>{title}</button>)}
    </div>
   </div>
   <Illustration key={String(improved)} index={index} active={improved}/>
  </div>
  <div className={x.sample} role="status" aria-atomic="true">
   <strong>{improved?after:before}</strong>
   <span>{improved?next:old}</span>
  </div>
 </div>
}

export function AssistantExample(){
 const [full,set]=useState(false);
 const response=full?"Sí, instalan en Belgrano. Incluyen los soportes y hasta 3 metros de cañería. Si necesitás más, se cotiza aparte.":"El sitio ofrece instalación, pero no aclara si llega a Belgrano ni qué materiales cubre el precio.";
 return <div className={x.answer}>
  <Icon name="ia"/><span className={x.kicker}>Ejemplo ilustrativo</span>
  <h3>¿Instalan aires en Belgrano? ¿Qué incluye el precio?</h3>
  <div className={x.switches} role="group" aria-label="Información disponible en la web">
   <button aria-pressed={!full} onClick={()=>set(false)}>Web genérica</button>
   <button aria-pressed={full} onClick={()=>set(true)}>Web detallada</button>
  </div>
  <div aria-live="polite" key={String(full)} className={x.exchange}>
   <small>Información de la web</small>
   <p>{full?"Instalación en Belgrano con soportes y hasta 3 metros de cañería. El metro adicional se cotiza aparte.":"Instalamos equipos de aire acondicionado. Consultanos por nuestros servicios."}</p>
   <small>Así podría responder la IA</small>
   <p className={x.reply}><i className={x.typing} aria-hidden="true"><i/><i/><i/></i><span className={x.reader}>{response}</span>{response.split(" ").map((word,i)=><span aria-hidden="true" key={i} className={full&&["Belgrano.","soportes","3","metros","cañería."].includes(word)?x.fact:undefined} style={{animationDelay:550+i*48+"ms"}}>{word} </span>)}</p>
  </div>
 </div>
}
