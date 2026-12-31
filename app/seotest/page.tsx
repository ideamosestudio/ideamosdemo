import type { Metadata } from "next";
import "../navigation-desktop.css";
import "../viewport-cover.css";
import "../house-style.css";
import "../test2027/test2027-layout.css";
import SpecularButtons from "../test2027/SpecularButtons";
import HomeHero from "../../components/HomeHero";
import SiteHeader from "../../components/SiteHeader";
import { HomeAdvisorySection, SharedFooter } from "../../components/SharedHomeSections";
import ManagedBackgroundVideo from "../components/ManagedBackgroundVideo";
import { media } from "../posicionamiento-web/paths";
import HomeTestimonials from "../../components/HomeTestimonials";
import LightGridFrame from "../../components/LightGridFrame";
import PageStructuredData from "../../components/PageStructuredData";
import Overview from "../../components/PosicionamientoWebPage";
import { createPageMetadata, SITE_URL } from "../../lib/seo";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";
import styles from "./hero.module.css";
import advisor from "./advisor.module.css";
import simulation from "./simulation.module.css";
import trend from "./trend.module.css";
import questions from "./questions.module.css";
import ServiceComparison from "./ServiceComparison";

const path = "/seotest/";
const videoBase = "/media/seotest/posicionamiento";
const description = "¿SEO o Google Ads? Compará tiempos, costos y ejemplos. Respondé tres preguntas y descubrí por dónde empezar para conseguir clientes en Google.";
const image = "/media/posicionamiento/social.webp";
const callMessage = "Hola Ideamos, quisiera agendar una llamada para recibir asesoramiento sobre posicionamiento en Google.";

const intro = <>
  Aparecé en Google con <b>SEO o anuncios.</b>{" "}<br />
  Elegimos la <b>estrategia ideal para tu negocio.</b>
</>;

const heroCopy = {
  eyebrow: <span>AGENCIA DE POSICIONAMIENTO WEB</span>,
  title: <>
    <span className="hero-title-desktop">Tus clientes te buscan.</span>{" "}
    <em className="hero-title-desktop">¿Aparece tu negocio?</em>
  </>,
  desktop: intro,
  mobile: intro,
  actions: <>
    <a className="cta-glow primary" href="#contacto-servicio"><span>Quiero que me asesoren</span></a>
    <a className="cta-glow secondary" href="#comparar"><span>Comparar SEO y Google Ads</span></a>
  </>,
};

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "SEO TEST | Ideamos",
    description,
    path,
    image,
    imageAlt: "Una panadería y una bicicletería en Buenos Aires",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function SeoTest() {
  return <>
    <SpecularButtons />
    <link rel="preload" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${videoBase}-poster.webp`} as="image" type="image/webp" fetchPriority="high" />
    <SiteHeader />
    <PageStructuredData
      name="SEO TEST"
      description={description}
      path={path}
      serviceType="Posicionamiento SEO y publicidad en Google Ads"
      serviceImage={image}
    />
    <Overview
      url={SITE_URL + path}
      showShortcuts={false}
      serviceComparison={<ServiceComparison />}
      simulation={simulation}
      trend={{ ...trend, section: advisor.combined }}
      questions={questions}
      tableActions={<div className={simulation.tableActions}>
        <a className="site-cta" href="#contacto-servicio">Quiero posicionarme en Google</a>
        <a className="site-cta" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(callMessage)}`}>Agendar un llamado</a>
      </div>}
      advisor={{
        className: advisor.section,
        contactClassName: advisor.contact,
        contactMedia: <div className={advisor.media} aria-hidden="true">
          <ManagedBackgroundVideo
            src={media + "seotest/asesoramiento.mp4"}
            poster={media + "seotest/asesoramiento.webp"}
            width={1088}
            height={1792}
          />
        </div>,
        cta: <a className="site-cta" href="#contacto-servicio">Quiero que me asesoren</a>,
        resultActions: <div className={advisor.resultActions}>
          <a className="site-cta site-cta-outline" href="#contacto-servicio">Consultanos</a>
          <a className="site-cta site-cta-outline" href="#servicios">Ver ambos servicios</a>
        </div>,
      }}
      cover={{
        className: `home-page test2027-specular web-cover ${styles.page}`,
        hero: <HomeHero copy={heroCopy} videoBase={videoBase} compactMobile showLogos={false} />,
        closing: <div className={`home-page ${styles.closing}`}>
          <LightGridFrame className="home-closing-light-grid">
            <HomeTestimonials />
            <HomeAdvisorySection />
          </LightGridFrame>
        </div>,
      }}
    />
    <SharedFooter />
  </>;
}
