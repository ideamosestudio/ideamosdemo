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
import {Story,Results,Workshop,Areas,Calculator,Contact,Reveal} from "./Experience";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const data=solutions.find(d=>d.art==="seo")!;
const path="/agencia-posicionamiento-seo/";
const image="/media/organico/taller.webp";
const name="Agencia de posicionamiento SEO en Argentina";
export const metadata=createPageMetadata({title:name+" | Ideamos",description:data.description,path,image,imageAlt:"Taller de bicicletas en Buenos Aires al anochecer"});
const faq={"@context":"https://schema.org","@type":"FAQPage","@id":SITE_URL+path+"#preguntas",inLanguage:"es-AR",mainEntity:data.faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))};
const steps=[
 ["auditoria","Revisamos","Revisamos el acceso de Google y la carga en celulares."],
 ["mapa","Investigamos","Estudiamos qué busca tu cliente y quién aparece hoy."],
 ["contenido","Escribimos","Respondemos las dudas que recibe tu equipo."],
 ["enlaces","Conectamos","Unimos guías y servicios con enlaces útiles."],
 ["medicion","Medimos","Relacionamos visitas, consultas y ventas."]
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
      <p>Posicionamos tu web para que te encuentren quienes buscan lo que vendés, aunque todavía no conozcan tu marca.</p>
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
     <div data-illuminate=""><span className={a.tag}>Cómo funciona el SEO</span>
      <h2>¿Cómo llega un cliente desde Google?</h2>
      {[
       ["brujula","Julia busca un taller","Le fallan los frenos de la bici y quiere arreglarlos en Caballito."],
       ["libro","Google muestra opciones","Tiene en cuenta la ubicación y qué tan bien responde cada página a la búsqueda."],
       ["mensaje","¿Qué la ayuda a elegir?","Necesita saber si reparan sus frenos, dónde queda el taller y cómo pedir turno."]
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
      <div><span className={a.tag}>Inversión y plazos</span><h3>¿Qué te conviene contratar?</h3></div>
      <dl>{[
       ["Auditoría puntual","Si tu equipo puede hacer los cambios, te indicamos qué corregir en cada página, en qué orden y cómo comprobarlo."],
       ["Plan mensual","Si buscás acompañamiento, acordamos mejoras de contenido y ajustes técnicos. Revisamos los resultados para decidir qué sigue."],

      ].map(([term,desc])=><div key={term}><dt>{term}</dt><dd>{desc}</dd></div>)}</dl>
      <div className={x.offer}><p>En el presupuesto detallamos las tareas, los plazos y qué hace cada equipo.</p>
       <a href="#contacto-servicio">Quiero mejorar mi posicionamiento <Arrow/></a>
      </div>
     </div>
    </div>
   </section>
   <Calculator/>
   <section id="geo" className={x.geo}>
    <div className={x.split} data-illuminate="">
     <div><span className={a.tag}>SEO y respuestas de IA</span><h2>¿Qué pasa si le preguntan a ChatGPT por un negocio como el tuyo?</h2>
      <p>Una persona puede elegir a quién consultar antes de entrar a tu web. ¿Qué datos encontraría un asistente para recomendar tu servicio?</p>
      <p>Con SEO y GEO ayudamos a que buscadores y asistentes puedan acceder a tu web y comprobar qué ofrecés, dónde atendés y qué incluye el precio.</p>
      <p>Cada asistente elige sus fuentes. Nadie puede garantizar que te cite.</p>
      <a href="https://developers.google.com/search/docs/appearance/ai-features?hl=es">Cómo lo explica Google <Arrow/></a></div>
     <AssistantExample/>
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
      <h2>Tus próximos clientes ya están buscando. <em>Hagamos que te encuentren.</em></h2>
      <p>Contanos qué vendés, compartinos tu web y veamos qué oportunidades tiene tu negocio en Google.</p>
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
