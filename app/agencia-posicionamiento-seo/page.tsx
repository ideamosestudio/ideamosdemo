import {Questions} from "./Questions";
import {AssistantExample} from "./Examples";
import "../house-style.css";
import s from "../[servicio]/page.module.css";
import a from "../[servicio]/ads.module.css";
import c from "../[servicio]/campaign.module.css";
import x from "./organic.module.css";
import {solutions} from "../../lib/solutions";
import {serviceLinks} from "../../lib/service-guides";
import {createPageMetadata,SITE_URL} from "../../lib/seo";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import SiteHeader from "../../components/SiteHeader";
import {SharedFooter} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import LandingSignals from "../../components/LandingSignals";
import {ServiceEvents} from "../[servicio]/ServiceEvents";
import {Arrow,Photo,Icon} from "./Art";
import {EstimateProvider,Story,Results,Workshop,Areas,Calculator,Contact,Reveal} from "./Experience";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const data=solutions.find(d=>d.art==="seo")!;
const path="/agencia-posicionamiento-seo/";
const image="/media/organico/taller.webp";
const name="Agencia de posicionamiento SEO en Argentina";
export const metadata=createPageMetadata({title:name+" | Ideamos",description:data.description,path,image,imageAlt:"Taller de bicicletas en Buenos Aires al anochecer"});
const faq={"@context":"https://schema.org","@type":"FAQPage","@id":SITE_URL+path+"#preguntas",inLanguage:"es-AR",mainEntity:data.faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))};
const steps=[
 ["auditoria","Revisamos","Verificamos que Google pueda leer tu web."],
 ["mapa","Investigamos","Vemos qué busca tu cliente."],
 ["contenido","Escribimos","Aclaramos dudas frecuentes."],
 ["enlaces","Conectamos","Enlazamos guías y servicios."],
 ["medicion","Medimos","Vemos qué visitas generan consultas y ventas."]
];
export default function SeoPage(){
 const parent=serviceLinks.seo;
 return <>
  <SiteHeader solid/>
  <PageStructuredData name={name} path={path} description={data.description} serviceType="Auditoría y posicionamiento SEO" serviceImage={image} parent={{name:parent.label,path:parent.href}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq).replace(/</g,"\\u003c")}}/>
  <main id="inicio" data-landing={data.slug} data-service="seo" data-native-scroll className={[s.page,a.page,x.seo].join(" ")}>
   <LandingSignals url={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. ¿Podemos revisar el posicionamiento de mi web?")}/>
   <ServiceEvents art="seo"/><Reveal/>
   <header className={a.hero}>
    <Photo name="taller" className={a.scene} alt="Bicicletería de barrio con una bici naranja en la vidriera"/>
    <div className={a.layout}>
     <div>
      <h1><span className={a.tag}>Agencia de posicionamiento SEO</span>{" "}Que te encuentren en Google. <span>Que te elijan a vos.</span></h1>
      <p>Mejoramos tu web para que aparezca cuando alguien busca lo que vendés en Google, sin pagar por cada clic.</p>
      <div className={a.actions}><a href="#contacto-servicio">Quiero mejorar mi posicionamiento</a><a href="#ejemplo">Ver cómo funciona</a></div>
     </div>
     <div className={a.window}><Story/></div>
    </div>
   </header>
   <nav className={s.toc} aria-label="Accesos de la página">
    <a href="#ejemplo">Cómo funciona</a><a href="#areas">Servicios</a><a href="#prueba">Calculadora</a><a href="#preguntas">Preguntas</a><a href="#contacto-servicio">Consultar</a>
   </nav>
   <section id="ejemplo" className={a.basics+" "+x.start}>
    <div className={x.split}>
     <div data-illuminate="" data-service-title=""><span className={a.tag}>Cómo funciona el SEO</span>
      <h2>¿Cómo llega un cliente desde Google?</h2>
      {[
       ["brujula","Julia busca un taller","Le fallan los frenos de la bici y quiere arreglarlos en Caballito."],
       ["libro","Google muestra opciones","Tiene en cuenta la ubicación y qué tan bien responde cada página a la búsqueda."],
       ["mensaje","¿Qué la ayuda a elegir?","Necesita saber si reparan sus frenos, dónde queda el taller y cómo pedir turno."]
      ].map(([name,title,copy])=><div data-service-step="" className={x.row} key={name}><Icon name={name}/><div><h3>{title}</h3><p>{copy}</p></div></div>)}
     </div>
     <Results/>
    </div>
   </section>
   <Workshop/>
   <Areas/>
   <section id="gestion" className={a.service}>
    <div data-illuminate="" className={a.bakery}><Photo name="precision"/><div><span className={a.tag}>Así trabajamos en Ideamos</span><h2>Sabemos de SEO. Y también de desarrollo web.</h2><p className={x.build}>Detectamos qué frena tu posicionamiento y podemos implementar las mejoras acordadas en tu web o tienda online.</p></div></div>
    <div className={c.monthly}>
     <ol data-illuminate="">{steps.map(([icon,title,text],i)=><li key={icon}><div className={c.stageArt}><Icon name={icon}/></div><div><span className={c.stepNumber}>Paso {i+1}</span><strong>{title}</strong>{text}</div></li>)}</ol>
     <div id="inversion" data-service-scope="" className={x.scope} data-illuminate="">
      <div><span className={a.tag}>Servicios de Ideamos</span><h3>¿Qué tipo de SEO necesita tu negocio?</h3></div>
      <dl>{[
       ["diagnostico","Auditoría puntual","Para saber qué está fallando.","Te indicamos qué corregir en cada página, cómo hacerlo y por dónde empezar."],
       ["calendario","Plan mensual","Para mejorar tu web mes a mes.","Hacemos los cambios acordados y medimos qué consultas generan."]
      ].map(([icon,term,goal,desc])=><div key={term}><dt><Icon name={icon}/>{term}</dt><dd><strong>{goal}</strong>{desc}</dd></div>)}</dl>
      <div className={x.offer}><p><strong>Inversión y plazos</strong>Te detallamos costos, responsables y plazos en la propuesta.</p>
       <a href="#contacto-servicio">Quiero mejorar mi posicionamiento <Arrow/></a>
      </div>
     </div>
    </div>
   </section>
   <EstimateProvider><Calculator/>
   <section id="geo" className={x.geo}>
    <div className={x.split} data-illuminate="">
     <div><span className={a.tag}>SEO y respuestas de IA</span><h2>¿La inteligencia artificial conoce tu negocio?</h2>
      <p>Si alguien le pregunta a ChatGPT por un servicio como el tuyo, ¿qué puede averiguar en tu web?</p>
      <p>Con SEO y GEO ayudamos a que buscadores y asistentes puedan acceder a tu web y comprobar qué ofrecés, dónde atendés y qué incluye el precio.</p>
      <p>Cada asistente elige sus fuentes. Nadie puede garantizar que te cite.</p>
      <a href="https://developers.google.com/search/docs/appearance/ai-features?hl=es">Cómo lo explica Google <Arrow/></a></div>
     <AssistantExample/>
    </div>
   </section>
   <section className={a.questions} id="preguntas" aria-labelledby="seo-questions-title">
    <div className={a.faqGrid} data-illuminate="">
     <div className={a.faqTitle}><span className={a.tag}>Preguntas frecuentes</span><h2 id="seo-questions-title">Antes de contratar SEO</h2></div>
     <Questions items={data.faq}/>
     <a className={a.guide} href={base+"/blog/seo/renovacion-de-sitio-web-2026-seo-conversiones/"}>
      <img src={base+"/media/blog/renovar-sitio-web.webp"} loading="lazy" width="1200" height="686" alt=""/>
      <span>Guía práctica</span><strong>Cómo renovar tu web sin perder posicionamiento</strong><b>Leer la guía <Arrow/></b></a>
    </div>
   </section>
   <section id="contacto-servicio" className={x.end}>
    <div className={s.wrap}><div className={[a.outro,x.closing].join(" ")}>
     <div data-illuminate="" className={a.invitation}>
      <Photo name="equipo"/><span className={a.tag}>Tu estrategia de SEO</span>
      <h2>Hablemos de tu web. <em>Que te encuentren en Google.</em></h2>
      <p>Contanos tu objetivo. Te proponemos por dónde empezar.</p>
     </div>
     <Contact/>
    </div>
    <nav aria-label="Servicios relacionados"><a href={base+"/posicionamiento-web/"}>Comparar SEO, Ads y Maps</a><a href={base+"/agencia-google-ads/"}>Agencia de Google Ads</a><a href={base+"/desarrollo-tiendas-woocommerce/"}>Tiendas online</a></nav>
    </div>
   </section>
   </EstimateProvider>
  </main>
  <SharedFooter/>
 </>
}
