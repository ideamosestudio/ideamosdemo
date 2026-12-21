import "../house-style.css";
import MarketingDigitalPage from "../../components/MarketingDigitalPage";
import SiteHeader from "../../components/SiteHeader";
import {SharedFooter} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import {createPageMetadata} from "../../lib/seo";

const path="/marketing-digital/";
const description="Agencia de marketing digital para pymes y empresas en Argentina. Combinamos redes sociales, Meta Ads, Google Ads, SEO y diseño web. Pedí una asesoría sin cargo.";
const image="/media/floreria/social.webp";
export const metadata=createPageMetadata({title:"Agencia de marketing digital en Argentina | Ideamos",description,path,image,imageAlt:"Una florista prepara un pedido al atardecer en Buenos Aires"});
export default function Page(){
 return <>
  <SiteHeader solid/>
  <PageStructuredData name="Marketing digital para empresas" description={description} path={path} serviceType="Marketing digital" serviceImage={image}/>
  <MarketingDigitalPage/>
  <SharedFooter/>
 </>
}
