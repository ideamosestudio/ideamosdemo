import { Assembly } from "./Diagrams";
import CatalogExample from "./CatalogExample";
import SiteHeader from "../../components/SiteHeader";
import { SharedFooter } from "../../components/SharedHomeSections";
import ArrowIcon from "../../components/ArrowIcon";
import PageStructuredData from "../../components/PageStructuredData";
import ServiceGuide from "../../components/ServiceGuide";
import { createPageMetadata } from "../../lib/seo";
import { serviceLinks } from "../../lib/service-guides";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";
import s from "./industrial.module.css";

const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
const contact = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(
  "Hola, Ideamos. Quiero conversar sobre el diseño del sitio web de nuestra empresa industrial."
);
const path = serviceLinks.industrial.href;
const description = "Diseñamos páginas web para empresas industriales en Argentina. Explorá proyectos reales y probá cómo un catálogo técnico genera pedidos de cotización B2B.";
export const metadata = createPageMetadata({
  title: "Diseño web industrial B2B en Argentina | Ideamos",
  description, path, image: "/media/industrial-social.jpg", imageAlt: "Ideamos · Diseño web industrial en Argentina",
});

const projects = [
  {
    name: "KRK Latinoamericana", sector: "Ingeniería", image: "krk-latinoamericana",
    url: "https://ideamosestudio.github.io/krk-latinoamericana/",
    copy: "Un menú bilingüe separa la búsqueda de componentes de los proyectos de ingeniería.",
  },
  {
    name: "Redmix", sector: "Hormigón elaborado", image: "redmix",
    url: "https://redmix.com.ar/",
    copy: "Hormigón, traslado y bombeo. Cada servicio tiene su propia consulta por WhatsApp.",
  },
  {
    name: "Mosaicos MC", sector: "Revestimientos", image: "mosaicos-mc-web",
    url: "https://estudioideamos.github.io/mosaicos-mc-web/",
    copy: "Un catálogo por líneas de producto, con obras terminadas y material para descargar.",
  },
];

const options = [
  { kind: "catalog", title: "Catálogo técnico", copy: "Cotizás por volumen. Tu cliente elige piezas, medidas y cantidades.", href: "#catalogo", action: "Probá el catálogo" },
  { kind: "store", title: "Tienda online B2B", copy: "Tus distribuidores consultan stock, ven sus precios y repiten pedidos.", href: asset("/tiendas-online/"), action: "Conocé las tiendas B2B" },
  { kind: "service", title: "Web de servicios", copy: "Fabricás bajo plano. Mostrá procesos, materiales y capacidad de planta.", href: contact, action: "Contanos qué fabricás" },
] as const;

const scope = [
  ["Contenido técnico", "Convertimos tus planos y catálogos en fichas que tu equipo de ingeniería valida antes de publicar."],
  ["Diseño y desarrollo", "Diseñamos para celular y escritorio. Según tu catálogo, sumamos filtros, descargas y pedidos con varias referencias."],
  ["Medición de consultas", "Podemos identificar qué productos generan contactos y cruzarlos con los presupuestos que preparó ventas."],
];

