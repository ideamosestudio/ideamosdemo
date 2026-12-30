import EditorialFooter from "../../components/EditorialFooter";
import PageStructuredData from "../../components/PageStructuredData";
import SiteHeader from "../../components/SiteHeader";
import { createPageMetadata } from "../../lib/seo";
import styles from "./contacto.module.css";

export const metadata = createPageMetadata({
  title: "Contacto — Hablemos de tu proyecto | Ideamos",
  description: "Contanos qué necesita tu negocio. Coordiná una asesoría online sin cargo con Ideamos y recibí ideas concretas y próximos pasos.",
  path: "/contacto/",
});

export default function Page() {
  return (
    <>
      <PageStructuredData
        name="Contacto — Hablemos de tu proyecto"
        description="Contanos qué necesita tu negocio. Coordiná una asesoría online sin cargo con Ideamos y recibí ideas concretas y próximos pasos."
        path="/contacto/"
        pageType="ContactPage"
      />
      <main className={styles.page} id="inicio">
        <SiteHeader solid />
        <EditorialFooter standalone />
      </main>
    </>
  );
}
