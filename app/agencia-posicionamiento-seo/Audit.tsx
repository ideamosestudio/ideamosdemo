"use client";
import {useState} from "react";
import {industries,measure,useBusiness} from "./Journey";
import {SectorArt} from "./SectorArt";
import x from "./organic.module.css";
import s from "./audit.module.css";

const samples=[
 ["Clima Sur","Instalación de aires","Servicios en casa","Palermo y Belgrano","No se indican los barrios","Aclarar la cobertura de cada servicio.","Comprobamos que cada página diga dónde se instala y qué incluye el precio."],
 ["Taller Rueda","Frenos de bicicleta","Nuestro taller","Sábados de 9 a 13","Faltan los horarios del local","Actualizar la web y Google Maps.","Verificamos que la web y el perfil del taller coincidan, incluso los sábados."],
 ["Casa Lino","Sábanas de algodón","Nuestra colección","160 × 200 cm · En stock","Google no encuentra 12 productos","Enlazar las fichas desde sus categorías.","En Search Console verificamos que Google pueda leerlas y revisamos cuáles aparecen en el índice."],
 ["Estudio Norte","Alta de monotributo","Nuestro estudio","Turnos por videollamada","No se explica cómo pedir turno","Agregar la modalidad y un contacto visible.","Probamos desde un celular que se pueda reservar una videollamada desde la página del trámite."],
 ["Papel Sur","Cajas de cartón","Nuestro catálogo","Desde 300 unidades","Falta el pedido mínimo","Publicar cantidades y medidas por modelo.","Verificamos que el mínimo figure en la ficha y en el pedido de cotización."]
];
export function Audit(){
 const {sector,choose}=useBusiness();
 const index=sector??2;
 const [focus,select]=useState(0);
 const [brand,title,generic,detail,issue,fix,check]=samples[index];
 const items=[
  [issue,fix,check],
  ["8 páginas tienen títulos genéricos","Escribir un título específico para cada página.","Por ejemplo, cambiamos «"+generic+"» por «"+title+"». Comparamos los clics en períodos similares."],
  index===2?["Faltan los horarios del local","Publicar los horarios en la web y en Maps.","Comprobamos que ambos muestren los mismos días y horarios de atención."]:
  ["El enlace de contacto falla","Corregir el destino del botón.","Probamos el enlace en celular y escritorio y comprobamos que lleve al canal correcto."]
 ];
 const rows=[["Zona de atención","Horarios","Ver productos","Pedir turno","Pedido mínimo"][index],generic,index===2?"Ver horarios":"Consultar"];
 const [,solution,proof]=items[focus];
 return <details className={x.audit} onToggle={e=>{if(e.currentTarget.open)measure("auditoria","abrir")}}>
  <summary><span>Ver una auditoría de ejemplo</span><small>Datos ficticios</small></summary>
  <div>
   <div className={s.top}>
    <label>Tu rubro<select value={index} onChange={e=>{choose(Number(e.target.value));select(0);measure("auditoria","rubro")}}>
     {industries.map((name,i)=><option key={name} value={i}>{name}</option>)}
    </select></label>
    <span>Elegí un problema para ver cómo resolverlo. Empezá por la prioridad alta.</span>
   </div>
   <div className={s.grid}>
    <div className={s.stage}>
     <div className={s.browser}>
      <div className={s.chrome}><i/>{brand}</div>
      <div className={s.mock}>
       <SectorArt sector={index}/>
       {[0,1,2].map(i=><button key={i} aria-pressed={focus===i} onClick={()=>{select(i);measure("auditoria","zona_"+i)}}><b>{i+1}</b>{rows[i]}</button>)}
      </div>
     </div>
     <div className={s.scan} key={index+"-"+focus}/>
    </div>
    <div className={s.findings}>
     {items.map(([name],i)=><button key={i} aria-pressed={focus===i} onClick={()=>{select(i);measure("auditoria","problema_"+i)}}><b>{i+1}</b>{name}<small aria-label={i?"Prioridad media":"Prioridad alta"}>{i?"Media":"Alta"}</small></button>)}
    </div>
   </div>
   <div className={s.explain} role="status" aria-atomic="true">
    <span><small>Qué cambiaríamos</small>{solution}{focus===0&&<strong>{detail}</strong>}</span>
    <span><small>Cómo lo comprobamos</small>{proof}</span>
   </div>
  </div>
 </details>
}
