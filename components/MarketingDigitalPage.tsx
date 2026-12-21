import s from "../app/[servicio]/page.module.css";
import a from "../app/[servicio]/ads.module.css";
import x from "../app/posicionamiento-web/overview.module.css";
import m from "../app/marketing-digital/marketing.module.css";
import {Showcase,Campaign} from "../app/marketing-digital/Experience";
import {serviceGuides,serviceLinks} from "../lib/service-guides";
import {SITE_URL} from "../lib/seo";
import LandingSignals from "./LandingSignals";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const media=base+"/media/";
const steps=[
 ["investigamos","Diagnóstico","Revisamos tu oferta, tus márgenes y dónde se pierden consultas."],
 ["configuramos","Estrategia","Elegimos los canales, el presupuesto y qué vamos a medir."],
 ["publicamos","Ejecución","Diseñamos las páginas y activamos las campañas y los contenidos acordados."],
 ["medimos","Optimización","Te mostramos qué funcionó y ajustamos la inversión según las ventas."]
];
const answers=[
 ["ads-configuramos","Probá el recorrido","Abrí tu anuncio desde el celular. ¿Podés encontrar el producto y pedirlo sin volver atrás?","#ejemplo","Ver el ejemplo"],
 ["ads-publicamos","Un ejemplo","Las redes sirven para presentar una novedad. Google permite llegar a quien ya busca un proveedor.",base+"/posicionamiento-web/","Comparar SEO y Google Ads"],
 ["ads-coins","La cuenta","Si cada venta te deja $20.000 antes de marketing, necesitás 5 ventas para cubrir $100.000.","#inversion","Calcular con mis datos"],
 ["ads-brief","Para empezar","Si todavía no tenés esos datos, alcanza con que nos cuentes qué querés mejorar.","#contacto-servicio","Pedir una asesoría"],
 ["ads-coins","Dos importes","Pedí que te detallen cuánto va a los anuncios y cuánto al trabajo del equipo.","#inversion","Estimar mi inversión"],
 ["ads-chart","Qué medir","Compará las consultas que llegaron con los pedidos que realmente cobraste.","#trabajos","Ver ejemplos de informes"],
 ["ads-configuramos","Un punto de partida","Si ya tenés una tienda, podemos empezar por revisar cómo llegan los clientes y dónde abandonan la compra.","#servicios-marketing","Explorar servicios"],
 ["ads-consulta","Para aprovecharla","Contanos qué querés vender y a qué zona querés llegar.","#contacto-servicio","Coordinar mi asesoría"]
];
function Questions(){
 const guide=serviceGuides.marketing;
 const schema={"@context":"https://schema.org","@type":"FAQPage","@id":SITE_URL+"/marketing-digital/#preguntas-frecuentes",inLanguage:"es-AR",mainEntity:guide.questions.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))};
 return <section className="service-guide service-faq" id="preguntas-frecuentes" aria-labelledby="guide-marketing">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
  <div className={a.questions+" "+x.faq}>
   <div className={a.faqGrid}>
    <div className={a.faqTitle}><span className={a.tag}>Preguntas frecuentes</span>
     <h2 id="guide-marketing">{guide.title}</h2><p className="service-faq__description">{guide.intro}</p>
    </div>
    <div className={a.groups}><div className={a.topic}>
     {guide.questions.map(([q,text],i)=>{
      const [icon,title,copy,href,label]=answers[i];
      return <details className="service-faq__item" name="faq-marketing" open={i===0} key={q}>
       <summary><span className="service-faq__question">{q}</span></summary>
       <div className={x.answer}><p>{text}</p><dl><div><dt><img src={media+"edicion/"+icon+".webp"} alt="" width="40" height="40" loading="lazy"/>{title}</dt><dd>{copy}</dd></div></dl>
        <a href={href} className={x.link}>{label}</a></div>
      </details>
     })}
     <p>¿Tenés otra pregunta? <a className="service-faq__contact site-cta site-cta-outline site-cta-outline-light" href="#contacto-servicio">Hablemos</a></p>
    </div></div>
    <a className={a.guide+" "+x.guide} href={base+"/blog/seo/seo-o-google-ads-donde-invertir/"}>
     <img src={media+"posicionamiento/calle900.webp"} alt="" width="608" height="411" loading="lazy"/>
     <span>Guía práctica</span><strong>SEO o Google Ads, ¿dónde invertir primero?</strong><b>Leer la guía</b>
    </a>
   </div>
  </div>
 </section>
}
export default function MarketingDigitalPage(){
 return <main id="inicio" data-native-scroll="" data-service="marketing" className={[s.page,a.page,x.page,m.marketing].join(" ")}>
  <link rel="preload" as="image" href={media+"marketing/movil.webp"} media="(max-width: 760px)" fetchPriority="high"/>
  <link rel="preload" as="image" href={media+"marketing/estudio.webp"} media="(width > 760px)" fetchPriority="high"/>
  <LandingSignals/>
  <header className={a.hero+" "+x.hero}>
   <picture><source media="(max-width: 760px)" srcSet={media+"marketing/movil.webp"}/>
    <img className={a.scene} src={media+"marketing/estudio.webp"} width="1672" height="941" fetchPriority="high" alt="Un equipo de marketing trabaja en un estudio creativo"/>
   </picture>
   <div className={a.layout}>
    <div><h1><span className={a.tag}>Agencia de marketing digital</span>{" "}Que te descubran. <span>Que te compren</span></h1>
     <p>Conectamos tu web, tus redes y tu publicidad para convertir visitas en consultas y consultas en ventas.</p>
     <div className={a.actions}><a className="site-cta" href="#contacto-servicio">Quiero una asesoría sin cargo</a><a className="site-cta site-cta-outline" href="#servicios-marketing">Ver servicios</a></div>
     <div className={m.trust}><span>+2.000 clientes</span><span>+10 años de experiencia</span><span>Asesoría sin cargo</span></div>
    </div>
    <Showcase/>
   </div>
  </header>
  <nav className={x.shortcuts} aria-label="En esta página"><a href="#servicios-marketing">Servicios</a><a href="#ejemplo">Ejemplos</a><a href="#inversion">Inversión</a><a href="#preguntas-frecuentes">Dudas</a><a href="#contacto-servicio">Consultar</a></nav>
  <Campaign questions={<Questions/>}>
   <section id="servicios-marketing" className={x.paths+" "+m.services}><div className={x.wrap}>
    <span className={a.tag}>Marketing digital para pymes y empresas</span>
    <h2>¿Dónde están tus próximos clientes?</h2>
    <div className={m.channels}>
     <article><div className={m.mini} aria-hidden="true"><Icon name="ads-investigamos"/><div><b>Servicios cerca de mí</b><small>Patrocinado · Pedí tu presupuesto</small><small>Orgánico · Ver servicios</small></div></div><h3>Buscan en Google</h3><p>Con SEO mejoramos tu presencia en los resultados orgánicos. Con Google Ads publicamos anuncios para búsquedas de tu rubro y tu zona.</p><a className={x.link} href={base+"/agencia-posicionamiento-seo/"}>Conocer SEO</a> <a className={x.link} href={base+"/agencia-google-ads/"}>Ver Google Ads</a></article>
     <article><div className={m.mini} aria-hidden="true"><Icon name="ads-video"/><div><img src={media+"servicios/coral.webp"} width="74" height="74" alt="" loading="lazy"/><b>Nueva colección</b><small>Publicación guardada</small></div></div><h3>Exploran las redes</h3><p>Gestionamos tus redes sociales, creamos contenido con la identidad de tu marca y armamos campañas de Meta Ads en Instagram y Facebook. Medimos qué publicaciones generan consultas.</p><a className={x.link} href="#contacto-servicio" data-redes="">Consultar por redes</a></article>
     <article><div className={m.mini} aria-hidden="true"><Icon name="ads-shop"/><div><b>Tienda online</b><small>Pago recibido</small><small>Pedido confirmado</small></div></div><h3>Deciden en tu web</h3><p>Diseñamos páginas para cada campaña y tiendas online. Mostramos lo que vendés, facilitamos la compra y medimos llamadas, mensajes y pedidos.</p><a className={x.link} href={base+"/diseno-web-autoadministrable/"}>Diseño web</a> <a className={x.link} href={base+"/tiendas-online/"}>Tiendas online</a></article>
    </div>
   </div></section>
   <section className={m.story}>
    <img src={media+"blog/diseno-web-profesional.webp"} width="1254" height="411" loading="lazy" alt="Diseño de una marca en distintas pantallas"/>
    <div className={x.wrap}><span className={a.tag}>Diseño, desarrollo y marketing</span>
     <h2>Vos conocés tu negocio. <em>Nosotros conectamos las piezas</em></h2>
     <p>Si un anuncio atrae visitas pero nadie pide presupuesto, revisamos también la página y el formulario. Un mismo equipo puede detectar el problema y resolverlo.</p>
    </div>
   </section>
   <section className={m.work}><div className={x.wrap}>
    <div className={m.method}><h2>Así trabajamos en Ideamos</h2>
     <ol>{steps.map(([icon,title,text])=><li key={title}><Icon name={"ads-"+icon}/><h3>{title}</h3><p>{text}</p></li>)}</ol>
     </div>
    <div className={m.projects} id="trabajos">
      <span className={a.tag}>Proyectos e informes</span><h2>Así se ve nuestro trabajo</h2>
      <div>{[["img-002","Xtreme D10"],["modulo","Grupo Módulo"],["google-000","Informe SEO · Ejemplo"],["google-001","Informe de redes · Ejemplo"]].map(([file,label])=>
       <a key={file} href={media+"marketing-"+file+".webp"} aria-label={"Ampliar "+label}><figure><img src={media+"marketing-"+file+".webp"} width="300" height="210" loading="lazy" alt=""/><figcaption>{label}<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg></figcaption></figure></a>)}</div>
      <a className={x.link} href={base+"/portfolio/"}>Ver portfolio</a>
    </div>
   </div></section>
  </Campaign>
  <details className="service-faq__resource-toggle"><summary>Seguí explorando</summary>
   <nav className="service-faq__related" aria-label="Servicios y recursos relacionados">
    {serviceGuides.marketing.related.map(key=><a key={key} href={base+serviceLinks[key].href}>{serviceLinks[key].label}</a>)}
    {Object.entries({portfolio:"Portfolio","casos-de-exito":"Casos de éxito",testimonios:"Testimonios",contacto:"Contacto"}).map(([slug,title])=><a key={slug} href={base+"/"+slug+"/"}>{title}</a>)}
   </nav>
  </details>
 </main>
}
function Icon({name}:{name:string}){
 return <img src={media+"edicion/"+name+".webp"} alt="" width="100" height="100" loading="lazy"/>
}
