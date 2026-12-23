import ShopPage from "../../components/ShopPage";
import "../cover-style.css";
import PageStructuredData from "../../components/PageStructuredData";
import cover from "../navigation-cover.module.css";
import NavigationHeroRules from "../../components/NavigationHeroRules";
import SectionThemeTransition from "../../components/SectionThemeTransition";

export default function Page() {
  return <>
    <NavigationHeroRules/>
    <SectionThemeTransition page="shop" />
    <PageStructuredData
      name="Tiendas online profesionales"
      description="Creamos tiendas online profesionales, administrables, con pagos y envíos integrados, sin comisiones de Ideamos por cada venta."
      path="/tiendas-online/"
      serviceType="Diseño y desarrollo de tiendas online"
    />
    <ShopPage coverClassName={cover.navigationPage}/>
  </>;
}
