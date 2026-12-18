
import {readFileSync} from "node:fs";
import {SITE_URL} from "../../lib/seo";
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
       <p className={s.label}>Migración web y SEO</p>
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
 const clients=[
   {name:"Pablo Avila",label:"CYL Neumáticos",slug:"cylsa"},
   {name:"Rodolfo Merino",label:"MR Ingeniería",slug:"mr-ingenieria-estructural"}
 ];
 const videos=clients.map(({name,label,slug},i)=>{
   const person=testimonials.find(item=>item.name===name)!;
   const transcript=readFileSync("public"+person.video.replace(".mp4",".vtt"),"utf8")
     .split(/\r?\n/).filter(line=>line && !line.includes("-->") && line!=="WEBVTT").join(" ");
   return {
     "@context":"https://schema.org","@type":"VideoObject",
     "@id":SITE_URL+"/rediseno-web/#voz-"+slug,
     name:"Testimonio de "+name+" de "+label,
     description:i?"Rodolfo Merino explica cómo presenta sus proyectos de ingeniería en la web de MR.":"Pablo Avila cuenta cómo cambió la forma de vender de CYL Neumáticos con su sitio web.",
     contentUrl:SITE_URL+person.video,
     thumbnailUrl:SITE_URL+person.video.replace("/testimonials/","/industrial/").replace(".mp4","-video.webp"),
     // Primera incorporación de ambos archivos al sitio, según el historial del repositorio.
     uploadDate:"2026-12-15T13:08:49-03:00",duration:i?"PT27S":"PT38S",inLanguage:"es-AR",transcript
   };
 });
 return <section className={s.voices} id="testimonios"><div className={s.wrap}>
   <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(videos).replace(/</g,"\\u003c")}}/>
   <div className={s.storyHead}>
     <h2 className={s.label}>Clientes de Ideamos</h2>
     <div className={s.clientPicker} role="radiogroup" aria-label="Elegí un testimonio">
       {clients.map(({slug,label},i)=><label key={slug}>
         <input type="radio" name="testimonio" value={slug} defaultChecked={!i} aria-controls={"voz-"+slug}/>
         {label}
       </label>)}
     </div>
   </div>
   <div className={s.stories} aria-live="polite">{clients.map(({slug,label,name},i)=>
     <article key={slug} id={"voz-"+slug}>
       <Film person={testimonials.find(item=>item.name===name)!}/>
       <a className={s.textLink} href={base+"/casos-de-exito/"+slug+"/"}>Ver el caso de {label}</a>
       <details className={s.transcript}>
         <summary>Leer el testimonio de {name}</summary>
         <p>{videos[i].transcript}</p>
       </details>
     </article>
   )}</div>
 </div></section>
}

const cases=[
  {brand:"almat",slug:"almat",name:"ALMAT",photo:"cerramientos",
   title:"Mostrar el resultado",
   text:"Para ALMAT, mostramos las aberturas en casas terminadas. Así, quien está por construir puede comparar estilos y pedir precio por el que le gusta."},
  {brand:"krk",slug:"krk-latinoamericana",name:"KRK Latinoamericana",photo:"terminal",
   title:"Simplificar la consulta",
   text:"En KRK separamos los productos de los proyectos a medida. Cada cliente encuentra dónde consultar sin tener que recorrer todo el catálogo."}
];

export function Projects(){
 return <details className={s.portfolio} data-deeper="">
   <summary>
     <span className={s.portTitle}>Otros proyectos
       <span><b>Ver detalles</b><b>Cerrar</b></span>
     </span>
     {cases.map(({brand,photo})=><span key={brand} className={s.projectScene}>
       <img loading="lazy" src={base+"/media/rediseno/"+photo+".webp"} alt=""/>
       <img loading="lazy" src={base+"/media/industrial/"+brand+".webp"} alt={brand.toUpperCase()}/>
     </span>)}
   </summary>
   <section id="casos" className={s.spread} aria-label="Rediseños de Ideamos">
     {cases.map(({brand,photo,slug,name,title,text})=>
       <a key={slug} href={base+"/casos-de-exito/"+slug+"/"} className={s.feature}>
         <img className={s.scene} loading="lazy" src={base+"/media/rediseno/"+photo+".webp"} alt=""/>
         <img className={s.wordmark} loading="lazy" src={base+"/media/industrial/"+brand+".webp"} alt={name}/>
         <h2>{title}</h2>
         <p>{text}</p>
         <span>Ver el caso de {brand.toUpperCase()}</span>
       </a>
     )}
   </section>
 </details>
}
