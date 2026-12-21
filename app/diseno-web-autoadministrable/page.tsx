import InternalPage from "../../components/InternalPage";
import { webServicePage } from "./content";
import "../cover-style.css";
import PageStructuredData from "../../components/PageStructuredData";
import { createPageMetadata } from "../../lib/seo";
import cover from "../navigation-cover.module.css";
import NavigationHeroRules from "../../components/NavigationHeroRules";

export const metadata = createPageMetadata({
  title: "Diseño web profesional para empresas | Ideamos",
  description: "Diseñamos sitios para empresas en Argentina. Mirá ejemplos de páginas de servicios y catálogos, consultá el precio inicial y pedí una propuesta para tu web.",
  path: "/diseno-web-autoadministrable/",
});

export default function Page(){ return <>
  <NavigationHeroRules/>
  <PageStructuredData
    name="Diseño web profesional"
    description="Diseñamos sitios para empresas en Argentina con páginas de servicios, catálogos y formularios de presupuesto."
    path="/diseno-web-autoadministrable/"
    serviceType="Diseño y desarrollo web"
  />
  <InternalPage page={webServicePage} coverClassName={cover.navigationPage}/>
</>; }
