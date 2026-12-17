import workshopStyle from "../../components/workshop-service.module.css";
import Workshop from "../../components/Workshop";
import Agreement from "../../components/Agreement";
import {Fragment} from "react";
import {notFound} from "next/navigation";
import {solutions} from "../../lib/solutions";
import {serviceLinks} from "../../lib/service-guides";
import {createPageMetadata,SITE_URL} from "../../lib/seo";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import SiteHeader from "../../components/SiteHeader";
import {SharedFooter,HeroLogoTrack} from "../../components/SharedHomeSections";
import PageStructuredData from "../../components/PageStructuredData";
import ArrowIcon from "../../components/ArrowIcon";
import {studies} from "../../lib/editions";
import {Lab,Brief,ServiceEvents} from "./Lab";
import {Compare} from "./Scenes";
import {Edition,Reads} from "./Edition";
import Showcase from "./Showcase";
import {editorial,type Service} from "./editorial";
import {testimonials} from "../../lib/testimonials";
import Example from "./Example";
import {Logos,Comparison,Advisor} from "./PymeTools";
import {Needs,Voices,Discovery} from "./PymeStory";
import PymePlans from "./PymePlans";
import s from "./page.module.css";

export const dynamicParams=false;
export function generateStaticParams(){
 return solutions.map(service=>({servicio:service.slug}));
}
type Props={params:Promise<{servicio:string}>};
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
async function getService({params}:Props){
 const {servicio}=await params;
 const data=solutions.find(item=>item.slug===servicio);
 if(!data)notFound();
 return {data,name:data.title+" "+data.accent,path:`/${data.slug}/` as const};
}
export async function generateMetadata(props:Props){
 const {data,name,path}=await getService(props);
 return createPageMetadata({title:(({seo:"Agencia SEO en Argentina · Auditoría y gestión",ads:"Agencia de Google Ads en Argentina",woocommerce:"Desarrollo de tiendas WooCommerce en Argentina"} as Record<string,string>)[data.art]??name)+" | Ideamos",description:data.description,path,image:"/media/servicios/"+data.art+".jpg",imageAlt:name+" · Ideamos"});
}
export default async function Landing(props:Props){
 const {data:d,name,path}=await getService(props);
 const pyme=d.art==="pymes";
 const story=pyme?null:editorial[d.art as Service];
 const voice=story&&!["seo","ia"].includes(d.art)?testimonials[story.voice]:null;
 const reading:Record<string,string[]> = {
 woocommerce:["tiendas-online/como-crear-fichas-de-producto","Cómo preparar una ficha de producto"],
 inmobiliarias:["diseno-web-profesional/preparar-contenido-web-empresa","Qué materiales preparar para tu web"],
 salud:["diseno-web-profesional/mejorar-velocidad-sitio-web","Cómo mejorar la carga desde el celular"],
 ads:["diseno-web-profesional/formulario-contacto-consultas-comerciales","Cómo pedir los datos que necesita ventas"],
 seo:["diseno-web-profesional/como-aparecer-en-chatgpt-proveedores-industriales","Cómo presentar tu oferta en búsquedas con IA"],
 ia:["diseno-web-profesional/digitalizar-ventas-industriales-b2b","Cómo digitalizar los pedidos B2B"],
 sistemas:["diseno-web-profesional/cotizador-de-fletes-por-corredor","Un ejemplo de cotización por recorrido"]
 };
 const parent=serviceLinks[d.parent];
 const contact="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Quiero consultar por el servicio de "+name+". ¿Qué necesitan para preparar una propuesta?");
 const faq={"@context":"https://schema.org","@type":"FAQPage","@id":SITE_URL+path+"#preguntas",inLanguage:"es-AR",mainEntity:d.faq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))};
 const related=solutions.filter(item=>d.related.includes(item.art));
 const relatedStudies=studies.filter(st=>d.cases.some(([key])=>key===st.image));
 const actions:Record<Service,string>={seo:"Pedir una auditoría SEO",ads:"Consultar por mi campaña",woocommerce:"Cotizar mi tienda",ia:"Evaluar mi automatización",sistemas:"Cotizar mi sistema",inmobiliarias:"Cotizar mi sitio inmobiliario",salud:"Cotizar mi sitio médico"};
 const example=<section id="ejemplo" className={s.demo}>
    <div className={s.wrap}>
     <div><p className={s.label}>En la práctica</p><h2>{d.opening}</h2><p>{d.prompt}</p></div>
     <Example name={name} title={d.demo} options={d.options} art={d.art}/>
    </div>
   </section>;
 const work=<section className={s.work} id="proyectos">
    <div className={s.wrap}>
     <div className={s.heading}><div><p className={s.label}>Proyectos relacionados</p><h2>{d.context}</h2></div><a href={base+"/portfolio/"}>Ver portfolio <ArrowIcon/></a></div>
     {relatedStudies.map(study=><a key={study.slug} className={s.studyLink} href={base+"/casos-de-exito/"+study.slug+"/"}>Ver el caso de {study.name} <ArrowIcon/></a>)}
     {pyme&&<Comparison/>}
     <div className={s.pair}>
      {d.cases.map(([key,project,text,url])=><a key={key} href={url.startsWith("/")?base+url:url} target="_blank" rel="noopener noreferrer">
       <div><img width="1100" height="620" src={base+"/portfolio/assets/thumbLarge-"+key+".webp"}
        srcSet={base+"/portfolio/assets/thumb-"+key+".webp 480w, "+base+"/portfolio/assets/thumbLarge-"+key+".webp 1100w"}
        sizes="(max-width:800px) 86vw, (min-width:1400px) 600px, 42vw" loading="lazy" decoding="async" alt={"Portada de "+project}/></div>
       {story&&<small className={s.caseLabel}>{key.includes("brief")||key.includes("app-form")?"Herramienta de Ideamos":d.art==="inmobiliarias"?"Propuesta de Ideamos":d.art==="ia"?"Proceso para evaluar":d.art==="ads"?"Página de destino":d.art==="seo"?"Arquitectura de contenidos":"Proyecto web"}</small>}
       <h3>{key==="dra-vanesa-klimaszewski"&&<img className={s.doctor} loading="lazy" src={base+"/media/servicios/vanesa.webp"} width="60" height="60" alt=""/>}{project} <ArrowIcon/></h3><p>{text}</p>
       {key==="exelsia-sistema"&&<p className={s.caseNote}><b>Qué mirar</b> · Cómo se relaciona la documentación de cada operación con su cliente y qué información debe quedar detrás del acceso privado.</p>}
       {key==="29bis-cotizador"&&<p className={s.caseNote}><b>Probá el cotizador</b> · Mantené el papel y el formato, cambiá la tirada y compará el total antes de adjuntar un archivo.</p>}
      </a>)}
     </div>
    </div>
   </section>;
 const method=<section className={s.process}><div className={s.wrap}>
    {story&&<figure className={s.desk}><img src={base+"/media/blog/"+(["ia","ads","seo"].includes(d.art)?"materiales":"boceto")+".webp"} width="506" height="289" loading="lazy" alt="Ilustración del proceso de diseño"/><figcaption>{({inmobiliarias:"La referencia de la propiedad tiene que viajar con la consulta.",salud:"Especialidad, cobertura y turnos antes de pedir datos al paciente.",woocommerce:"El comprador debería conocer el total antes de pagar.",ads:"La página tiene que responder a lo que prometió el anuncio.",seo:"Una buena página resuelve la duda que trajo al lector.",sistemas:"Probamos qué pasa si dos personas reservan la última unidad.",ia:"Cada tarea automática necesita una salida para los casos dudosos."})[d.art as Service]}</figcaption></figure>}
    <p className={s.label}>Cómo trabajamos</p><h2>{d.method}</h2>
    <ol>{d.steps.map(([title,body])=><li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
   </div></section>;
 const blocks={work,example,process:method,voice:story&&voice&&<section className={s.voice}>
    <div className={s.wrap}>
     <div><p className={s.label}>Trabajar con Ideamos</p>
     <blockquote>“{voice.quote}”</blockquote>
     <p><b>{voice.name}</b><br/>{voice.role}</p></div>
     <video preload="none" playsInline controls poster={base+voice.image} aria-label={"Testimonio de "+voice.name} src={base+voice.video}/>
    </div>
   </section>,decision:story&&<aside className={s.decision} id="inversion"><div className={s.wrap}>
    <div><p className={s.label}>Antes de invertir</p><h2>{story.scope}</h2><Compare kind={d.art as Service}/></div>
    <div><p>{story.compare}</p><h3>Inversión y plazos</h3><p>{story.cost}</p><a href={base+parent.href}>{d.art==="seo"?"Guía de posicionamiento web":parent.label} <ArrowIcon/></a></div>
   </div></aside>,lab:<Lab art={d.art}/>,edition:<Edition kind={d.art as Service}/>};
 const order:Record<Service,(keyof typeof blocks)[]>={
 woocommerce:["work","lab","edition","example","voice","decision","process"],
 inmobiliarias:["lab","work","edition","decision","voice","example","process"],
 salud:["voice","work","lab","edition","example","decision","process"],
 ads:["lab","edition","example","work","voice","process","decision"],
 seo:["lab","decision","example","edition","work","process"],
 sistemas:["lab","work","example","edition","process","voice","decision"],
 ia:["example","lab","edition","decision","work","process"]};
 return <>
  <SiteHeader solid/>
  <PageStructuredData name={name} path={path} description={d.description} serviceType={name} parent={{name:parent.label,path:parent.href}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq).replace(/</g,"\\u003c")}}/>
  <main id="inicio" data-native-scroll data-service={d.art} className={s.page}>
   <ServiceEvents art={d.art}/>
   <header className={s.hero} style={{"--villa":"url("+base+"/media/servicios/villa.webp)","--clinic":"url("+base+"/media/servicios/consultorio.webp)"} as React.CSSProperties}>
    <div className={s.wrap}>
     <div>
      <p className={s.label}>{story?({ia:"Operaciones · IA",salud:"Salud digital",woocommerce:"Comercio electrónico",inmobiliarias:"Sector inmobiliario",sistemas:"Software de gestión",ads:"Publicidad en buscadores",seo:"Búsqueda orgánica"})[d.art as Service]:"Ideamos · Argentina"}</p>
      <h1>{d.title} <em>{d.accent}</em></h1>
      <p>{pyme&&<strong>Que tu empresa se vea tan bien como trabaja. </strong>}{d.intro}</p>
      <div className={s.actions}><a className={s.cta} href={pyme?"#orientador":"#propuesta"}>{pyme?"Elegir mi web":actions[d.art as Service]} <ArrowIcon/></a><a href={d.art==="pymes"?"#presupuesto":"#prueba"}>{d.art==="pymes"?"Ver precios":story?.label} <ArrowIcon direction="down"/></a></div>
     </div>
     {story?<Showcase art={d.art}/>:<img src={base+"/media/servicios/"+d.art+".webp"} width="440" height="440" alt="" fetchPriority="high"/>}
    </div>
   </header>
   <nav className={s.toc} aria-label="Accesos de la página"><a href="#proyectos">Proyectos</a><a href={pyme?"#presupuesto":"#inversion"}>Inversión</a><a href={pyme?"#orientador":"#propuesta"}>Mi propuesta <ArrowIcon direction="down"/></a></nav>
   {pyme&&<><Logos><HeroLogoTrack/></Logos><Needs/></>}
   {story&&<Logos><div className={s.ribbon}>{[0,1].map(n=><div key={n}>{story.logos.map(id=><img key={id} alt="" loading="lazy" src={base+(id.includes("-")?"/media/servicios/":"/logos/")+id+".webp"}/>)}</div>)}</div></Logos>}
   {pyme?<>{example}{work}<Discovery/>{method}<PymePlans/><Advisor/><Voices/></>:order[d.art as Service].map(key=><Fragment key={key}>{blocks[key]}</Fragment>)}
   <Workshop layout={workshopStyle.sheet} id={d.art}/>
   {!pyme&&<Brief art={d.art} name={name}/>}
   <Agreement kind={d.art}/>
      <section className={s.questions} id="preguntas"><div className={s.wrap}>
    <div><p className={s.label}>Preguntas frecuentes</p><h2>Antes de empezar.</h2>
     {story?<Reads slug={d.slug} fallback={reading[d.art]}/>:<a href={base+parent.href}>{parent.label} <ArrowIcon/></a>}
    </div>
    <div>{d.faq.map(([q,a])=><details key={q} name="dudas"><summary>{q}</summary><p>{a}</p></details>)}</div>
   </div></section>
   <section id="contacto-servicio" className={s.end}><div className={s.wrap}>
    <div className={s.heading}><div><h2>{d.close}{pyme&&<em> Que se note.</em>}</h2>{pyme&&<p>Contanos qué hacés, qué querés vender y dónde querés llegar. Te ayudamos a decidir qué web necesitás.</p>}</div><a className={s.cta} href={contact}>{pyme?"Quiero recibir una propuesta":"Hablar con Ideamos"} <ArrowIcon/></a></div>
    <nav aria-label="Servicios relacionados">{related.map(item=><a key={item.slug} href={base+"/"+item.slug+"/"}>{item.title} {item.accent} <ArrowIcon/></a>)}</nav>
   </div></section>
  </main>
  <SharedFooter/>
 </>;
}
