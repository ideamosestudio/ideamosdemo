import LandingSignals from "../../../components/LandingSignals";
import "../../house-style.css";
import {WHATSAPP_NUMBER} from "../../../lib/whatsapp";
import Reveal from "../../../components/Reveal";
import {CaseAngle,CaseInvite} from "../../../components/CaseAngle";
import Studio from "../../../components/studio/Studio";
import CaseReading from "../../../components/CaseReading";
import CaseLens from "../../../components/CaseLens";
import CaseGallery from "../../../components/CaseGallery";
import { notFound } from "next/navigation";
import { studies, styling } from "../../../lib/editions";
import { industrialPosts } from "../../../lib/blog-industrial";
import { createPageMetadata } from "../../../lib/seo";
import SiteHeader from "../../../components/SiteHeader";
import PageStructuredData from "../../../components/PageStructuredData";
import { SharedFooter } from "../../../components/SharedHomeSections";
import s from "./case.module.css";
export const dynamicParams = false;
export const generateStaticParams = () => studies.map((p) => ({ proyecto: p.slug }));
type Props = { params: Promise<{ proyecto: string }> };
const dossier: Record<string,string[]>={
 "krk-latinoamericana":["Dos entradas al catálogo","Industria y transporte de materiales","Si alguien busca un repuesto, ¿por qué hacerlo recorrer una planta entera? Separamos las dos consultas desde el inicio.","Componentes, ingeniería y menú bilingüe"],
 almat:["Qué cambia al partir del ambiente","Aberturas a medida","Mostramos las aberturas instaladas para que el cliente elija por ambiente y pida precio sin conocer los nombres técnicos.","Galería por ambiente y consulta de presupuesto"],
 redmix:["De la portada al pedido de obra","Hormigón elaborado","Quien pide precio por WhatsApp ya lleva el producto elegido en el mensaje. Ventas puede empezar por la cantidad y la entrega.","Rediseño y consultas por servicio"],
 cylsa:["Una búsqueda para cada vehículo","Neumáticos","El comprador elige el vehículo y la medida. Así puede consultar por un neumático concreto sin recorrer todo el catálogo.","Catálogo por aplicación y contacto comercial"],
 "mr-ingenieria-estructural":["Cómo documentar el trabajo del estudio","Ingeniería estructural","Cada obra muestra qué resolvió el estudio. Quien evalúa contratarlo puede encontrar experiencia en un proyecto similar.","Portfolio técnico y fichas de proyectos"],
 "raisa-joyas":["Dos fotos para elegir una pieza","Joyería","Una foto muestra el detalle y otra, cómo queda puesta la joya. Así el cliente puede comparar tamaños antes de comprar.","Tienda WooCommerce, productos y carrito"],
 "vanesa-klimaszewski":["De la especialidad al contacto","Medicina familiar y diabetología","El paciente puede comprobar si la médica atiende su consulta y encontrar cómo pedir turno desde el celular.","Perfil, especialidades y solicitud de turno"],
 bogan:["Del espacio completo al acabado","Cocinas a medida","Una cocina terminada sirve como punto de partida. El cliente puede señalar qué diseño le interesa para pedir una propuesta.","Galería de ambientes y detalles de fabricación"],
 exelsia:["El límite entre el sitio y la cuenta","Comercio exterior","El cliente que ya opera con la empresa entra a sus documentos. Quien recién la conoce puede consultar por un servicio.","Portal de clientes y acceso a documentación"],
 "el-pampa-hogar":["Cómo se elige una medida","Descanso y hogar","El comprador parte de la medida de su cama para elegir un colchón compatible y seguir con la compra.","Tienda WooCommerce, categorías y compra online"]
};
const prompts:Record<string,string>={
 "krk-latinoamericana":"¿Vendés en más de un idioma?",
 almat:"¿Tus clientes eligen mejor cuando ven el producto instalado?",
 redmix:"¿Qué información necesita tu equipo para cotizar?",
 cylsa:"¿Tus clientes buscan por medida o por aplicación?",
 "mr-ingenieria-estructural":"¿Qué parte de la obra resolvió tu estudio?",
 "raisa-joyas":"¿Querés una tienda a la altura de tus productos?",
 "vanesa-klimaszewski":"¿Cómo piden turno tus pacientes?",
 bogan:"¿Qué proyecto mostrarías en tu primera reunión?",
 exelsia:"¿Qué podrían resolver tus clientes desde su cuenta?",
 "el-pampa-hogar":"¿Qué necesita saber alguien antes de comprar en tu tienda?"
};
const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
async function details({ params }: Props) {
  const { proyecto } = await params;
  const project = studies.find((p) => p.slug === proyecto);
  if (!project) notFound();
  return {
    project,
    path: `/casos-de-exito/${proyecto}/` as const,
    image: "/portfolio/assets/thumbLarge-" + project.image + ".webp",
    description: ({
 "krk-latinoamericana":"Diseño web bilingüe para KRK Latinoamericana. Cómo separamos la búsqueda de componentes de los proyectos de ingeniería y transporte de materiales.",
 almat:"Rediseño web para ALMAT Cerramientos. De la foto del ambiente a la elección del sistema de abertura y el pedido de presupuesto.",
 redmix:"Rediseño web para Redmix. Compará las dos portadas y el recorrido para consultar por hormigón, traslado o alquiler de bomba.",
 cylsa:"Catálogo de neumáticos para CYL. Explorá las líneas de producto y escuchá cómo cambió la experiencia comercial del cliente.",
 "mr-ingenieria-estructural":"Sitio de MR Ingeniería. Cómo presentamos el trabajo de cálculo estructural a través de obras reales y el testimonio del estudio."
 } as Record<string,string>)[project.slug]??project.copy,
  };
}
export async function generateMetadata(props: Props) {
  const { project, path, image, description } = await details(props);
  return createPageMetadata({ title: project.name + " | " + project.category, path, image, description });
}
export default async function Page(props: Props) {
  const { project: p, path, image, description } = await details(props);
  const [focus,sector,goal,work]=dossier[p.slug];
  const guide = industrialPosts[p.guide];
  const contact = asset("/" + p.service + "/" + (guide ? "#cotizador" : p.service.endsWith("pymes") ? "#orientador" : "#propuesta"));
  const request = ({cylsa:"Cotizar mi catálogo",redmix:"Cotizar mi web para construcción",almat:"Mostrar mis cerramientos","krk-latinoamericana":"Consultar por una web bilingüe","mr-ingenieria-estructural":"Presentar mi estudio",bogan:"Mostrar mis trabajos","el-pampa-hogar":"Cotizar mi tienda de muebles","raisa-joyas":"Cotizar mi tienda online","vanesa-klimaszewski":"Cotizar mi web médica",exelsia:"Evaluar un sistema para mi empresa"} as Record<string,string>)[p.slug]??"Quiero un proyecto similar";
  const number = studies.indexOf(p),
    next = studies[(number + 1) % studies.length];
  const tour: Record<string,[string,string]> = {
    "krk-latinoamericana":["Ver el catálogo bilingüe","El menú separa componentes y proyectos de planta en los dos idiomas."],
    almat:["Explorar los ambientes","Mirá cómo presentamos las aberturas instaladas en distintos ambientes."],
    redmix:["Ver cómo se pide hormigón","Compará cómo se presentan los servicios y dónde se pide presupuesto en cada versión."],
    cylsa:["Explorar las líneas de neumáticos","La aplicación del neumático orienta la elección antes de consultar por medidas."],
    "mr-ingenieria-estructural":["Ver los proyectos de cálculo","Fijate cómo se presenta el trabajo del estudio dentro de la obra completa."],
    "raisa-joyas":["Recorrer la tienda","La joya sobre la piel permite entender su escala. En celular, mirá cuánto espacio ocupa la foto."],
    "vanesa-klimaszewski":["Ver el recorrido del paciente","La especialidad y el acceso a turnos comparten la primera pantalla."],
    bogan:["Recorrer las cocinas","La vista panorámica muestra la distribución y la relación entre materiales."],
    exelsia:["Ver el acceso de clientes","La entrada al sistema distingue el acceso privado de la navegación pública."],
    "el-pampa-hogar":["Ver cómo se elige un colchón","El dormitorio muestra el producto en uso antes de comparar medidas y modelos."],
  };
  const [tourLabel, cue] = tour[p.slug];
  const [ink, accent, caption, ...steps] = styling[p.slug];
  const mobile =
    p.image +
    (["krk-latinoamericana", "mr-ingenieria-estructural", "dra-vanesa-klimaszewski"].includes(p.image)
      ? "-centered"
      : p.image === "bogan"
        ? "-20261001"
        : "");
  const person = p.slug === "cylsa" ? "cylsa" : p.slug.startsWith("mr-") ? "mr" : "";
  const before = p.slug === "redmix" ? "/media/redmix-antes.webp" : "";
  return (
    <>
      <SiteHeader solid />
      <PageStructuredData name={p.name} path={path} description={description} parent={{name:"Casos de éxito",path:"/casos-de-exito/"}} workImage={image} servicePath={"/"+p.service+"/"} />
      <main id="inicio" data-landing={p.slug}
        className={s.story} data-project={p.slug}
        data-native-scroll
        style={{ "--ink": ink, "--accent": accent } as React.CSSProperties}
      >
      <LandingSignals url={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Vi el proyecto de "+p.name+". ¿Qué necesitarían para cotizar algo similar para mi empresa?")}/>
        <header>
          <div className={s.backdrop} aria-hidden="true" style={{backgroundImage:"url("+asset(image)+")"}}/>
          <div>
            <a href={asset("/casos-de-exito/")}>Proyectos de Ideamos</a>

            <h1>
              {p.name}
              <em>.</em>
            </h1>
            <p>{goal}</p>
            <a className={s.request+" site-cta"} href={contact}>{request}</a>
            <a className={`site-cta site-cta-outline${["almat","vanesa-klimaszewski","el-pampa-hogar"].includes(p.slug)?" site-cta-outline-light":""}`} href="#recorrido">
              {tourLabel}
            </a>
          </div>
          <div className={s.devices}>
            <img
              src={asset(image)}
              width="1200"
              height="833"
              alt={"Portada de " + p.name}
              fetchPriority="high"
            />
            <img
              src={asset("/portfolio/assets/mobile-" + mobile + ".webp")}
              width="390"
              height="844"
              alt="Versión para celular"
            />
            <CaseGallery film={asset("/media/recorridos/" + p.image + ".mp4")} cue={cue} name={p.name} desktop={asset(image)} mobile={asset("/portfolio/assets/mobile-"+mobile+".webp")} before={before?asset(before):""}/>
          </div>
        </header>
        <dl className={s.dossier}>{[["Sector",sector],["Proyecto",p.category],["Trabajo de Ideamos",work]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <article>
          <h2>{p.question}</h2>
          <div>
            <p>{p.problem}</p>
            <h3>{focus}</h3>
            <p>{p.decision}</p>
            <a data-work={p.slug} href={p.url} target="_blank" rel="noopener noreferrer">
              Explorá el sitio de {p.name}
            </a>
          </div>
        </article>
        <CaseLens slug={p.slug} name={p.name} image={asset("/portfolio/assets/cover-"+p.image+".webp")}/>
        <section className={s.director} id="recorrido">
          <div>
            <CaseAngle slug={p.slug}/>
            <details className={s.direction}><summary>Dirección de arte</summary><p>{caption}</p></details>
            <ol>
              {steps.map((t) => (
                <li key={t}>
                   {t}
                </li>
              ))}
            </ol>
            <CaseInvite slug={p.slug}/>
          </div>
          <video
            aria-label={"Montaje de capturas de " + p.name + " en escritorio y celular"}
            controls
            preload="none"
            playsInline
            muted
            poster={asset(image)}
            src={asset("/media/recorridos/" + p.image + ".mp4")}
          />
        </section>
        {before && (
          <article>
            <div>
              <small>Portada anterior</small>
              <Reveal before={asset(before)} after={asset(image)} name={p.name}/>
            </div>
            <div>
              <h2>
                De «Contactanos» a «Solicitar presupuesto».
              </h2>
              <a href={asset("/rediseno-web/#redmix")}>
                Ver el antes y después del rediseño web
              </a>
            </div>
          </article>
        )}
        {person && (
          <article>
            <h2>La experiencia de {p.name}</h2>
            <video
              aria-label={"Testimonio de " + p.name}
              controls
              playsInline
              preload="none"
              poster={asset("/media/testimonials/" + person + "-image.webp")}
              src={asset("/media/testimonials/" + person + ".mp4")}
            ><track kind="captions" src={asset("/media/testimonials/"+person+".vtt")} srcLang="es" label="Español" default/></video>
          </article>
        )}
        <CaseReading slug={p.slug}/>
        <Studio topic={p.slug} editorial/>
        <nav aria-label="Próximos pasos">
          <h2>{prompts[p.slug]}</h2>
          <div>
            {guide && <a href={asset("/blog/" + guide.slug + "/")}>{guide.title}</a>}
            <a href={asset("/"+p.service+"/")}>{({
              "diseno-web-industrial":"Diseño web para empresas industriales",
              "diseno-web-para-pymes":"Diseño web profesional para pymes",
              "diseno-web-para-medicos-y-clinicas":"Diseño web para médicos y clínicas",
              "desarrollo-tiendas-woocommerce":"Tiendas online con WooCommerce",
              "desarrollo-de-sistemas-a-medida":"Sistemas de gestión a medida",
            } as Record<string,string>)[p.service]||"Conocé el servicio"}</a>
            <a href={asset("/casos-de-exito/#proyectos")}>Ver proyectos por rubro</a>
          </div>
          <a className="site-cta site-cta-outline" href={contact}>{request}</a>
          <a className={s.follow} href={asset("/casos-de-exito/" + next.slug + "/")}>
            <img loading="lazy" width="480" height="333" alt="" src={asset("/portfolio/assets/thumb-"+next.image+".webp")}/>
            <span><small>Siguiente proyecto</small>{next.name}</span>
            <span aria-hidden="true"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m8 4 8 8-8 8"/></svg></span>
          </a>
        </nav>
      </main>
      <SharedFooter />
    </>
  );
}
