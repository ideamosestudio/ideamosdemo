import a from "../[servicio]/ads.module.css";
import x from "./organic.module.css";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const links=[
 ["Presupuesto","#contacto-servicio","Consultar por mi web"],
 ["Plazos","#gestion","Conocer las etapas"],
 ["Posiciones","#prueba","Ver cómo estimar consultas"],
 ["Canales",base+"/posicionamiento-web/","Comparar SEO y publicidad"],
 ["Sitio actual","#areas","Explorar las mejoras"],
 ["Alcance","#inversion","Ver qué incluye"],
 ["Implementación","#inversion","Comparar las dos opciones"],
 ["Continuidad","#contacto-servicio","Consultar por el seguimiento"],
 ["Resultados","#prueba","Calcular oportunidades"],
 ["Inteligencia artificial","#geo","Comparar respuestas"],
 ["Primer paso","#contacto-servicio","Contarnos tu proyecto"]
];
export function Questions({items}:{items:[string,string][]}){
 return <div className={a.groups}><div className={a.topic}>{items.map(([q,answer],i)=>{
  const [label,href,link]=links[i];
  return <details key={q} name="dudas" className={x.doubt}>
   <summary>{q}<span aria-hidden="true"/></summary>
   <div><small>{label}</small><p>{answer}</p><a href={href}>{link} <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 10h15m-6-6 6 6-6 6"/></svg></a></div>
  </details>
 })}</div></div>
}
