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
 ["ads-publicamos","Un ejemplo","Mostrá un ramo de temporada en Instagram y usá Google para llegar a quien busca entrega hoy.",base+"/posicionamiento-web/","Comparar SEO y Google Ads"],
 ["ads-coins","La cuenta","Si cada venta te deja $20.000 antes de marketing, necesitás 5 ventas para cubrir $100.000.","#inversion","Calcular con mis datos"],
 ["ads-brief","Para empezar","Si todavía no tenés esos datos, alcanza con que nos cuentes qué querés mejorar.","#contacto-servicio","Pedir una asesoría"]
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
     <img src={media+"floreria/local-mini.webp"} alt="" width="608" height="411" loading="lazy"/>
     <span>Guía práctica</span><strong>SEO o Google Ads, ¿dónde invertir primero?</strong><b>Leer la guía</b>
    </a>
   </div>
  </div>
 </section>
}
export default function MarketingDigitalPage(){
 return <main id="inicio" data-native-scroll="" data-service="marketing" className={[s.page,a.page,x.page,m.marketing].join(" ")}>
  <LandingSignals/>
  <header className={a.hero+" "+x.hero}>
   <picture><source media="(max-width: 760px)" srcSet={media+"floreria/movil.webp"}/>
    <img className={a.scene} src={media+"floreria/vidriera.webp"} width="1672" height="941" fetchPriority="high" alt="Florista preparando un ramo en su local de Buenos Aires"/>
   </picture>
   <div className={a.layout}>
    <div><h1><span className={a.tag}>Agencia de marketing digital</span>{" "}Que te descubran. <span>Que te compren.</span></h1>
     <p>Unimos redes, publicidad y diseño web para que más personas conozcan tu negocio, te consulten y te elijan.</p>
     <div className={a.actions}><a className="site-cta" href="#contacto-servicio">Quiero una asesoría sin cargo</a><a className="site-cta site-cta-outline" href="#ejemplo">Ver cómo funciona</a></div>
    </div>
    <Showcase/>
   </div>
  </header>
  <nav className={x.shortcuts} aria-label="En esta página"><a href="#ejemplo">Ejemplo</a><a href="#servicios-marketing">Servicios</a><a href="#inversion">Inversión</a><a href="#preguntas-frecuentes">Dudas</a><a href="#contacto-servicio">Consultar</a></nav>
  <Campaign questions={<Questions/>}>
   <section className={m.story}>
    <img src={media+"floreria/ramo.webp"} width="1254" height="411" loading="lazy" alt="Preparación de un ramo para entregar"/>
    <div className={x.wrap}><span className={a.tag}>Más de 2.000 clientes</span>
     <h2>Vos conocés tu negocio. <em>Nosotros conectamos las piezas.</em></h2>
     <p>En Ideamos, diseño, desarrollo y marketing trabajan juntos. Si un anuncio atrae visitas pero nadie pide presupuesto, revisamos también la página y el formulario.</p>
    </div>
   </section>
   <section id="servicios-marketing" className={x.paths+" "+m.services}><div className={x.wrap}>
    <span className={a.tag}>Marketing digital para pymes y empresas</span>
    <h2>¿Dónde están tus próximos clientes?</h2>
    <div className={m.channels}>
     <article><Icon name="ads-investigamos"/><h3>Buscan en Google</h3><p>Con SEO mejoramos tu presencia en los resultados orgánicos. Con Google Ads publicamos anuncios para búsquedas de tu rubro y tu zona.</p><a className={x.link} href={base+"/agencia-posicionamiento-seo/"}>Conocer SEO</a> <a className={x.link} href={base+"/agencia-google-ads/"}>Ver Google Ads</a></article>
     <article><Icon name="ads-video"/><h3>Exploran las redes</h3><p>Gestionamos tus redes sociales, creamos contenido con la identidad de tu marca y armamos campañas de Meta Ads en Instagram y Facebook. Medimos qué publicaciones generan consultas.</p><a className={x.link+" site-cta site-cta-outline site-cta-outline-light"} href="#contacto-servicio" data-redes="">Consultar por redes</a></article>
     <article><Icon name="ads-shop"/><h3>Deciden en tu web</h3><p>Diseñamos páginas para cada campaña y tiendas online. Mostramos lo que vendés, facilitamos la compra y medimos llamadas, mensajes y pedidos.</p><a className={x.link} href={base+"/diseno-web-autoadministrable/"}>Diseño web</a> <a className={x.link} href={base+"/tiendas-online/"}>Tiendas online</a></article>
    </div>
    <div className={m.method}><h2>Así trabajamos en Ideamos</h2>
     <ol>{steps.map(([icon,title,text])=><li key={title}><Icon name={"ads-"+icon}/><h3>{title}</h3><p>{text}</p></li>)}</ol>
     <details className={m.projects}><summary>Ver proyectos y ejemplos de informes</summary>
      <div>{[["img-002","Xtreme D10"],["modulo","Grupo Módulo"],["google-000","Ejemplo de informe de Google"],["google-001","Ejemplo de informe de redes"]].map(([file,label])=>
       <figure key={file}><img src={media+"marketing-"+file+".webp"} width="300" height="210" loading="lazy" alt={label}/><figcaption>{label}</figcaption></figure>)}</div>
      <a className={x.link+" site-cta site-cta-outline"} href={base+"/portfolio/"}>Ver portfolio</a>
     </details>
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
