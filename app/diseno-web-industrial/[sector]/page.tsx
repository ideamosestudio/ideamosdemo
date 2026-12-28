import ServiceIcon from "../../../components/ServiceIcon";
import "../../house-style.css";
import Inquiry from "./Inquiry";
import Depth from "../../../components/Depth";
import LandingSignals from "../../../components/LandingSignals";
import More from "../../../components/More";
import workshopStyle from "../../../components/workshop-service.module.css";
import Workshop from "../../../components/Workshop";
import Agreement from "../../../components/Agreement";
import Checklist from "../Checklist";
import Drawing from "./Drawing";
import Order from "../Order";
import Film from "../Film";
import Glyph from "../Glyph";
import Topics from "../Topics";
import Approach from "../Approach";
import Visibility from "../Visibility";
import Conversation from "./Conversation";
import {sectorGuides} from "../../../lib/sector-guides";
import Tools from "./Tools";
import {notes} from "./notes";
import {Comparison} from "../Experience";
import Showcase from "./Showcase";
import {Journey} from "../Journey";
import {content} from "./content";
import Demo from "./Demo";
import Brief from "./Brief";
import BrandCarousel from "../BrandCarousel";
import {testimonials} from "../../../lib/testimonials";
import {notFound} from "next/navigation";
import SiteHeader from "../../../components/SiteHeader";
import {SharedFooter} from "../../../components/SharedHomeSections";
import PageStructuredData from "../../../components/PageStructuredData";
import {sectors,sectorPath} from "../../../lib/industrial-sectors";
import {projects} from "../../../lib/industrial-cases";
import {industrialPosts} from "../../../lib/blog-industrial";
import {createPageMetadata} from "../../../lib/seo";
import {WHATSAPP_NUMBER} from "../../../lib/whatsapp";
import s from "./sector.module.css";
const asset=(path:string)=>(process.env.NEXT_PUBLIC_BASE_PATH??"")+path;
export const dynamicParams=false;
export const generateStaticParams=()=>sectors.map(s=>({sector:s.slug}));
type Props={params:Promise<{sector:string}>};
async function info({params}:Props){
  const {sector}=await params;
  const item=sectors.find(v=>v.slug===sector);
  if(!item) notFound();
  return {item,path:sectorPath(sector),title:"Diseño web para "+item.title,image:"/portfolio/assets/thumbLarge-"+item.project+".webp"};
}
export async function generateMetadata(props:Props){
  const {item,path,title,image}=await info(props);
  return {...createPageMetadata({title:title+(({"metalurgicas":" · Pedidos con plano",constructoras:" · Portfolio de obras",logistica:" · Cotización de fletes"} as Record<string,string>)[item.slug]??"")+" | Ideamos",description:item.lead,path,image,imageAlt:"Diseño de Ideamos para "+(projects.find(p=>p.image===item.project)?.name??"Calltruck")}),icons:{icon:asset("/media/industrial/icon.jpg"),apple:asset("/favicon.jpg")}};
}
export default async function Sector(props:Props){
  const {item,path,title}=await info(props);
  const project=projects.find(p=>p.image===item.project);
  const name=project?.name??"Calltruck";
  const link=project?asset("/casos-de-exito/"+project.image+"/"):"https://calltruck.com.ar/";
  const guide=sectorGuides.find(g=>g.sector===item.slug)!;
  const message="Hola, Ideamos. Me interesa el diseño web para "+item.title+". ¿Podemos evaluar mi proyecto y el presupuesto?";
  const chat="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message);
  const slug=item.slug as keyof typeof content;
  const copy=content[slug];
  const call={metalurgicas:"Cotizar mi web de taller",constructoras:"Mostrar mis obras","empresas-de-ingenieria":"Presentar mi estudio","fabricantes-de-maquinaria":"Planear mi catálogo","proveedores-industriales":"Organizar mis productos",logistica:"Recibir pedidos de tarifa"}[slug];
  const related={
    metalurgicas:"fabricantes-de-maquinaria",constructoras:"empresas-de-ingenieria",
    "fabricantes-de-maquinaria":"metalurgicas","empresas-de-ingenieria":"constructoras",
    "proveedores-industriales":"logistica",logistica:"proveedores-industriales"
  }[slug];
  const sibling=sectors.find(s=>s.slug===related)!;
  const note=notes[slug];
  const example={
    metalurgicas:"un pedido de corte o plegado",constructoras:"fotos de una obra y el alcance del contrato",
    "empresas-de-ingenieria":"un ejemplo de un entregable que puedas compartir",
    "fabricantes-de-maquinaria":"la ficha de un equipo","proveedores-industriales":"una lista de códigos de tu catálogo",
    logistica:"un pedido de tarifa con origen y destino"
  }[slug];
  const art={
    metalurgicas:"metalurgicas",constructoras:"editorial/obra-civil","empresas-de-ingenieria":"editorial/cercha",
    "fabricantes-de-maquinaria":"fabricantes-de-maquinaria","proveedores-industriales":"editorial/piezas",logistica:"editorial/puerto"
  }[slug];
  const scene=slug==="fabricantes-de-maquinaria"?"taller":slug==="proveedores-industriales"?"deposito":"";
  const picture=asset(scene?"/media/sectores/"+scene+"-1440.webp":"/media/sectores/"+art+".webp");
  const voice=testimonials.find(t=>t.name===(["constructoras","empresas-de-ingenieria","fabricantes-de-maquinaria"].includes(slug)?"Rodolfo Merino":"Pablo Avila"));
  const faq=[
    [item.faq,item.answer],[copy.faq,copy.answer],
    ...note.faq,
    ["¿Cuánto cuesta y cuánto tarda la web?",note.scope+" Acordamos entregas por etapa y detallamos por separado licencias y mantenimiento."],
    ["¿Quién administra el sitio después de publicarlo?","Definimos quién actualiza «"+copy.feature+"», qué datos puede editar tu equipo y quién se encarga de las copias de seguridad."],
    ["¿Podemos cambiar de proveedor después?","Sí. Dejá por escrito quién es titular del dominio, qué licencias se pueden transferir y cómo recibirías los accesos, archivos y contenidos."],
    ["¿Qué necesitan para preparar un presupuesto?", "Para evaluar «"+copy.feature+"», traé "+example+". Con eso estimamos el trabajo de diseño, carga e integración."]
  ];
  const solutions=(
      <section id="consulta" className={s.solutions}>
        <div className={s.inner}>
          <p className={s.rubric}>La primera pregunta del cliente</p>
          <h2>{item.question}</h2>
          <div className={s.steps}>{item.steps.map(([label,body],i)=><div key={label}>
              <Glyph icon={i===0?"search":i===1?"settings":"chat"}/>
              <details><summary>{label}</summary><p>{body}</p></details>
            </div>)}</div>
          <Order slug={slug} example={item.example}/>
          <details><summary>Cómo armamos el recorrido</summary>
            <small>Boceto del recorrido</small>
            <ol className={s.flow}>{note.flow.map(step=><li key={step}>{step}</li>)}</ol></details>
        </div>
      </section>
  );
  const discovery=(
      <section id="busquedas" className={s.discovery}>
        <div className={s.split}>
          <div><p className={s.rubric}>Búsquedas en Google y con IA</p><h2>{{metalurgicas:"Que te encuentren por material y espesor",constructoras:"Antecedentes que se pueden verificar","empresas-de-ingenieria":"Que se entienda qué calculó tu estudio","fabricantes-de-maquinaria":"Cuando buscan el repuesto por modelo","proveedores-industriales":"Cada código lleva a una ficha",logistica:"Que se sepa hasta dónde llegás"}[slug]}</h2>
          <div className={s.prompt}>“{copy.search}”</div>
          <Visibility sector={slug}/>
            <a href={asset("/blog/"+industrialPosts[2].slug+"/")}>Cómo revisar tu visibilidad</a>
          </div>
          <div>
            <Conversation slug={slug}/>
            <details><summary>Cómo lo implementaríamos</summary><p>{copy.signal}</p><p>{note.ai}</p></details>
          </div>
        </div>
      </section>
  );
  const projectView=(
      <section id="caso" className={s.case}>
        <div className={s.split}>
          <Showcase id={item.project} name={name}/>
          <div><p className={s.rubric}>Cómo te ayudamos a vender</p>
            <h2>{({
              metalurgicas:"Que te manden el plano correcto",
              constructoras:"Que tus obras te traigan consultas",
              "fabricantes-de-maquinaria":"Cada pedido al equipo indicado",
              "empresas-de-ingenieria":"Mostrá por qué elegir a tu equipo",
              "proveedores-industriales":"Que encuentren el producto correcto",
              logistica:"Recibí los datos para cotizar"
            })[slug]}</h2>
            <p>{({
              metalurgicas:"Mostramos qué materiales y espesores trabajás. Al pedir precio, el comprador puede indicar el proceso, la cantidad y las medidas que necesitás para cotizar.",
              constructoras:"Junto a cada obra mostramos qué hiciste, dónde y en qué escala. Quien busca algo parecido puede pedirte una propuesta con esa obra como referencia.",
              "fabricantes-de-maquinaria":"Separamos la compra de equipos de los pedidos de repuestos. Ventas recibe la aplicación y la capacidad buscada. Posventa, el modelo y la serie.",
              "empresas-de-ingenieria":"Explicamos qué parte de cada proyecto resolviste y qué documentación entregaste. Así, quien te evalúa puede comprobar si tu experiencia encaja con su obra.",
              "proveedores-industriales":"Organizamos el catálogo por uso y por código. Tanto el comprador habitual como el que llega por primera vez pueden pedirte precio con la referencia y la cantidad.",
              logistica:"Pedimos origen, destino y tipo de carga desde la web. Tu equipo puede evaluar el viaje sin tener que empezar cada conversación con las mismas preguntas."
            })[slug]}</p>
            <details className={s.reference}><summary>Ejemplo de nuestro portfolio · {name}</summary>
              <p>{item.reference}</p>
              <a data-work={item.project} href={link}>Ver proyecto de {name}</a>
            </details>
          </div>
        </div>
        {voice && <div className={s.inner+" "+s.voice}>
          <p className={s.rubric}>Más de 10 años de experiencia en diseño web</p>
          <Film person={voice} compact/>
        </div>}
      </section>
  );
  return <>
    <link rel="preload" as="image" type="image/avif" fetchPriority="high" media="(max-width: 480px)" href={asset("/media/sectores/"+(scene||art)+"-mobile.avif")}/>
    <SiteHeader solid/>
    <PageStructuredData name={title} description={item.lead} path={path} serviceType={title} audience={item.title} parent={{name:"Diseño web industrial",path:"/diseno-web-industrial/"}} reviewed="2026-12-16"/>
    <main id="inicio" data-mobile-layout="service" data-landing={slug} className={s.sector} data-native-scroll data-sector={slug}>
      <LandingSignals url={chat}/>
      <Journey message={message} company={item.name} goal="web_sectorial"/>
      <header data-parallax-zone="" className={s.hero} id="hero"><Depth/>
        <picture style={{display:"contents"}}>
          <source type="image/avif" media="(max-width: 480px)" srcSet={asset("/media/sectores/"+(scene||art)+"-mobile.avif")}/>
          <img data-pan="" className={s.art} src={picture} alt="" width="623" height="623" fetchPriority="high" />
        </picture>
        {slug==="empresas-de-ingenieria"&&<svg className={s.blueprint} viewBox="0 0 480 320" fill="none" stroke="white" aria-hidden="true">
          <path d="M20 254H460M40 254V113L240 46 440 113V254M40 136L240 69 440 136M240 46V69"/>
          {[0,1,2,3,4].map(i=><path key={i} d={`M${40+i*40} ${113-i*13.4}l20 16.3 20-29.7M${440-i*40} ${113-i*13.4}l-20 16.3-20-29.7`}/>)}
          <path strokeDasharray="5 4" d="M240 12V282M40 254V297M440 254V297M18 113H460"/>
          <path stroke="#ff681d" strokeWidth="2" d="M40 280H440M48 272L32 288M448 272L432 288"/>
        </svg>}
        <svg className={s.annotation} aria-hidden="true" viewBox="0 0 480 94" fill="none" stroke="#ff792a" strokeWidth="1.6">
          {slug==="logistica"?<><path d="M6 70H94L150 22H258L310 66H470" strokeDasharray="6 5"/>{[[6,70],[150,22],[310,66],[470,66]].map(([x,y])=><circle key={x} cx={x} cy={y} r="5" fill="#ff792a"/>)}</>:slug==="constructoras"?<path d="M5 86H475M85 86V42L223 9L359 46V86M85 42L216 64L359 46M216 64V86M135 52V86M293 56V86"/>:slug==="proveedores-industriales"?Array.from({length:49},(_,i)=><path key={i} strokeWidth={i%4+1} d={`M${217+i*5} 28V${i%6?73:84}`}/>):slug==="fabricantes-de-maquinaria"?<>{[0,1,2,3,4].map(i=><ellipse key={i} cx={164+54*i} cy="47" rx={12+2*i} ry={22+i*5}/>)}<path d="M60 47H460" strokeDasharray="9 4"/></>:<path d="M22 16v65m0-19h436M458 16v65M12 72l20-20m416 20 20-20M90 52v10m75-10v10m75-10v10m75-10v10m75-10v10"/>}
        </svg>
        <div className={s.inner}>
          <h1 className={s.rubric}>{title}</h1>
          <p className={s.headline}>{copy.headline} <em>{copy.accent}</em></p>
          <p className={s.lead}>{item.lead}</p>
          <div className={s.actions}>
            <a className={s.cta+" site-cta"} href="#cotizador">{call}</a>
            <a className={`site-cta site-cta-outline${slug==="constructoras"?" site-cta-outline-light":""}`} href="#demo">{{metalurgicas:"Probar un pedido",constructoras:"Comparar etapas","fabricantes-de-maquinaria":"Explorar el motor","empresas-de-ingenieria":"Ver la estructura","proveedores-industriales":"Buscar por código",logistica:"Simular un flete"}[slug]}</a>
          </div>
        </div>
      </header>
      <BrandCarousel sector={slug}/>
      <nav className={s.shortcuts} aria-label="Secciones del sector"><div className={s.inner}>
        <a href="#demo">Demo</a><a href="#caso">Proyecto</a><a href="#revision">Diagnóstico</a><a href="#preguntas">Dudas</a><a href="#cotizador">Cotizar</a>
      </div></nav>
      <section id="demo" className={s.demo}>
        <div className={s.split}>
          <div>
            <p className={s.rubric}>{
              {metalurgicas:"Pedido de corte",constructoras:"Portfolio de obra",logistica:"Cotizador de envíos",
              "empresas-de-ingenieria":"Proyecto por etapas","proveedores-industriales":"Catálogo mayorista",
              "fabricantes-de-maquinaria":"Repuestos en 3D"}[slug]
            } · Demo</p>
            <h2>{copy.demo}</h2>
            <p>{copy.prompt}</p>
            <Inquiry slug={slug}/>
            {slug!=="fabricantes-de-maquinaria" && <small>Ejemplo ilustrativo. No se envían datos.</small>}
          </div>
          <Demo slug={slug} offer={copy.options[1]}/>
        </div>
      </section>
      <More icon={<ServiceIcon name="brief"/>} label="Qué información ayuda a cotizar"><section id="criterio" className={s.editorial}>
        <div className={s.split}>
          <div className={s.insight}>
            <p className={s.rubric}>{item.name} · Diseño web</p>
            <h2>{note.opinion}</h2>
            <details><summary>Por qué importa al cotizar</summary><p>{note.story}</p><a href="#caso">Ver la decisión de diseño</a></details>
            <p className={s.metric}>{note.measure}</p>
          </div>
          <div className={s.detailPhoto}><Drawing slug={slug}/>
            <img src={asset("/media/sectores/editorial/"+slug+".webp")} width="504" height="504" alt="" loading="lazy" fetchPriority="low" decoding="async"/>
          </div>
        </div>
      </section></More>
      <More icon={<ServiceIcon name="search"/>} label="Cómo te encuentran y qué datos te envían">{solutions}{discovery}</More>
      {projectView}
      {slug==="constructoras"&&<More icon={<ServiceIcon name="layers"/>} label="Ver otro ejemplo de rediseño"><section className={s.comparison} aria-label="Antes y después del sitio de Redmix"><div className={s.inner}><Comparison/></div></section></More>}
      <More icon={<ServiceIcon name="shop"/>} label="Guía y ejemplo del sector"><aside className={s.reading} aria-label="Guía del sector">
        <div className={s.inner}><span>Guía práctica · Incluye lista de control</span>
          <a href={asset("/blog/"+guide.slug+"/")}>{guide.title}</a></div>
      </aside>
      <More icon={<ServiceIcon name="brief"/>} label={({"metalurgicas":"Cómo cotizar el lote","logistica":"Calcular el peso facturable","fabricantes-de-maquinaria":"Comparar dos modelos","constructoras":"Cómo presentar una obra","empresas-de-ingenieria":"Detallar el alcance del cálculo","proveedores-industriales":"Probar referencias equivalentes"} as Record<string,string>)[slug]}><Workshop layout={workshopStyle.sheet} id={slug}/></More></More>
      <More icon={<ServiceIcon name="chart"/>} label="Evaluar mi web y estimar el valor de las consultas"><Tools checks={note.checks} title={item.title} slug={slug}/></More>
      <More icon={<ServiceIcon name="flow"/>} label="Qué pasa después de escribirnos"><Approach example={example}/></More>
      <Agreement kind={slug}/>
      <More icon={<ServiceIcon name="search"/>} label="Preguntas frecuentes"><section data-faq-panel="" id="preguntas" className={s.questions}><div className={s.split}>
        <div><p className={s.rubric}>Preguntas frecuentes</p><h2>{{metalurgicas:"Antes de enviar un plano",constructoras:"Obras y antecedentes",logistica:"Cobertura y tarifas","fabricantes-de-maquinaria":"Equipos y posventa","empresas-de-ingenieria":"Planos y autoría","proveedores-industriales":"Precios, códigos y stock"}[slug]}</h2>
          <Topics target="temas"/>
          <small>Por Ideamos · Revisión del <time dateTime="2026-12-16">16 de diciembre de 2026</time></small></div>
        <div id="temas">{faq.map(([q,a],i)=><details key={q} name="consultas" data-topic={i<5?1:i===5||i===8?2:3}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div><Checklist/></section></More>
      <section id="cotizador" className={s.contact}><div className={s.split}>
        <div><p className={s.rubric}>Hablá con el equipo de Ideamos</p><h2>{copy.close}</h2><p>{copy.invite}</p>
          <a className="site-cta site-cta-outline" href={chat}>Consultar por WhatsApp</a>
        </div>
        <Brief title={item.title} slug={slug} options={copy.options}/>
      </div></section>
      <nav aria-label="Recursos relacionados" className={s.inner}>
        <a href={asset("/blog/"+industrialPosts[item.guide].slug+"/")}>{industrialPosts[item.guide].title}</a>
        <a href={asset("/diseno-web-industrial/#cotizador")}>Cotizador industrial completo</a>
        <a href={asset(sectorPath(sibling.slug))}>Diseño web para {sibling.title}</a>
        <a href={asset("/diseno-web-industrial/")}>Diseño web industrial</a>
      </nav>
    </main>
    <SharedFooter/>
  </>;
}
