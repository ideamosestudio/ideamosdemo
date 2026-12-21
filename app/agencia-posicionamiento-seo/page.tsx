import {Journey} from "./Journey";
import {Audit} from "./Audit";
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
import SiteHeader from "../../components/SiteHeader";
import {SharedFooter} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import {ServiceEvents} from "../[servicio]/ServiceEvents";
import {Photo,Icon} from "./Art";
import {EstimateProvider,Story,Plans,Workshop,Areas,Calculator,Contact,Reveal} from "./Experience";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const data=solutions.find(d=>d.art==="seo")!;
const path="/agencia-posicionamiento-seo/";
const image="/media/organico/taller.webp";
const name="Agencia de posicionamiento SEO en Argentina";
export const metadata=createPageMetadata({title:name+" | Ideamos",description:data.description,path,image,imageAlt:"Taller de bicicletas en Buenos Aires al anochecer"});
const faq={"@context":"https://schema.org","@type":"FAQPage","@id":SITE_URL+path+"#preguntas",inLanguage:"es-AR",mainEntity:data.faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))};
const steps=[
 ["auditoria","Revisamos","¿Google puede leer tu web?"],
 ["mapa","Investigamos","¿Qué busca tu cliente?"],
 ["contenido","Escribimos","Respondemos sus dudas."],
 ["enlaces","Conectamos","Enlazamos guías y servicios."],
 ["medicion","Medimos","Contamos consultas y ventas."]
];
export default function SeoPage(){
 const parent=serviceLinks.seo;
 return <>
  <SiteHeader solid/>
  <PageStructuredData name={name} path={path} description={data.description} serviceType="Auditoría y posicionamiento SEO" serviceImage={image} parent={{name:parent.label,path:parent.href}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq).replace(/</g,"\\u003c")}}/>
  <main id="inicio" data-landing={data.slug} data-service="seo" data-native-scroll className={[s.page,a.page,x.seo].join(" ")}>
   <ServiceEvents art="seo"/><Reveal/>
   <header className={a.hero}>
    <Photo name="taller" className={a.scene} alt="Bicicletería de barrio con una bici naranja en la vidriera"/>
    <div className={a.layout}>
     <div>
      <h1><span className={a.tag}>Agencia de posicionamiento SEO</span>{" "}Que te encuentren en Google. <span>Que te elijan a vos.</span></h1>
      <p>Mejoramos tu web para que más personas encuentren tu negocio en Google y se conviertan en clientes. Nuestro equipo de SEO y desarrollo implementa los cambios.</p>
      <div className={a.actions}><a className="site-cta" href="#contacto-servicio">Quiero que revisen mi web</a><a className="site-cta site-cta-outline" href="#ejemplo">Probar el ejemplo</a></div>
     </div>
     <div className={[a.window,x.storyDock].join(" ")}><Story/></div>
    </div>
   </header>
   <nav className={s.toc} aria-label="Accesos de la página">
    <a href="#ejemplo">Cómo funciona</a><a href="#inversion">Servicios</a><a href="#prueba">Calculadora</a><a href="#geo">SEO e IA</a><a href="#preguntas">Preguntas</a><a href="#contacto-servicio">Consultar</a>
   </nav>
   <Workshop/>
   <Journey><EstimateProvider>
   <section id="gestion" className={a.service}>
    <div data-illuminate="" className={`${a.bakery} ${x.precision}`}>
     <Photo name="precision"/>
     <div>
      <span className={a.tag}>Cómo trabajamos en Ideamos</span>
      <h2>Encontramos qué frena tu web. <em>Y tenemos el equipo para solucionarlo.</em></h2>
      <p>SEO y desarrollo trabajan juntos. Mejoramos tu web y medimos cuántas consultas genera.</p>
      <a className={a.secondaryLink+" site-cta site-cta-outline"} href="#contacto-servicio">Quiero que revisen mi web</a>
     </div>
    </div>
    <div className={c.monthly}>
     <ol className={x.steps} data-illuminate="">{steps.map(([icon,title,text],i)=><li key={icon}><div className={c.stageArt}><Icon name={icon}/></div><div><span className={c.stepNumber} aria-hidden="true">Paso {i+1}</span><strong>{title}</strong>{text}</div></li>)}</ol>
     <div id="inversion" data-service-scope="" className={x.scope} data-illuminate="">
      <div><span className={a.tag}>Servicios de Ideamos</span><h3>¿Qué tipo de SEO necesita tu negocio?</h3></div>
      <Plans/>
      <Audit/>
     </div>
    </div>
   </section>
   <Areas/>
   <Calculator/>
   <section id="geo" className={x.geo}>
    <AssistantExample/>
   </section>
   <section className={a.questions} id="preguntas" aria-labelledby="seo-questions-title">
    <div className={a.faqGrid} data-illuminate="">
     <div className={a.faqTitle}><span className={a.tag}>Preguntas frecuentes</span><h2 id="seo-questions-title">Antes de contratar SEO</h2></div>
     <Questions/>
     <a className={a.guide+" "+x.readGuide} href={base+"/blog/seo/renovacion-de-sitio-web-2026-seo-conversiones/"}>
      <img src={base+"/media/blog/renovar-sitio-web.webp"} loading="lazy" width="1200" height="686" alt=""/>
      <span>Guía práctica</span><strong>Cómo renovar tu web sin perder posicionamiento</strong><b>Leer la guía</b></a>
    </div>
   </section>
   <section id="contacto-servicio" className={x.end}>
    <div className={s.wrap}><div className={[a.outro,x.closing].join(" ")}>
     <div data-illuminate="" className={a.invitation}>
      <Photo name="entrega" alt="Una clienta recibe su bicicleta en el taller"/><span className={a.tag}>Tu estrategia de SEO</span>
      <h2>Tu próximo cliente ya está buscando. <em>¿Te encuentra a vos?</em></h2>
      <p>Contanos qué vendés y te proponemos por dónde empezar.</p>
     </div>
     <Contact/>
    </div>
    <nav aria-label="Servicios relacionados"><a href={base+"/posicionamiento-web/"}>Comparar SEO, Ads y Maps</a><a href={base+"/agencia-google-ads/"}>Agencia de Google Ads</a><a href={base+"/desarrollo-tiendas-woocommerce/"}>Tiendas online</a></nav>
    </div>
   </section>
   </EstimateProvider></Journey>
  </main>
  <SharedFooter/>
 </>
}
