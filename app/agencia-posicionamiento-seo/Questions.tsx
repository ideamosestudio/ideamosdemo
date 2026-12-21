import {questions} from "../../lib/seoQuestions";
import a from "../[servicio]/ads.module.css";
import x from "./organic.module.css";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const links=[
 ["#contacto-servicio","Consultar por mi web"],
 ["#gestion","Conocer las etapas"],
 ["#prueba","Ver cómo estimar consultas"],
 [base+"/posicionamiento-web/","Comparar SEO y publicidad"],
 ["#areas","Explorar las mejoras"],
 ["#inversion","Ver qué incluye"],
 ["#inversion","Comparar las dos opciones"],
 ["#contacto-servicio","Consultar por el seguimiento"],
 ["#prueba","Calcular oportunidades"],
 ["#geo","Comparar respuestas"],
 ["#contacto-servicio","Contarnos tu proyecto"]
];
const groups=[
 ["Inversión y resultados",[0,1,8]],
 ["Servicio y metodología",[4,5,6,7,10]],
 ["Google e inteligencia artificial",[2,3,9]]
] as const;
export function Questions(){
 return <div className={a.groups+" "+x.faqList}>
  <fieldset className={x.categories} aria-label="Tema de las preguntas">
   {groups.map(([title],i)=><label key={title}><input type="radio" name="tema-seo" aria-label={title} defaultChecked={i===0} value={i}/>{["Inversión","Servicio","Google e IA"][i]}</label>)}
  </fieldset>
  {groups.map(([title,indices],i)=><div className={a.topic} data-group={i} key={title}>
  <h3 className={x.category}>{title}</h3>
  {indices.map(i=>{
  const {question,lead,points}=questions[i];
  const [href,link]=links[i];
  return <details key={question} name="dudas" className={x.doubt}>
   <summary>{question}<span aria-hidden="true"/></summary>
   <div className={x.answer}>
    <p>{lead}</p>
    <dl>{points.map(([icon,title,text])=><div key={title}>
     <dt><span aria-hidden="true" style={{backgroundImage:"url("+base+"/media/organico/"+icon+".webp)"}}/>{title}</dt>
     <dd>{text}</dd>
    </div>)}</dl>
    <a className="site-cta site-cta-outline site-cta-outline-light" href={href}>{link}</a>
   </div>
  </details>
 })}</div>)}</div>
}
