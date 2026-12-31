import c from "../app/[servicio]/campaign.module.css";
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
 ["investigamos","Investigamos","Vemos cómo buscan tus clientes y qué ofrece tu competencia."],
 ["configuramos","Planificamos","Elegimos los canales y el presupuesto con vos."],
 ["catalog","Creamos","Preparamos contenidos y páginas para tu propuesta."],
 ["publicamos","Publicamos","Activamos las campañas y los contenidos acordados."],
 ["medimos","Medimos","Revisamos consultas y ventas para ajustar el plan."]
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
     <img src={media+"blog/diseno-web-profesional.webp"} alt="" width="608" height="411" loading="lazy"/>
     <span>Guía práctica</span><strong>SEO o Google Ads, ¿dónde invertir primero?</strong><b>Leer la guía</b>
    </a>
   </div>
  </div>
 </section>
}
export default function MarketingDigitalPage({ withoutCover = false }: { withoutCover?: boolean } = {}){
 const Container = withoutCover ? "div" : "main";
 return <Container id={withoutCover ? undefined : "inicio"} data-mobile-layout="service" data-native-scroll="" data-service="marketing" className={[s.page,a.page,x.page,m.marketing].join(" ")}>
  <LandingSignals/>
  {!withoutCover && <>
  <link rel="preload" as="image" href={media+"marketing/movil.webp"} media="(max-width: 760px)" fetchPriority="high"/>
  <link rel="preload" as="image" href={media+"marketing/estudio.webp"} media="(width > 760px)" fetchPriority="high"/>
  <header className={a.hero+" "+x.hero}>
   <picture><source media="(max-width: 760px)" srcSet={media+"marketing/movil.webp"}/>
    <img className={a.scene} src={media+"marketing/estudio.webp"} width="1672" height="941" fetchPriority="high" alt="Un equipo de marketing trabaja en un estudio creativo"/>
   </picture>
   <div className={a.layout}>
    <div><h1><span className={a.tag}>Agencia de marketing digital</span>{" "}Que te descubran. <span>Que te compren</span></h1>
     <p>Combinamos redes sociales, publicidad y diseño web para que más personas conozcan tu negocio y te contacten.</p>
     <div className={a.actions}><a className="site-cta" href="#contacto-servicio">Quiero una asesoría sin cargo</a><a className="site-cta site-cta-outline" href="#servicios-marketing">Ver cómo funciona</a></div>
     <div className={m.trust}><span>+2.000 clientes</span><span>+10 años de experiencia</span><span>Asesoría sin cargo</span></div>
    </div>
    <Showcase/>
   </div>
  </header>
  </>}
  <nav className={x.shortcuts} aria-label="En esta página"><a href="#servicios-marketing">Servicios</a><a href="#gestion">Proceso</a><a href="#inversion">Inversión</a><a href="#preguntas-frecuentes">Dudas</a><a href="#contacto-servicio">Consultar</a></nav>
  <Campaign questions={<Questions/>}>
   <section className={a.service+" "+m.work} id="gestion">
    <div className={m.story}>
     <img src={media+"marketing/estrategia.webp"} srcSet={media+"marketing/estrategia-800.webp 800w, "+media+"marketing/estrategia.webp 1672w"} sizes="100vw" width="1672" height="941" loading="lazy" alt="Selección de imágenes para una campaña"/>
     <div className={x.wrap}><span className={a.tag}>Así trabajamos en Ideamos</span>
      <h2>¿Qué pasa después <em>del primer clic?</em></h2>
      <p>Si un anuncio trae visitas pero nadie pide presupuesto, revisamos también la página y el formulario. En Ideamos, diseño, desarrollo y marketing trabajan juntos.</p>
     </div>
    </div>
    <div className={c.monthly}>
     <ol data-illuminate="">{steps.map(([icon,title,text],i)=><li key={icon}>
      <div className={c.stageArt}><img src={media+"edicion/ads-"+icon+".webp"} alt="" width="360" height="360" loading="lazy"/></div>
      <div><span className={c.stepNumber}>Paso {i+1}</span><strong>{title}</strong>{text}</div>
     </li>)}</ol>
     <aside className={a.terms} aria-label="Alcance del trabajo">
      <h3>Qué incluye <em>tu plan</em></h3>
      <svg className={a.contours} viewBox="0 0 360 140" fill="none" aria-hidden="true" preserveAspectRatio="none">
       {Array.from({length:17},(_,i)=><path key={i} d={`M-10 ${14+i*7} C115 ${8+i*12} 160 ${210-i*7} 370 ${70+i*8}`}/>)}
      </svg>
      <dl>{[
       ["M4 6h24v20H4zM9 12h14M9 18h8","Prioridades","Te proponemos por dónde empezar y qué medir."],
       ["M5 23 20 8l5 5-15 15H5zM20 8l3-3 5 5-3 3","Implementación","Creamos las piezas, campañas y páginas que acordemos."],
       ["M6 3h20v26l-5-3-5 3-5-3-5 3zM11 11h10M11 17h7","Costos claros","Separamos nuestros honorarios de lo que pagás en anuncios."],
       ["M4 4v24h24M10 21v-6M17 21V7M24 21v-9","Resultados","Revisamos con vos qué consultas terminaron en ventas."]
      ].map(([path,title,copy])=><div key={title}><dt><svg viewBox="0 0 32 32" aria-hidden="true"><path d={path}/></svg>{title}</dt><dd>{copy}</dd></div>)}</dl>
     </aside>
    </div>
   </section>
  </Campaign>
  <details className="service-faq__resource-toggle"><summary>Seguí explorando</summary>
   <nav className="service-faq__related" aria-label="Servicios y recursos relacionados">
    {serviceGuides.marketing.related.map(key=><a key={key} href={base+serviceLinks[key].href}>{serviceLinks[key].label}</a>)}
    {Object.entries({portfolio:"Portfolio","casos-de-exito":"Casos de éxito",testimonios:"Testimonios",contacto:"Contacto"}).map(([slug,title])=><a key={slug} href={base+"/"+slug+"/"}>{title}</a>)}
   </nav>
  </details>
 </Container>
}
