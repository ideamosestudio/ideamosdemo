import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/seo";
import { HomePage } from "../page";
import HomeHero from "../../components/HomeHero";
import CompactOrbitalSection from "./CompactOrbitalSection";
import CylsaTablet from "./CylsaTablet";
import CircularIdentity from "./CircularIdentity";
import GravedadPhone from "./GravedadPhone";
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
  eyebrow: "UN EQUIPO DE EXPERTOS",
  title: <><span>Tecnología y diseño</span>{" "}<br />para que tu empresa{" "}<br />llegue más lejos</>,
  description: "Cada empresa es un mundo. En Ideamos ponemos nuestra experiencia y nuestro equipo al servicio de la tuya, con desarrollos a medida para que vendas más y vivas mejor. Contactanos hoy.",
};

export default function Test2027Page() {
  return <>
    <SpecularButtons />
    <TestTextReveal />
    <HomePage
      hero={<HomeHero copy={heroCopy} />}
      previewModule={<CompactOrbitalSection copy={teamCopy} mobileOrbit />}
      webEyebrow={<CircularIdentity />}
      webPreview={<CylsaTablet laptop />}
      webLines={[
        <>Webs que <b>transmiten autoridad</b> y convierten <b>visitas en consultas</b>.</>,
        <><b>Diseño y contenido</b> trabajan <b>juntos para potenciar tu negocio</b>.</>,
        <><b>Contactanos hoy</b> mismo y <b>charlemos de tu proyecto</b>.</>,
      ]}
      webComparison
      shopPreview={<GravedadPhone />}
      previewClassName="test2027-specular"
    />
  </>;
}
