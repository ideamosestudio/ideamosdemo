import PosicionamientoWebPage from "../../components/PosicionamientoWebPage";
import "../cover-style.css";
import PageStructuredData from "../../components/PageStructuredData";
import { createPageMetadata } from "../../lib/seo";
import "./posicionamiento.css";

export const metadata = createPageMetadata({
  title: "Posicionamiento web con SEO, Google Ads o Maps | Ideamos",
  description: "Compará SEO, Google Ads y Google Maps. Conocé cómo funciona cada opción, cuándo conviene usarla y qué resultados medir en tu negocio.",
  path: "/posicionamiento-web/",
});

export default function Page() {
  return <>
    <PageStructuredData
      name="Posicionamiento en Google"
      description="Mejorá la visibilidad de tu empresa en Google con SEO, Google Ads y posicionamiento local orientado a consultas, leads y ventas."
      path="/posicionamiento-web/"
      serviceType="SEO, Google Ads y posicionamiento local"
    />
    <PosicionamientoWebPage />
  </>;
}
