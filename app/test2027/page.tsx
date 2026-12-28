import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/seo";
import { HomePage, HomeWebStatement } from "../page";
import HomeHero from "../../components/HomeHero";
import CompactOrbitalSection from "./CompactOrbitalSection";
import CylsaTablet from "./CylsaTablet";
import CircularIdentity from "./CircularIdentity";
import WebBenefits from "./WebBenefits";
import SpecularButtons from "./SpecularButtons";
import TestTextReveal from "./TestTextReveal";
import "./specular-buttons.css";
import "./test2027-layout.css";
import "./test2027-text-reveal.css";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Home 2027 · Prueba de diseño | Ideamos",
    description: "Vista de prueba de la página de inicio de Ideamos con el nuevo campo orbital de soluciones digitales.",
    path: "/test2027/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

const heroCopy = {
  eyebrow: <span>SITIOS WEB A MEDIDA · ARGENTINA</span>,
  title: <>
    <span className="hero-title-desktop">Expertos en diseño web</span>{" "}
    <em className="hero-title-desktop">para captar clientes</em>
  </>,
  desktop: <>
    En Ideamos <b>nos enfocamos en convertir visitas en oportunidades comerciales.</b>{" "}<br />
    Cuando tus clientes comparan, <b>darle valor a tu marca hace la diferencia.</b> Contactanos y charlemos.
  </>,
  mobile: <>
    Convertimos visitas en{" "}<br />oportunidades comerciales.{" "}<br />
    <b>Contactanos y charlemos.</b>
  </>,
};

const teamCopy = {
  eyebrow: <span>INNOVACIÓN POR EXPERTOS</span>,
  title: <><span>Tecnología y diseño</span>{" "}<br />para que tu empresa{" "}<br />llegue más lejos</>,
  description: <>
    <b>Ideamos es un estudio con más de 10 años</b> de historia{" "}<br className="desktop-only" />
    y <b>miles de proyectos</b> para <b>clientes de todo el mundo.</b>{" "}<br className="desktop-only" />
    Nuestro equipo combina <b>diseño, desarrollo y marketing</b>{" "}<br className="desktop-only" />
    para que <b>más personas te encuentren y te elijan.</b>
  </>,
};

export default function Test2027Page() {
  return <>
    <SpecularButtons />
    <TestTextReveal />
    <HomePage
      hero={<HomeHero copy={heroCopy} />}
      showGoogle={false}
      previewModule={<CompactOrbitalSection copy={teamCopy} mobileOrbit />}
      webEyebrow={<CircularIdentity />}
      webPreview={<CylsaTablet laptop project="supercoffee" />}
      comparisonStatement={<HomeWebStatement
        id="web-sin-subtitulo-2"
        webComparison
        webEyebrow={<CircularIdentity />}
        webPreview={<CylsaTablet laptop />}
        webHeading={<>
          <span>Tu próximo cliente</span>{" "}
          <em>empieza a elegirte{" "}<br className="statement-title-desktop-break" /><b>antes de hablar con vos</b></em>
        </>}
        webLines={[<>
          Pensá en el tipo de trabajo que <b>te gustaría hacer más seguido.</b>{" "}
          Lo ponemos en primer plano en tu web para que te contacten más personas que buscan <b>lo que mejor sabés hacer.</b>{" "}
          <b>Contactanos y charlemos.</b>
        </>]}
        webAction={<a className="orange-cta" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/portfolio/`}>VER EL PORTFOLIO COMPLETO</a>}
      />}
      webLines={[
        <>Webs que <b>transmiten autoridad</b> y convierten <b>visitas en consultas.</b></>,
        <><b>Diseño y contenido</b> trabajan juntos <b>para potenciar tu negocio.</b></>,
        <><b>Contactanos hoy mismo</b> y <b>charlemos de tu proyecto.</b></>,
      ]}
      webComparison
      shopModule={<WebBenefits />}
      previewClassName="test2027-specular"
    />
  </>;
}
