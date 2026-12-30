import type { Metadata } from "next";
import "../navigation-desktop.css";
import "../house-style.css";
import SpecularButtons from "../test2027/SpecularButtons";
import SiteHeader from "../../components/SiteHeader";
import { SharedFooter } from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import Overview from "../../components/PosicionamientoWebPage";
import { createPageMetadata, SITE_URL } from "../../lib/seo";

const path = "/seotest/";
const description = "¿SEO o Google Ads? Compará tiempos, costos y ejemplos. Respondé tres preguntas y descubrí por dónde empezar para conseguir clientes en Google.";
const image = "/media/posicionamiento/social.webp";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "SEO TEST | Ideamos",
    description,
    path,
    image,
    imageAlt: "Una panadería y una bicicletería en Buenos Aires",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function SeoTest() {
  return <>
    <SpecularButtons />
    <SiteHeader solid />
    <PageStructuredData
      name="SEO TEST"
      description={description}
      path={path}
      serviceType="Posicionamiento SEO y publicidad en Google Ads"
      serviceImage={image}
    />
    <Overview url={SITE_URL + path} />
    <SharedFooter />
  </>;
}
