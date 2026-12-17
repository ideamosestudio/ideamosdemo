import {testimonials} from "../../lib/testimonials";
import ArrowIcon from "../../components/ArrowIcon";
import s from "./pyme.module.css";
import page from "./page.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const needs=[
 ["consulta","Todo pasa por Instagram","¿Cuánto tarda alguien en encontrar ese trabajo que subiste hace seis meses?","#proyectos","Ver proyectos"],
 ["pedido","El catálogo viaja en PDF","¿Cuántas versiones con precios distintos siguen circulando en los chats?","#ejemplo","Ver un ejemplo"],
 ["busqueda","En Google sale otro","Cuando buscan tu servicio en tu zona, ¿qué página tuya responde a esa consulta?","#busquedas","Explorar Google e IA"],
 ["rediseno","Tu web te quedó chica","¿Seguís mandando un audio para explicar todo lo que sumaste este año?","#orientador","Elegir mi web"]
];
export function Needs(){
 return <section className={s.needs}><div className={page.wrap}>
  <p className={page.label}>El día a día de tu pyme</p><h2>¿Cuánto negocio se te está escapando?</h2>
  <div className={s.tiles}>{needs.map(([art,title,copy,href,cta])=><a key={art} href={href}>
   <img src={base+"/media/industrial-"+art+".webp"} width="160" height="160" loading="lazy" alt=""/>
   <h3>{title}</h3><p>{copy}</p><span>{cta} <ArrowIcon/></span>
  </a>)}</div>
 </div></section>
}
export function Voices(){
 return <section className={s.voices}><div className={page.wrap}>
  <p className={page.label}>Más de 10 años de diseño web</p><h2>Del otro lado del proyecto.</h2>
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
   <h2>¿Cómo te encuentra alguien que todavía no sabe tu nombre?</h2>
   <p>En Google, ChatGPT o Gemini, tu cliente puede describir un problema entero. Publicamos respuestas concretas sobre lo que hacés, dónde trabajás y qué necesitás para cotizar.</p>
   <p>Eso facilita que personas y buscadores entiendan tu oferta. Ningún sitio tiene garantizada una recomendación.</p>
   <a href={base+"/agencia-posicionamiento-seo/"}>Cómo trabajamos el SEO <ArrowIcon/></a></div>
  <div className={s.chat}><small>Ejemplo de búsqueda</small>
   <h3>¿Quién hace 30 delantales bordados para un café en Rosario?</h3>
   <span>Lo que debería aclarar la ficha</span>
   <dl>{[["Producto","Delantales con logo bordado"],["Pedido mínimo","20 unidades"],["Entrega","Rosario y alrededores"],["Para cotizar","Adjuntá el logo e indicá la fecha"]].map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
  </div>
 </div></section>
}