export default function IndustrialPage() {
  return <>
    <PageStructuredData name="Diseño web industrial" description={description} path={path} serviceType="Diseño web para fabricantes y proveedores industriales B2B" />
    <SiteHeader />
    <main className={s.page} data-native-scroll>
      <section className={s.hero}>
        <div className={s.wrap}>
          <div className={s.intro}>
            <p className={s.label}>Ideamos · Argentina</p>
            <h1>Diseño web <br/><em>industrial.</em></h1>
            <p className={s.lead}>Diseñamos sitios para fabricantes y proveedores B2B. Tu cliente encuentra la pieza que busca y tu equipo recibe un pedido con modelo, medidas y cantidad.</p>
            <div className={s.actions}>
              <a className={s.button} href={contact}>Cotizá tu sitio web <ArrowIcon /></a>
              <a className={s.link} href="#proyectos">Ver trabajos <ArrowIcon direction="down" /></a>
            </div>
          </div>
          <div className={s.art} aria-hidden="true">
            <img src={asset("/media/industrial-1254.webp")} srcSet={asset("/media/industrial-640.webp") + " 640w, " + asset("/media/industrial-1254.webp") + " 1254w"} sizes="(max-width: 760px) 95vw, 55vw" width="1254" height="1254" alt="" fetchPriority="high" />
          </div>
        </div>
      </section>
      <nav className={s.index} aria-label="En esta página">
        <div className={s.wrap}>
          <a href="#proyectos">Proyectos</a>
          <a href="#opciones">Qué web elegir</a>
          <a href="#catalogo">Probar el catálogo</a>
          <a href="#seo-industrial">SEO industrial</a>
          <a href="#alcance">Qué incluye</a>
          <a href="#preguntas-industria">Preguntas frecuentes</a>
        </div>
      </nav>
      <section className={s.work} id="proyectos">
        <div className={s.wrap}>
          <p className={s.label}>Proyectos de Ideamos</p>
          <h2>Sitios web industriales <br/>que diseñamos.</h2>
          <div className={s.grid}>
            {projects.map(project => <article key={project.image}>
              <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={"Ver el sitio de " + project.name + " (nueva pestaña)"}>
                <div className={s.shot}>
                  <img src={asset("/portfolio/assets/thumbLarge-" + project.image + ".webp")}
                    srcSet={asset("/portfolio/assets/thumb-" + project.image + ".webp") + " 480w, " + asset("/portfolio/assets/thumbLarge-" + project.image + ".webp") + (project.image === "krk-latinoamericana" ? " 1100w" : " 1200w")}
                    sizes="(max-width: 760px) 90vw, 30vw" alt={`Portada del sitio de ${project.name} · ${project.sector}`} width="1200" height="833" loading="lazy" decoding="async" />
                </div>
                <span className={s.sector}>{project.sector}</span>
                <h3>{project.name}<ArrowIcon /></h3>
              </a>
              <p>{project.copy}</p>
            </article>)}
          </div>
          <a className={s.link} href={asset("/portfolio/")}>Explorá el portfolio completo <ArrowIcon direction="right" /></a>
        </div>
      </section>
      <section className={s.options} id="opciones">
        <div className={s.wrap}>
          <p className={s.label}>Cómo elegir</p>
          <h2>¿Qué web va con tu negocio?</h2>
          <div className={s.choices}>
            {options.map(option => <a key={option.kind} href={option.href}>
              <img className={s.product} src={asset(`/media/industrial-${option.kind}.webp`)} width="520" height="520" loading="lazy" decoding="async" alt="" />
              <h3>{option.title}</h3>
              <p>{option.copy}</p>
              <span>{option.action} <ArrowIcon /></span>
            </a>)}
          </div>
        </div>
      </section>
      <section className={s.example} id="catalogo">
        <div className={s.wrap}>
          <div>
            <p className={s.label}>Catálogo técnico interactivo</p>
            <h2>La diferencia entre “¿precio?” y un pedido que podés cotizar.</h2>
            <p className={s.body}>Probá cambiar el largo, el material o la cantidad. Mirá cómo se arma la consulta que recibiría tu equipo comercial.</p>
            <p className={s.note}>Es una demostración con un producto ficticio. No se envían datos.</p>
          </div>
          <CatalogExample />
        </div>
      </section>
      <section className={s.process} id="seo-industrial">
        <div className={s.wrap}>
          <div>
            <p className={s.label}>SEO para empresas industriales</p>
            <h2>Tu cliente conoce la pieza. ¿Ya te conoce a vos?</h2>
            <p className={s.body}>Organizamos tu web según cómo busca un comprador industrial. Por aplicación, por medida o por proceso.</p>
            <a className={s.link} href={asset("/posicionamiento-web/")}>Cómo trabajamos el SEO <ArrowIcon /></a>
          </div>
          <div className={s.searches}>
            {["Rodillos para cintas transportadoras", "Rodillo de acero de 600 mm", "Mecanizado CNC bajo plano"].map(query =>
              <div key={query}><svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>{query}</div>
            )}
          </div>
        </div>
      </section>
      <section className={s.scope} id="alcance">
        <div className={s.wrap}>
          <Assembly />
          <div>
            <p className={s.label}>Qué incluye</p>
            <h2>Tu web industrial, <br/>pieza por pieza.</h2>
            {scope.map(([title, copy], i) => <details key={title} name="industrial-scope">
              <summary><span>0{i+1}</span>{title}</summary>
              <p>{copy}</p>
            </details>)}
          </div>
        </div>
      </section>
      <div className={s.faq} id="preguntas-industria"><ServiceGuide service="industrial" /></div>
      <section className={s.invite}>
        <img className={s.cnc} src={asset("/media/industrial-cnc-1920.webp")}
          srcSet={asset("/media/industrial-cnc-960.webp") + " 960w, " + asset("/media/industrial-cnc-1920.webp") + " 1920w"}
          sizes="100vw" width="1920" height="800" alt="" loading="lazy" decoding="async" />
        <div className={s.wrap}>
          <h2>¿Nos mostrás <br/><em>qué fabricás?</em></h2>
          <p>Mandanos una ficha o el enlace a tu web. Pensemos juntos cómo pasar de la primera búsqueda al pedido de cotización.</p>
          <a className={s.button} href={contact}>Hablemos por WhatsApp <ArrowIcon /></a>
        </div>
      </section>
    </main>
    <SharedFooter />
  </>;
}
