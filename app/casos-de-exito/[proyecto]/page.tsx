import {notFound} from "next/navigation";
import {projects} from "../../../lib/industrial-cases";
import {industrialPosts} from "../../../lib/blog-industrial";
import {createPageMetadata} from "../../../lib/seo";
import SiteHeader from "../../../components/SiteHeader";
import PageStructuredData from "../../../components/PageStructuredData";
import {SharedFooter} from "../../../components/SharedHomeSections";
import s from "./case.module.css";

export const dynamicParams=false;
export const generateStaticParams=()=>projects.map(p=>({proyecto:p.image}));
type Props={params:Promise<{proyecto:string}>};
const asset=(path:string)=>(process.env.NEXT_PUBLIC_BASE_PATH??"")+path;

async function details({params}:Props){
  const {proyecto}=await params;
  const project=projects.find(p=>p.image===proyecto);
  if(!project) notFound();
  const path=`/casos-de-exito/${proyecto}/` as const;
  const image="/portfolio/assets/thumbLarge-"+proyecto+".webp";
  return {project,path,image,description:project.copy};
}

export async function generateMetadata(props:Props){
  const {project,path,image,description}=await details(props);
  return createPageMetadata({title:project.name+" | Caso de diseño web industrial",path,image,description});
}

export default async function Page(props:Props){
  const {project:p,path,image,description}=await details(props);
  const guide=industrialPosts[p.guide];
  return <>
    <SiteHeader />
    <PageStructuredData name={p.name} path={path} description={description} />
    <main className={s.story}>
      <header>
        <div>
          <a href={asset("/diseno-web-industrial/#proyectos")}>Proyectos industriales</a>
          <h1>{p.name}<em>.</em></h1>
          <p>{p.category}</p>
        </div>
        <img src={asset(image)} width="1200" height="833" alt={"Página de inicio de "+p.name} fetchPriority="high" />
      </header>
      <article>
        <h2>{p.question}</h2>
        <div>
          <p>{p.problem}</p>
          <h3>Cómo diseñamos el recorrido</h3>
          <p>{p.decision}</p>
          <a href={p.url} target="_blank" rel="noopener noreferrer">Explorá el sitio de {p.name}</a>
        </div>
      </article>
      <nav aria-label="Próximos pasos">
        <a href={asset("/blog/"+guide.slug+"/")}>{guide.title}</a>
        <a href={asset("/diseno-web-industrial/#cotizador")}>Cotizá tu web industrial</a>
      </nav>
    </main>
    <SharedFooter />
  </>;
}
