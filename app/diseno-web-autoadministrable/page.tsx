import "../navigation-desktop.css";
import "../viewport-cover.css";
import PageStructuredData from "../../components/PageStructuredData";
import { ServiceResources } from "../../components/ServiceGuide";
import { createPageMetadata } from "../../lib/seo";
import WebLanding from "../test2027/WebLanding";

const path = "/diseno-web-autoadministrable/";
const description = "Diseñamos sitios web a medida para empresas en Argentina. Conocé nuestros trabajos y descubrí cómo convertir visitas en oportunidades comerciales.";

export const metadata = createPageMetadata({
  title: "Diseño web profesional para empresas | Ideamos",
  description,
  path,
});

export default function Page() {
  return <>
    <PageStructuredData
      name="Diseño web profesional"
      description={description}
      path={path}
      serviceType="Diseño y desarrollo web"
    />
    <WebLanding navigationCover footerResources={<ServiceResources service="web" />} />
  </>;
}
