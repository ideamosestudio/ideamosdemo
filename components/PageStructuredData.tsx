import { SITE_NAME, SITE_URL } from "../lib/seo";

type PageType = "WebPage" | "CollectionPage" | "ContactPage";

type PageStructuredDataProps = {
  name: string;
  description: string;
  path: `/${string}`;
  pageType?: PageType;
  collection?: {name:string; path:string}[];
  serviceType?: string;
  serviceImage?: string;
  workImage?:string;
  servicePath?:string;
  reviewed?: string;
  audience?: string;
  plans?: readonly {name:string;detail:string;price:string}[];
  parent?: {name:string;path:`/${string}`};
};

export default function PageStructuredData({
  name,
  servicePath,
  description,
  path,
  pageType = "WebPage",
  collection,
  serviceType,
  serviceImage,
  workImage,
  reviewed,
  audience,
  plans,
  parent,
}: PageStructuredDataProps) {
  const url = `${SITE_URL}${path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": pageType,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      ...(serviceImage ? {
        mainEntity:{"@id":url+"#service"},
        primaryImageOfPage:{"@type":"ImageObject",url:SITE_URL+serviceImage}
      } : {}),
      ...(reviewed ? {lastReviewed:reviewed} : {}),
      author:{"@id":SITE_URL+"/#organization"},
      ...(workImage?{primaryImageOfPage:{"@type":"ImageObject",url:SITE_URL+workImage,caption:"Portada de "+name},mainEntity:{"@type":"CreativeWork",name,description,image:SITE_URL+workImage,...(servicePath?{about:{"@id":SITE_URL+servicePath+"#service"}}:{}),creator:{"@id":SITE_URL+"/#organization"}}}:{}),
      ...(collection && pageType === "CollectionPage" ? {
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: collection.length,
          itemListElement: collection.map((item, i) => ({
            "@type": "ListItem", position: i + 1, name: item.name, url: SITE_URL + item.path
          }))
        }
      } : {}),
      inLanguage: "es-AR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: serviceType
        ? { "@id": `${url}#service` }
        : { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: SITE_NAME,
          item: `${SITE_URL}/`,
        },
        ...(parent ? [{"@type":"ListItem",position:2,name:parent.name,item:SITE_URL+parent.path}] : []),
        {
          "@type": "ListItem",
          position: parent ? 3 : 2,
          name,
          item: url,
        },
      ],
    },
  ];

  if (serviceType) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      serviceType,
      ...(serviceImage ? {image:SITE_URL+serviceImage,mainEntityOfPage:{"@id":url+"#webpage"}} : {}),
      ...(plans ? {hasOfferCatalog:{
        "@type":"OfferCatalog", name:"Planes de diseño web para pymes",
        itemListElement:plans.map(plan=>({
          "@type":"Offer",
          itemOffered:{"@type":"Service",name:plan.name,description:plan.detail},
          priceSpecification:{"@type":"PriceSpecification",minPrice:Number(plan.price.replace(/[^0-9]/g,"")),priceCurrency:"ARS"}
        }))
      }} : {}),
      ...(audience ? {audience:{"@type":"BusinessAudience",audienceType:audience}} : {}),
      description,
      url,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: ["Argentina", "Uruguay", "España", "Estados Unidos", "México"],
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: `${SITE_URL}/contacto/`,
        servicePhone: {"@type":"ContactPoint", telephone:"+54 9 11 6875-8285",contactType:"sales"},
      },
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
