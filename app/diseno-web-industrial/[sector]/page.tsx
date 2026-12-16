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
  const guide=industrialPosts[item.guide];
  const message="Hola, Ideamos. Me interesa el diseño web para "+item.title+". ¿Podemos evaluar mi proyecto y el presupuesto?";
  const chat="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message);
  const slug=item.slug as keyof typeof content;
  const copy=content[slug];
  const art={
    metalurgicas:"metalurgicas",constructoras:"editorial/arquitectura","empresas-de-ingenieria":"editorial/obra",
    "fabricantes-de-maquinaria":"fabricantes-de-maquinaria","proveedores-industriales":"editorial/cyl2",logistica:"editorial/ruta"
  }[slug];
  const picture=asset("/media/sectores/"+art+".webp");
  const voice=testimonials.find(t=>t.name===({"cylsa":"Pablo Avila","mr-ingenieria-estructural":"Rodolfo Merino"} as Record<string,string>)[item.project]);
  const faq=[
    [item.faq,item.answer],[copy.faq,copy.answer],
    ["¿Qué necesitan para preparar un presupuesto?", "Con una consulta habitual de tus clientes y un ejemplo de lo que querés mostrar podemos definir el primer módulo. En tu caso evaluaríamos si conviene empezar por la función «"+copy.feature+"». El precio depende de los contenidos, la carga y las integraciones."]
  ];
  const solutions=(
      <section className={s.solutions}>
        <div className={s.inner}>
          <p className={s.kicker}>La primera pregunta del cliente</p>
          <h2>{item.question}</h2>
          <div className={s.steps}>{item.steps.map(([label,body])=><div key={label}><h3>{label}</h3><p>{body}</p></div>)}</div>
          <details><summary>Ejemplo de consulta</summary><blockquote>“{item.example}”</blockquote></details>
        </div>
      </section>
  );
  const discovery=(
      <section className={s.discovery}>
        <div className={s.split}>
          <div><p className={s.kicker}>Búsquedas en Google y con IA</p>
          <h2>“{copy.search}”</h2></div>
          <div><p>{copy.signal}</p>

            <a href={asset("/blog/"+industrialPosts[2].slug+"/")}>Cómo comprobarlo <ArrowIcon/></a>
          </div>
        </div>
      </section>
  );
  const projectView=(
      <section id="caso" className={s.case}>
        <div className={s.split}>
          <Showcase id={item.project} name={name}/>
          <div><p className={s.kicker}>Un proyecto de Ideamos</p><h2>{name}</h2>
            <p>{item.reference}</p><a href={link}>Ver proyecto <ArrowIcon/></a>
          </div>
        </div>
        {voice && <figure className={s.inner}><blockquote>“{voice.quote}”</blockquote>
          <figcaption>{voice.name} · {voice.role} <a href={asset(voice.video)}>Ver testimonio <ArrowIcon/></a></figcaption></figure>}
      </section>
  );
  return <>
    <SiteHeader/>
    <PageStructuredData name={title} description={item.lead} path={path} serviceType={title}/>
    <main className={s.sector} data-native-scroll data-sector={slug}>
      <Journey message={message} company={item.name} goal="web_sectorial"/>
      <header className={s.hero}>
        <img className={s.art} src={picture} alt="" width="510" height="510" fetchPriority="high" />
        {slug==="proveedores-industriales" && <img className={s.second} src={asset("/media/sectores/editorial/cyl0.webp")} width="540" height="540" alt="" />}
        {slug==="constructoras" && <div className={s.imprint}>Portfolio de obra · MR Ingeniería</div>}
        <div className={s.inner}>
          <h1 className={s.kicker}>{title}</h1>
          <p className={s.headline}>{copy.headline} <em>{copy.accent}</em></p>
          <p className={s.lead}>{item.lead}</p>
          <div className={s.actions}>
            <a className={s.cta} href="#cotizador">Cotizar mi web <ArrowIcon direction="down"/></a>
            <a href="#demo">Probar la demo <ArrowIcon direction="down"/></a>
          </div>
        </div>
      </header>
      <BrandCarousel/>
      <section id="demo" className={s.demo}>
        <div className={s.split}>
          <div>
            <p className={s.kicker}>Demostración interactiva</p>
            <h2>{copy.demo}</h2>
            <p>{copy.prompt}</p>
            <small>Ejemplo ilustrativo. No se envían datos.</small>
          </div>
          <Demo slug={slug}/>
        </div>
      </section>
      {slug==="constructoras" || slug==="empresas-de-ingenieria"
        ? <>{projectView}{solutions}{discovery}</>
        : <>{solutions}{discovery}{projectView}</>}
      <section className={s.questions}><div className={s.split}>
        <h2>Antes de empezar.</h2>
        <div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>
      <section id="cotizador" className={s.contact}><div className={s.split}>
        <div><p className={s.kicker}>Tu proyecto</p><h2>{copy.close}</h2><p>{copy.invite}</p>
          <a href={chat}>Hablar con Ideamos <ArrowIcon/></a>
        </div>
        <Brief title={item.title} slug={slug} options={copy.options}/>
      </div></section>
      <nav aria-label="Recursos relacionados" className={s.inner}>
        <a href={asset("/blog/"+guide.slug+"/")}>{guide.title} <ArrowIcon/></a>
        <a href={asset("/diseno-web-industrial/#cotizador")}>Cotizador industrial completo <ArrowIcon/></a>
        <a href={asset("/diseno-web-industrial/#sectores")}>Otros rubros <ArrowIcon/></a>
      </nav>
    </main>
    <SharedFooter/>
  </>;
}
