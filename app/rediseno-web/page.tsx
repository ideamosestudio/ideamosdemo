import workshopStyle from "../../components/workshop-service.module.css";
import Workshop from "../../components/Workshop";
import Agreement from "../../components/Agreement";
import SiteHeader from "../../components/SiteHeader";
import {SharedFooter} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import {createPageMetadata} from "../../lib/seo";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import BrandCarousel from "../diseno-web-industrial/BrandCarousel";
import {Signs,Migration,Voices} from "./Editorial";
import {Boot,Compare,Guide,Estimate,SearchDemo} from "./Tools";
import {Contact,Follow} from "./Review";
import {Projects,Scope} from "./Projects";
import {planPrices} from "../../lib/plan-prices";
import ArrowIcon from "../../components/ArrowIcon";
import s from "./page.module.css";

const path="/rediseno-web/";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const title="Rediseño de páginas web en Argentina | Ideamos";
const description="Rediseño web en Argentina para empresas con un sitio activo. Compará el antes y después, consultá precios y descargá un diagnóstico según tu tipo de web.";
export const metadata=createPageMetadata({title,description,path,image:"/media/rediseno/social.jpg",imageAlt:"Rediseño web de Ideamos"});
const contact="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Quiero cotizar el rediseño de mi página web. Les paso el enlace para que la veamos juntos.");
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
    <link rel="preload" as="image" href={base+"/media/rediseno/monitor-520.avif"} type="image/avif" media="(max-width:640px)" fetchPriority="high"/>
    <SiteHeader solid/>
    <PageStructuredData name="Rediseño de páginas web" path={path} description={description} serviceType="Rediseño y migración de sitios web"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))})}}/>
    <main id="inicio" className={s.page} data-native-scroll data-sector="rediseno">
      <header id="hero" className={s.hero}><div className={s.grid}>
        <div><h1 className={s.label}>Rediseño de páginas web</h1>
          <p className={s.headline}>Tu negocio<br/>creció.<br/><em>¿Y tu web?</em></p>
          <p>Rediseñamos tu sitio para que se entienda qué ofrecés y cómo pedir presupuesto. Antes de cambiarlo, revisamos qué páginas ya te traen clientes.</p>
          <div className={s.links}><a className={s.cta} href={contact}>Cotizar rediseño <span aria-hidden="true"><ArrowIcon/></span></a><a href="#revision">Analizar mi web <ArrowIcon direction="down"/></a></div>
        </div>
        <div className={s.monitor}><picture><source media="(max-width:640px)" type="image/avif" srcSet={base+"/media/rediseno/monitor-520.avif"}/><source media="(max-width:640px)" srcSet={base+"/media/rediseno/monitor-640.webp"}/><img src={base+"/media/rediseno/monitor-1200.webp"} width="1200" height="1200" alt="" fetchPriority="high"/></picture>
          <Boot/>
        </div>
      </div></header>
      <BrandCarousel/>
      <nav className={s.jump} aria-label="En esta página"><div className={s.wrap}>
        <a href="#orientacion">¿Necesito renovar?</a><a href="#redmix">Antes y después</a><a href="#precios">Precios</a><a href="#migracion">Migración y SEO</a><a href="#revision">Diagnóstico</a>
      </div></nav>
      <Signs/>
      <Guide/>
      <Compare/>
      <Projects/>
      <Voices/>
      <section id="precios"><div className={s.wrap}>
        <p className={s.label}>Inversión y plazos</p><h2>¿Cuánto cuesta renovar una web en Argentina?</h2>
        <p>Estos son los precios de partida de nuestros planes en pesos argentinos. Para un rediseño, cotizamos por separado lo que hay que migrar, reescribir o conectar.</p>
        <div className={s.prices}>{planPrices.map(({name,detail,price})=><a key={name} href={base+"/precios/"}><h3>{name} <ArrowIcon/></h3><span>{detail}</span><small>Desde</small><strong>{price}</strong></a>)}</div>
        <Scope/>
        <details className={s.sim}><summary>Simulá cuánto podrían aportar más consultas</summary><Estimate/></details>
        <a className={s.textLink} href={base+"/blog/seo/renovacion-de-sitio-web-2026-seo-conversiones/"}>Qué revisar antes de renovar tu web <ArrowIcon/></a>
      </div></section>
      <Migration/>
      <SearchDemo/>
      <Workshop layout={workshopStyle.sheet} id="rediseno"/>
      <Agreement kind={"rediseno"}/>
      <section><div className={s.grid}><div><p className={s.label}>Preguntas frecuentes</p><h2>Antes de tocar tu sitio.</h2>
      <p>Si todavía no tenés una web, conocé nuestro servicio de <a className={s.inline} href={base+"/diseno-web-autoadministrable/"}>diseño web para empresas</a>.</p>
      <a className={s.textLink} href={base+"/posicionamiento-web/"}>Cómo trabajamos el SEO <ArrowIcon/></a></div>
      <div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
      <Contact/><Follow/>
    </main>
    <SharedFooter/>
  </>
}
