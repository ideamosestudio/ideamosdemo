import { WHATSAPP_URL } from "../../lib/whatsapp";
import styles from "./home-test.module.css";
import CircularIdentity from "../test2027/CircularIdentity";

export default function LightDirectory() {
  return (
    <section className={`service-guide service-directory white-section ${styles.light}`} aria-labelledby="servicios-destacados">
      <div className="service-directory__inner">
        <div className="service-directory__intro">
          <CircularIdentity />
          <h2 id="servicios-destacados">Diseño web y marketing digital para <span>tu empresa</span></h2>
          <p className="service-directory__description">Desde Buenos Aires, acompañamos a empresas de Argentina con diseño, estrategia y tecnología. Encontrá la solución para el próximo paso de tu negocio.</p>
          <a className="orange-cta" href={WHATSAPP_URL}>
            <span className="desktop-only">QUIERO ASESORAMIENTO PARA MI PROYECTO</span>
            <span className="mobile-only">QUIERO CONTACTARME</span>
          </a>
        </div>
        <nav className="service-directory__services" aria-label="Servicios destacados">
          {[
            { path: "/diseno-web-autoadministrable/", title: "Diseño web", description: "Sitios profesionales que presentan tu empresa y facilitan las consultas." },
            { path: "/tiendas-online/", title: "Tiendas online", description: "Diseño y desarrollo de ecommerce para llevar tu negocio más lejos." },
            { path: "/posicionamiento-web/", title: "SEO y Google Ads", description: "Posicionamiento web para conectar con quienes buscan lo que ofrecés." },
            { path: "/marketing-digital/", title: "Marketing digital", description: "Estrategia, contenido y campañas con objetivos claros." },
          ].map((service, index) => (
            <a
              className="service-directory__item"
              href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${service.path}`}
              key={service.path}
            >

              <span aria-hidden="true" className={styles.index}>0{index + 1}</span>
              <span className="service-directory__copy">
                <span className="service-directory__title">{service.title}</span>
                <span className="service-directory__detail">{service.description}</span>
              </span>

            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
