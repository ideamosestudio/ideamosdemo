"use client";

import { useEffect, useRef } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";
import { WHATSAPP_URL } from "../../lib/whatsapp";
import styles from "./service-bento.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const services = [
  { path: "/diseno-web-autoadministrable/", title: "Diseño web", description: "Sitios profesionales que presentan tu empresa y facilitan las consultas." },
  { path: "/tiendas-online/", title: "Tiendas online", description: "Diseño y desarrollo de ecommerce para llevar tu negocio más lejos." },
  { path: "/posicionamiento-web/", title: "SEO y Google Ads", description: "Posicionamiento web para conectar con quienes buscan lo que ofrecés." },
  { path: "/marketing-digital/", title: "Marketing digital", description: "Estrategia, contenido y campañas con objetivos claros." },
] as const;

function ServiceLink({ service }: { service: typeof services[number] }) {
  return <a className={styles.serviceLink} href={`${basePath}${service.path}`} data-bento-reveal>
    <h3>{service.title}</h3>
    <p>{service.description}</p>
    <span className={styles.linkIcon} aria-hidden="true" />
  </a>;
}

// The wide flow card and two smaller diagrams follow the supplied Ink Orbit
// bento composition, using Ideamos' own services and portfolio assets.
export default function ServiceBentoSection() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const stopActivity = observeVisibleActivity(element, active => { element.dataset.active = String(active); });
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = Array.from(element.querySelectorAll<HTMLElement>("[data-bento-reveal]"));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.bentoState = "revealed";
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    if (!motion.matches) {
      for (const target of targets) {
        // A direct link or restored scroll position should display its text immediately.
        if (target.getBoundingClientRect().top < window.innerHeight) continue;
        target.dataset.bentoState = "pending";
        observer.observe(target);
      }
    }

    const showAll = () => {
      observer.disconnect();
      for (const target of targets) target.removeAttribute("data-bento-state");
    };
    const handleMotionChange = () => { if (motion.matches) showAll(); };
    motion.addEventListener("change", handleMotionChange);
    return () => {
      stopActivity();
      showAll();
      motion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return <section ref={section} className={styles.section} id="soluciones-digitales-bento" aria-labelledby="test2027-bento-title" data-active="false">
    <div className={styles.shell}>
      <header className={styles.header}>
        <div data-bento-reveal>
          <p className={styles.eyebrow}>SOLUCIONES DIGITALES</p>
          <h2 id="test2027-bento-title">Diseño web y marketing digital para <span>tu empresa</span></h2>
        </div>
        <div className={styles.intro} data-bento-reveal>
          <p>Desde Buenos Aires, acompañamos a empresas de Argentina con diseño, estrategia y tecnología. Encontrá la solución para el próximo paso de tu negocio.</p>
          <a className="site-cta site-cta-outline" href={WHATSAPP_URL}>Quiero asesoramiento para mi proyecto</a>
        </div>
      </header>
      <div className={styles.bento}>
        <article className={`${styles.card} ${styles.wide}`}>
          <div className={styles.flow} aria-hidden="true">
            <span className={styles.flowLine} />
            <div className={styles.browser}>
              <div className={styles.browserBar}><i /><i /><i /></div>
              <img src={`${basePath}/media/test2027/helix/03-cylsa.webp`} alt="" width="840" height="583" loading="lazy" />
            </div>
            <div className={styles.hub}>
              <img src={`${basePath}/media/laboratorio4/ideamos-symbol.webp`} alt="" width="425" height="600" loading="lazy" />
            </div>
            <div className={`${styles.browser} ${styles.store}`}>
              <div className={styles.browserBar}><i /><i /><i /></div>
              <img src={`${basePath}/media/test2027/gravedad-scroll.webp`} alt="" width="780" height="4410" loading="lazy" />
            </div>
          </div>
          <div className={styles.wideCopy}>
            <ServiceLink service={services[0]} />
            <ServiceLink service={services[1]} />
          </div>
        </article>
        <article className={styles.card}>
          <div className={styles.searchDiagram} aria-hidden="true">
            <div className={styles.search}><span className={styles.searchIcon} />Tu empresa</div>
            <div className={styles.searchLines}><i /><i /></div>
            <div className={styles.searchChannels}><span>SEO</span><span>Google Ads</span></div>
          </div>
          <ServiceLink service={services[2]} />
        </article>
        <article className={styles.card}>
          <div className={styles.marketingDiagram} aria-hidden="true">
            <div className={styles.steps}>
              <span>Estrategia</span><span>Contenido</span><span>Campañas</span>
            </div>
            <svg className={styles.chart} viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">
              <path className={styles.chartGrid} d="M0 18H300 M0 39H300 M0 60H300" />
              <path className={styles.chartLine} d="M0 58 C38 58 44 42 75 42 S121 52 150 28 S201 36 225 17 S270 17 300 4" />
            </svg>
          </div>
          <ServiceLink service={services[3]} />
        </article>
      </div>
    </div>
  </section>;
}
