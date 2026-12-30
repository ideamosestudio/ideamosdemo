import "../app/navigation-desktop.css";
import ShopPage from "./ShopPage";
import PageStructuredData from "./PageStructuredData";
import NavigationHeroRules from "./NavigationHeroRules";
import SpecularButtons from "../app/test2027/SpecularButtons";
import cover from "../app/navigation-cover.module.css";
import "../app/cover-style.css";
import "../app/tiendas-online/shops.css";

import "../app/home-service-directory.css";
import PortfolioDriftWall from "./PortfolioDriftWall";
import { HomeModuleRules } from "./HomeWebStatement";
import { CylsaShowcase, WebShowcase } from "./WebShowcase";
import TeamSection from "../app/test2027/TeamSection";
import "../app/test2027/test2027-layout.css";
import "../app/tiendatest/projects.css";
import faq from "../app/tiendatest/faq.module.css";
import styles from "../app/tiendatest/hero.module.css";

export default function ShopLanding({ path = "/tiendas-online/" }: { path?: "/tiendas-online/" | "/tiendatest/" }) {
  return <>
    <SpecularButtons />
    <NavigationHeroRules />
    <PageStructuredData
      name="Tiendas online profesionales"
      description="Creamos tiendas online profesionales, administrables, con pagos y envíos integrados, sin comisiones de Ideamos por cada venta."
      path={path}
      serviceType="Diseño y desarrollo de tiendas online"
    />
    <ShopPage
      coverClassName={`${cover.navigationPage} ${faq.preview}`}
      afterEcommerce={<div className="home-page"><CylsaShowcase shop /></div>}
      beforeTestimonials={<div className="home-page" id="ejemplos"><PortfolioDriftWall /></div>}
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
    />
  </>;
}
