import {sectors,sectorPath} from "../../lib/industrial-sectors";
import {projects} from "../../lib/industrial-cases";
import { Personalize, Sector, Pitch, SearchDemo, Comparison } from "./Experience";
import { industrialPosts } from "../../lib/blog-industrial";
import { testimonials } from "../../lib/testimonials";
import Surface from "./Surface";
import ProjectBrief from "./ProjectBrief";
import IndustrialProjects from "./IndustrialProjects";
import TypedSearch from "./TypedSearch";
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
  "Hola, Ideamos. Quiero conseguir más consultas comerciales con la web de mi empresa industrial. ¿Cómo podemos empezar?"
);
const path = serviceLinks.industrial.href;
const description = "Diseñamos páginas web para empresas industriales en Argentina. Elegí el tipo de sitio y probá cómo un catálogo técnico facilita la cotización B2B.";
export const metadata = createPageMetadata({
  title: "Diseño web industrial B2B en Argentina | Ideamos",
  description, path, image: "/media/industrial-social.jpg", imageAlt: "Ideamos · Diseño web industrial en Argentina",
});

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
    <Personalize><main className={s.page} data-native-scroll>
      <div className={s.progress} aria-hidden="true" />
      <section className={s.hero} id="hero">
        <div className={s.wrap}>
          <div className={s.intro}>
            <Sector />
            <h1>Diseño web <br/><em>industrial.</em></h1>
            <Pitch />
            <div className={s.actions}>
              <a className={s.button} href={contact} aria-label="Quiero más consultas comerciales"><span>Quiero más consultas<span className={s.qualifier}> comerciales</span></span> <ArrowIcon /></a>
              <a className={s.link} href="#catalogo">Probar el catálogo <ArrowIcon direction="down" /></a>
            </div>
          </div>
          <Surface>
            <span className={s.race} style={{backgroundImage: "url(" + asset("/media/rodamiento.webp") + ")"}} /><span className={s.shaft} style={{backgroundImage: "url(" + asset("/media/eje.webp") + ")"}} />
            <picture>
              <source media="(max-width: 480px), (orientation: landscape) and (max-width: 960px)" srcSet={asset("/media/industrial-640.webp") + " 640w, " + asset("/media/industrial-800.webp") + " 800w"} sizes="(orientation: landscape) 38vw, calc(100vw - 60px)" />
              <img src={asset("/media/industrial-1254.webp")} srcSet={asset("/media/industrial-640.webp") + " 640w, " + asset("/media/industrial-1254.webp") + " 1254w"} sizes="(max-width: 760px) 95vw, 55vw" width="1254" height="1254" alt="" fetchPriority="high" />
            </picture>
          </Surface>
        </div>
      </section>
      <div className={s.brands} role="group" aria-label="Clientes industriales">
        <div className={s.wrap}>
          {projects.map((project,i)=><a key={project.image} href={asset("/casos-de-exito/"+project.image+"/")} aria-label={"Ver caso de "+project.name}>
            <img src={asset("/media/industrial/"+["krk","almat","redmix","cyl","mr"][i]+".webp")} width="145" height="50" alt="" decoding="async" loading="lazy" />
            {project.image==="mr-ingenieria-estructural" && <span>MR Ingeniería<small>Estructural</small></span>}
          </a>)}
        </div>
      </div>
      <nav className={s.index} aria-label="En esta página">
        <div className={s.wrap}>
          <a href="#seo-industrial">SEO industrial</a>
          <a href="#catalogo">Probar el catálogo</a>
          <a href="#opciones">Qué web elegir</a>
          <a href="#sectores">Tu industria</a>
          <a href="#alcance">Qué incluye</a>
          <a href="#preguntas-industria">Preguntas frecuentes</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#cotizador">Cotizar mi web</a>
          <a href="#diagnostico">Diagnóstico gratis</a>
        </div>
      </nav>
      <section className={s.process} id="seo-industrial">
        <div className={s.wrap}>
          <div>
            <p className={s.label}>SEO para empresas industriales</p>
            <h2>Tu cliente conoce la pieza. ¿Ya te conoce a vos?</h2>
            <p className={s.body}>Organizamos tu web según cómo busca un comprador industrial. Por aplicación, por medida o por proceso.</p>
            <a className={s.link} href={asset("/posicionamiento-web/")}>Cómo trabajamos el SEO <ArrowIcon /></a>
          </div>
          <div>
          <div className={s.searches}>
            {["Rodillos para cintas transportadoras", "Rodillo de acero de 600 mm", "Mecanizado CNC bajo plano"].map((query, index) =>
              <div key={query}><svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>{index === 0 ? <TypedSearch query={query} /> : query}</div>
            )}
          </div><SearchDemo />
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
      <section className={s.options} id="opciones">
        <div className={s.wrap}>
          <p className={s.label}>Cómo elegir</p>
          <h2>¿Qué web va con tu negocio?</h2>
          <div className={s.choices}>
            {options.map(option => <Surface key={option.kind} href={option.href}>
              <picture>
                <source media="(max-width: 760px)" srcSet={asset(`/media/industrial-${option.kind}-280.webp`)} />
                <img className={s.product} src={asset(`/media/industrial-${option.kind}.webp`)} width="520" height="520" loading="lazy" decoding="async" alt="" />
              </picture>
              <h3>{option.title}</h3>
              <p>{option.copy}</p>
              <span>{option.action} <ArrowIcon /></span>
            </Surface>)}
          </div>
        </div>
      </section>
      <section className={s.sectors} id="sectores" aria-labelledby="rubro">
        <div className={s.wrap}>
          <div><p className={s.label}>Diseño web por sector</p>
            <h2 id="rubro">¿En qué industria trabajás?</h2>
          </div>
          <div>{sectors.map((item,i)=><a key={item.slug} href={asset(sectorPath(item.slug))}><small>0{i+1}</small>{item.name}<ArrowIcon /></a>)}</div>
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
      <IndustrialProjects />
      <section className={s.voices} id="clientes" aria-labelledby="voces">
        <div className={s.wrap}>
          <Comparison />
          <h2 className={s.label} id="voces">En palabras de nuestros clientes</h2>
          <div className={s.quotes}>
            {testimonials.filter(person => ["Pablo Avila", "Rodolfo Merino"].includes(person.name)).map(person =>
              <figure key={person.name}>
                <blockquote>“{person.quote}”</blockquote>
                <a className={s.caseLink} href={person.site} target="_blank" rel="noopener noreferrer">
                  {person.name === "Pablo Avila" ? "Explorá las 4 líneas de neumáticos de CYL" : "Mirá las obras de MR en hormigón y metal"} <ArrowIcon />
                </a>
                <figcaption>
                  <img src={asset(person.avatar)} alt="" width="52" height="52" loading="lazy" decoding="async" />
                  <div><strong>{person.name}</strong><span>{person.role}</span></div>
                  <a href={asset(person.video)} target="_blank" rel="noopener noreferrer" data-client={person.video.split("/").pop()?.split(".")[0]}
                    aria-label={`Ver video de ${person.name} en otra pestaña`}>Ver video <ArrowIcon /></a>
                </figcaption>
              </figure>)}
          </div>
          <details className={s.guides}>
            <summary>5 guías para vender mejor en la industria</summary>
            {industrialPosts.map(post => <a key={post.slug} href={asset("/blog/" + post.slug + "/")}>{post.title} <ArrowIcon /></a>)}
          </details>
        </div>
      </section>
      <ProjectBrief />
      <section className={s.invite} id="cierre">
        <img className={s.cnc} src={asset("/media/industrial-cnc-1920.webp")}
          srcSet={asset("/media/industrial-cnc-960.webp") + " 960w, " + asset("/media/industrial-cnc-1920.webp") + " 1920w"}
          sizes="100vw" width="1920" height="800" alt="" loading="lazy" decoding="async" />
        <div className={s.wrap}>
          <h2>Tu competencia también hace un buen trabajo.<br/><em>¿Quién recibe las consultas?</em></h2>
          <p>Mostranos tu web. Revisamos qué encuentra un comprador, dónde duda y qué cambiaríamos primero para que te pida presupuesto.</p>
          <a className={s.button} href="#diagnostico" data-origin="cierre">Quiero revisar mi web <ArrowIcon direction="up" /></a>
        </div>
      </section>
    </main></Personalize>
    <SharedFooter />
  </>;
}
