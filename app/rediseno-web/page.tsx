import ServiceIcon from "../../components/ServiceIcon";
import "../house-style.css";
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
import {Migration,Voices,Projects} from "./Editorial";
import {Compare,Guide,Estimate} from "./Tools";
import {Contact,Follow,QuickReview} from "./Review";
import {Scope} from "./Projects";

import s from "./page.module.css";

const path="/rediseno-web/";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const title="Rediseño de Páginas Web en Argentina | Ideamos";
const description="¿Tu web quedó desactualizada o recibe pocas consultas? Rediseñamos tu sitio para ayudarte a vender más y cuidar tu posición en Google. Pedí presupuesto.";
export const metadata=createPageMetadata({title,description,path,image:"/media/rediseno/social.jpg",imageAlt:"Rediseño web de Ideamos"});
function FaqArrow(){
  return <svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 16 16 4M5 4h11v11"/>
  </svg>
}
const faqIcons=["brief","layers","flow","search","home","shop"] as const;
const faq=[
 ["¿Cuánto cuesta rediseñar mi web en Argentina?","El precio depende de cuántas páginas renovemos, qué funciones necesites y qué podamos conservar. Si nos pasás tu web, te cotizamos en pesos y detallamos el costo y el plazo de cada etapa.", "Ver qué incluye el presupuesto", "#detalle-presupuesto"],
 ["¿Alcanza con renovar algunas páginas?","Si tu web ya genera consultas, podemos empezar por la portada o el formulario. Si en el celular cuesta encontrar tus servicios o pedir precio, conviene revisar el sitio completo.", "Evaluar mi web", "#orientacion"],
 ["¿Cuánto tarda y qué pasa con mi web actual?","Tu web sigue publicada mientras probás la nueva. Antes de empezar acordamos una fecha de entrega según la cantidad de páginas, los contenidos y las integraciones que haya que probar."],
 ["¿Puedo perder visitas de Google?","Las posiciones pueden variar. Identificamos las páginas que te traen clientes y conservamos sus direcciones siempre que sea posible. Si una cambia, redirigimos el enlace y comprobamos que Google encuentre la nueva página."],
 ["¿Puedo seguir usando WordPress?","Sí, si tu instalación admite los cambios y se puede mantener actualizada. Revisamos el diseño y los complementos antes de recomendarte cambiar de plataforma."],
 ["¿Qué revisan en una tienda online?","Probamos una compra desde el celular, desde la búsqueda del producto hasta el pago. En WooCommerce también verificamos los envíos y los avisos de pedido. Si cambiás de plataforma, acordamos qué datos trasladar."]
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
          <p>Te ayudamos a renovar tu sitio web para que tus clientes vean la calidad de tu trabajo y puedan pedirte presupuesto desde el celular.</p>
          <QuickReview/>
        </div>
        <a className={s.renew} href="#orientacion" aria-label="Renovar mi web. Elegir qué mejorar">
          <img src={base+"/media/rediseno/tecla-base.webp"} srcSet={base+"/media/rediseno/tecla-base-960.webp 960w, "+base+"/media/rediseno/tecla-base-1080.webp 1080w, "+base+"/media/rediseno/tecla-base.webp 1280w"} sizes="(max-width:850px) min(135vw,710px), min(75vw,1240px)" width="1280" height="1024" alt="" fetchPriority="high" decoding="async"/>
          <img src={base+"/media/rediseno/tecla-cap.webp"} srcSet={base+"/media/rediseno/tecla-cap-960.webp 960w, "+base+"/media/rediseno/tecla-cap-1080.webp 1080w, "+base+"/media/rediseno/tecla-cap.webp 1280w"} sizes="(max-width:850px) min(135vw,710px), min(75vw,1240px)" width="1280" height="1024" alt="" fetchPriority="high" decoding="async"/>
        </a>
      </div></header>
      <BrandCarousel/>
      <nav className={s.jump} aria-label="En esta página"><div className={s.wrap}>
        <a href="#orientacion">¿Necesito renovar?</a><a href="#redmix">Antes y después</a><a href="#precios">Precios</a><a href="#migracion">Migración y SEO</a><a href="#revision">Diagnóstico</a>
      </div></nav>
      <Guide/>
      <Compare/>
      <Voices/>
      <Projects/>
      <section id="precios" className={s.investment}><div className={s.wrap}>
        <Scope/>
        <details className={s.sim}><summary>Estimá cuánto podrías facturar con más consultas</summary><Estimate/>
          <a className={s.textLink} href={base+"/blog/seo/renovacion-de-sitio-web-2026-seo-conversiones/"}>Qué revisar antes de renovar tu web</a>
        </details>
      </div></section>
      <Migration/>
      <More label="Preparar una consulta detallada"><Agreement kind={"rediseno"}/><More label="Decidí qué conservar y guardá tu plan"><Workshop layout={workshopStyle.sheet} id="rediseno"/></More></More>
      <More label="Preguntas frecuentes sobre rediseño web">
        <section id="preguntas-frecuentes" data-faq-panel="" aria-labelledby="faq-redisenio">
          <article className={s.faqLayout}>
            <div className={s.faqIntro}>
              <p className={s.label}>Preguntas frecuentes</p>
              <h2 id="faq-redisenio">Antes de contratar un rediseño web</h2>
              <p>Pasanos tu web y contanos qué querés mejorar. Te orientamos sobre qué cambiar y qué conservar.</p>
              <a className={s.cta} href="#consulta-web">Consultar por mi web <FaqArrow/></a>
            </div>
            <div className={s.faqList}>
              {faq.map(([q,a,label,href],i)=><details key={q} open={i===0}>
                <summary><ServiceIcon name={faqIcons[i]} size={29}/>{q}</summary>
                <div><p>{a}</p>{href && <a href={href}>{label}<FaqArrow/></a>}</div>
              </details>)}
            </div>
            <nav className={s.faqLinks} aria-label="Servicios relacionados">
              <a href={base+"/diseno-web-autoadministrable/"}>Diseño web para empresas <FaqArrow/></a>
              <a href={base+"/desarrollo-tiendas-woocommerce/"}>Tiendas WooCommerce <FaqArrow/></a>
              <a href={base+"/agencia-posicionamiento-seo/#prueba"}>Evaluá tu visibilidad en Google <FaqArrow/></a>
            </nav>
          </article>
        </section>
      </More>
      <Contact/><Follow/></Intent>
    </main>
    <SharedFooter/>
  </>
}
