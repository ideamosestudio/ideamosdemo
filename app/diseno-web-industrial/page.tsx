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
const description = "Diseño web industrial para fabricantes y proveedores B2B. Catálogos técnicos, obras y pedidos de cotización. Conocé proyectos de Ideamos en Argentina.";
export const metadata = createPageMetadata({
  title: "Diseño web industrial para fabricantes B2B | Ideamos",
  description, path,
});

const projects = [
  {
    name: "KRK Latinoamericana", sector: "Ingeniería", image: "krk-latinoamericana",
    url: "https://ideamosestudio.github.io/krk-latinoamericana/",
    copy: "Organizamos los equipos y servicios para el manejo de materiales a granel en español e inglés. Así, un comprador puede ubicar la solución que busca y compartirla con su equipo técnico.",
  },
  {
    name: "Redmix", sector: "Hormigón elaborado", image: "redmix",
    url: "https://redmix.com.ar/",
    copy: "En una obra, elegir el hormigón es solo una parte del pedido. Por eso presentamos también las opciones de transporte y bombeo que el cliente necesita evaluar antes de cotizar.",
  },
  {
    name: "Mosaicos MC", sector: "Revestimientos", image: "mosaicos-mc-web",
    url: "https://estudioideamos.github.io/mosaicos-mc-web/",
    copy: "Diseñamos un catálogo donde los profesionales pueden explorar materiales, verlos en obras terminadas y reunir sus favoritos para consultar por toda la selección de una sola vez.",
  },
];

const steps = [
  ["Encontrar el producto", "Organizamos el catálogo por aplicación, material o línea de producto. Si el cliente conoce el uso pero todavía no sabe el código de la pieza, también puede encontrarla."],
  ["Validar la elección", "Reunimos medidas, tolerancias, planos y ejemplos de uso en una ficha que se puede compartir con ingeniería y compras. Tu equipo decide qué información es pública."],
  ["Pedir una cotización", "La referencia del producto viaja con la consulta. Según tu proceso, sumamos cantidad, destino y fecha de entrega para que ventas pueda responder desde el primer contacto."],
];

export default function IndustrialPage() {
  return <>
    <PageStructuredData name="Diseño web industrial" description={description} path={path} serviceType="Diseño web para fabricantes y proveedores industriales B2B" />
    <SiteHeader />
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.wrap}>
          <div className={s.intro}>
            <p className={s.label}>Diseño web industrial</p>
            <h1>Tu web, a la<br/>altura de <br/><em>tu industria.</em></h1>
            <p className={s.lead}>Diseñamos sitios para que tus clientes entiendan qué fabricás, encuentren la especificación que buscan y te pidan una cotización con los datos que necesitás.</p>
            <div className={s.actions}>
              <a className={s.button} href={contact}>Hablemos de tu proyecto <ArrowIcon /></a>
              <a className={s.link} href="#proyectos">Ver trabajos <ArrowIcon direction="down" /></a>
            </div>
          </div>
          <div className={s.art} aria-hidden="true">
            <img src={asset("/media/industrial-1254.webp")} srcSet={asset("/media/industrial-640.webp") + " 640w, " + asset("/media/industrial-1254.webp") + " 1254w"} sizes="(max-width: 760px) 95vw, 55vw" width="1254" height="1254" alt="" fetchPriority="high" />
          </div>
        </div>
      </section>
      <section className={s.process}>
        <div className={s.wrap}>
          <div>
            <p className={s.label}>La compra industrial</p>
            <h2>Antes de hablar con ventas, tu cliente ya está comparando.</h2>
            <p className={s.body}>Imaginá que un jefe de mantenimiento necesita reemplazar una pieza. Tiene las medidas, una foto y una línea de producción parada. ¿Qué tendría que encontrar en tu web para llamarte?</p>
          </div>
          <ol>{steps.map(([title, copy], i) => <li key={title}>
            <span>0{i + 1}</span><div><h3>{title}</h3><p>{copy}</p></div>
          </li>)}</ol>
        </div>
      </section>
      <section className={s.work} id="proyectos">
        <div className={s.wrap}>
          <p className={s.label}>Proyectos de Ideamos</p>
          <h2>Tres industrias.<br/>Tres formas de elegir.</h2>
          <div className={s.grid}>
            {projects.map(project => <article key={project.image}>
              <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={"Ver el sitio de " + project.name + " (nueva pestaña)"}>
                <div className={s.shot}>
                  <img src={asset("/portfolio/assets/thumbLarge-" + project.image + ".webp")}
                    srcSet={asset("/portfolio/assets/thumb-" + project.image + ".webp") + " 480w, " + asset("/portfolio/assets/thumbLarge-" + project.image + ".webp") + (project.image === "krk-latinoamericana" ? " 1100w" : " 1200w")}
                    sizes="(max-width: 760px) 90vw, 30vw" alt="" width="1200" height="833" loading="lazy" decoding="async" />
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
      <section className={s.invite}>
        <div className={s.wrap}>
          <h2>¿Nos mostrás<br/>qué fabricás?</h2>
          <div>
            <p>Traé a la primera charla una ficha técnica y una consulta habitual. Con eso podemos pensar juntos cómo presentar tu producto y qué pedirle al cliente para cotizar.</p>
            <a className={s.button} href={contact}>Coordinar una asesoría sin cargo <ArrowIcon /></a>
          </div>
        </div>
      </section>
      <ServiceGuide service="industrial" />
    </main>
    <SharedFooter />
  </>;
}
