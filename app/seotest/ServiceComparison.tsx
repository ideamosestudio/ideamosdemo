import { services } from "../../components/PosicionamientoWebPage";
import { media, seo } from "../posicionamiento-web/paths";
import ServiceVideo from "./ServiceVideo";
import styles from "./services.module.css";

function ServiceMark({ organic }: { organic: boolean }) {
  return (
    <svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {organic ? <>
        <circle cx="15" cy="15" r="11.5" />
        <path d="m23.5 23.5 8 8" strokeWidth="3.5" />
        <path d="M10 12.5h10M10 17.5h6" stroke="var(--accent)" />
      </> : <>
        <path d="M5 13h6c4 0 8-2.5 13-7v20c-5-4.5-9-6-13-6H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2ZM11 13v7M6 20l2 9a2 2 0 0 0 2 1.5h3L11 20" />
        <path d="M29 11l2-2m-1 7h3m-4 5 2 2" stroke="var(--accent)" />
      </>}
    </svg>
  );
}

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
      <div className={styles.columns}>
        {services.map(({ href, title, text, benefits, cta }) => (
          <article key={href}>
            <h3><ServiceMark organic={href === seo} />{title}</h3>
            <p>{text}</p>
            <ServiceVideo
              title={title}
              source={`${media}seotest/Ideamos-${href === seo ? "SEO" : "Ads"}-Blanco`}
            />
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
          </article>
        ))}
      </div>
    </section>
  );
}
