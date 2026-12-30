import "../navigation-desktop.css";
import "../house-style.css";
import SpecularButtons from "../test2027/SpecularButtons";
import MarketingDigitalPage from "../../components/MarketingDigitalPage";
import SiteHeader from "../../components/SiteHeader";
import {SharedFooter} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import {createPageMetadata} from "../../lib/seo";

const path="/marketing-digital/";
const description="Agencia de marketing digital para pymes y empresas en Argentina. Combinamos redes sociales, Meta Ads, Google Ads, SEO y diseño web. Pedí una asesoría sin cargo.";
const image="/media/marketing/social.webp";
export const metadata=createPageMetadata({title:"Agencia de marketing digital en Argentina | Ideamos",description,path,image,imageAlt:"Estudio creativo al atardecer en Buenos Aires"});
export default function Page(){
 return <>
  <SpecularButtons />
  <SiteHeader solid/>
  <PageStructuredData name="Marketing digital para empresas" description={description} path={path} serviceType="Marketing digital" serviceImage={image}/>
  <MarketingDigitalPage/>
  <SharedFooter/>
 </>
}
