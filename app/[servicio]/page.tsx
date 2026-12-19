import Studio from "../../components/studio/Studio";
import Street from "./Street";
import {AdsHero,AdsOverview,AdsQuestions} from "./Ads";
import "../house-style.css";
import {BakeryFront} from "./BakeryFront";
import ads from "./ads.module.css";
import Depth from "../../components/Depth";
import Shop from "./Shop";
import {planPrices} from "../../lib/plan-prices";
import LandingSignals from "../../components/LandingSignals";
import CampaignReview from "./CampaignReview";
import Clinic from "./Clinic";
import Front from "./Front";
import MedicalIcon from "../../components/MedicalIcon";
import More from "../../components/More";
import Report from "./Report";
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
import {studies} from "../../lib/editions";
import {Lab,Brief,ServiceEvents} from "./Lab";
import StoreBenefits from "./StoreBenefits";
import StoreJourney from "./StoreJourney";
import {Compare} from "./Scenes";
import {Edition,Reads} from "./Edition";
import CoverDemo from "./CoverDemo";
import ServiceIcon from "../../components/ServiceIcon";
import {editorial,type Service} from "./editorial";
import {testimonials} from "../../lib/testimonials";
import Example from "./Example";
import {Logos,Comparison,Advisor,PreviewEditor} from "./PymeTools";
import {Needs,Discovery} from "./PymeStory";
import {PymeSelection,GuidedBudget} from "./PymeSelection";
import PymeGallery from "./PymeGallery";
import PymePlans,{Voices,PymeContact} from "./PymePlans";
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
 return createPageMetadata({title:(({pymes:"Diseño web para pymes en Argentina · Precios",salud:"Diseño web para médicos y clínicas · Turnos online",inmobiliarias:"Diseño web para inmobiliarias · Buscador y Tokko",sistemas:"Software a medida para empresas en Argentina",ia:"Automatización de procesos con IA para empresas",seo:"Agencia de posicionamiento web SEO en Argentina",ads:"Agencia de Google Ads en Argentina · Simulador",woocommerce:"Tiendas online profesionales con WooCommerce"} as Record<string,string>)[data.art]??name)+" | Ideamos",description:data.description,path,image:"/media/servicios/"+data.art+".jpg",imageAlt:name+" · Ideamos"});
}
export default async function Landing(props:Props){
 const {data:d,name,path}=await getService(props);
 const pyme=d.art==="pymes";
 const Provider=pyme?PymeSelection:Fragment;
 const story=pyme?null:editorial[d.art as Service];
 const voice=story&&!["seo","ia","ads"].includes(d.art)?testimonials[story.voice]:null;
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
 const nextStep = {
   pymes:"Contanos qué vendés y dónde trabajás. Te proponemos cómo empezar, cuánto invertir y cuándo podrías publicar.",
   inmobiliarias:"Contanos qué sistema usás y dónde publicás. Revisamos si podés mantener las fichas al día desde un solo lugar.",
   salud:"Contanos si usás una agenda online, teléfono o WhatsApp. Te proponemos un recorrido para elegir especialidad y reservar. No incluyas datos de pacientes.",
   woocommerce:"Pasá el enlace a un producto y contanos qué pasa al elegir una variante, pagar o calcular el envío.",
   ads:"Con la zona, el presupuesto mensual y el margen por venta podemos estimar cuánto te conviene pagar por consulta.",
   seo:"Mandanos tu web y una frase que usaría un cliente. Revisamos qué página responde mejor a esa búsqueda.",
   sistemas:"Elegí un pedido típico y contanos por qué planillas o sistemas pasa hasta que lo facturás.",
   ia:"Describí la tarea con un ejemplo ficticio. Te ayudamos a separar lo que se puede automatizar de lo que necesita revisión."
 }[d.art as Service | "pymes"];
 const contact="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. "+({
   pymes:"Quiero una web para mi pyme. ¿Qué plan me conviene y cuánto cuesta?",
   salud:"Quiero que mis pacientes encuentren al profesional indicado y puedan pedir turno desde el celular. ¿Cómo lo podemos organizar?",
   inmobiliarias:"Quiero publicar propiedades y recibir consultas con la ficha elegida. ¿Podemos revisar cómo conectarlo con mi sistema?",
   woocommerce:"Me interesa una tienda WooCommerce. ¿Qué datos del catálogo, los envíos y los pagos necesitan para cotizarla?",
   ads:"Quiero saber cuánto invertir en Google Ads para conseguir consultas en mi zona. ¿Podemos estimarlo?",
   seo:"¿Podemos revisar si mi web aparece cuando buscan los servicios que ofrezco?",
   ia:"Tengo una tarea repetitiva que quisiera automatizar. ¿Podemos evaluar un ejemplo y estimar el ahorro?",
   sistemas:"Quiero dejar de cargar los mismos datos en varias planillas. ¿Podemos evaluar un sistema a medida?"
 }[d.art as Service|"pymes"]));
 const faq={"@context":"https://schema.org","@type":"FAQPage","@id":SITE_URL+path+"#preguntas",inLanguage:"es-AR",mainEntity:d.faq.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))};
 const related=solutions.filter(item=>d.related.includes(item.art));
 const relatedStudies=studies.filter(st=>d.cases.some(([key])=>key===st.image));
 const actions:Record<Service,string>={seo:"Quiero que revisen mi web",ads:"Planificar mi campaña",woocommerce:"Cotizar mi tienda profesional",ia:"Automatizar una tarea",sistemas:"Evaluar mi proceso",inmobiliarias:"Cotizar mi sitio inmobiliario",salud:"Cotizar mi web médica"};
 const example=<section id="ejemplo" className={s.demo}>
    <div className={s.wrap}>
     <div><p className={s.label}>En la práctica</p><h2>{d.opening}</h2><p>{d.prompt}</p></div>
     <Example name={name} title={d.demo} options={d.options} art={d.art}/>
    </div>
   </section>;
 const cards=<div className={s.pair} data-portfolio="" aria-label="Proyectos del sector" role="region" tabIndex={0}>
      {d.cases.map(([key,project,text,url],n)=><a data-work={key} key={key} href={url.startsWith("/")?base+url:url} target="_blank" rel="noopener noreferrer">
       <div><img width="1100" height="620" src={base+"/portfolio/assets/thumbLarge-"+key+".webp"}
        srcSet={base+"/portfolio/assets/thumb-"+key+".webp 480w, "+base+"/portfolio/assets/thumbLarge-"+key+".webp 1100w"}
        sizes="(max-width:800px) 86vw, (min-width:1400px) 600px, 42vw" loading="lazy" decoding="async" alt={"Portada de "+project}/></div>
       {pyme&&<h3 className={s.outcome}>{["Encontrar la línea correcta","Pedir un diseño a medida","Elegir el formato de entrega","Comparar planes","Organizar el retiro","Elegir un servicio"][n]}</h3>}
       {story&&<small className={s.caseLabel}>{key.includes("brief")||key.includes("app-form")?"Herramienta de Ideamos":d.art==="inmobiliarias"?(key==="aurea-propiedades"?"Ejemplo de web inmobiliaria":"Guía del sistema para inmobiliarias"):d.art==="salud"?(n===0?"Consultorio médico":"Equipo de psicoterapia"):d.art==="ia"?"Proceso para evaluar":d.art==="ads"?"Página de destino":d.art==="seo"?"Arquitectura de contenidos":"Proyecto web"}</small>}
       {pyme?<small className={s.caseLabel}>{project}</small>:<h3>{project}</h3>}<p>{text}</p>
       {key==="exelsia-sistema"&&<p className={s.caseNote}><b>Qué mirar</b> · Cómo se relaciona la documentación de cada operación con su cliente y qué información debe quedar detrás del acceso privado.</p>}
       {key==="29bis-cotizador"&&<p className={s.caseNote}><b>Probá el cotizador</b> · Mantené el papel y el formato, cambiá la tirada y compará el total antes de adjuntar un archivo.</p>}
      </a>)}
     </div>;
 const work=<section className={s.work} id="proyectos">
    <div className={s.wrap}>
     {!pyme&&<><div className={s.heading}><div><p className={s.label}>{d.art==="inmobiliarias"?"Dos recorridos":"Proyectos relacionados"}</p><h2>{d.context}</h2></div>{!["inmobiliarias","salud"].includes(d.art)&&<a href={base+"/portfolio/"}>Ver portfolio</a>}</div>
     {d.art!=="salud"&&relatedStudies.map(study=><a key={study.slug} className={s.studyLink} href={base+"/casos-de-exito/"+study.slug+"/"}>Ver el caso de {study.name}</a>)}
     </>}
     {pyme&&<Comparison/>}
     {pyme?<details className={s.moreCases}><summary>Ver seis proyectos de pymes</summary><PymeGallery>{cards}</PymeGallery><div className={s.caseLinks}>{relatedStudies.map(study=><a key={study.slug} href={base+"/casos-de-exito/"+study.slug+"/"}>Ver el caso de {study.name}</a>)}{!["inmobiliarias","salud"].includes(d.art)&&<a href={base+"/portfolio/"}>Ver portfolio</a>}</div></details>:cards}
     {d.art==="salud"&&relatedStudies.map(study=><a key={study.slug} className={s.studyLink} href={base+"/casos-de-exito/"+study.slug+"/"}>Ver el caso de {study.name}</a>)}
    </div>
   </section>;
 const method=<section className={s.spread} aria-labelledby="metodo">
   <header>
     <img src={base+(d.art==="salud"?"/media/servicios/escucha.webp":"/media/edicion/"+d.art+".webp")} loading="lazy" alt=""/>
     <div><p className={s.label}>Cómo trabajamos</p>
     <h2 id="metodo">{d.method.replace(/\.$/,"")}{d.method.endsWith(".")&&<span>.</span>}</h2></div>
   </header>
   <div className={s.notes}>
     {d.steps.map(([title,body])=><div key={title}><h3>{title}</h3><p>{body}</p></div>)}
   </div>
 </section>;
 const blocks={work,example:<More icon={<ServiceIcon name="flow"/>} label={d.art==="woocommerce"?"Probar una compra de principio a fin":d.art==="salud"?"Cómo organizar la agenda":"Ver un ejemplo paso a paso"}>{example}</More>,process:<More icon={<ServiceIcon name="layers"/>} label={d.method}>{method}</More>,voice:story&&voice&&<More icon={<ServiceIcon name="brief"/>} label="Escuchá a quienes trabajaron con Ideamos"><section className={s.voice}>
    <div className={s.wrap}>
     <div><p className={s.label}>Trabajar con Ideamos</p>
     <blockquote>“{voice.quote}”</blockquote>
     <p><b>{voice.name}</b><br/>{voice.role}</p></div>
     <video preload="none" playsInline controls poster={base+voice.image} aria-label={"Testimonio de "+voice.name} src={base+voice.video}/>
    </div>
   </section></More>,decision:d.art==="salud"?<Clinic/>:story&&<aside className={s.decision} id="inversion"><div className={s.wrap}>
    <Compare kind={d.art as Exclude<Service,"salud">} scope={story.scope} compare={story.compare} cost={story.cost} action={actions[d.art as Service]} extra={d.art!=="seo"&&<a href={base+parent.href}>{parent.label}</a>}/>
   </div></aside>,lab:<More icon={d.art==="salud"?<MedicalIcon name="time" size={34}/>:<ServiceIcon name="chart"/>} label={story?.label || "Probar la herramienta"}><Lab art={d.art}/></More>,edition:<More icon={<ServiceIcon name="brief"/>} label={{salud:"Qué recibe cada consultorio",ads:"Qué revisamos si ya tenés campañas",seo:"Qué incluye la gestión mensual",sistemas:"Cuándo conviene reemplazar Excel",inmobiliarias:"Cómo captar propietarios además de publicar avisos",ia:"Cómo controlamos los errores",woocommerce:"Qué probamos antes de abrir la tienda"}[d.art as Service]}><Edition kind={d.art as Service}/></More>};
 const order:(keyof typeof blocks)[]=["edition","example","voice","process"];
 return <>
  <SiteHeader solid/>
  <PageStructuredData name={name} path={path} description={d.description} serviceType={name} audience={pyme?"Pequeñas y medianas empresas en Argentina":undefined} plans={pyme?planPrices:undefined} parent={{name:parent.label,path:parent.href}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq).replace(/</g,"\\u003c")}}/>
  <Provider><main id="inicio" data-landing={d.slug} data-native-scroll data-service={d.art} className={d.art==="ads"?s.page+" "+ads.page:s.page}>
      <LandingSignals url={contact}/>
   <ServiceEvents art={d.art}/>
   {d.art==="ads"?<AdsHero/>:<header data-parallax-zone="" className={s.hero}><Depth/>
    <Front art={d.art}/>
    {!["ads","ia","seo","sistemas","pymes"].includes(d.art)&&<picture className={s.plate}>
     <source media="(max-width:800px)" srcSet={d.art==="salud"?base+"/media/servicios/atencion-900.webp":base+"/media/portadas/"+d.art+"-720.webp"}/>
     <img data-pan="" src={d.art==="salud"?base+"/media/servicios/atencion-1536.webp":base+"/media/portadas/"+d.art+"-1440.webp"} width="1440" height="960" fetchPriority="high" alt=""/>
    </picture>}
    <div className={s.wrap}>
     <div>
      <p className={s.label}>{story?({ia:"Operaciones · IA",salud:"Consultorios y centros médicos",woocommerce:"Tiendas profesionales en Argentina",inmobiliarias:"Sector inmobiliario",sistemas:"Software de gestión",ads:"Publicidad en buscadores",seo:"Visibilidad en Google"})[d.art as Service]:"Ideamos · Diseño web en Argentina"}</p>
      <h1>{d.title} <em>{d.accent}</em></h1>
      {(pyme||d.promise)&&<strong className={s.promise}>{pyme?"Tu próximo cliente ya te está buscando.":d.promise}</strong>}
      <p>{d.intro}</p>
      <div className={s.actions}><a className={s.cta} href={pyme?contact:"#propuesta-inicial"}>{pyme?"Quiero cotizar mi web":actions[d.art as Service]}</a><a href={d.art==="pymes"?"#presupuesto":d.art==="salud"?"#inversion":d.art==="woocommerce"?"#como-funciona":"#prueba"}>{d.art==="pymes"?"Ver precios":d.art==="salud"?"Ver opciones":d.art==="woocommerce"?"Ver cómo funciona":story?.label}</a></div>
     </div>
    </div>
    {pyme&&<Shop/>}
    {story&&<CoverDemo art={d.art}/>}
   </header>}
   {pyme&&<Logos><HeroLogoTrack/></Logos>}
   <nav className={s.toc} aria-label="Accesos de la página">{d.art==="ads"?<>
     <a href="#como-funciona">Cómo funciona</a><a href="#revision-campanas">Ya tengo campañas</a><a href="#prueba">Calculadora</a><a href="#cuadra">Búsquedas</a><a href="#preguntas">Preguntas</a><a href="#propuesta-inicial">Cotizar</a>
   </>:pyme?<><a href="#presupuesto">Precios</a><a href="#proyectos">Ejemplos</a><a href="#clientes">Clientes</a><a href="#contacto-servicio">Cotizar</a></>:<>{d.art==="seo"?<a href="#prueba">Autoevaluación</a>:<a href="#proyectos">{d.art==="inmobiliarias"?"Web y sistema":"Proyectos"}</a>}<a href="#inversion">Inversión</a><a href="#propuesta">Mi propuesta</a></>}</nav>

   {d.art==="woocommerce"&&<><StoreBenefits/><StoreJourney/></>}
   {story&&story.logos.length>0&&d.art!=="ads"&&<Logos><div className={s.ribbon}>{[0,1].map(n=><div key={n}>{story.logos.map(id=><img key={id} alt="" loading="lazy" src={base+(id.includes("-")?"/media/servicios/":"/logos/")+id+".webp"}/>)}</div>)}</div></Logos>}
   {pyme?<><PymePlans/><GuidedBudget/><More icon={<ServiceIcon name="chart"/>} label="Calculá cuántas ventas cubren la inversión"><Advisor/></More>{work}<Voices/>
     <More icon={<ServiceIcon name="flow"/>} label="Cómo convertir visitas en consultas" hint="Probá cómo llegaría un pedido de presupuesto a tu WhatsApp."><Needs/>
     <More icon={<ServiceIcon name="brief"/>} label="De una pregunta a un pedido de presupuesto">{example}</More><More icon={<ServiceIcon name="search"/>} label="Cómo te encuentran en Google"><Discovery/></More></More><More icon={<ServiceIcon name="layers"/>} label="Cómo diseñamos y actualizamos tu web" hint="Conocé el proceso y probá editar un servicio en vivo."><More label="Cómo armamos tu web">{method}</More><More label="Probá cómo actualizarías tu web"><PreviewEditor/></More></More></>:<>
     {d.art==="ads"&&<AdsOverview/>}
     {d.art==="ads"?<>
       <Lab art="ads"/>
       <Street/>
     </>:<>{blocks.decision}{blocks.lab}</>}{d.art!=="ads"&&d.art!=="seo"&&blocks.work}
     {d.art==="ads"?<>
       <More icon={<MedicalIcon name="list" size={34}/>} label="¿Ya tenés campañas activas?" hint="Conocé qué revisamos en tu cuenta y cómo te mostramos los resultados.">
         {blocks.edition}
         <More icon={<ServiceIcon name="chart"/>} label="¿Qué cambia si filtramos por zona?">{blocks.decision}</More>
         <CampaignReview/><Report service="ads"/>
       </More>
       <More icon={<ServiceIcon name="flow"/>} label="¿Qué pasa después del clic?" hint="Seguí un pedido de la panadería desde el anuncio hasta el cobro.">
         {blocks.example}
         <Workshop layout={workshopStyle.sheet} id="ads"/>
       </More>
     </>:<More icon={<MedicalIcon name="list" size={34}/>} label="Cómo trabajamos">
       {order.map(key=><Fragment key={key}>{blocks[key]}</Fragment>)}
       {d.art==="seo"&&<Report service={d.art}/>}
     </More>}</>}
   {d.art!=="ads"&&<More icon={d.art==="salud"?<MedicalIcon name="appointment" size={34}/>:<ServiceIcon name="flow"/>} hint={pyme?"Partí de tus fotos, redes o catálogo y descargá tu plan en PDF.":undefined} label={{pymes:"Qué necesitás para empezar",salud:"Cómo se confirma cada turno",woocommerce:"Cómo gestionar un pedido",ads:"Qué pasa después del clic",ia:"Cuándo interviene una persona",seo:"Qué página necesita cada búsqueda",inmobiliarias:"Cómo recibir pedidos de tasación",sistemas:"Probá una reserva de stock"}[d.art] || "Ver una situación real"}><Workshop layout={workshopStyle.sheet} id={d.art}/></More>}
   {d.art==="ads"?<Studio topic="ads" editorial/>:null}
   {!pyme&&<More icon={<MedicalIcon name="chat" size={34}/>} label="Preparar mi consulta por WhatsApp" hint={d.art==="ads"?"Elegí tu objetivo y revisá el mensaje antes de enviarlo.":undefined}><Brief art={d.art} name={name}/></More>}
   {d.art!=="ads"&&<Agreement kind={d.art}/>}
      {d.art==="ads"?<AdsQuestions faq={d.faq}/>:<More icon={<MedicalIcon name="help" size={34}/>} label="Preguntas frecuentes"><section data-faq-panel="" className={s.questions} id="preguntas"><div className={s.wrap}>
    <div><p className={s.label}>Preguntas frecuentes</p><h2>{{pymes:"Tu primera web",seo:"Plazos y seguimiento",inmobiliarias:"Portales y sincronización",salud:"Turnos y privacidad",woocommerce:"Pagos, envíos y mantenimiento",sistemas:"Implementación y soporte",ia:"Costos y supervisión"}[d.art]}</h2>
     {story?<Reads slug={d.slug} fallback={reading[d.art]}/>:<a href={base+parent.href}>{parent.label}</a>}
    </div>
    <div>{d.faq.map(([q,a])=><details key={q} name="dudas"><summary>{q}</summary><p>{a}</p></details>)}</div>
   </div></section></More>}
   <section id="contacto-servicio" className={s.end}>
    {pyme&&<img className={s.delivery} src={base+"/media/portadas/pedido-pyme.webp"}
     srcSet={base+"/media/portadas/pedido-pyme-950.webp 950w, "+base+"/media/portadas/pedido-pyme.webp 1750w"}
     sizes="100vw" alt="" width="1750" height="700" loading="lazy" decoding="async"/>}
    <div className={s.wrap}>
    {d.art==="ads"?<div className={ads.outro}>
     <div>
      <span>Hablemos de tu campaña</span>
      <h2>{d.close}</h2>
      <p>{nextStep}</p>
      <a className={s.cta} href={contact}>Consultar por WhatsApp
       <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 17 17 3M4 3h13v13"/></svg>
      </a>
     </div>
     <BakeryFront/>
    </div>:<div className={s.heading}><div><h2>{pyme?<>Vos ocupate de tu negocio. <em>Nosotros, de que te conozcan.</em></>:d.close}</h2><p>{nextStep}</p></div>{pyme?<PymeContact/>:<a className={s.cta} href={contact}>Consultar por WhatsApp</a>}</div>}
    <nav aria-label="Servicios relacionados">{related.map(item=><a key={item.slug} href={base+"/"+item.slug+"/"}>{item.title} {item.accent}</a>)}</nav>
   </div></section>
  </main></Provider>
  <SharedFooter/>
 </>;
}
