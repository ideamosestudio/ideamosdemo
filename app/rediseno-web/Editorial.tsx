
import Film from "../diseno-web-industrial/Film";
import {testimonials} from "../../lib/testimonials";
import s from "./page.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const signs=[
 ["link","Te da vergüenza pasar el link.","Antes de mandarlo, avisás que el sitio está desactualizado."],
 ["copa","La competencia parece más profesional.","Hacés trabajos de la misma escala, pero en tu web cuesta encontrar uno."],
 ["movil","Desde el celu, pedir precio es una prueba de paciencia.","Hay que ampliar la pantalla para leer una ficha y volver al inicio para consultar."],
 ["embudo","Pagás por cada clic y después perdés el rastro.","El anuncio promete un producto. El enlace lleva a una portada con veinte opciones."],
 ["fecha","Tu empresa creció. Tu web sigue en 2018.","Abriste una sucursal, cambiaste de público y todavía ofrecés un servicio que dejaste de prestar."]
];

export function Signs(){
 return <section className={s.intro}><div className={s.wrap}><p className={s.label}>Cinco señales</p>
 <h2>¿Tu web todavía muestra lo que hacés?</h2>
 <div className={s.signs}>{signs.map(([id,title,text])=><article key={id}><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
}
const safeguards=[
 ["Enlaces y posicionamiento","Si alguien guardó el enlace al servicio de bombeo, tiene que llegar a ese servicio, aunque cambie la dirección. Para eso configuramos una redirección permanente y probamos el enlace anterior."],
 ["Continuidad del sitio","Tu web sigue publicada mientras trabajamos en una copia. Antes del cambio guardamos un respaldo y acordamos cuándo volver atrás si falla una función clave."],
 ["Dominio y correos","Verificamos titularidad y accesos. Antes de cambiar el servidor guardamos los registros DNS y después probamos el envío y la recepción."],
 ["Textos, fotos y archivos","Revisamos páginas, fotos, documentos y enlaces que tu equipo ya comparte. Decidimos con vos qué conservar y qué actualizar."],
 ["Analytics y Search Console","Comprobamos el acceso a Analytics y Search Console. Conservamos las propiedades disponibles y probamos los eventos de contacto."],
 ["Productos y datos","Si hay una tienda, acordamos qué se exporta. Comparamos cantidades, variantes y precios en una copia de prueba antes de la migración."],
 ["Integraciones","Listamos formularios, pagos, envíos y sistemas de gestión. Probamos un recorrido completo en cada conexión incluida en el proyecto."]
];
export function Migration(){
 return <section id="migracion" className={s.migration}><div className={s.grid}>
 <div><p className={s.label}>Migración web</p><h2>¿Qué pasa con tu SEO cuando cambiás de web?</h2>
 <a href={base+"/rediseno-web/?caso=almat#redmix"} className={s.transfer} aria-label="Comparar las dos versiones de ALMAT">
   <svg viewBox="0 0 520 260" fill="none" aria-hidden="true">
     <path d="M110 95V197Q110 226 139 226H286M256 35H406Q430 35 430 59V138" stroke="#ff732e" strokeDasharray="5 5" strokeWidth="2"/>
     <circle cx="166" cy="226" r="5" fill="#ff732e"/>
   </svg>
   <img src={base+"/media/rediseno/almat-antes-640.webp"} alt="Web anterior de ALMAT" loading="lazy" width="640" height="360"/>
   <img src={base+"/media/rediseno/almat-despues-640.webp"} alt="Rediseño de ALMAT" loading="lazy" width="640" height="360"/>
 </a>
 <dl className={s.paths}><div><dt>Se conserva</dt><dd>/servicios/</dd></div><div><dt>Se actualiza</dt><dd>/aberturas/ · Nueva ficha</dd></div><div><dt>Se redirige</dt><dd>/pergola/ · 301 a /pergolas/</dd></div></dl><small>Ejemplo de migración</small><p className={s.caption}>ALMAT · <a href={base+"/rediseno-web/?caso=almat#redmix"}>Compará las dos versiones</a></p></div>
 <div>{safeguards.map(([title,text],i)=><details name="proteccion" key={title} open={i===0}><summary>{title}</summary><p>{text}</p></details>)}</div>
 </div></section>
}
export function Voices(){
 return <section className={s.voices}><div className={s.wrap}><p className={s.label}>Más de 10 años diseñando sitios web</p><h2>Cómo fue trabajar con Ideamos.</h2>
 <div className={s.films}>{testimonials.filter(p=>["Pablo Avila","Rodolfo Merino"].includes(p.name)).map(p=>{
   const cyl=p.video.endsWith("cylsa.mp4");
   const slug=cyl?"cylsa":"mr-ingenieria-estructural";
   return <article key={slug}><Film person={p}/>
   <a className={s.project} href={base+"/casos-de-exito/"+slug+"/"}>
     <img loading="lazy" alt="" src={base+"/media/sectores/preview/"+slug+"-phone.webp"} width="108" height="200"/>
     <div><h3>{cyl?"Elegir sin conocer los modelos":"Mostrar experiencia antes de cotizar"}</h3>
     <p>{cyl?"Para CYL, una empresa de neumáticos, ordenamos el catálogo por uso. El cliente puede encontrar lo que necesita sin saber el nombre del producto.":"En la web de MR Ingeniería agrupamos los proyectos por tipo de obra. Antes de pedir una propuesta, el visitante puede ver si el equipo ya resolvió algo parecido."}</p>
     <b>Ver el caso de {cyl?"CYL":"MR"}</b></div>
   </a></article>
 })}</div></div></section>
}
