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
import {Story,Results,Workshop,Areas,Calculator,Contact,Reveal,Report} from "./Experience";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const data=solutions.find(d=>d.art==="seo")!;
const path="/agencia-posicionamiento-seo/";
const image="/media/organico/taller.webp";
const name="Agencia de posicionamiento SEO en Argentina";
export const metadata=createPageMetadata({title:name+" | Ideamos",description:data.description,path,image,imageAlt:"Taller de bicicletas en Buenos Aires al anochecer"});
const faq={"@context":"https://schema.org","@type":"FAQPage","@id":SITE_URL+path+"#preguntas",inLanguage:"es-AR",mainEntity:data.faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))};
const steps=[
 ["auditoria","Revisamos","Detectamos qué páginas Google puede leer y qué frena la carga en celulares."],
 ["mapa","Investigamos","Vemos qué busca tu cliente y qué ofrecen los sitios que ya aparecen."],
 ["contenido","Escribimos","Usamos las preguntas que recibe tu equipo para explicar cada servicio."],
 ["enlaces","Conectamos","Enlazamos guías, productos y servicios para que sea fácil llegar a la consulta."],
 ["medicion","Medimos","Cruzamos las visitas con las consultas y las ventas que confirmás."]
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
      <h1><span className={a.tag}>Agencia de posicionamiento SEO</span>{" "}Que te encuentren en Google. <span>Aunque no conozcan tu marca.</span></h1>
      <p>Tu cliente ya busca lo que vendés.</p>
      <p>Con SEO ayudamos a que tu web aparezca por esas búsquedas, sin pagar por cada clic.</p>
      <div className={a.actions}><a href="#contacto-servicio">Pedir una revisión SEO</a><a href="#ejemplo">Ver cómo funciona</a></div>
     </div>
     <div className={a.window}><Story/></div>
    </div>
   </header>
   <nav className={s.toc} aria-label="Accesos de la página">
    <a href="#ejemplo">Cómo funciona</a><a href="#areas">Servicios</a><a href="#prueba">Calculadora</a><a href="#preguntas">Preguntas</a><a href="#contacto-servicio">Cotizar</a>
   </nav>
   <section id="ejemplo" className={a.basics}>
    <div className={x.split}>
     <div data-illuminate=""><span className={a.tag}>Cómo funciona el SEO</span>
      <h2>De buscar en Google a pedir un turno</h2>
      {[
       ["brujula","Alguien tiene un problema","A Julia le fallan los frenos de la bici. Busca un taller en Caballito. Todavía no conoce ninguno."],
       ["libro","Google compara las opciones","Entre las páginas que tiene registradas, busca las que mejor responden al pedido. También tiene en cuenta la ubicación."],
       ["mensaje","La página ayuda a decidir","Julia ve que el taller repara sus frenos, consulta el horario y pide un turno."]
      ].map(([name,title,copy])=><div className={x.row} key={name}><Icon name={name}/><div><h3>{title}</h3><p>{copy}</p></div></div>)}
     </div>
     <Results/>
    </div>
   </section>
   <Workshop/>
   <Areas/>
   <section id="gestion" className={a.service}>
    <div data-illuminate="" className={a.bakery}><Photo name="precision"/><div><span className={a.tag}>Así trabajamos en Ideamos</span><h2>¿Cómo mejoramos tu posición en Google?</h2></div></div>
    <div className={c.monthly}>
     <ol data-illuminate="">{steps.map(([icon,title,text],i)=><li key={icon}><div className={c.stageArt}><Icon name={icon}/></div><div><span className={c.stepNumber}>Paso {i+1}</span><strong>{title}</strong>{text}</div></li>)}</ol>
     <div id="inversion" className={x.scope} data-illuminate="">
      <div><span className={a.tag}>Inversión y plazos</span><h3>¿Qué incluye el servicio?</h3><a href="#contacto-servicio">Pedir presupuesto <Arrow/></a></div>
      <dl>{[
       ["Auditoría puntual","Recibís una lista de problemas por página, qué resolver primero y cómo verificar cada cambio."],
       ["Plan mensual","Si necesitás continuidad, acordamos tareas, responsables, plazos y cómo revisar los avances."],
       ["Lo que aportás vos","Nos contás qué querés vender y dónde. Validás los datos del negocio y nos ayudás a identificar las ventas."],
       ["Lo que cotizamos","Detallamos qué ajustes y contenidos hacemos nosotros y cuáles quedan a cargo de tu equipo."]
      ].map(([term,desc])=><div key={term}><dt>{term}</dt><dd>{desc}</dd></div>)}</dl>
     </div>
    </div>
   </section>
   <Calculator/>
   <Report/>
   <section id="geo" className={x.geo}>
    <div className={x.split} data-illuminate="">
     <div><span className={a.tag}>SEO y respuestas de IA</span><h2>¿Qué puede contar una IA sobre tu negocio?</h2>
      <p>Cuando alguien le pregunta a ChatGPT, Gemini o Perplexity, o ve un resumen de Google AI Overviews, puede decidir a quién consultar antes de entrar a una web.</p>
      <p>El GEO consiste en hacer que tu información sea fácil de encontrar, entender y verificar en esas respuestas. Partimos del SEO y revisamos que los buscadores y asistentes puedan acceder al contenido público.</p>
      <p>Cada asistente elige sus fuentes. Nadie puede garantizar que te cite.</p>
      <a href="https://developers.google.com/search/docs/appearance/ai-features?hl=es">Cómo lo explica Google <Arrow/></a></div>
     <AssistantExample/>
    </div>
   </section>
   <section id="caso" className={x.caseStudy}>
    <div className={x.split} data-illuminate="">
     <div><span className={a.tag}>Proyecto de Ideamos · CYL Neumáticos</span>
      <h2>Cuatro caminos para encontrar una cubierta</h2>
      <p>Quien equipa un camión busca algo distinto de quien maneja un auto. En CYL organizamos el catálogo por uso, con páginas para automóvil, camioneta, transporte y agro y vial.</p>
      <p>Así, una búsqueda como «neumáticos para camiones» tiene una página específica donde el comprador puede explorar modelos y pedir una cotización.</p>
      <a href={base+"/casos-de-exito/cylsa/"}>Ver el proyecto <Arrow/></a>
      <a href="https://www.cylneumaticos.com.ar/transporte/">Explorar el catálogo <Arrow/></a>
     </div>
     <figure><video controls playsInline preload="none" poster={base+"/media/testimonials/cylsa-image.webp"} src={base+"/media/testimonials/cylsa.mp4"} aria-label="Pablo cuenta su experiencia con la web de CYL Neumáticos">
      <track kind="captions" src={base+"/media/testimonials/cylsa.vtt"} srcLang="es" label="Español" default/>
     </video><figcaption>Pablo, de CYL Neumáticos, sobre los resultados de la web en su conjunto.</figcaption></figure>
    </div>
   </section>
   <section className={a.questions} id="preguntas">
    <div className={a.faqGrid} data-illuminate="">
     <div className={a.faqTitle}><span className={a.tag}>Preguntas frecuentes</span><h2>Antes de contratar SEO</h2></div>
     <Questions items={data.faq}/>
     <a className={x.guide} href={base+"/blog/seo/renovacion-de-sitio-web-2026-seo-conversiones/"}><span className={a.tag}>Guía práctica</span><strong>Cómo renovar tu web sin perder posicionamiento</strong>Leer la guía <Arrow/></a>
    </div>
   </section>
   <section id="contacto-servicio" className={x.end}>
    <div className={s.wrap}><div className={a.outro}>
     <div data-illuminate="" className={a.invitation}>
      <Photo name="equipo"/><span className={a.tag}>Tu estrategia de SEO</span>
      <h2>Hablemos de tu negocio. <em>Hagamos que te encuentren.</em></h2>
      <p>En Ideamos trabajamos desde Buenos Aires. Contanos qué vendés y en qué zona querés conseguir clientes. Te proponemos por dónde empezar.</p>
     </div>
     <Contact/>
    </div>
    <nav aria-label="Servicios relacionados"><a href={base+"/posicionamiento-web/"}>Comparar SEO, Ads y Maps</a><a href={base+"/agencia-google-ads/"}>Agencia de Google Ads</a><a href={base+"/desarrollo-tiendas-woocommerce/"}>Tiendas online</a></nav>
    </div>
   </section>
  </main>
  <SharedFooter/>
 </>
}
