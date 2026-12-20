import {Arrow} from "./Art";
import a from "../[servicio]/ads.module.css";
import x from "./organic.module.css";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const links=[
 ["Presupuesto","M3 4h18v16H3ZM3 9h18m-6 7h3","#contacto-servicio","Consultar por mi web"],
 ["Plazos","M12 3a9 9 0 1 0 .01 18A9 9 0 0 0 12 3m0 4v5l4 2","#gestion","Conocer las etapas"],
 ["Posiciones","M12 2 3 6q0 12 9 16 9-4 9-16ZM8 11l3 3 5-6","#prueba","Ver cómo estimar consultas"],
 ["Canales","M3 7h17l-4-4M21 17H4l4 4",base+"/posicionamiento-web/","Comparar SEO y publicidad"],
 ["Sitio actual","M3 4h18v16H3ZM3 9h18M6 6.5h2","#areas","Explorar las mejoras"],
 ["Alcance","M4 4h16v16H4ZM7 9l2 2 3-4m2 3h3M7 15h10","#inversion","Ver qué incluye"],
 ["Implementación","M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18","#inversion","Comparar las dos opciones"],
 ["Continuidad","M4 10a8 8 0 1 1 1 6M4 4v6h6","#contacto-servicio","Consultar por el seguimiento"],
 ["Resultados","M3 3v18h18M7 16l5-6 4 2 5-7","#prueba","Calcular oportunidades"],
 ["Inteligencia artificial","M12 2q0 10-10 10 10 0 10 10 0-10 10-10-10 0-10-10Z","#geo","Comparar respuestas"],
 ["Primer paso","M4 4h16v13H9l-5 4ZM8 9h8m-8 4h5","#contacto-servicio","Contarnos tu proyecto"]
];
export function Questions({items}:{items:[string,string][]}){
 return <div className={a.groups}><div className={a.topic}>{items.map(([q,answer],i)=>{
  const [label,path,href,link]=links[i];
  return <details key={q} name="dudas" className={x.doubt}>
   <summary><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none"><path d={path}/></svg>{q}<span aria-hidden="true"/></summary>
   <div><small>{label}</small><p>{answer}</p><a href={href}>{link} <Arrow/></a></div>
  </details>
 })}</div></div>
}
