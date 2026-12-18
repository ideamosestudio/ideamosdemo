"use client";
import {useState} from "react";
import Aprons from "./Aprons";

import s from "./pyme.module.css";
import page from "./page.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const needs=[
 ["portadas/seo-720","Solo tengo Instagram","De tus redes a un pedido.","Reunimos tus trabajos, condiciones y contacto en un enlace propio. Tu cliente puede decidir si le sirve lo que ofrecés sin buscar entre publicaciones.","#proyectos","Ver un ejemplo"],
 ["portadas/ads-720","En Google aparece mi competencia","Una página para cada búsqueda.","Explicamos qué hacés y dónde atendés. Así, quien busca un servicio en tu zona puede llegar a la página que lo ofrece y consultar desde ahí.","#busquedas","Ver cómo lo hacemos"],
 ["blog/catalogo-pdf-640","Me consultan, pero no compran","Menos idas y vueltas para cotizar.","Mostramos qué incluye tu servicio y pedimos los datos necesarios para pasar un precio. Tu equipo recibe una consulta más concreta.","#ejemplo","Probar una consulta"],
 ["blog/materiales","Mi empresa creció y mi web quedó atrás","Mostrá lo que vendés hoy.","Revisamos qué páginas ya te traen clientes y destacamos los nuevos servicios sin perder de vista los enlaces que funcionan.",base+"/rediseno-web/","Conocer el rediseño web"]
];
export function Needs(){
 const [selected,pick]=useState(0);
 const [art,,title,copy,href,cta]=needs[selected];
 return <section className={s.needs}><div className={page.wrap}>
  <div><p className={page.label}>Tu negocio</p><h2>¿Qué te pasa hoy?</h2>
   <div className={s.challenges} role="group" aria-label="Situación de tu empresa">{needs.map(([,item],i)=>
    <button key={item} type="button" aria-pressed={i===selected} aria-controls="idea-pyme" onClick={()=>pick(i)}>{item}</button>)}</div>
  </div>
  <div className={s.answer} id="idea-pyme" aria-live="polite">
   <img key={art} src={base+"/media/"+art+".webp"} width="640" height="480" loading="lazy" alt=""/>
   <h3>{title}</h3><p>{copy}</p><a href={href}>{cta}</a>
  </div>
 </div></section>
}
export function Discovery(){
 return <section id="busquedas" className={s.search}><div className={page.wrap}>
  <div><p className={page.label}>Google y búsquedas con IA</p>
   <h2>¿Cómo te buscan los que todavía no te conocen?</h2>
   <p>En Google, ChatGPT o Gemini, tu cliente puede describir un problema entero. Publicamos respuestas concretas sobre lo que hacés, dónde trabajás y qué necesitás para cotizar.</p>
   <p>Eso facilita que personas y buscadores entiendan tu oferta. Ningún sitio tiene garantizada una recomendación.</p>
   <a href={base+"/agencia-posicionamiento-seo/"}>Cómo trabajamos el SEO</a></div>
  <Aprons/>
 </div></section>
}
