import type { Metadata } from "next";
import "../home-service-directory.css";
import PortfolioDriftWall from "../../components/PortfolioDriftWall";
import ShopLanding from "../../components/ShopLanding";
import { HomeModuleRules } from "../../components/HomeWebStatement";
import { CylsaShowcase, WebShowcase } from "../../components/WebShowcase";
import { createPageMetadata } from "../../lib/seo";
import TeamSection from "../test2027/TeamSection";
import "../test2027/test2027-layout.css";
import "./projects.css";
import faq from "./faq.module.css";
import styles from "./hero.module.css";

const path = "/tiendatest/";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Tiendas Online · Prueba de diseño | Ideamos",
    description: "Copia de trabajo de la landing de Tiendas Online de Ideamos.",
    path,
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function TiendaTest() {
  return <ShopLanding path={path} previewClass={faq.preview}
    afterEcommerce={<div className="home-page"><CylsaShowcase shop /></div>}
    beforeTestimonials={<div className="home-page"><PortfolioDriftWall /></div>}
    heroContent={<>
      <p className="availability"><i/> ESPECIALISTAS EN ECOMMERCE</p>
      <h1 className={styles.title}>
        <span>Hacemos de tu tienda online</span>{" "}
        <span>tu mejor canal de ventas</span>
      </h1>
      <p className={`hero-copy shop-hero-copy ${styles.copy}`}>
        <span>Detrás de una tienda que vende hay <strong>un equipo y una estrategia.</strong></span>
        <span><strong>Envianos un mensaje</strong> y te proponemos <strong>un plan para crecer online.</strong></span>
      </p>
    </>}
    introReplacement={
      <div className="home-page">
        <HomeModuleRules />
        <WebShowcase shop />
        <div className="test2027-specular"><TeamSection shop /></div>
      </div>
    }
  />;
}
