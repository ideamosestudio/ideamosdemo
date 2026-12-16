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
    copy: "Quien busca un componente para un transportador tiene una necesidad distinta de quien proyecta una terminal portuaria. Separamos ambos recorridos en el menú y los presentamos en español e inglés.",
  },
  {
    name: "Redmix", sector: "Hormigón elaborado", image: "redmix",
    url: "https://redmix.com.ar/",
    copy: "En una obra, elegir el hormigón es solo una parte del pedido. Por eso presentamos también las opciones de transporte y bombeo que el cliente necesita evaluar antes de cotizar.",
  },
  {
    name: "Mosaicos MC", sector: "Revestimientos", image: "mosaicos-mc-web",
    url: "https://estudioideamos.github.io/mosaicos-mc-web/",
    copy: "Un arquitecto puede empezar por el uso, como un borde de pileta, o por la terminación que busca. Organizamos el catálogo por líneas y lo acompañamos con obras y material descargable.",
  },
];

const steps = [
  ["Por aplicación", "Partimos de las preguntas que recibe ventas. Si un mismo equipo sirve para alimentos y minería, explicamos en qué condiciones funciona y mostramos una instalación de cada rubro."],
  ["Por modelo o medida", "Creamos páginas para las familias de productos y fichas con texto, medidas y planos. El comprador puede comparar variantes desde el celular y compartir un enlace preciso con ingeniería."],
  ["Por capacidad de fabricación", "Si trabajás a medida, mostramos procesos, materiales, tolerancias y ejemplos de piezas. Así, quien busca un proveedor puede evaluar si vale la pena enviarte un plano."],
];

export default function IndustrialPage() {
  return <>
    <PageStructuredData name="Diseño web industrial" description={description} path={path} serviceType="Diseño web para fabricantes y proveedores industriales B2B" />
    <SiteHeader />
    <main className={s.page}>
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
          <a href="#catalogo">Probar el catálogo</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#opciones">Qué web elegir</a>
          <a href="#alcance">Qué incluye</a>
          <a href="#guide-industrial">Preguntas frecuentes</a>
        </div>
      </nav>
      <section className={s.process}>
        <div className={s.wrap}>
          <div>
            <p className={s.label}>SEO para empresas industriales</p>
            <h2>¿Cómo te busca alguien que todavía no conoce tu marca?</h2>
            <p className={s.body}>Un responsable de mantenimiento escribe “rodillos de acero para cinta transportadora”. Si tu web solo dice “soluciones integrales para la industria”, le cuesta saber si llegó al lugar indicado.</p>
            <a className={s.link} href={asset("/posicionamiento-web/")}>Cómo trabajamos el posicionamiento SEO <ArrowIcon /></a>
          </div>
          <ol>{steps.map(([title, copy], i) => <li key={title}>
            <span>0{i + 1}</span><div><h3>{title}</h3><p>{copy}</p></div>
          </li>)}</ol>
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
      <section className={s.process} id="opciones">
        <div className={s.wrap}>
          <div>
            <p className={s.label}>Cómo elegir</p>
            <h2>¿Catálogo técnico, tienda B2B o web de servicios?</h2>
            <p className={s.body}>Tomá los últimos cinco pedidos que cerraste. ¿Qué tuvo que resolver tu equipo antes de confirmar el precio? Ahí está la pista para elegir qué desarrollar primero.</p>
          </div>
          <ol>
            <li><span>01</span><div><h3>Si el precio depende del pedido</h3><p>Un <a href="#catalogo">catálogo con solicitud de cotización</a> permite armar una lista de piezas sin publicar precios. Si el flete cambia el valor, pedí el destino junto con las cantidades.</p></div></li>
            <li><span>02</span><div><h3>Si tus distribuidores reponen stock</h3><p>Una <a href={asset("/tiendas-online/")}>tienda online B2B</a> tiene sentido cuando cada cliente puede ver su lista de precios, consultar disponibilidad y repetir un pedido sin esperar la respuesta de un vendedor.</p></div></li>
            <li><span>03</span><div><h3>Si fabricás bajo plano</h3><p>Una web de servicios puede resolverlo mejor. Mostrá qué materiales trabajás, qué dimensiones admite tu planta y qué controles hacés. Si los planos son confidenciales, ofrecé una vía de contacto antes de pedir archivos.</p></div></li>
          </ol>
        </div>
      </section>
      <section className={s.process} id="alcance">
        <div className={s.wrap}>
          <div>
            <p className={s.label}>Del proyecto a los resultados</p>
            <h2>¿Qué incluye el diseño de tu web industrial?</h2>
            <p className={s.body}>El punto de partida es una consulta real. La seguimos desde la búsqueda en Google hasta el mensaje que recibe ventas. Así definimos con tu equipo qué páginas, contenidos e integraciones presupuestar.</p>
          </div>
          <ol>
            <li><span>01</span><div><h3>Contenido técnico</h3><p>Revisamos catálogos, fotos y consultas con ingeniería y ventas. Redactamos una primera ficha y la validamos con quienes conocen el producto.</p></div></li>
            <li><span>02</span><div><h3>Diseño y desarrollo</h3><p>Diseñamos el recorrido en celular y escritorio. Según el proyecto, sumamos filtros, descargas, un panel de edición o un pedido con varios productos.</p></div></li>
            <li><span>03</span><div><h3>Medición de consultas</h3><p>Podemos medir qué búsquedas traen visitas desde Google y qué fichas generan contactos. Después, ventas confirma cuáles llegaron a presupuesto para decidir qué líneas conviene ampliar.</p></div></li>
          </ol>
        </div>
      </section>
      <ServiceGuide service="industrial" />
      <section className={s.invite}>
        <div className={s.wrap}>
          <h2>¿Nos mostrás<br/>qué fabricás?</h2>
          <div>
            <p>Mandanos por WhatsApp el enlace a tu web o una ficha de producto. En la primera charla vemos cómo lo buscaría un cliente y qué información necesita para pedirte presupuesto.</p>
            <a className={s.button} href={contact}>Coordinar una asesoría sin cargo <ArrowIcon /></a>
          </div>
        </div>
      </section>
    </main>
    <SharedFooter />
  </>;
}
