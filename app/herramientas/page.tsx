import "../disclosure-interiors.css";
import "../house-style.css";
import SiteHeader from "../../components/SiteHeader";
import PageStructuredData from "../../components/PageStructuredData";
import { SharedFooter } from "../../components/SharedHomeSections";
import { createPageMetadata } from "../../lib/seo";
import Tools from "./Tools";
const info = {
  title: "Ideamos Lab | Herramientas gratuitas para tu web",
  path: "/herramientas/" as const,
  description:
    "Revisá tu sitio, calculá el costo de tus campañas y tareas manuales, compará plataformas de tienda y prepará un brief para tu proyecto.",
};
export const metadata = createPageMetadata(info);
export default function Page() {
  return (
    <>
      <SiteHeader solid />
      <PageStructuredData
        name="Ideamos Lab · Herramientas gratuitas para tu web"
        description={info.description}
        path={info.path}
        pageType="CollectionPage"
      />
      <Tools />
      <SharedFooter />
    </>
  );
}
