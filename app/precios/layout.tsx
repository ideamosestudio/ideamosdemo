import { createPageMetadata, SITE_URL } from "../../lib/seo";
import PageStructuredData from "../../components/PageStructuredData";
import {plans,shared} from "./catalog";

const name="Precios de diseño web y tiendas online en Argentina";
const description=`Compará los precios de Ideamos en pesos argentinos. Landing page desde ${plans[0].price}, web desde ${plans[1].price} y tienda online desde ${plans[2].price}. Mirá qué incluye cada plan.`;
const url=SITE_URL+"/precios/";
export const metadata=createPageMetadata({title:name+" | Ideamos",description,path:"/precios/", image:"/media/precios/planes-ideamos.jpg",imageAlt:"Ideamos · Planes de diseño web y tiendas online en Argentina"});

const catalog={
  "@context":"https://schema.org",
  "@type":"OfferCatalog",
  "@id":url+"#catalogo",
  name,
  mainEntityOfPage:{"@id":url+"#webpage"},
  numberOfItems:plans.length,
  itemListElement:plans.map(plan=>({
    "@type":"Offer",
    name:plan.name,
    url:url+"#"+plan.art,
    seller:{"@id":SITE_URL+"/#organization"},
    priceSpecification:{
      "@type":"PriceSpecification",
      priceCurrency:"ARS",
      minPrice:Number(plan.price.replace(/\D/g,""))
    },
    itemOffered:{
      "@type":"Service",
      name:plan.name,
      areaServed:"Argentina",
      description:[...plan.features,...shared].join(". ")+".",
      provider:{"@id":SITE_URL+"/#organization"}
    }
  }))
};

export default function PricesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>
    <PageStructuredData name={name} description={description} path="/precios/" pageType="CollectionPage"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(catalog).replace(/</g,"\\u003c")}}/>
    {children}
  </>;
}
