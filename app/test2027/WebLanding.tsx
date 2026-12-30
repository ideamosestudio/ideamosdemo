import "../home-service-directory.css";
import { HomePage } from "../HomePage";
import { WebShowcase } from "../../components/WebShowcase";
import type { ReactNode } from "react";
import HomeHero from "../../components/HomeHero";
import TeamSection from "./TeamSection";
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

export default function WebLanding({ footerResources, navigationCover = false }: { navigationCover?: boolean; footerResources?: ReactNode }) {
  return <>
    <SpecularButtons />
    <HomePage
      hero={<HomeHero copy={heroCopy} compactMobile={navigationCover} showLogos={!navigationCover} />}
      afterHero={<WebShowcase cylsaFirst={navigationCover} />}
      showGoogle={false}
      showDirectory={false}
      previewModule={navigationCover ? null : <TeamSection />}
      shopModule={<WebBenefits />}
      previewClassName={navigationCover ? "test2027-specular web-cover" : "test2027-specular"}
      footerResources={footerResources}
    />
  </>;
}
