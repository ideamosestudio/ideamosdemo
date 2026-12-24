import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/seo";
import { HomePage } from "../page";
import CompactOrbitalSection from "./CompactOrbitalSection";
import WebVideoSlider from "./WebVideoSlider";
import CylsaTablet from "./CylsaTablet";
import CircularIdentity from "./CircularIdentity";
import ServiceBentoSection from "./ServiceBentoSection";
import GravedadPhone from "./GravedadPhone";
import SpecularButtons from "./SpecularButtons";
import TerracottaAccent from "./TerracottaAccent";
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

const teamCopy = {
  eyebrow: "UN EQUIPO DE EXPERTOS",
  title: <>Tecnología y diseño{" "}<br />para que tu empresa{" "}<br /><span>llegue más lejos</span></>,
  description: "Cada empresa es un mundo. En Ideamos ponemos nuestra experiencia y nuestro equipo al servicio de la tuya, con desarrollos a medida para que vendas más y vivas mejor. Contactanos hoy.",
};

export default function Test2027Page() {
  return <>
    <SpecularButtons />
    <TestTextReveal />
    <HomePage
      previewModule={<><CompactOrbitalSection copy={teamCopy} mobileOrbit /><ServiceBentoSection /></>}
      webEyebrow={<CircularIdentity />}
      webLead={<>Webs que <b>transmiten autoridad</b> y convierten <b>visitas en consultas</b>.</>}
      webPreview={<WebVideoSlider />}
      webComparisonPreview={<CylsaTablet laptop />}
      webComparisonLines={[
        <>Webs que <b>transmiten autoridad</b> y convierten <b>visitas en consultas</b>.</>,
        <><b>Diseño y contenido</b> trabajan <b>juntos para potenciar tu negocio</b>.</>,
        <><b>Contactanos hoy</b> mismo y <b>charlemos de tu proyecto</b>.</>,
      ]}
      webComparison
      webTitleAccent={<TerracottaAccent />}
      shopPreview={<GravedadPhone />}
      previewClassName="test2027-specular"
    />
  </>;
}
