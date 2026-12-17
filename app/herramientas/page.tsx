import SiteHeader from "../../components/SiteHeader";
import PageStructuredData from "../../components/PageStructuredData";
import { SharedFooter } from "../../components/SharedHomeSections";
import { createPageMetadata } from "../../lib/seo";
import Tools from "./Tools";
const info = {
  title: "Herramientas gratuitas para planificar tu web | Ideamos",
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
        name="Herramientas de Ideamos"
        description={info.description}
        path={info.path}
        pageType="CollectionPage"
      />
      <Tools />
      <SharedFooter />
    </>
  );
}
