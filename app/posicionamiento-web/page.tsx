import "../navigation-desktop.css";
import "../house-style.css";
import SpecularButtons from "../test2027/SpecularButtons";
import SiteHeader from "../../components/SiteHeader";
import {SharedFooter} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import {createPageMetadata,SITE_URL} from "../../lib/seo";
import Overview from "../../components/PosicionamientoWebPage";

const path="/posicionamiento-web/";
const description="¿SEO o Google Ads? Compará tiempos, costos y ejemplos. Respondé tres preguntas y descubrí por dónde empezar para conseguir clientes en Google.";
const image="/media/posicionamiento/social.webp";
export const metadata=createPageMetadata({
 title:"Posicionamiento web, SEO y Google Ads en Argentina | Ideamos",
 description,path,image,imageAlt:"Una panadería y una bicicletería en Buenos Aires"
});
export default function Page(){
 return <>
  <SpecularButtons />
  <SiteHeader solid/>
  <PageStructuredData name="Posicionamiento web en Argentina" description={description} path={path} serviceType="Posicionamiento SEO y publicidad en Google Ads" serviceImage={image}/>
  <Overview url={SITE_URL+path}/>
  <SharedFooter/>
 </>
}
