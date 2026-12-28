import "./case-testimonial.css";import Directory from "./Directory";
import "../cover-style.css";
import {studies} from "../../lib/editions";
import ManagedBackgroundVideo from "../components/ManagedBackgroundVideo";
import { HeroChrome, HomeAdvisorySection, HomeClosingSections } from "../../components/SharedHomeSections";
import LightGridFrame from "../../components/LightGridFrame";
import SiteHeader from "../../components/SiteHeader";
import PortfolioSection from "../../components/PortfolioSection";
import TestimonialSection from "../../components/TestimonialSection";
import PageStructuredData from "../../components/PageStructuredData";
import { createPageMetadata } from "../../lib/seo";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const metadata = createPageMetadata({
  title: "Casos de éxito en diseño web y tiendas online | Ideamos",
  description: "Explorá proyectos de Ideamos en Argentina. Mirá cómo resolvimos la venta online de joyas, la consulta de productos industriales y los pedidos de hormigón.",
  path: "/casos-de-exito/",
});

export default function Page() {
  return <>
  <PageStructuredData
    name="Casos de éxito en diseño web"
    description="Explorá proyectos de Ideamos en Argentina. Mirá cómo resolvimos la venta online de joyas, la consulta de productos industriales y los pedidos de hormigón."
    path="/casos-de-exito/"
    pageType="CollectionPage"
    collection={studies.map(p=>({name:p.name,path:"/casos-de-exito/"+p.slug+"/"}))}
  />
  <main className="internal-page cases-page">
    <SiteHeader />

    <section className="hero internal-home-hero matches-home-hero" id="inicio">
      <ManagedBackgroundVideo
        eager
        className="hero-video"
        src={asset("/media/hero.mp4")}
        poster={asset("/media/hero-poster.webp")}
      />
      <div className="hero-overlay" />
      <div className="hero-aurora" />
      <HeroChrome />

      <div className="hero-center">
        <p className="availability"><i/> SITIOS WEB Y TIENDAS ONLINE</p>
        <h1>
          <span className="hero-title-line">Casos de éxito</span>
          <span className="hero-title-line">en diseño web</span>
        </h1>
        <p className="hero-copy">Mirá qué necesitaba cada empresa, qué cambiamos en su sitio y cómo se usa desde el celular.</p>
        <div className="hero-actions internal-actions">
          <a className="cta-glow primary" href="#proyectos"><span>Explorar los proyectos</span></a>
          <a className="cta-glow secondary" href="#contacto"><span>Contanos tu proyecto</span></a>
        </div>
      </div>
    </section>

    <LightGridFrame className="cases-light-grid">
    <section className="cases-intro" aria-labelledby="cases-intro-title">
      <div className="cases-intro-copy">
        <p className="cases-kicker"><i/> TIENDA ONLINE · TRÉBOL CAFÉ</p>
        <h2 id="cases-intro-title">¿Cómo elegís un café sin probarlo?</h2>
        <h3>La decisión empieza <b>en la ficha del producto</b></h3>
        <p>Para quien compra café por internet, saber si sirve para su cafetera puede ser tan importante como el precio. Al diseñar una tienda, revisamos qué necesita comparar el cliente antes de sumar un producto al carrito.</p>
        <a className="cases-action" href={asset("/tiendas-online/")}>Cómo diseñamos tiendas online</a>
      </div>
      <div className="cases-featured-work" aria-label="Proyecto destacado Trébol Café">
        <i className="cases-featured-shape" aria-hidden="true" />
        <div className="cases-featured-device">
          <img src={asset("/media/casos-exito/desk-007.jpg")} srcSet={asset("/media/casos-exito/trebol-768.webp")+" 768w, "+asset("/media/casos-exito/desk-007.jpg")+" 1324w"} sizes="(max-width: 760px) 80vw, 540px" alt="Tienda online de Trébol Café desarrollada por Ideamos" width="1324" height="1000" loading="lazy" decoding="async" />
        </div>
        <p><span>PROYECTO DESTACADO</span><b>Trébol Café</b></p>
      </div>
    </section>
    </LightGridFrame>

    <Directory items={studies.map(({slug,name,category,question,image})=>({slug,name,category,question,image}))}/>
    <PortfolioSection />

    <LightGridFrame className="cases-light-grid">
      <TestimonialSection />
      <HomeAdvisorySection />
    </LightGridFrame>

    <HomeClosingSections showAdvisory={false} darkGrid />
  </main>
  </>;
}
