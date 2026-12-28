import ShopPage from "./ShopPage";
import PageStructuredData from "./PageStructuredData";
import NavigationHeroRules from "./NavigationHeroRules";
import SpecularButtons from "../app/test2027/SpecularButtons";
import cover from "../app/navigation-cover.module.css";
import "../app/cover-style.css";
import "../app/tiendas-online/shops.css";

export default function ShopLanding({ path = "/tiendas-online/" }: { path?: `/${string}` } = {}) {
  return <>
    <SpecularButtons />
    <NavigationHeroRules />
    <PageStructuredData
      name="Tiendas online profesionales"
      description="Creamos tiendas online profesionales, administrables, con pagos y envíos integrados, sin comisiones de Ideamos por cada venta."
      path={path}
      serviceType="Diseño y desarrollo de tiendas online"
    />
    <ShopPage coverClassName={cover.navigationPage} />
  </>;
}
