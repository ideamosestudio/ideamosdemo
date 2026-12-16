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
  const {item,path,title,image}=await info(props);
  const project=projects.find(p=>p.image===item.project);
  const name=project?.name??"Calltruck";
  const link=project?asset("/casos-de-exito/"+project.image+"/"):"https://calltruck.com.ar/";
  const guide=industrialPosts[item.guide];
  const chat="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Me interesa el diseño web para "+item.title+". ¿Podemos evaluar mi proyecto y el presupuesto?");
  return <>
    <SiteHeader/>
    <PageStructuredData name={title} description={item.lead} path={path} serviceType={title}/>
    <main className={s.sector}>
      <header>
        <div>
          <a className={s.overline} href={asset("/diseno-web-industrial/")}>Diseño web industrial</a>
          <h1>Diseño web para <em>{item.title}.</em></h1>
          <p>{item.lead}</p>
          <a className={s.cta} href={chat}>Consultar por WhatsApp <ArrowIcon/></a>
        </div>
        <a className={s.preview} href="#caso">
          <img width="1200" height="833" fetchPriority="high" decoding="async" src={asset(image)}
            srcSet={asset(image.replace("thumbLarge","thumb"))+" 480w, "+asset(image)+" 1200w"} sizes="(max-width:850px) 90vw, 43vw" alt={"Sitio web de "+name}/>
          <span>Proyecto relacionado · {name} <ArrowIcon direction="down"/></span>
        </a>
      </header>
      <article>
        <div><span className={s.overline}>Lo que pregunta tu cliente</span>
          <h2>{item.question}</h2>
          <blockquote><strong>Ejemplo de consulta</strong>“{item.example}”</blockquote>
        </div>
        <ol>{item.steps.map(([label,body],i)=><li key={label}><h3><small>0{i+1}</small>{label}</h3><p>{body}</p></li>)}</ol>
      </article>
      <section id="caso">
        <div><span className={s.overline}>Proyecto de Ideamos</span><h2>{name}</h2>
          <p>{item.reference}</p><a href={link}>Ver proyecto <ArrowIcon/></a>
        </div>
        <div><h3>{item.faq}</h3><p>{item.answer}</p>
          <a className={s.cta} href={asset("/diseno-web-industrial/#cotizador")}>Armar mi propuesta <ArrowIcon/></a>
        </div>
      </section>
      <nav aria-label="Recursos relacionados"><a href={asset("/blog/"+guide.slug+"/")}>{guide.title} <ArrowIcon/></a>
        <a href={asset("/diseno-web-industrial/#sectores")}>Explorar otros rubros <ArrowIcon/></a>
      </nav>
    </main>
    <SharedFooter/>
  </>;
}
