import CaseGallery from "../../../components/CaseGallery";
import { notFound } from "next/navigation";
import { studies, styling } from "../../../lib/editions";
import { industrialPosts } from "../../../lib/blog-industrial";
import { createPageMetadata } from "../../../lib/seo";
import SiteHeader from "../../../components/SiteHeader";
import PageStructuredData from "../../../components/PageStructuredData";
import { SharedFooter } from "../../../components/SharedHomeSections";
import ArrowIcon from "../../../components/ArrowIcon";
import s from "./case.module.css";
export const dynamicParams = false;
export const generateStaticParams = () => studies.map((p) => ({ proyecto: p.slug }));
type Props = { params: Promise<{ proyecto: string }> };
const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
async function details({ params }: Props) {
  const { proyecto } = await params;
  const project = studies.find((p) => p.slug === proyecto);
  if (!project) notFound();
  return {
    project,
    path: `/casos-de-exito/${proyecto}/` as const,
    image: "/portfolio/assets/thumbLarge-" + project.image + ".webp",
    description: project.copy,
  };
}
export async function generateMetadata(props: Props) {
  const { project, path, image, description } = await details(props);
  return createPageMetadata({ title: project.name + " | " + project.category, path, image, description });
}
export default async function Page(props: Props) {
  const { project: p, path, image, description } = await details(props);
  const guide = industrialPosts[p.guide];
  const number = studies.indexOf(p),
    next = studies[(number + 1) % studies.length];
  const [ink, accent, caption, ...steps] = styling[p.slug];
  const mobile =
    p.image +
    (["krk-latinoamericana", "mr-ingenieria-estructural", "dra-vanesa-klimaszewski"].includes(p.image)
      ? "-centered"
      : p.image === "bogan"
        ? "-20261001"
        : "");
  const person = p.slug === "cylsa" ? "cylsa" : p.slug.startsWith("mr-") ? "mr" : "";
  const before =
    p.slug === "almat"
      ? "/media/rediseno/almat-antes.webp"
      : p.slug === "redmix"
        ? "/media/redmix-antes.webp"
        : "";
  return (
    <>
      <SiteHeader solid />
      <PageStructuredData name={p.name} path={path} description={description} parent={{name:"Casos de éxito",path:"/casos-de-exito/"}} workImage={image} />
      <main id="inicio"
        className={s.story}
        data-native-scroll
        style={{ "--ink": ink, "--accent": accent } as React.CSSProperties}
      >
        <header>
          <div>
            <a href={asset("/casos-de-exito/")}>Proyectos de Ideamos</a>
            <small>
              {String(number + 1).padStart(2,"0")} / {studies.length}
            </small>
            <h1>
              {p.name}
              <em>.</em>
            </h1>
            <p>{p.category}</p>
            <a href="#recorrido">
              Ver recorrido <ArrowIcon direction="down" />
            </a>
          </div>
          <div className={s.devices}>
            <img
              src={asset(image)}
              width="1200"
              height="833"
              alt={"Portada de " + p.name}
              fetchPriority="high"
            />
            <img
              src={asset("/portfolio/assets/mobile-" + mobile + ".webp")}
              width="390"
              height="844"
              alt="Versión para celular"
            />
            <CaseGallery name={p.name} desktop={asset(image)} mobile={asset("/portfolio/assets/mobile-"+mobile+".webp")} before={before?asset(before):""}/>
          </div>
        </header>
        <article>
          <h2>{p.question}</h2>
          <div>
            <p>{p.problem}</p>
            <h3>Cómo diseñamos el recorrido</h3>
            <p>{p.decision}</p>
            <a href={p.url} target="_blank" rel="noopener noreferrer">
              Explorá el sitio de {p.name} <ArrowIcon />
            </a>
          </div>
        </article>
        <section className={s.director} id="recorrido">
          <div>
            <small>Dirección de arte</small>
            <h2>
              De escritorio a celular<em>.</em>
            </h2>
            <p>{caption}</p>
            <div className={s.palette}>
              {[ink, accent].map((c) => (
                <span key={c}>
                  <i style={{ background: c }} />
                  {c}
                </span>
              ))}
            </div>
            <ol>
              {steps.map((t, i) => (
                <li key={t}>
                  <em>0{i + 1}</em> {t}
                </li>
              ))}
            </ol>
          </div>
          <video
            aria-label={"Montaje de capturas de " + p.name + " en escritorio y celular"}
            controls
            preload="none"
            playsInline
            muted
            poster={asset(image)}
            src={asset("/media/recorridos/" + p.image + ".mp4")}
          />
        </section>
        {before && (
          <article>
            <div>
              <small>{p.slug === "almat" ? "Primer boceto" : "Portada anterior"}</small>
              <img loading="lazy" alt="Versión anterior" src={asset(before)} />
            </div>
            <div>
              <h2>
                {p.slug === "almat" ? "El presupuesto, junto a la propuesta." : "Del logo al camión en obra."}
              </h2>
              <a href={asset("/rediseno-web/?caso=" + p.slug + "#redmix")}>
                Deslizá para comparar <ArrowIcon />
              </a>
            </div>
          </article>
        )}
        {person && (
          <article>
            <h2>La experiencia de {p.name}</h2>
            <video
              aria-label={"Testimonio de " + p.name}
              controls
              playsInline
              preload="none"
              poster={asset("/media/testimonials/" + person + "-image.webp")}
              src={asset("/media/testimonials/" + person + ".mp4")}
            />
          </article>
        )}
        <nav aria-label="Próximos pasos">
          <div>
            {guide && <a href={asset("/blog/" + guide.slug + "/")}>{guide.title}</a>}
            <a href={asset("/casos-de-exito/" + next.slug + "/")}>
              Siguiente proyecto · {next.name} <ArrowIcon />
            </a>
          </div>
          <a
            href={asset(
              "/" +
                p.service +
                "/" +
                (guide ? "#cotizador" : p.service.endsWith("pymes") ? "#orientador" : "#propuesta"),
            )}
          >
            {guide ? "Cotizá tu web industrial" : "Quiero un proyecto similar"}
          </a>
        </nav>
      </main>
      <SharedFooter />
    </>
  );
}
