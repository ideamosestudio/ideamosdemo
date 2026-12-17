import BrandCarousel from "../diseno-web-industrial/BrandCarousel";
import ArrowIcon from "../../components/ArrowIcon";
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
 return <><BrandCarousel/><section><div className={s.wrap}><p className={s.label}>Cinco señales</p>
 <h2>¿Hace cuánto que tu web dejó de representar a tu empresa?</h2>
 <div className={s.signs}>{signs.map(([id,title,text])=><article key={id}><img loading="lazy" src={base+"/media/rediseno/"+id+".webp"} width="320" height="320" alt=""/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section></>
}
const safeguards=[
 ["Continuidad del sitio","Tu web sigue publicada mientras trabajamos en una copia. Antes del cambio guardamos un respaldo y acordamos cuándo volver atrás si falla una función clave."],
 ["Posicionamiento","Identificamos qué búsquedas traen visitas y a qué páginas llegan. Si cambia una URL, indicamos su destino equivalente con una redirección permanente."],
 ["Dominio y correos","Verificamos titularidad y accesos. Antes de cambiar el servidor guardamos los registros DNS y después probamos el envío y la recepción."],
 ["Contenido útil","Revisamos páginas, fotos, documentos y enlaces que tu equipo ya comparte. Decidimos con vos qué conservar y qué actualizar."],
 ["Historial de medición","Comprobamos el acceso a Analytics y Search Console. Conservamos las propiedades disponibles y probamos los eventos de contacto."],
 ["Productos y datos","Si hay una tienda, acordamos qué se exporta. Comparamos cantidades, variantes y precios en una copia de prueba antes de la migración."],
 ["Integraciones","Listamos formularios, pagos, envíos y sistemas de gestión. Probamos un recorrido completo en cada conexión incluida en el proyecto."]
];
export function Migration(){
 return <section id="migracion" className={s.migration}><div className={s.grid}>
 <div><p className={s.label}>Migración web</p><h2>Cambiar tu web sin empezar de cero.</h2>
 <div className={s.vault}><img loading="lazy" width="460" height="460" src={base+"/media/rediseno/caja.webp"} alt=""/><div>Inventario<i/>Respaldo<i/>Prueba</div></div></div>
 <div>{safeguards.map(([title,text],i)=><details name="proteccion" key={title} open={i===0}><summary><b>0{i+1}</b>{title}</summary><p>{text}</p></details>)}</div>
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
     <div><h3>{cyl?"¿Para ruta o para obra?":"¿Ya hicieron una obra así?"}</h3>
     <p>{cyl?"Para elegir una cubierta sin saber el modelo, el primer paso es contar para qué la usás. En CYL organizamos cuatro líneas y sumamos una vista 3D del dibujo.":"Antes de encargar un cálculo, el cliente busca una estructura parecida a la suya. Reunimos las obras de MR en una galería de hormigón y metal."}</p>
     <b>Ver el caso de {cyl?"CYL":"MR"} <ArrowIcon/></b></div>
   </a></article>
 })}</div></div></section>
}
