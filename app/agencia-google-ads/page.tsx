import s from "../[servicio]/page.module.css";
import {CampaignScope} from "../[servicio]/CampaignScope";
import {ContactChoice} from "../[servicio]/Campaign";
import {AdsHero,AdsOverview,AdsQuestions} from "../[servicio]/Ads";
import "../house-style.css";

import ads from "../[servicio]/ads.module.css";
import LandingSignals from "../../components/LandingSignals";
import Report from "../[servicio]/Report";
import AdsCalculator from "../[servicio]/AdsCalculator";
import {ServiceEvents} from "../[servicio]/ServiceEvents";
import {solutions} from "../../lib/solutions";
import {serviceLinks} from "../../lib/service-guides";
import {createPageMetadata,SITE_URL} from "../../lib/seo";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import SiteHeader from "../../components/SiteHeader";
import {SharedFooter} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const d=solutions.find(item=>item.art==="ads")!;
const path="/agencia-google-ads/";
const name=d.title+" "+d.accent;
const parent=serviceLinks[d.parent];
export const metadata=createPageMetadata({
 title:"Agencia de Google Ads en Argentina | Ideamos",description:d.description,path,
 image:"/media/servicios/ads.jpg",imageAlt:name+" · Ideamos"
});

export default function GoogleAdsPage(){
 const contact="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Quiero planificar una campaña de Google Ads para mi negocio.");
 const faq={"@context":"https://schema.org","@type":"FAQPage","@id":SITE_URL+path+"#preguntas",inLanguage:"es-AR",mainEntity:d.faq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))};
 const related=solutions.filter(item=>d.related.includes(item.art));
 return <>
  <SiteHeader solid/>
  <PageStructuredData name={name} path={path} description={d.description}
   serviceType="Configuración y seguimiento de campañas de Google Ads"
   serviceImage="/media/portadas/vidriera-ads.webp"
   parent={{name:parent.label,path:parent.href}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq).replace(/</g,"\\u003c")}}/>
  <CampaignScope><main id="inicio" data-mobile-layout="service" data-landing={d.slug} data-native-scroll data-service="ads" className={s.page+" "+ads.page}>
   <LandingSignals url={contact}/>
   <ServiceEvents art="ads"/>
   <AdsHero/>
   <nav className={s.toc} aria-label="Accesos de la página">
     <a href="#como-funciona">Cómo funciona</a><a href="#cuadra">Búsquedas</a><a href="#prueba">Calculadora</a><a href="#preguntas">Preguntas</a><a href="#contacto-servicio">Cotizar</a>
   </nav>
   <AdsOverview/>
   <div className={ads.investment}><AdsCalculator/></div>
   <Report service="ads"/>
   <AdsQuestions faq={d.faq}/>
   <section id="contacto-servicio" className={s.end}>
    <div className={s.wrap}>
    <div className={ads.outro}>
     <div data-illuminate="" className={ads.invitation}>
      <img src={base+"/media/portadas/pymes-1440.webp"} srcSet={base+"/media/portadas/pymes-720.webp 720w, "+base+"/media/portadas/pymes-1440.webp 1440w"} sizes="100vw" loading="lazy" decoding="async" alt="" width="1440" height="960"/>
      <span className={ads.tag}>Tu campaña de Google Ads</span>
      <h2>Hablemos de tu negocio. <em>Diseñemos tu campaña</em></h2>
      <p>Contanos qué vendés y dónde querés conseguir clientes. Analizamos las oportunidades y te proponemos cómo empezar.</p>
     </div>
     <ContactChoice/>
    </div>
    <nav aria-label="Servicios relacionados">{related.map(item=><a key={item.slug} href={base+"/"+item.slug+"/"}>{item.title} {item.accent}</a>)}</nav>
   </div></section>
  </main></CampaignScope>
  <SharedFooter/>
 </>;
}
