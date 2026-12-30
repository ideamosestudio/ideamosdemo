import GuideLead, { guideTopics } from "./GuideLead";
import GuidePractice from "./GuidePractice";
import {nextSteps} from "../lib/guide-actions";
import { notes } from "../lib/field-notes";
import { projects } from "../lib/industrial-cases";
import { industrialPosts } from "../lib/blog-industrial";
import SiteHeader from "./SiteHeader";
import { SharedFooter } from "./SharedHomeSections";
import {
  publishedDate,
  modifiedDate,
  formatBlogDate,
  blogCategories,
  blogPosts,
  type BlogPost,
} from "../lib/blog";
import { SITE_URL } from "../lib/seo";

const href = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
const imageSet = (post: BlogPost) =>
  `${href(post.image.replace(".webp", "-640.webp"))} 640w, ${href(post.image)} 1200w`;
export default function BlogView({
  FieldNote,
  Studio,
  post,
  category,
}: {
  post?: BlogPost;
  FieldNote?: React.ComponentType<{id:string;note:string[]}>;
  Studio?: React.ComponentType<{topic:string}>;
  category?: (typeof blogCategories)[number];
}) {
  const id = post?.slug.split("/").pop() ?? "";
  const note = notes[id];
  const photos:Record<string,string>={
    "costo-woo":"portadas/woocommerce-720","pauta":"portadas/ads-720","comparar-tiendas":"blog/fichas-de-producto",
    "busqueda-ia":"portadas/seo-720","sistema":"portadas/sistemas-720","automatizar":"portadas/ia-720",
    "tokko":"sectores/editorial/arquitectura-720","precio-web-industrial":"portadas/taller-720",
    "proveedores-ia":"blog/proveedores-ia","catalogo-pdf":"blog/materiales","ventas-b2b":"sectores/editorial/puerto",
    "guia-metalurgicas":"sectores/editorial/metalurgicas","guia-constructoras":"sectores/editorial/obra",
    "guia-fabricantes-de-maquinaria":"sectores/fabricantes-de-maquinaria","guia-empresas-de-ingenieria":"sectores/editorial/empresas-de-ingenieria",
    "guia-proveedores-industriales":"sectores/editorial/piezas","guia-logistica":"sectores/editorial/ruta-720"
  };
  const photoFor=(article:BlogPost)=>photos[article.image.split("/").pop()?.replace(".webp","")??""];
  const photo=post&&photoFor(post);
  const cover=post&&(
    <figure className="blog-cover"><picture>
      {photo&&<source type="image/webp" srcSet={href("/media/"+photo+".webp")}/>}
      <img
        src={href(post.image)}
        srcSet={imageSet(post)}
        sizes="(max-width:800px) calc(100vw - 48px), 740px"
        alt={photo?"":post.imageAlt}
        width="1200"
        height="686"
        fetchPriority={note?"high":"auto"}
        loading="eager"
        decoding="async"
      />
    </picture></figure>
  );
  const relatedCase =
    post?.industrial && !post.sector
      ? projects.find((p) => industrialPosts[p.guide].slug === post.slug)
      : undefined;
  const topic = category ?? blogCategories.find((c) => c.slug === post?.category);
  const title = post?.title ?? category?.title ?? "Ideas para tu próxima web";
  const description =
    post?.intro ??
    category?.description ??
    "Guías prácticas para tomar mejores decisiones sobre el diseño web de tu empresa y tu tienda online. Sin vueltas: qué preparar, qué preguntar y cómo empezar.";
  const path = post ? `/blog/${post.slug}/` : category ? `/blog/${category.slug}/` : "/blog/";
  const candidates = blogPosts.filter((p) => p !== post && (note&&post?.sector&&p.industrial || !topic || p.category === topic.slug));
  const related:Record<string,string[]> = {
 "logistica":["digitalizar-ventas","clientes-industriales"],"metalurgicas":["catalogo-tecnico","web-industrial"],"constructoras":["portfolio-de-calculo","clientes-industriales"],"empresas-de-ingenieria":["ficha-de-obra","clientes-industriales"],"fabricantes-de-maquinaria":["buscador-por-codigo","catalogo-tecnico"],"proveedores-industriales":["repuestos-por-serie","digitalizar-ventas"]}
  const companions:Record<string,string[]> = {
    "integrar-tokko-broker-con-tu-web":["formulario-contacto-consultas-comerciales","preparar-contenido-web-empresa","mejorar-velocidad-sitio-web"],
    "cuanto-invertir-google-ads":["formulario-contacto-consultas-comerciales","como-conseguir-clientes-industriales","mejorar-velocidad-sitio-web"],
    "como-aparecer-en-chatgpt":["como-aparecer-en-chatgpt-proveedores-industriales","preparar-contenido-web-empresa","mejorar-velocidad-sitio-web"],
    "cuando-desarrollar-sistema-a-medida":["cuanto-cuesta-automatizar-con-ia","digitalizar-ventas-industriales-b2b","buscador-por-codigo-industrial"],
    "cuanto-cuesta-automatizar-con-ia":["cuando-desarrollar-sistema-a-medida","digitalizar-ventas-industriales-b2b","formulario-contacto-consultas-comerciales"]
  };
  const rank = (p: BlogPost) =>
    60*Number(companions[id]?.includes(p.slug.split("/").pop()!)) +
    35*Number(!!post?.sector&&related[post.sector]?.some(fragment=>p.slug.includes(fragment))) +
    Number(Boolean(p.service && p.service.slug === post?.service?.slug)) * 10 +
    Number(!!post?.industrial && !!p.industrial) * 4 +
    Number(!!post?.sector && p.sector === post.sector) * 4 +
    p.title
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 4 && post?.title.toLowerCase().includes(w)).length;
  const posts =
    post && note
      ? candidates.sort((a, b) => rank(b) - rank(a)).slice(0, 3)
      : post
        ? [
            ...candidates.filter((p) => p.service?.slug === post.service?.slug),
            ...candidates.filter((p) => p.service?.slug !== post.service?.slug),
          ].slice(0, 3)
        : candidates;
  const crumbs = [
    { name: "Inicio", path: "/" },
    { name: "Blog", path: "/blog/" },
  ];
  if (topic) crumbs.push({ name: topic.title, path: `/blog/${topic.slug}/` });
  if (post) crumbs.push({ name: post.title, path });
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          item: SITE_URL + c.path,
        })),
      },
      post
        ? {
            "@type": "BlogPosting",
            "@id": SITE_URL + path + "#article",
            headline: title,
            description: post.description,
            mainEntityOfPage: SITE_URL + path,
            url: SITE_URL + path,
            inLanguage: "es-AR",
            datePublished: publishedDate(post),
            dateModified: modifiedDate(post),
            author: {
              "@type": "Organization",
              name: "Ideamos",
              url: SITE_URL,
              "@id": SITE_URL + "/#organization",
            },
            publisher: { "@id": SITE_URL + "/#organization" },
            image: SITE_URL + post.image,
            articleSection: topic?.title,
          }
        : {
            "@type": "CollectionPage",
            name: title,
            description,
            url: SITE_URL + path,
            inLanguage: "es-AR",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: posts.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: p.title,
                url: SITE_URL + `/blog/${p.slug}/`,
              })),
            },
          },
    ],
  };
  return (
    <div className="blog-shell">
      <SiteHeader solid />
      <main id="inicio" className="blog-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
        <header className="blog-heading" data-feature={!!note}>
          <nav aria-label="Ruta de navegación" className="blog-crumbs">
            {(note ? crumbs.slice(0, -1) : crumbs).map((c, i) => (
              <span key={c.path}>
                {i > 0 && <span aria-hidden="true"> / </span>}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page">{c.name}</span>
                ) : (
                  <a href={href(c.path)}>{c.name}</a>
                )}
              </span>
            ))}
          </nav>
          <p className="blog-eyebrow">{post ? (guideTopics[id] ?? "GUÍA PRÁCTICA") : "BLOG · IDEAMOS"}</p>
          <h1>
            {post || category ? (
              title
            ) : (
              <>
                Ideas para tu
                <br />
                <em>próxima web</em>
              </>
            )}
          </h1>
          <p className="blog-intro">{description}</p>
          {post && (
            <p className="blog-byline">
              Por el equipo de Ideamos · Publicado el{" "}
              <time dateTime={publishedDate(post)}>{formatBlogDate(publishedDate(post))}</time>
              {(post.industrial || modifiedDate(post) !== publishedDate(post)) && (
                <>
                  {" "}
                  · {post.industrial ? "Revisado el" : "Actualizado el"}{" "}
                  <time dateTime={modifiedDate(post)}>{formatBlogDate(modifiedDate(post))}</time>
                </>
              )}
            </p>
          )}
          {!post && (
            <nav className="blog-topics" aria-label="Temas del blog">
              {blogCategories.map((c) => (
                <a
                  key={c.slug}
                  href={href(`/blog/${c.slug}/`)}
                  aria-current={category === c ? "page" : undefined}
                >
                  {c.slug === "tiendas-online" ? "Tiendas online" : "Diseño web"}
                </a>
              ))}
            </nav>
          )}
          {note && cover}
        </header>
        {category?.slug === "diseno-web-profesional" && <nav className="service-paths" aria-label="Diseño web para empresas">
          <a href={href("/diseno-web-autoadministrable/")}>Diseño web para empresas</a>
          <a href={href("/diseno-web-para-pymes/")}>Planes para pymes</a>
          <a href={href("/rediseno-web/")}>Renovar mi sitio</a>
          <a href={href("/diseno-web-para-inmobiliarias/")}>Inmobiliarias</a>
          <a href={href("/diseno-web-para-medicos-y-clinicas/")}>Médicos y clínicas</a>
          <a href={href("/casos-de-exito/")}>Casos de éxito</a>
        </nav>}
        {post && (
          <>
          {note && <GuideLead id={id} url={href(post.service ? "/"+post.service.slug+"/#propuesta" : "/diseno-web-industrial/"+(post.sector ? post.sector+"/" : "")+"#cotizador")}/>}
          <div className="blog-reading">
            <aside className="blog-toc" data-guide={note ? "true" : undefined}>
              <nav aria-label="Contenido del artículo">
                <strong>En esta guía</strong>
                {post.sections.map((s, i) => (
                  <a key={s.title} href={`#seccion-${i + 1}`}>
                    {s.title}
                  </a>
                ))}
              </nav>
            </aside>
            <article className="blog-article" aria-label={title}>
              {!note && cover}
              {id==="renovacion-de-sitio-web-2026-seo-conversiones"&&<p>¿Estás evaluando cambios en tu sitio? <a href={href("/rediseno-web/")}>Compará dos rediseños y revisá qué páginas conviene conservar.</a></p>}
              {id==="que-necesitas-para-lanzar-tienda-online"&&<p><a href={href("/tiendas-online/#portfolio")}>Explorá el portfolio de Ideamos</a> o mirá cómo se eligen productos en <a href={href("/casos-de-exito/raisa-joyas/")}>Raisa Joyas</a> y <a href={href("/casos-de-exito/el-pampa-hogar/")}>El Pampa Hogar</a>.</p>}
              {id==="diseno-web-profesional"&&<details style={{marginBlock:24,paddingBlock:16,borderBlock:"1px solid #8886"}}>
                <summary style={{cursor:"pointer",fontWeight:700}}>Compará dos propuestas de diseño web</summary>
                <p>«Incluye posicionamiento» puede significar muchas cosas. Pedí que te indiquen qué páginas optimizan y cómo vas a comprobar los resultados.</p>
                {["Puedo actualizar precios o textos sin pedir un cambio.","Conozco el costo anual de alojamiento, licencias y soporte.","Puedo probar el formulario desde mi teléfono.","Sé quién conserva el dominio y los accesos.","Acordamos qué pasa con los enlaces de mi web actual."].map(q=><label key={q} style={{display:"flex",gap:12,paddingBlock:10}}><input type="checkbox"/>{q}</label>)}
                <a href={href("/rediseno-web/#migracion")}>Cómo planificamos una migración</a></details>}
              {note && <GuidePractice id={id}/>}
              {post.sections.map((s, i) => (
                <section key={s.title} id={`seccion-${i + 1}`}>
                  <h2>{s.title}</h2>
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.checklist && (
                    <div className="blog-checklist">
                      <h3>Tu lista de verificación</h3>
                      <ul>
                        {s.checklist.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {i === 0 && note && FieldNote && <FieldNote id={id} note={note} />}
                </section>
              ))}
              {id === "woocommerce-vs-tiendanube" && (
                <table className="platform-table">
                  <caption>Decisiones antes de migrar</caption>
                  <thead>
                    <tr>
                      <th>Tarea</th>
                      <th>WooCommerce</th>
                      <th>Tiendanube</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>Alojamiento</th>
                      <td>Elegís el servidor</td>
                      <td>Incluido en el servicio</td>
                    </tr>
                    <tr>
                      <th>Actualizaciones</th>
                      <td>Las gestiona tu equipo o proveedor</td>
                      <td>La plataforma mantiene el núcleo</td>
                    </tr>
                    <tr>
                      <th>Funciones</th>
                      <td>Plugins y desarrollo propio</td>
                      <td>Plan, aplicaciones y API disponibles</td>
                    </tr>
                  </tbody>
                </table>
              )}
              {post.service?.slug === "desarrollo-tiendas-woocommerce" && (
                <p className="blog-source">
                  Documentación · <a href="https://woocommerce.com/documentation/">WooCommerce</a>
                  {id === "integrar-tokko-broker-con-tu-web" && <a href={href("/diseno-web-para-inmobiliarias/#prueba")}>Simulá una baja de propiedad y probá el buscador</a>}
                {id === "woocommerce-vs-tiendanube" && (
                    <>
                      {" "}
                      · <a href="https://ayuda.tiendanube.com/">Tiendanube</a>
                    </>
                  )}
                </p>
              )}
              {post.service?.slug === "diseno-web-para-inmobiliarias" && (
                <p className="blog-source">
                  Referencia · <a href="https://developers.tokkobroker.com/">Documentación de Tokko Broker</a>
                </p>
              )}
              {post.source && (
                <p className="blog-source">
                  Fuente técnica · <a href={post.source.url}>{post.source.label}</a>.
                </p>
              )}
              {(id === "diseno-web-profesional" || !note) && (
                <p className="blog-source">
                  {id === "diseno-web-profesional"
                    ? <a href={href("/casos-de-exito/")}>Ver casos de diseño web para empresas</a>
                    : <a href={href("/portfolio/")}>Explorá proyectos de nuestro portfolio</a>}
                </p>
              )}
              <aside className="blog-cta">
                {id === "como-aparecer-en-chatgpt" && (
                  <a href={href("/diseno-web-para-medicos-y-clinicas/")}>
                    Ejemplo de directorio médico y turnos
                  </a>
                )}
                {id === "integrar-tokko-broker-con-tu-web" && <a href={href("/diseno-web-para-inmobiliarias/#prueba")}>Simulá una baja de propiedad y probá el buscador</a>}
                {id === "woocommerce-vs-tiendanube" && (
                  <a href={href("/casos-de-exito/raisa-joyas/")}>Ver la tienda de Raisa Joyas</a>
                )}
                {id === "cuando-desarrollar-sistema-a-medida" && (
                  <a href={href("/casos-de-exito/exelsia/")}>Caso Exelsia · Acceso por cliente</a>
                )}
                {relatedCase && (
                  <a href={href("/casos-de-exito/" + relatedCase.image + "/")}>
                    Caso {relatedCase.name} · {relatedCase.subject}
                  </a>
                )}
                <h2>
                  {nextSteps[id]?.[0] ?? post.service?.label ??
                    (post.category === "tiendas-online"
                      ? "Preparemos tu tienda online"
                      : "Pensemos la web de tu empresa")}
                </h2>
                <p>
                  {nextSteps[id]?.[1] ?? "Contanos qué necesitás y qué tenés preparado. Podemos ayudarte a definir el alcance y los próximos pasos."}
                </p>
                {post.service ? (
                  <a href={href("/" + post.service.slug + "/")}>Explorá el servicio y probá la demo</a>
                ) : post.sector ? (
                  <a href={href("/diseno-web-industrial/" + post.sector + "/")}>Probá la demo de tu sector</a>
                ) : post.industrial ? (
                  <a href={href("/diseno-web-industrial/#cotizador")}>
                    Pedí un presupuesto para tu web industrial
                  </a>
                ) : (
                  <a href={href(topic!.service)}>
                    Conocé nuestro servicio de{" "}
                    {post.category === "tiendas-online" ? "tiendas online" : "diseño web"}
                  </a>
                )}
                {!note&&<a href={href("/contacto/")}>Hablemos de tu proyecto</a>}
              </aside>
            </article>
          </div>
          </>
        )}
        {note && Studio && <Studio topic={id}/> }
        <section data-suggested={note?"guides":undefined} className="blog-list" aria-labelledby="blog-list-title">
          <h2 id="blog-list-title">{post ? "Seguí leyendo" : "Guías para decidir con claridad"}</h2>
          <div className="blog-cards">
            {posts.map((p, i) => (
              <article key={p.slug}>
                <img
                  className="blog-card-image"
                  src={note && photoFor(p) ? href("/media/"+photoFor(p)+".webp") : href(p.image)}
                  srcSet={note && photoFor(p)?undefined:imageSet(p)}
                  style={note && photoFor(p)?{objectFit:"cover"}:undefined}
                  sizes="(max-width:800px) calc(100vw - 96px), 500px"
                  alt={note&&photoFor(p)?"":p.imageAlt}
                  width="1200"
                  height="686"
                  loading={!post && i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
                <p className="blog-eyebrow">
                  {p.service?.label ?? (p.category === "tiendas-online" ? "TIENDAS ONLINE" : "DISEÑO WEB")}
                </p>
                <h3>
                  <a href={href(`/blog/${p.slug}/`)}>{p.title}</a>
                </h3>
                <p>{p.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SharedFooter />
    </div>
  );
}
