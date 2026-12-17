"use client"
import {useState} from "react"
import s from "./cover.module.css"

export default function Trial(){
 const [text,write]=useState("Mandame 12 cajas de tornillos a Rosario para el viernes.")
 const [approved,approve]=useState(false)
 const parts=text.match(/\b(\d{1,5})\s+(cajas?|unidades?|bolsas?|pares?|pallets?)\b(?: de (.+?))?(?= (?:a |para |en |el )|[.,;]|$)/i)
 const destination=text.match(/\b(?:a|en) (.+?)(?= (?:el |para )|[.,;]|$)/i)?.[1]
 const day=text.match(/\b(lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)\b/i)?.[1]
 const fields=[["Cantidad",parts && +parts[1]>0 ? parts[1]+" "+parts[2]:null],["Producto",parts?.[3]],["Destino",destination],["Día",day]]
 const ready=fields.every(([,value])=>!!value?.trim())
 return <details className={s.trial}>
 <summary>Escribir un pedido de prueba</summary>
 <p>Simulación local con reglas simples. Usá datos ficticios y seguí el formato del ejemplo.</p>
 <label>Probar otro pedido<select value={text} onChange={e=>{approve(false);write(e.target.value)}} style={{width:"100%",padding:10,color:"#161616",background:"white",fontSize:16}}>
 <option value="" disabled>Elegí un ejemplo</option>
 {["Mandame 12 cajas de tornillos a Rosario para el viernes.","Necesito 6 pallets de pintura en Córdoba para el lunes.","Mandame lo mismo del jueves.","Quiero 20 bolsas de cemento."].map(x=><option value={x} key={x}>{x}</option>)}
 </select></label>
 <label>Mensaje del cliente<textarea maxLength={180} value={text} onChange={e=>{approve(false);write(e.target.value)}}/></label>
 <dl>{fields.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value||"A confirmar"}</dd></div>)}</dl>
 <p role="status">{approved?"Borrador aprobado para que ventas valide stock y fecha. No se envió nada.":ready?"Revisá el pedido antes de aprobarlo.":"El pedido queda pendiente hasta completar los datos."}</p>
 {!ready&&<p>Antes de cotizar, ventas tiene que preguntar por {fields.filter(([,v])=>!v).map(([label])=>label?.toLowerCase()).join(", ")}.</p>}
 <button disabled={!ready||approved} onClick={()=>approve(true)}>Aprobar borrador</button>
 </details>
}
