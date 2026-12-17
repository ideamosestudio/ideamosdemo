import Aprons from "./Aprons";
import {testimonials} from "../../lib/testimonials";
import s from "./pyme.module.css";
import page from "./page.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const needs=[
 ["portadas/seo-720","Mostrás tus trabajos en Instagram","¿Cuánto tardás en encontrar ese trabajo que subiste hace seis meses?","#proyectos","Ver proyectos"],
 ["blog/catalogo-pdf-640","Mandás el catálogo por WhatsApp","¿Te siguen consultando por los precios de un catálogo viejo?","#ejemplo","Ver un ejemplo"],
 ["portadas/ads-720","En Google aparece la competencia","Si alguien busca lo que hacés en tu barrio, ¿encuentra tu empresa?","#busquedas","Ver cómo te buscan"],
 ["blog/materiales","Tu web te quedó chica","¿Tenés que explicar por audio los servicios que todavía no figuran en tu web?","#orientador","Elegir mi web"]
];
export function Needs(){
 return <section className={s.needs}><div className={page.wrap}>
  <p className={page.label}>El día a día de tu pyme</p><h2>¿Te pasa algo de esto?</h2>
  <div className={s.tiles}>{needs.map(([art,title,copy,href,cta])=><a key={art} href={href}>
   <img src={base+"/media/"+art+".webp"} width="160" height="160" loading="lazy" alt=""/>
   <h3>{title}</h3><p>{copy}</p><span>{cta}</span>
  </a>)}</div>
 </div></section>
}
export function Voices(){
 return <section className={s.voices}><div className={page.wrap}>
  <p className={page.label}>Más de 10 años de diseño web</p><h2>Qué cuentan quienes trabajaron con nosotros.</h2>
  <div className={s.voicesGrid}>{testimonials.filter(t=>["Vanesa Vila","Helvio Frieiro"].includes(t.name)).map(t=>
   <figure key={t.name}>
    <video controls playsInline preload="none" poster={base+t.image} src={base+t.video} aria-label={"Testimonio de "+t.name}/>
    <figcaption><blockquote>“{t.quote}”</blockquote><strong>{t.name}</strong> · {t.role}</figcaption>
   </figure>)}</div>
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
