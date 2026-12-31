import { services } from "../../components/PosicionamientoWebPage";
import { media, seo } from "../posicionamiento-web/paths";
import CircularIdentity from "../test2027/CircularIdentity";
import ServiceVideo from "./ServiceVideo";
import styles from "./services.module.css";

export default function ServiceComparison() {
  return (
    <section id="servicios" className={`${styles.comparison} white-section`} aria-labelledby="services-heading">
      <header>
        <p className={styles.eyebrow}>SEO Y GOOGLE ADS</p>
        <h2 id="services-heading">Dos formas de aparecer <span>en Google</span></h2>
        <p className={styles.intro}>
          Con <strong>SEO</strong> ganás visibilidad<span> en los resultados orgánicos</span>.{" "}<br />
          Con <strong>Google Ads</strong> atraés clientes<span> que buscan lo que ofrecés</span>.
        </p>
      </header>
      <div className={styles.rows}>
        {services.map(({ href, title, text, benefits, cta }) => (
          <article key={href}>
            <div className={styles.copy}>
              <CircularIdentity />
              <h3>{title}</h3>
              <p>{text}</p>
              <ul>
                {benefits.map(benefit => (
                  <li key={benefit}>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
                      <path d="m2 8 4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
              <a href={href} className="site-cta">{cta}</a>
            </div>
            <ServiceVideo
              title={title}
              source={`${media}seotest/Ideamos-${href === seo ? "SEO" : "Ads"}-Blanco`}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
