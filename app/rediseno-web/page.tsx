import workshopStyle from "../../components/workshop-service.module.css";
import Workshop from "../../components/Workshop";
import Motion from "./Motion";
import LandingSignals from "../../components/LandingSignals";
import More from "../../components/More";
import {Intent} from "./Intent";
import Agreement from "../../components/Agreement";
import SiteHeader from "../../components/SiteHeader";
import {SharedFooter} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import {createPageMetadata} from "../../lib/seo";
import BrandCarousel from "../diseno-web-industrial/BrandCarousel";
import {Migration,Voices} from "./Editorial";
import {Compare,Guide,Estimate} from "./Tools";
import {Contact,Follow,QuickReview} from "./Review";
import {Projects,Scope} from "./Projects";

import s from "./page.module.css";

const path="/rediseno-web/";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const title="Rediseño de páginas web en Argentina | Ideamos";
const description="Renová tu web para recibir más consultas. Compará un antes y después, evaluá qué cambiar y pedí un presupuesto de rediseño web con migración y SEO.";
export const metadata=createPageMetadata({title,description,path,image:"/media/rediseno/social.jpg",imageAlt:"Rediseño web de Ideamos"});
const faq=[
 ["¿Cuánto cuesta rediseñar una página web?","El precio de un sitio nuevo sirve como referencia. Para renovar uno existente también contamos las páginas que hay que migrar, las direcciones que cambian y las integraciones que tenemos que probar. Para cotizar, pasanos la URL, qué querés cambiar y qué sistemas tienen que seguir conectados. La propuesta separa diseño, contenido, desarrollo y migración según corresponda."],
 ["¿Cuánto tarda el rediseño y qué pasa mientras tanto?","Definimos el plazo al revisar las plantillas, el volumen de contenido y quién aprueba cada etapa. Trabajamos en una versión de prueba mientras tu sitio sigue publicado. Antes del cambio acordamos una ventana de publicación y cómo volver atrás si algo falla."],
 ["¿Cómo rediseñar mi web sin perder posicionamiento en Google?","Nadie puede garantizar que los puestos se mantengan. Antes de mover una página, revisamos sus búsquedas, enlaces y visitas. Mantenemos su dirección cuando se puede. Si cambia, preparamos una redirección permanente a la página equivalente y controlamos la indexación en Search Console."],
 ["¿Puedo conservar mi dominio y mis correos?","Sí. Cambiar la web no exige cambiar de dominio. Si también se muda el hosting, hay que identificar quién gestiona el correo y preservar sus registros DNS antes de apuntar el sitio al nuevo servidor."],
 ["¿Se puede modernizar una web antigua sin cambiar WordPress o WooCommerce?","Primero revisamos el tema, las extensiones y los accesos disponibles. En una tienda probamos el recorrido desde la ficha hasta el pago, los envíos y los avisos de compra antes de decidir qué reemplazar."],
 ["¿Cómo sabemos si el cambio funcionó?","Acordamos qué cuenta como una buena consulta. Después comparamos períodos similares y cruzamos los formularios y clics en WhatsApp con las conversaciones que ventas pudo presupuestar. Un clic por sí solo no confirma una venta."]
];
export default function Redesign(){
  return <>

    <SiteHeader solid/>
    <PageStructuredData name="Rediseño de páginas web" path={path} description={description} serviceType="Rediseño y migración de sitios web"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))})}}/>
    <main id="inicio" data-landing="rediseno" className={s.page} data-native-scroll data-sector="rediseno">
      <Intent><LandingSignals /><Motion/>
      <header id="hero" className={s.hero}><div className={s.grid}>
        <div><h1 className={s.label}>Rediseño de páginas web</h1>
          <p className={s.headline}>Tu empresa<br/>evolucionó.<br/><em>¿Tu web también?</em></p>
          <p>Rediseñamos tu web para que tus clientes vean la calidad de tu trabajo y puedan pedirte presupuesto desde el celular.</p>
          <QuickReview/>
        </div>
        <a className={s.renew} href="#orientacion" aria-label="Renovar mi web. Elegir qué mejorar">
          <img src={base+"/media/rediseno/tecla-base.webp"} width="1280" height="1024" alt="" fetchPriority="high"/>
          <img src={base+"/media/rediseno/tecla-cap.webp"} width="1280" height="1024" alt="" fetchPriority="high"/>
        </a>
      </div></header>
      <BrandCarousel/>
      <nav className={s.jump} aria-label="En esta página"><div className={s.wrap}>
        <a href="#orientacion">¿Necesito renovar?</a><a href="#redmix">Antes y después</a><a href="#precios">Precios</a><a href="#migracion">Migración y SEO</a><a href="#revision">Diagnóstico</a>
      </div></nav>
      <Guide/>
      <Compare/>
      <Voices/>
      <details className={s.portfolio} data-deeper="">
        <summary>
          <span className={s.portTitle}>Otros proyectos
            <span><b>Ver detalles</b><b>Cerrar detalles</b></span>
          </span>
          {["almat","krk"].map((brand,index)=><span key={brand} className={s.projectScene}>
            <img loading="lazy" src={base+"/media/rediseno/"+(index?"terminal":"cerramientos")+".webp"} alt=""/>
            <img loading="lazy" src={base+"/media/industrial/"+brand+".webp"} alt={brand.toUpperCase()}/>
          </span>)}
        </summary>
        <Projects/>
      </details>
      <section id="precios" className={s.investment}><div className={s.wrap}>
        <Scope/>
        <details className={s.sim}><summary>Estimá cuánto podrías facturar con más consultas</summary><Estimate/>
          <a className={s.textLink} href={base+"/blog/seo/renovacion-de-sitio-web-2026-seo-conversiones/"}>Qué revisar antes de renovar tu web</a>
        </details>
      </div></section>
      <Migration/>
      <More label="Preparar una consulta detallada"><Agreement kind={"rediseno"}/><More label="Decidí qué conservar y guardá tu plan"><Workshop layout={workshopStyle.sheet} id="rediseno"/></More></More>
      <More label="Más dudas sobre el rediseño"><section><div className={s.grid}><div><p className={s.label}>Preguntas frecuentes</p><h2>Qué revisar antes de cambiar tu web.</h2>
      <p>Para tu primera web, conocé el servicio de <a className={s.inline} href={base+"/diseno-web-autoadministrable/"}>diseño web para empresas</a> o compará <a className={s.inline} href={base+"/diseno-web-para-pymes/#presupuesto"}>precios de diseño web para pymes</a>.</p>
      <a className={s.textLink} href={base+"/agencia-posicionamiento-seo/#prueba"}>Revisá qué páginas atraen consultas</a></div>
      <div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section></More>
      <Contact/><Follow/></Intent>
    </main>
    <SharedFooter/>
  </>
}
