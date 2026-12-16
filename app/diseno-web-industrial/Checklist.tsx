"use client";
import {useState} from "react";
import {measure} from "./Journey";
import s from "./checklist.module.css";

const items=[
 ["Dominio","¿Quién figura como titular?","Pedí la constancia de registro a nombre de tu empresa y verificá quién recibe el aviso de renovación."],
 ["Accesos","¿Qué cuentas te entregan?","Hosting, panel de edición, Analytics y Search Console. Pedí usuarios propios y activá la verificación en dos pasos."],
 ["Independencia","¿Podés cambiar de proveedor?","Acordá cómo recibirías los archivos, la base de datos y las licencias que se pueden transferir."],
 ["Google","¿Qué pasa con las páginas que ya traen clientes?","Pedí un mapa de las URL actuales, sus redirecciones y una revisión de tráfico después de publicar."],
 ["Costos","¿Cuánto vas a pagar el segundo año?","Separá el desarrollo inicial de las renovaciones del dominio, el alojamiento, las licencias y el soporte."],
 ["Mantenimiento","¿Quién se ocupa si algo falla?","Dejá por escrito quién actualiza el sitio, prueba las copias de seguridad y responde ante incidentes."]
];

export default function Checklist(){
 const [checked,setChecked]=useState<number[]>([]);
 const missing=items.filter((_,i)=>!checked.includes(i));
 return <details className={s.list} id="antes-de-contratar" onToggle={e=>{if(e.currentTarget.open)measure("checklist_open",{})}}>
  <summary><span>¿Qué preguntar antes de contratar una web?</span><b>{checked.length} / 6</b></summary>
  <div className={s.body}>
   <progress aria-label="Puntos aclarados" value={checked.length} max="6"/>
   <p>Compará propuestas. Marcá lo que ya tenés por escrito.</p>
   <div className={s.grid}>{items.map(([title,question,tip],i)=><label key={title}>
    <input type="checkbox" checked={checked.includes(i)} onChange={e=>{
      const next=e.target.checked?[...checked,i]:checked.filter(v=>v!==i);
      setChecked(next);
      if(next.length===6)measure("checklist_complete",{});
    }}/>
    <span><b>{title}</b><strong>{question}</strong><span>{tip}</span></span>
   </label>)}</div>
   <div className={s.result}><span role="status">{missing.length?"Por aclarar · "+missing.map(([title])=>title).join(", "):"Ya revisaste los seis puntos."}</span>
   <a download="preguntas-ideamos.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent("Ideamos · Antes de contratar una web\n\n"+items.map(([title,q,a],i)=>(checked.includes(i)?"[x] ":"[ ] ")+title+"\n"+q+"\n"+a).join("\n\n"))}>Descargar mi lista</a></div>
  </div>
 </details>
}
