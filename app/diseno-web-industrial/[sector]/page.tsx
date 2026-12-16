import Approach from "../Approach";
import Visibility from "../Visibility";
import Drawing from "./Drawing";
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
import ArrowIcon from "../../../components/ArrowIcon";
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
  return createPageMetadata({title:title+" | Ideamos",description:item.lead,path,image});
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
  const note=notes[slug];
  const example={
    metalurgicas:"un pedido de corte o plegado",constructoras:"fotos de una obra y el alcance del contrato",
    "empresas-de-ingenieria":"un ejemplo de un entregable que puedas compartir",
    "fabricantes-de-maquinaria":"la ficha de un equipo","proveedores-industriales":"una lista de códigos de tu catálogo",
    logistica:"un pedido de tarifa con origen y destino"
  }[slug];
  const art={
    metalurgicas:"metalurgicas",constructoras:"editorial/arquitectura","empresas-de-ingenieria":"editorial/obra",
    "fabricantes-de-maquinaria":"fabricantes-de-maquinaria","proveedores-industriales":"editorial/cyl2",logistica:"editorial/ruta"
  }[slug];
  const picture=asset("/media/sectores/"+art+".webp");
  const voice=testimonials.find(t=>t.name===({"cylsa":"Pablo Avila","mr-ingenieria-estructural":"Rodolfo Merino"} as Record<string,string>)[item.project]);
  const faq=[
    [item.faq,item.answer],[copy.faq,copy.answer],
    ...note.faq,
    ["¿Cuánto cuesta y cuánto tarda la web?",note.scope+" Antes de fijar un precio y una fecha, acordamos quién entrega el material y quién lo aprueba. Pedinos una propuesta por etapas con los costos de mantenimiento y las licencias separados del desarrollo."],
    ["¿Quién administra el sitio después de publicarlo?","Definimos qué puede editar tu equipo, quién se ocupa de las actualizaciones y cómo se recupera una copia de seguridad. Para mantener al día la sección «"+copy.feature+"» conviene asignar un responsable desde el primer día."],
    ["¿Podemos cambiar de proveedor después?","Antes de contratar, pedí que queden por escrito la titularidad del dominio, los derechos de uso del diseño y el código, las licencias externas y cómo se entregan los accesos y los contenidos al migrar."],
    ["¿Qué necesitan para preparar un presupuesto?", "Con una consulta habitual de tus clientes y un ejemplo de lo que querés mostrar podemos definir el primer módulo. En tu caso evaluaríamos si conviene empezar por la función «"+copy.feature+"». El precio depende de los contenidos, la carga y las integraciones."]
  ];
  const solutions=(
      <section id="consulta" className={s.solutions}>
        <div className={s.inner}>
          <p className={s.rubric}>La primera pregunta del cliente</p>
          <h2>{item.question}</h2>
          <div className={s.steps}>{item.steps.map(([label,body])=><div key={label}><h3>{label}</h3><p>{body}</p></div>)}</div>
          <details><summary>Ejemplo de consulta</summary>
            <small>Boceto del recorrido</small>
            <ol className={s.flow}>{note.flow.map(step=><li key={step}>{step}</li>)}</ol><blockquote>“{item.example}”</blockquote></details>
        </div>
      </section>
  );
  const discovery=(
      <section id="busquedas" className={s.discovery}>
        <div className={s.split}>
          <div><p className={s.rubric}>Búsquedas en Google y con IA</p><small>Ejemplo de búsqueda</small>
          <h2>“{copy.search}”</h2><p>{copy.signal}</p>
          <Visibility sector={slug}/>


            <a href={asset("/blog/"+industrialPosts[2].slug+"/")}>Cómo revisar tu visibilidad <ArrowIcon/></a>
          </div>
          <div>
            <Conversation slug={slug}/>
            <details><summary>Cómo lo implementaríamos</summary><p>{note.ai}</p></details>
          </div>
        </div>
      </section>
  );
  const projectView=(
      <section id="caso" className={s.case}>
        <div className={s.split}>
          <Showcase id={item.project} name={name}/>
          <div><p className={s.rubric}>Un proyecto de Ideamos</p><h2>{name}</h2>

            <h3>{project?.question??"¿Una mudanza o una operación de distribución?"}</h3>
            <p>{item.reference}</p>
            <details><summary>Cómo resolvimos el recorrido</summary>
              <p>{project?.problem??"Una familia que organiza una mudanza y una empresa que necesita distribución recurrente no tienen los mismos datos a mano."}</p>
              <p>{project?.decision??"El menú separa las tres operaciones. Para evaluar ese recorrido, probaríamos si un responsable de depósito llega al servicio de almacenamiento sin pasar por la consulta de mudanzas."}</p>
            </details><a href={link}>Ver proyecto <ArrowIcon/></a>
          </div>
        </div>
        {voice && <figure className={s.inner}><blockquote>“{voice.quote}”</blockquote>
          <figcaption className={s.person}><img src={asset(voice.avatar)} width="54" height="54" loading="lazy" alt=""/>
            <div>{voice.name} · {voice.role}<a data-client={item.project} href={asset(voice.video)}>Ver testimonio <ArrowIcon/></a></div></figcaption></figure>}
      </section>
  );
  return <>
    <SiteHeader/>
    <PageStructuredData name={title} description={item.lead} path={path} serviceType={title} reviewed="2026-12-16"/>
    <main className={s.sector} data-native-scroll data-sector={slug}>
      <Journey message={message} company={item.name} goal="web_sectorial"/>
      <header className={s.hero}>
        <img className={s.art} src={picture} alt="" width="510" height="510" fetchPriority="high" />
        {slug==="proveedores-industriales" && <img className={s.second} src={asset("/media/sectores/editorial/cyl0.webp")} width="540" height="540" alt="" />}
        {slug==="constructoras" && <div className={s.imprint}>Portfolio de obra · MR Ingeniería</div>}
        <div className={s.inner}>
          <h1 className={s.rubric}>{title}</h1>
          <p className={s.headline}>{copy.headline} <em>{copy.accent}</em></p>
          <p className={s.lead}>{item.lead}</p>
          <div className={s.actions}>
            <a className={s.cta} href="#cotizador">Cotizar mi web <ArrowIcon direction="down"/></a>
            <a href="#demo">Probar la demo <ArrowIcon direction="down"/></a>
          </div>
        </div>
      </header>
      <BrandCarousel/>
      <div className={s.shortcuts}><div className={s.inner}>
        <a href="#caso">Proyecto</a><a href="#revision">Evaluá tu web</a><a href="#preguntas">Costos y dudas</a>
      </div></div>
      <section id="demo" className={s.demo}>
        <div className={s.split}>
          <div>
            <p className={s.rubric}>Demostración interactiva</p>
            <h2>{copy.demo}</h2>
            <p>{copy.prompt}</p>
            <small>Ejemplo ilustrativo. No se envían datos.</small>
          </div>
          <Demo slug={slug}/>
        </div>
      </section>
      <section id="criterio" className={s.editorial}>
        <div className={s.split}>
          <div><p className={s.rubric}>La mirada de Ideamos</p><h2>{note.opinion}</h2><Drawing slug={slug}/></div>
          <div><p>{note.story}</p><p className={s.metric}>{note.measure}</p></div>
        </div>
      </section>
      {slug==="constructoras" || slug==="empresas-de-ingenieria"
        ? <>{projectView}{solutions}{discovery}</>
        : <>{solutions}{discovery}{projectView}</>}
      {slug==="constructoras"&&<section className={s.comparison} aria-label="Antes y después del sitio de Redmix"><div className={s.inner}><Comparison/></div></section>}
      <aside className={s.reading} aria-label="Guía del sector">
        <div className={s.inner}><span>Guía práctica · Incluye lista de control</span>
          <a href={asset("/blog/"+guide.slug+"/")}>{guide.title} <ArrowIcon/></a></div>
      </aside>
      <Tools checks={note.checks} title={item.title} slug={slug}/>
      <Approach example={example}/>
      <section id="preguntas" className={s.questions}><div className={s.split}>
        <div><p className={s.rubric}>Preguntas frecuentes</p><h2>Antes de empezar.</h2>
          <p>¿Querés evaluar una primera etapa? <a href="#cotizador">Pedí una propuesta<ArrowIcon direction="down"/></a></p>
          <small>Por Ideamos · Revisión del <time dateTime="2026-12-16">16 de diciembre de 2026</time></small></div>
        <div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>
      <section id="cotizador" className={s.contact}><div className={s.split}>
        <div><p className={s.rubric}>Hablá con el equipo de Ideamos</p><h2>{copy.close}</h2><p>{copy.invite}</p>
          <details><summary>Quién trabaja en tu proyecto</summary><p>En Ideamos trabajamos con vos desde la primera consulta. Diseño arma el recorrido, desarrollo lo convierte en una demo y tu equipo valida los datos del rubro. En la primera charla podemos revisar juntos un ejemplo de tu negocio.</p></details>
          <a href={chat}>Hablemos de tu proyecto <ArrowIcon/></a>
        </div>
        <Brief title={item.title} slug={slug} options={copy.options}/>
      </div></section>
      <nav aria-label="Recursos relacionados" className={s.inner}>
        <a href={asset("/blog/"+industrialPosts[item.guide].slug+"/")}>{industrialPosts[item.guide].title} <ArrowIcon/></a>
        <a href={asset("/diseno-web-industrial/#cotizador")}>Cotizador industrial completo <ArrowIcon/></a>
        <a href={asset("/diseno-web-industrial/#sectores")}>Otros rubros <ArrowIcon/></a>
      </nav>
    </main>
    <SharedFooter/>
  </>;
}
