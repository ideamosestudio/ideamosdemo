import SiteHeader from "../../components/SiteHeader";
import {SharedFooter} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import {createPageMetadata} from "../../lib/seo";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {Signs,Migration,Voices} from "./Editorial";
import {Boot,Compare,Guide,Estimate,SearchDemo} from "./Tools";
import {Contact,Follow} from "./Review";
import {planPrices} from "../../lib/plan-prices";
import ArrowIcon from "../../components/ArrowIcon";
import s from "./page.module.css";

const path="/rediseno-web/";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const title="Rediseño de páginas web en Argentina | Ideamos";
const description="Rediseñamos tu web para que muestre lo que vendés hoy. Revisamos SEO, contenido y consultas antes de migrar. Compará el antes y el después de Redmix.";
export const metadata=createPageMetadata({title,description,path,image:"/media/rediseno/social.jpg",imageAlt:"Rediseño web de Ideamos"});
const contact="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Quiero cotizar el rediseño de mi página web. Les paso el enlace para que la veamos juntos.");
const faq=[
 ["¿Cuánto cuesta rediseñar una página web?","Una web de cinco servicios con textos al día requiere otro trabajo que una tienda con cientos de productos. Para cotizar, pasanos la URL, qué querés cambiar y qué sistemas tienen que seguir conectados. La propuesta separa diseño, contenido, desarrollo y migración según corresponda."],
 ["¿Cuánto tarda y qué pasa mientras tanto?","Definimos el plazo al revisar las plantillas, el volumen de contenido y quién aprueba cada etapa. Trabajamos en una versión de prueba mientras tu sitio sigue publicado. Antes del cambio acordamos una ventana de publicación y cómo volver atrás si algo falla."],
 ["¿Voy a perder posiciones en Google?","Puede haber variaciones. Antes de mover una página, revisamos sus búsquedas, enlaces y visitas. Mantenemos su dirección cuando se puede. Si cambia, preparamos una redirección permanente a la página equivalente y controlamos la indexación en Search Console."],
 ["¿Puedo conservar mi dominio y mis correos?","Sí. Cambiar la web no exige cambiar de dominio. Si también se muda el hosting, hay que identificar quién gestiona el correo y preservar sus registros DNS antes de apuntar el sitio al nuevo servidor."],
 ["¿Pueden trabajar sobre mi WordPress o WooCommerce?","Primero revisamos el tema, las extensiones y los accesos disponibles. En una tienda probamos el recorrido desde la ficha hasta el pago, los envíos y los avisos de compra antes de decidir qué reemplazar."],
 ["¿Cómo sabemos si el cambio funcionó?","Acordamos qué cuenta como una buena consulta. Después comparamos períodos similares y cruzamos los formularios y clics en WhatsApp con las conversaciones que ventas pudo presupuestar. Un clic por sí solo no confirma una venta."]
];
export default function Redesign(){
  return <>
    <SiteHeader solid/>
    <PageStructuredData name="Rediseño de páginas web" path={path} description={description} serviceType="Rediseño y migración de sitios web"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))})}}/>
    <main className={s.page} data-native-scroll data-sector="rediseno">
      <header id="hero" className={s.hero}><div className={s.grid}>
        <div><h1 className={s.label}>Rediseño de páginas web</h1>
          <p className={s.headline}>Tu negocio<br/>creció.<br/><em>¿Y tu web?</em></p>
          <p>Si después de pasar tu web tenés que mandar un audio para explicar qué hacés, es hora de revisarla.</p>
          <div className={s.links}><a className={s.cta} href={contact}>Cotizar rediseño <span aria-hidden="true"><ArrowIcon/></span></a><a href="#revision">Analizar mi web <ArrowIcon direction="down"/></a></div>
        </div>
        <div className={s.monitor}><picture><source media="(max-width:640px)" srcSet={base+"/media/rediseno/monitor-640.webp"}/><img src={base+"/media/rediseno/monitor-1200.webp"} width="1200" height="1200" alt="" fetchPriority="high"/></picture>
          <Boot/>
        </div>
      </div></header>
      <Signs/>
      <Compare/>
      <Estimate/>
      <aside className={s.domain}><div className={s.wrap}>
      <p>Tu competencia renovó su web.<br/>Vos renovaste <em>el dominio.</em></p>
      <a className={s.textLink} href="#revision">Revisá tu web <ArrowIcon/></a></div></aside>
      <SearchDemo/>
      <Migration/>
      <Guide/>
      <section id="precios"><div className={s.wrap}>
        <p className={s.label}>Inversión y plazos</p><h2>¿Cuánto sale renovar tu web?</h2>
        <p>Estos son los precios de partida de nuestros planes en pesos argentinos. Para un rediseño, cotizamos por separado lo que hay que migrar, reescribir o conectar.</p>
        <div className={s.prices}>{planPrices.map(({name,detail,price})=><a key={name} href={base+"/precios/"}><h3>{name} <ArrowIcon/></h3><span>{detail}</span><small>Desde</small><strong>{price}</strong></a>)}</div>
        <div className={s.deadline}><div><h3>¿Cuándo se publica?</h3><p>Pasame tu web y la fecha que tenés en mente. Revisamos cuántas páginas cambian, qué material está listo y qué hay que probar. Con eso definimos una fecha para el primer diseño y otra para salir en línea.</p></div>
        <a className={s.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Quisiera saber cuánto cuesta rediseñar mi web y cuándo podríamos publicarla.")}>Pedir precio y fecha <ArrowIcon/></a></div>
        <a className={s.textLink} href={base+"/blog/seo/renovacion-de-sitio-web-2026-seo-conversiones/"}>Qué revisar antes de renovar tu web <ArrowIcon/></a>
      </div></section>
      <section id="casos" className={s.cases}><div className={s.wrap}><p className={s.label}>Portfolio</p><h2>Dos maneras de ordenar una oferta.</h2>
        <div className={s.pair}>{[
          ["almat","ALMAT","¿Qué abertura queda bien en mi casa?","La foto del ambiente terminado orienta a quien todavía no conoce el nombre del perfil."],
          ["krk-latinoamericana","KRK Latinoamericana","¿Buscás un repuesto o una planta completa?","El menú bilingüe separa la compra de componentes de los proyectos de ingeniería."]
        ].map(([slug,name,question,text])=><a key={slug} href={base+"/casos-de-exito/"+slug+"/"}><img src={base+"/portfolio/assets/thumbLarge-"+slug+".webp"} srcSet={base+"/media/sectores/preview/"+slug+".webp 720w, "+base+"/portfolio/assets/thumbLarge-"+slug+".webp 1100w"} sizes="(max-width:850px) 88vw,42vw" width="1200" height="833" loading="lazy" alt=""/><b>{name} <ArrowIcon/></b><h3>{question}</h3><p>{text}</p></a>)}</div>
      </div></section>
      <Voices/>
      <section><div className={s.grid}><div><p className={s.label}>Preguntas frecuentes</p><h2>Antes de tocar tu sitio.</h2>
      <a className={s.textLink} href={base+"/posicionamiento-web/"}>Cómo trabajamos el SEO <ArrowIcon/></a></div>
      <div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
      <Contact/><Follow/>
    </main>
    <SharedFooter/>
  </>
}
