"use client";

import ServiceIcon from "./ServiceIcon";
import { Fragment, useEffect, useState } from "react";
import ManagedBackgroundVideo from "../app/components/ManagedBackgroundVideo";
import { DarkGridBackground, HeroChrome, HomeClosingSections } from "./SharedHomeSections";
import SiteHeader from "./SiteHeader";
import LightGridFrame from "./LightGridFrame";
import HomeTestimonials from "./HomeTestimonials";
import { WHATSAPP_URL } from "../lib/whatsapp";
import ServiceExamples from "./ServiceExamples";
import ServiceGuide from "./ServiceGuide";
import PortfolioLink from "./PortfolioLink";
import type { ServiceGuideKey } from "../lib/service-guides";

type Item = { title: string; copy: string };
type ContentSection = {
  eyebrow: string;
  title: string;
  lead?: string;
  paragraphs?: string[];
  items?: Item[];
  dark?: boolean;
  contact?: boolean;
  visual?: "xtreme" | "wilde" | "human";
  actions?: boolean;
  hideItemNumbers?: boolean;
  afterVideo?: string;
  variant?: "benefits";
};
type ServicePage = {
  guide?: ServiceGuideKey;
  eyebrow: string;
  title: string;
  intro: string;
  sections?: ContentSection[];
  sectionTitle?: string;
  sectionCopy?: string;
  items?: Array<[string, string]>;
  darkTitle?: string;
  darkCopy?: string;
  matchHomeHero?: boolean;
  hideSectionIndexes?: boolean;
  sharedSectionBackground?: boolean;
  homeTestimonials?: boolean;
  simplifyContactActions?: boolean;
};

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
const wildeFrames = [
  "/media/wilde-cell-002.png",
  "/media/wilde-cell-003.png",
  "/media/wilde-cell-001.png",
];

function Actions({ examples = false, compactMobile = false, singleContact = false, portfolio = false }: {
  examples?: boolean;
  compactMobile?: boolean;
  singleContact?: boolean;
  portfolio?: boolean;
} = {}) {
  return <div className="hero-actions internal-actions">
    <a className="cta-glow primary" href={WHATSAPP_URL}>{compactMobile
      ? <><span className="desktop-only">Quiero una asesoría sin cargo</span><span className="mobile-only">Quiero una asesoría</span></>
      : <span>Quiero una asesoría sin cargo</span>}</a>
    {(examples || !singleContact) && <a className="cta-glow secondary" href={examples ? "#ejemplos" : WHATSAPP_URL}><span>{examples ? "Ver proyectos y precios" : "Quiero contactar un experto"}</span></a>}
    {portfolio && <PortfolioLink>Ver proyectos de diseño web</PortfolioLink>}
  </div>;
}

