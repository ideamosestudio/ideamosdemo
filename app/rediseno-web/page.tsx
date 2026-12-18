import LandingSignals from "../../components/LandingSignals";
import Reveal from "../../components/Reveal";
import More from "../../components/More";
import workshopStyle from "../../components/workshop-service.module.css";
import Workshop from "../../components/Workshop";
import Agreement from "../../components/Agreement";
import SiteHeader from "../../components/SiteHeader";
import {SharedFooter} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import {createPageMetadata} from "../../lib/seo";
import BrandCarousel from "../diseno-web-industrial/BrandCarousel";
import {Signs,Migration,Voices} from "./Editorial";
import {Compare,Guide,Estimate,SearchDemo} from "./Tools";
import {Contact,Follow,QuickReview} from "./Review";
import {Projects,Scope} from "./Projects";
import {planPrices} from "../../lib/plan-prices";
import s from "./page.module.css";

const path="/rediseno-web/";
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const title="Rediseño de páginas web · Precios y casos | Ideamos";
const description="Rediseño web en Argentina para empresas con un sitio activo. Compará el antes y después, consultá precios y descargá un diagnóstico según tu tipo de web.";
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
      <LandingSignals />
      <header id="hero" className={s.hero}><div className={s.grid}>
        <div><h1 className={s.label}>Rediseño de páginas web</h1>
          <p className={s.headline}>¿Tu web te trae<br/><em>clientes?</em></p>
          <p>Rediseñamos tu web para que quien entra entienda qué ofrecés, vea por qué elegirte y pueda pedirte precio desde el celular.</p>
          <QuickReview/>
        </div>
        <div className={s.print}>
          <Reveal name="Redmix" before={base+"/media/redmix-antes-640.webp"} after={base+"/media/redmix-despues.webp"} priority/>
          <a href="#redmix"><span>Ejemplo de rediseño para nuestro cliente Redmix</span></a>
        </div>
      </div></header>
      <BrandCarousel/>
      <nav className={s.jump} aria-label="En esta página"><div className={s.wrap}>
        <a href="#orientacion">¿Necesito renovar?</a><a href="#redmix">Antes y después</a><a href="#precios">Precios</a><a href="#migracion">Migración y SEO</a><a href="#revision">Diagnóstico</a>
      </div></nav>
      <Guide/>
      <Compare/>
      <More label="Señales de que tu web necesita cambios"><Signs/></More>
      <More label="Cómo ayudar a tus clientes a elegir entre varios servicios"><Projects/></More>
      <Voices/>
      <section id="precios" className={s.investment}><div className={s.wrap}>
        <div className={s.quote}>
          <div>
            <p className={s.label}>Inversión y plazos</p>
            <h2>¿Cuánto cuesta renovar tu web?</h2>
            <p>A veces alcanza con renovar la portada y simplificar el contacto. Si también hay que trasladar el catálogo o cambiar la tienda, te detallamos el costo y los plazos de cada etapa.</p>
            <dl className={s.renovate}>{[["Diseño","Pantallas distintas, navegación en celular y formularios."],["Migración","Cantidad de páginas, productos, imágenes y enlaces que cambian."],["Servicios conectados","Pruebas de cobros, envíos, correo y sistemas de gestión."]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <details><summary>Ver precios de sitios nuevos como referencia</summary><p>El rediseño se cotiza por separado según tu sitio actual.</p><div className={s.rates}>
              <div><span>Plan de referencia</span><span>Desde · ARS</span></div>
              {planPrices.map(({name,detail,price})=><div key={name}>
                <div><strong>{name}</strong><small>{detail}</small></div><b>{price}</b>
              </div>)}
            </div>
            <a className={s.textLink} href={base+"/precios/"}>Comparar los planes completos</a></details>
          </div>
          <Scope/>
        </div>
        <details className={s.sim}><summary>Simulá cuánto podrían aportar más consultas</summary><Estimate/>
          <a className={s.textLink} href={base+"/blog/seo/renovacion-de-sitio-web-2026-seo-conversiones/"}>Qué revisar antes de renovar tu web</a>
        </details>
      </div></section>
      <Migration/>
      <More label="Cómo leen tu web los asistentes de IA"><SearchDemo/></More>
      <More label="Decidí qué conservar de tu web"><Workshop layout={workshopStyle.sheet} id="rediseno"/></More>
      <Agreement kind={"rediseno"}/>
      <section><div className={s.grid}><div><p className={s.label}>Preguntas frecuentes</p><h2>Qué revisar antes de cambiar tu web.</h2>
      <p>Si todavía no tenés una web, conocé nuestro servicio de <a className={s.inline} href={base+"/diseno-web-autoadministrable/"}>diseño web para empresas</a>.</p>
      <a className={s.textLink} href={base+"/agencia-posicionamiento-seo/#prueba"}>Revisá qué páginas atraen consultas</a></div>
      <div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
      <Contact/><Follow/>
    </main>
    <SharedFooter/>
  </>
}
