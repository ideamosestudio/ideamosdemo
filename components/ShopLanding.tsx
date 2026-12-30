import "../app/navigation-desktop.css";
import ShopPage from "./ShopPage";
import type { ReactNode } from "react";
import PageStructuredData from "./PageStructuredData";
import NavigationHeroRules from "./NavigationHeroRules";
import SpecularButtons from "../app/test2027/SpecularButtons";
import cover from "../app/navigation-cover.module.css";
import "../app/cover-style.css";
import "../app/tiendas-online/shops.css";

export default function ShopLanding({ path = "/tiendas-online/", introReplacement, heroContent, previewClass, beforeTestimonials }: { beforeTestimonials?: ReactNode; previewClass?: string; path?: `/${string}`; introReplacement?: ReactNode; heroContent?: ReactNode } = {}) {
  return <>
    <SpecularButtons />
    <NavigationHeroRules />
    <PageStructuredData
      name="Tiendas online profesionales"
      description="Creamos tiendas online profesionales, administrables, con pagos y envíos integrados, sin comisiones de Ideamos por cada venta."
      path={path}
      serviceType="Diseño y desarrollo de tiendas online"
    />
    <ShopPage beforeTestimonials={beforeTestimonials} preview={path === "/tiendatest/"} coverClassName={[cover.navigationPage, previewClass].filter(Boolean).join(" ")} introReplacement={introReplacement} heroContent={heroContent} />
  </>;
}
