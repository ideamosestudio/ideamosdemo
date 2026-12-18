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
const faq=[
 ["¿Cuánto cuesta rediseñar una página web en Argentina?","Depende de qué se pueda conservar. Para darte un precio en pesos, revisamos tu web, cuántas páginas hay que cambiar y qué funciones necesitás. El presupuesto detalla qué incluye cada etapa y cuánto cuesta."],
 ["¿Conviene actualizar mi página web o hacerla de nuevo?","Si tus clientes encuentran lo que buscan y pueden contactarte, quizás alcance con renovar la portada o los textos. Si el sitio falla en el celular o ya no te permite publicar productos, evaluamos un rediseño integral."],
 ["¿Cuánto tarda el rediseño y qué pasa mientras tanto?","Tu sitio sigue publicado mientras trabajamos en una versión de prueba. Antes de arrancar acordamos las entregas y la fecha de publicación según las secciones, los contenidos y las conexiones que haya que probar."],
 ["¿Cómo cuidan mi posicionamiento en Google al cambiar de web?","Revisamos qué páginas reciben visitas y consultas. Conservamos sus direcciones cuando es posible. Si cambian, redirigimos cada enlace a su página nueva y verificamos en Search Console que Google pueda encontrarla. Las posiciones pueden variar."],
 ["¿Puedo renovar mi web sin dejar WordPress?","Sí, si el tema y los complementos permiten hacer los cambios y mantener el sitio actualizado. Revisamos tu instalación antes de recomendar una migración."],
 ["¿Qué incluye el rediseño de una tienda online?","Revisamos cómo se buscan los productos, cómo se eligen las variantes y dónde se abandona la compra. En WooCommerce también probamos los pagos, los envíos y los avisos de pedido. Si cambiás de plataforma, acordamos qué datos trasladar."]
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
      <More label="Preguntas frecuentes sobre rediseño web"><section data-faq-panel=""><div className={s.grid}><div><p className={s.label}>Preguntas frecuentes</p><h2>Antes de contratar un rediseño web</h2>
      <p>Si todavía no tenés sitio, conocé nuestro servicio de <a className={s.inline} href={base+"/diseno-web-autoadministrable/"}>diseño web para empresas</a>. Si vendés por internet, mirá cómo trabajamos con <a className={s.inline} href={base+"/desarrollo-tiendas-woocommerce/"}>tiendas WooCommerce</a>.</p>
      <a className={s.textLink} href={base+"/agencia-posicionamiento-seo/#prueba"}>Revisá qué páginas atraen consultas</a></div>
      <div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section></More>
      <Contact/><Follow/></Intent>
    </main>
    <SharedFooter/>
  </>
}