export default function InternalPage({ page, coverClassName = "" }: { page: ServicePage; coverClassName?: string }) {
  const [wildeFrame, setWildeFrame] = useState(0);
  const sections = page.sections ?? [
    { eyebrow: "ESTRATEGIA + DISEÑO + TECNOLOGÍA", title: page.sectionTitle ?? "", paragraphs: [page.sectionCopy ?? ""], items: page.items?.map(([title, copy]) => ({ title, copy })) },
    { eyebrow: "SOLUCIONES A TU MEDIDA", title: page.darkTitle ?? "", paragraphs: [page.darkCopy ?? ""], dark: true, contact: true },
  ];
  const hasWildeSequence = sections.some((section) => section.visual === "wilde");
  const matchesHomeCover = page.guide === "web" && page.matchHomeHero;

  useEffect(() => {
    if (!hasWildeSequence) return;
    const timer = window.setInterval(() => {
      setWildeFrame((current) => (current + 1) % wildeFrames.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [hasWildeSequence]);
  useEffect(() => {
    const onScroll = () => {
      document.documentElement.style.setProperty("--scroll", String(window.scrollY));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    }), { threshold: .12 });
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <main className={`internal-page${matchesHomeCover ? ` design-web-page navigation-page ${coverClassName}` : ""}`}>
    <SiteHeader />

    <section className={`hero internal-home-hero matches-home-hero${matchesHomeCover ? " navigation-hero" : ""}`} id="inicio">
      <ManagedBackgroundVideo
        eager
        className="hero-video"
        src={asset("/media/hero.mp4")}
        poster={asset("/media/hero-poster.webp")}
      />
      <div className="hero-overlay" /><div className="hero-aurora" />
      <HeroChrome />
      <div className="hero-center">
        <p className="availability"><i/> {page.eyebrow}</p>
        <h1>{page.title.split("\n").map((line, index) => <span className="hero-title-line" key={`${line}-${index}`}>{line}</span>)}</h1>
        <p className="hero-copy">{page.intro.split("\n").map((line,index)=><span className="hero-copy-line" key={`${line}-${index}`}>{line}</span>)}</p>
        <Actions examples={page.guide === "web"} compactMobile={matchesHomeCover} />
        {matchesHomeCover && <>
          <p className="hero-assurance mobile-only">Sin cargo</p>
          <div className="hero-work-mobile">
            <a className="hero-work-scene" href={asset("/portfolio/")} aria-label="Ver nuestro portfolio de diseño web">
              <div className="hero-work-laptop">
                <div className="hero-work-screen">
                  <img src={asset("/media/hero-concept-architecture.webp")} width="1000" height="667" alt="Concepto visual de un sitio de arquitectura premium" loading="eager" decoding="async" />
                </div>
              </div>
              <div className="hero-work-phone">
                <img src={asset("/media/hero-concept-fashion.webp")} width="420" height="887" alt="Concepto visual de tienda de moda ÉLAN" loading="eager" decoding="async" />
              </div>
            </a>
          </div>
        </>}
      </div>
    </section>

    <LightGridFrame className="internal-light-grid">
    {sections.map((section, sectionIndex) => {
      if (section.visual === "human") {
        return <section key={`${section.title}-${sectionIndex}`} className="human-cta internal-human-cta">
          <div className="human-copy">
            <p>{section.eyebrow}</p>
            <h2>{section.title}</h2>
            {section.paragraphs?.map((copy, index) => <span key={index}>{copy}</span>)}
            <a className="orange-cta" href={WHATSAPP_URL}>QUIERO AGENDAR UNA ASESORÍA</a>
          </div>
          <ManagedBackgroundVideo src={asset("/media/human.mp4")} />
        </section>;
      }

      if (section.visual === "xtreme") {
        return <Fragment key={`${section.title}-${sectionIndex}`}>
        <section className={`service-section service-visual service-xtreme ${page.hideSectionIndexes ? "without-service-index" : ""} ${page.sharedSectionBackground ? "shared-section-bg" : ""}`}>
          <header className="service-heading">
            <p>{section.eyebrow}</p>
            <h2>{section.title}</h2>
            {section.lead && <h3>{section.lead}</h3>}
            {section.paragraphs?.map((copy, index) => <div className="service-copy" key={index}>{copy}</div>)}
            {section.actions && <Actions singleContact={page.simplifyContactActions} portfolio={page.simplifyContactActions && page.guide === "web"}/>}
            {page.guide === "web" && (!page.simplifyContactActions || !section.actions) && <PortfolioLink>Ver proyectos de diseño web</PortfolioLink>}
          </header>
          <div className="service-visual-media">
            <img src={asset("/media/xtreme-service.webp")} alt="Sitio web Xtreme desarrollado por Ideamos" width="1300" height="987" loading="lazy" decoding="async" />
          </div>
        </section>
        {section.afterVideo && <section className="service-showcase-video" aria-label="Proyecto web desarrollado por Ideamos">
          <ManagedBackgroundVideo src={asset(section.afterVideo)} />
        </section>}
        </Fragment>;
      }

      if (section.visual === "wilde") {
        return <Fragment key={`${section.title}-${sectionIndex}`}>
        <section className={`service-section design-problems ${page.sharedSectionBackground ? "shared-section-bg" : ""}`}>
          <header className="service-heading">
            <p>{section.eyebrow}</p>
            <h2>{section.title}</h2>
            {section.lead && <h3>{section.lead}</h3>}
          </header>
          <div className="design-problems-layout">
            {section.items && <div className="design-problems-list">
              {section.items.map((item) => <article key={item.title}>
                <i />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </article>)}
            </div>}
            <div className="design-phone-video design-phone-sequence">
              <img src={asset(wildeFrames[wildeFrame])} alt="Tienda online Wilde visualizada en un teléfono" width="525" height="1080" loading="lazy" decoding="async" />
            </div>
          </div>
          {section.actions && <Actions singleContact={page.simplifyContactActions} />}
        </section>
        </Fragment>;
      }

      return <section key={`${section.title}-${sectionIndex}`} className={`service-section ${section.dark ? "dark" : ""} ${section.contact ? "service-contact" : ""} ${section.variant === "benefits" ? "service-benefits" : ""} ${page.sharedSectionBackground ? "shared-section-bg" : ""}`}>
          {section.variant === "benefits" && <DarkGridBackground />}
          <header className="service-heading">
            <p>{section.eyebrow}</p>
            <h2>{section.title}</h2>
            {section.lead && <h3>{section.lead}</h3>}
            {section.paragraphs?.map((copy, index) => <div className="service-copy" key={index}>{copy}</div>)}
          </header>
          {section.items && <div className={`service-items ${section.variant === "benefits" ? "service-benefits-grid" : ""}`}>
            {section.items.map((item, index) => <article key={item.title}>
              {section.variant === "benefits"
                ? <span className="benefit-motion" aria-hidden="true"><ServiceIcon name={(['home', 'layers', 'catalog', 'trust'] as const)[index]??"brief"} size={56}/></span>
                : <i />}
              <h3>{item.title}</h3><p>{item.copy}</p>
            </article>)}
          </div>}
          {(section.contact || section.actions) && <Actions singleContact={page.simplifyContactActions} />}
        </section>;
    })}
    {page.homeTestimonials && <HomeTestimonials />}
    </LightGridFrame>
    {page.guide==="web" && <ServiceExamples kind="web" />}
    {page.guide && <ServiceGuide service={page.guide} />}
    <HomeClosingSections darkGrid />
  </main>;
}

export type { ServicePage };
