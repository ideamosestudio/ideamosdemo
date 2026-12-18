
import m from "./migration.module.css";
import Film from "../diseno-web-industrial/Film";
import {testimonials} from "../../lib/testimonials";
import s from "./page.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const safeguards=[
 ["enlaces","¿Voy a perder visitas de Google?","Las posiciones pueden variar. Revisamos qué páginas te traen consultas y redirigimos los enlaces que cambian para que tus clientes lleguen al mismo servicio."],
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
 return <section className={s.voices}><div className={s.wrap}><p className={s.label}>Clientes de Ideamos</p><h2 className={s.voiceTitle}>Lo cuentan ellos.</h2>
 <div className={s.stories}>{["Pablo Avila","Rodolfo Merino"].map(name=>{
   const p=testimonials.find(item=>item.name===name)!;
   const cyl=p.video.endsWith("cylsa.mp4");
   const slug=cyl?"cylsa":"mr-ingenieria-estructural";
   const film=<><Film person={p}/><a className={s.textLink} href={base+"/casos-de-exito/"+slug+"/"}>Ver el caso de {cyl?"CYL Neumáticos":"MR Ingeniería"}</a></>;
   return cyl?<article key={slug}>{film}</article>:<details key={slug}><summary>Escuchá a Rodolfo Merino, de MR Ingeniería</summary>{film}</details>
 })}</div></div></section>
}
