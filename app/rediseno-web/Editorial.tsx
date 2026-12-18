
import m from "./migration.module.css";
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
 ["enlaces","¿Voy a perder visitas de Google?","Las posiciones pueden cambiar. Revisamos qué páginas te traen consultas y, si cambia una dirección, redirigimos el enlace anterior. Así, quien lo guardó llega al mismo servicio en tu web nueva."],
 ["pedidos","¿Puedo seguir recibiendo pedidos?","Tu web sigue activa mientras preparamos la nueva. Antes de publicarla, probamos los formularios y WhatsApp. Si tenés una tienda, hacemos una compra de prueba."],
 ["correo","¿Qué pasa con mi dominio y mis correos?","Podés mantener tu dominio y tus casillas. Si cambiamos de servidor, revisamos la configuración y probamos que puedas enviar y recibir mensajes."],
 ["catalogo","¿Tengo que volver a cargar todo?","Revisamos qué fotos, textos y productos siguen vigentes. Antes de cotizar, te contamos qué podemos trasladar y qué conviene actualizar."],
 ["ventas","¿Cómo sé si el cambio funcionó?","Comparamos las consultas de antes y después del rediseño. Con los registros de tu equipo también podemos ver cuántas terminaron en presupuestos y ventas."]
];

export function Migration(){
 return <section id="migracion" className={m.section}>
   <div className={s.wrap+" "+m.layout}>
     <div className={m.intro}>
       <p className={s.label}>Migración y posicionamiento</p>
       <h2>Renová tu web.<br/>Conservá lo que <em>funciona.</em></h2>
     </div>
     <div className={m.questions}>{safeguards.map(([image,title,text],i)=>
       <details name="proteccion" key={image} open={i===0}>
         <summary>{title}</summary>
         <p>{text}</p>
         <div className={m.stage} aria-hidden="true"><div className={m.art} style={{maskImage:"url("+base+"/media/rediseno/migracion-"+image+".webp)"}}>
           <img src={base+"/media/rediseno/migracion-"+image+".webp"} width="1120" height="560" alt="" loading="lazy" decoding="async"/>
         </div></div>
       </details>
     )}</div>
   </div>
 </section>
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
