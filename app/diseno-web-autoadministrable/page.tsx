import InternalPage, { ServicePage } from "../../components/InternalPage";
import "../cover-style.css";
import "../service-heading-hierarchy.css";
import PageStructuredData from "../../components/PageStructuredData";
import { createPageMetadata } from "../../lib/seo";
import cover from "../navigation-cover.module.css";
import NavigationHeroRules from "../../components/NavigationHeroRules";
import PortfolioDriftWall from "../../components/PortfolioDriftWall";
import CompactOrbitalSection from "../test2027/CompactOrbitalSection";
import SectionThemeTransition from "../../components/SectionThemeTransition";
import { HomeModuleRules, HomeWebStatement } from "../page";
import LightGridFrame from "../../components/LightGridFrame";
import CircularIdentity from "../test2027/CircularIdentity";
import CylsaTablet from "../test2027/CylsaTablet";
import TerracottaAccent from "../test2027/TerracottaAccent";
import WebBenefits from "./WebBenefits";
import "./web-statement.css";

export const metadata = createPageMetadata({
  title: "Diseño web profesional para empresas | Ideamos",
  description: "Diseñamos sitios para empresas en Argentina. Mirá ejemplos de páginas de servicios y catálogos, consultá el precio inicial y pedí una propuesta para tu web.",
  path: "/diseno-web-autoadministrable/",
});

const page: ServicePage = {
  guide: "web",
  matchHomeHero: true,
  hideSectionIndexes: true,
  sharedSectionBackground: true,
  homeTestimonials: true,
  eyebrow: "SITIOS WEB A MEDIDA · ARGENTINA",
  title: "Expertos en diseño web\npara captar clientes",
  intro: "Creamos webs que transmiten confianza y\nconvierten visitas en oportunidades comerciales.",
  sections: [
    { eyebrow: "DISEÑO WEB PROFESIONAL", title: "¿Qué necesita ver tu cliente antes de pedirte precio?", lead: "Una obra terminada puede responder más preguntas que una lista de servicios", paragraphs: ["Si instalás aberturas, por ejemplo, tu cliente quiere ver cómo queda un cerramiento parecido al suyo. Organizamos los trabajos por ambiente y preparamos una consulta que indique qué modelo vio, dónde vive y qué medidas tiene."], visual: "xtreme", actions: true, afterVideo: "/media/tablet-animated-final.webm" },
    { eyebrow: "ALCANCE DEL PROYECTO", title: "¿Qué tipo de web necesita tu empresa?", lead: "La decisión depende de cómo te compran y de qué información cambia con frecuencia", visual: "wilde", actions: true, hideItemNumbers: true, items: [
      { title: "Una página para una campaña", copy: "Si promocionás un solo servicio, reunimos la propuesta, un trabajo realizado y el formulario en una landing. El visitante puede consultar sin recorrer todo el sitio." },
      { title: "Un sitio institucional", copy: "Si atendés públicos distintos, cada servicio puede tener su propia página con cobertura, ejemplos y condiciones de contratación." },
      { title: "Un catálogo para cotizar", copy: "Si trabajás a pedido, el cliente puede elegir un producto y enviarte el modelo, las medidas y la cantidad que necesita." },
      { title: "Un rediseño", copy: "Si ya tenés una web, revisamos qué páginas reciben visitas y consultas. Así sabemos qué conservar y qué conviene cambiar." },
    ]},
    { eyebrow: "WEB AUTOADMINISTRABLE", title: "¿Qué podés actualizar desde tu panel?", lead: "Definimos qué contenidos podés editar y cómo los administra tu equipo", variant: "benefits", actions: true, hideItemNumbers: true, items: [
      { title: "Servicios y zonas", copy: "Podés pedir que los textos, las zonas de atención y los horarios queden editables para tu equipo." },
      { title: "Trabajos realizados", copy: "Una plantilla de proyecto te permite publicar fotos, ubicación y detalles del trabajo sin volver a diseñar la página." },
      { title: "Productos y fichas", copy: "Acordamos qué campos vas a editar y cuántos productos cargamos para la publicación inicial." },
      { title: "Accesos y soporte", copy: "Antes de cotizar, definimos quién necesita acceso, qué capacitación requiere y qué cambios quedarían a cargo de Ideamos." },
    ]},
  ],
};
export default function Page(){ return <>
  <NavigationHeroRules/>
  <SectionThemeTransition page="web" />
  <PageStructuredData
    name="Diseño web profesional"
    description="Diseñamos sitios para empresas en Argentina con páginas de servicios, catálogos y formularios de presupuesto."
    path="/diseno-web-autoadministrable/"
    serviceType="Diseño y desarrollo web"
  />
  <InternalPage
    page={page}
    coverClassName={cover.navigationPage}
    afterHero={<>
      <div className="home-page design-web-shared-module">
        <HomeModuleRules />
        <LightGridFrame className="home-services-grid">
          <HomeWebStatement webComparison webEyebrow={<CircularIdentity />} webLead={<>Webs que <b>transmiten autoridad</b> y convierten <b>visitas en consultas</b>.</>} webPreview={<CylsaTablet />} webTitleAccent={<TerracottaAccent />} />
        </LightGridFrame>
      </div>
      <WebBenefits />
      <CompactOrbitalSection />
    </>}
    beforeTestimonials={<PortfolioDriftWall />}
  />
</>; }
