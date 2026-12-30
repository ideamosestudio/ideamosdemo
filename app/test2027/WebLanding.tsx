import { HomePage } from "../page";
import { WebShowcase } from "../../components/WebShowcase";
import type { ReactNode } from "react";
import HomeHero from "../../components/HomeHero";
import CompactOrbitalSection from "./CompactOrbitalSection";
import WebBenefits from "./WebBenefits";
import SpecularButtons from "./SpecularButtons";
import "./test2027-layout.css";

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

export default function WebLanding({ footerResources, navigationCover = false }: { navigationCover?: boolean; footerResources?: ReactNode }) {
  return <>
    <SpecularButtons />
    <HomePage
      hero={<HomeHero copy={heroCopy} />}
      afterHero={<WebShowcase />}
      showGoogle={false}
      previewModule={<CompactOrbitalSection copy={teamCopy} mobileOrbit />}
      shopModule={<WebBenefits />}
      previewClassName={navigationCover ? "test2027-specular web-cover" : "test2027-specular"}
      footerResources={footerResources}
    />
  </>;
}
