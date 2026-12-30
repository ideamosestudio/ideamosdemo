import { serviceGuides, serviceLinks, type ServiceGuideKey } from "../lib/service-guides";
import "../app/service-guide.css";
import { SITE_URL } from "../lib/seo";
import { blogPosts } from "../lib/blog";
import { WHATSAPP_URL } from "../lib/whatsapp";

const href = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

// Visible, server-rendered answers: no hidden keyword blocks or extra animation dependencies.
export default function ServiceGuide({ service, topics, light = false, openFirst = true }: {
  light?: boolean;
  openFirst?: boolean;
  service: ServiceGuideKey;
  topics?: React.ReactNode;
}) {
  const guide = serviceGuides[service];
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${serviceLinks[service].href}#preguntas-frecuentes`,
    inLanguage: "es-AR",
    mainEntity: guide.questions.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return <section className="service-guide service-faq" aria-labelledby={`guide-${service}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq).replace(/</g, "\\u003c") }} />
    <div className="service-faq__inner">
      <div className="service-faq__layout">
        <header className="service-faq__intro">
          <p className="service-faq__eyebrow">PREGUNTAS FRECUENTES</p>
          <h2 id={`guide-${service}`}>{guide.title}</h2>
          <p className="service-faq__description">{guide.intro}</p>
          {topics}
          <div className="service-faq__help">
            {service !== "shop" && <p>¿Tenés otra pregunta?</p>}
            <a className={`service-faq__contact site-cta site-cta-outline${light || service === "industrial" ? " site-cta-outline-light" : ""}`} href={service === "web" ? WHATSAPP_URL : href("/contacto/")}>{service === "web" ? "Chateá con un experto" : service === "shop" ? "Agendá una charla" : "Hablemos"}</a>
          </div>
        </header>
        <div className="service-faq__questions" id="preguntas-frecuentes">
          {guide.questions.map(([question, answer], index) => <details className="service-faq__item" data-topic={service==="industrial"?[2,3,1,1,1,3,2][index]:undefined} name={`faq-${service}`} open={openFirst && index === 0} key={question}>
            <summary>
              <span className="service-faq__question">{question}</span>
              <span className="service-faq__toggle" aria-hidden="true" />
            </summary>
            <div className="service-faq__answer"><p>{answer}</p></div>
          </details>)}
        </div>
      </div>
      <ServiceResources service={service} />
    </div>
  </section>;
}

export function ServiceResources({ service }: { service: ServiceGuideKey }) {
  const guide = serviceGuides[service];
  const readingSlugs = service === "web"
    ? ["diseno-web-profesional/diseno-web-profesional", "seo/renovacion-de-sitio-web-2026-seo-conversiones"]
    : service === "shop"
      ? ["tiendas-online/tienda-online-a-medida-o-plataforma", "tiendas-online/que-necesitas-para-lanzar-tienda-online"]
      : [];
  const reading = readingSlugs.map(slug => blogPosts.find(post => post.slug === slug)).filter(post => post !== undefined);
  return <details className="service-faq__resource-toggle">
    <summary>Seguí explorando<span aria-hidden="true" /></summary>
    <div className="service-faq__resources">
      <nav className="service-faq__related" aria-label="Servicios y recursos relacionados">
        <p>EXPLORÁ IDEAMOS</p>
        <div>
          {guide.related.map((key) => <a key={key} href={href(serviceLinks[key].href)}>{serviceLinks[key].label}</a>)}
          <a href={href("/portfolio/")}>Portfolio</a>
          <a href={href("/casos-de-exito/")}>Casos de éxito</a>
          <a href={href("/testimonios/")}>Testimonios de clientes</a>
        </div>
      </nav>
      {reading.length > 0 && <nav className="service-faq__reading" aria-label="Guías para preparar tu proyecto">
        <p>GUÍAS ÚTILES</p>
        <ul>{reading.map(post => <li key={post.slug}><a href={href(`/blog/${post.slug}/`)}>{post.title}</a></li>)}</ul>
      </nav>}
    </div>
  </details>;
}
