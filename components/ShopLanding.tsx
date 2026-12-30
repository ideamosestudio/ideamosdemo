import "../app/navigation-desktop.css";
import ShopPage from "./ShopPage";
import type { ReactNode } from "react";
import PageStructuredData from "./PageStructuredData";
import NavigationHeroRules from "./NavigationHeroRules";
import SpecularButtons from "../app/test2027/SpecularButtons";
import cover from "../app/navigation-cover.module.css";
import "../app/cover-style.css";
import "../app/tiendas-online/shops.css";

type ShopLandingProps = {
  path?: `/${string}`;
  previewClass?: string;
  heroContent?: ReactNode;
  introReplacement?: ReactNode;
  afterEcommerce?: ReactNode;
  beforeTestimonials?: ReactNode;
};

export default function ShopLanding({ path = "/tiendas-online/", previewClass, ...sections }: ShopLandingProps = {}) {
  return <>
    <SpecularButtons />
    <NavigationHeroRules />
    <PageStructuredData
      name="Tiendas online profesionales"
      description="Creamos tiendas online profesionales, administrables, con pagos y envíos integrados, sin comisiones de Ideamos por cada venta."
      path={path}
      serviceType="Diseño y desarrollo de tiendas online"
    />
    <ShopPage {...sections} preview={path === "/tiendatest/"} coverClassName={[cover.navigationPage, previewClass].filter(Boolean).join(" ")} />
  </>;
}
