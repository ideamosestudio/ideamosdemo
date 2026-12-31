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

const benefitIcons = {
  SEO: [
    <>
      <rect x="8" y="7" width="16" height="22" rx="8" />
      <path stroke="var(--accent)" d="M16 11v4M5 8 3 6m7-2L9 2m18 6 2-2m-7-2 1-2" />
    </>,
    <>
      <path d="M14 26H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h19a3 3 0 0 1 3 3v4M3 11h25M8 8h.1m3.4 0h.1M8 16h9M8 21h4" />
      <path stroke="var(--accent)" d="m17 28 1-5 8-8 4 4-8 8-5 1Zm7-11 4 4" />
    </>,
    <>
      <path d="M16 25S7 17 7 11.5a9 9 0 1 1 18 0C25 17 16 25 16 25Z" />
      <g stroke="var(--accent)">
        <circle cx="16" cy="11.5" r="3.5" />
        <path d="M8 22c-3 1-5 2-5 3.5C3 28 9 29 16 29s13-1 13-3.5C29 24 27 23 24 22" />
      </g>
    </>,
  ],
  "Google Ads": [
    <>
      <circle cx="13.5" cy="13.5" r="10.5" />
      <path d="m21 21 8 8" strokeWidth="3" />
      <path stroke="var(--accent)" d="M13.5 19s-4-4-4-7a4 4 0 1 1 8 0c0 3-4 7-4 7Zm0-7h.01" />
    </>,
    <>
      <path d="M27 13v-3H6a3 3 0 0 1-.5-6L23 2v8M3 7v17a3 3 0 0 0 3 3h21v-4" />
      <path stroke="var(--accent)" d="M29 14h-7a4 4 0 0 0 0 8h7v-8Zm-6.5 4h.1" />
    </>,
    <>
      <path d="M7 4h18a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H14l-7 5v-5a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z" />
      <path stroke="var(--accent)" strokeWidth="2.6" d="M10 18v-3m6 3V9m6 9v-6" />
    </>,
  ],
};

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
        {services.map(({ href, title, text, benefits }) => {
          const service = href === seo ? "SEO" : "Google Ads";
          return <article key={href}>
            <h3><ServiceMark organic={href === seo} />{title}</h3>
            <p>{text}</p>
            <ServiceVideo
              title={title}
              source={`${media}seotest/Ideamos-${href === seo ? "SEO" : "Ads"}-Blanco`}
            />
            <ul>
              {benefits.map((benefit, index) => (
                <li key={benefit}>
                  <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {benefitIcons[service][index]}
                  </svg>
                  {benefit}
                </li>
              ))}
            </ul>
            <a href={href} className="site-cta">{`Quiero asesoramiento en ${service}`}</a>
          </article>;
        })}
      </div>
    </section>
  );
}
