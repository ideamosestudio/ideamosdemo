"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { WHATSAPP_URL } from "../../lib/whatsapp";
import base from "../laboratorio/laboratorio.module.css";
import styles from "./laboratorio2.module.css";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const services = [
  {
    title: "Diseño web", objective: "Presentá tu empresa", description: "Sitios profesionales que presentan tu empresa y facilitan las consultas.", path: "/diseno-web-autoadministrable/", icon: "code",
    photo: "/portfolio/assets/cover-redmix.webp", desktop: "/portfolio/assets/cover-almat.webp", mobile: "/portfolio/assets/phoneThumb-almat.webp", visual: "/media/xtreme-service.webp", alternate: "/portfolio/assets/cover-sphere-design.webp",
  },
  {
    title: "Tiendas online", objective: "Vendé online", description: "Diseño y desarrollo de ecommerce para llevar tu negocio más lejos.", path: "/tiendas-online/", icon: "shop",
    photo: "/portfolio/assets/cover-raisa-joya-20261001.webp", desktop: "/portfolio/assets/cover-frosz-complete.webp", mobile: "/portfolio/assets/phoneThumb-frosz-gelato-fit-demo.webp", visual: "/media/frosz-screen-1.webp", alternate: "/portfolio/assets/cover-supercoffee.webp",
  },
  {
    title: "SEO y Google Ads", objective: "Hacé que te encuentren", description: "Posicionamiento web para conectar con quienes buscan lo que ofrecés.", path: "/posicionamiento-web/", icon: "search",
    photo: "/media/edicion/seo.webp", desktop: "/portfolio/assets/cover-ideamos-google-ads-brief.webp", mobile: "/media/posicionamiento-phone.webp", visual: "/media/posicionamiento-tablet.webp", alternate: "/media/posicionamiento/busqueda-1.webp",
  },
  {
    title: "Marketing digital", objective: "Impulsá tu marca", description: "Estrategia, contenido y campañas con objetivos claros.", path: "/marketing-digital/", icon: "megaphone",
    photo: "/media/marketing/estrategia-800.webp", desktop: "/media/marketing/estudio.webp", mobile: "/media/marketing-wilde-poster.webp", visual: "/media/marketing-modulo.webp", alternate: "/media/marketing/asesoria-800.webp",
  },
] as const;

type Service = (typeof services)[number];
type ImageKind = "photo" | "desktop" | "mobile" | "visual" | "alternate";

const variants = [
  ["Menú tipográfico", "Navegación editorial con imágenes que responden al cursor"],
  ["Fichero abierto", "Cada solución se presenta como una carpeta de trabajo"],
  ["Vitrina de dispositivos", "Productos digitales sobre una superficie limpia"],
  ["Objetivos del negocio", "Cuatro necesidades comerciales con una salida clara"],
  ["Recomendador interactivo", "Elegí un objetivo y descubrí el servicio que lo acompaña"],
  ["Editorial en diagonal", "Fotografías alternadas y composición de revista"],
  ["Recortes cinéticos", "Encuadres oblicuos con movimiento de entrada"],
  ["Baraja de proyectos", "Pantallas apiladas que toman el primer plano al seleccionarlas"],
  ["Órbita tridimensional", "Una galería espacial que gira con cada selección"],
  ["Libro de soluciones", "Una doble página interactiva con cambio de capítulo"],
  ["Escritorio y móvil", "Alterná el formato de las cuatro vistas"],
  ["Ruta de servicios", "Un recorrido visual entre las cuatro soluciones"],
  ["Cinta de trabajos", "Proyectos en movimiento y navegación comercial fija"],
  ["Narrativa de scroll", "Una pantalla fija que cambia al recorrer cada capítulo"],
  ["Estudio panorámico", "Tres planos de profundidad con respuesta al movimiento"],
] as const;

function Heading({ split = false }: { split?: boolean }) {
  return <header className={`${base.heading} ${split ? base.headingSplit : ""}`}>
    <p className={base.eyebrow}>SOLUCIONES DIGITALES</p>
    <h2>Diseño web y marketing digital para <span>tu empresa</span></h2>
    <p className={base.lead}>Desde Buenos Aires, acompañamos a empresas de Argentina con diseño, estrategia y tecnología. Encontrá la solución para el próximo paso de tu negocio.</p>
  </header>;
}

function Advice({ light = false }: { light?: boolean }) {
  return <div className={base.advice}>
    <a className={`site-cta site-cta-outline${light ? " site-cta-outline-light" : ""}`} href={WHATSAPP_URL}>Quiero asesoramiento para mi proyecto</a>
  </div>;
}

function Icon({ service, className = "" }: { service: Service; className?: string }) {
  return <img src={asset(`/media/ideamos-icons/${service.icon}.webp`)} className={`${base.icon} ${className}`} width="80" height="80" alt="" loading="lazy" decoding="async" />;
}

function Picture({ service, kind = "photo", className = "" }: { service: Service; kind?: ImageKind; className?: string }) {
  return <img className={`${styles.picture} ${className}`} src={asset(service[kind])} alt="" loading="lazy" decoding="async" />;
}

function Copy({ service }: { service: Service }) {
  return <div className={base.serviceCopy}><h3>{service.title}</h3><p>{service.description}</p></div>;
}

function LinkLabel() {
  return <span className={base.textLink}>Conocer servicio</span>;
}

function ServiceAction({ service, light = false }: { service: Service; light?: boolean }) {
  return <a className={`site-cta site-cta-outline${light ? " site-cta-outline-light" : ""}`} href={asset(service.path)}>Conocer servicio</a>;
}

function Selectors({ active, onSelect, className = "", objectives = false }: { active: number; onSelect: (index: number) => void; className?: string; objectives?: boolean }) {
  return <div role="group" aria-label={objectives ? "Elegí tu objetivo" : "Elegí un servicio"} className={`${styles.selectors} ${className}`}>
    {services.map((service, index) => <button key={service.path} type="button" aria-pressed={active === index} onClick={() => onSelect(index)}>
      <Icon service={service} /><span>{objectives ? service.objective : service.title}</span>
    </button>)}
  </div>;
}

function Sample({ number, children, className = "", light = false }: { number: number; children: ReactNode; className?: string; light?: boolean }) {
  const [name, description] = variants[number - 11];
  return <section id={`variante-${number}`} className={base.variant} data-variant={number} aria-labelledby={`nombre-${number}`}>
    <div className={base.variantBar}>
      <p id={`nombre-${number}`}><span>{number}</span>{name}</p>
      <p>{description}</p>
      <a href="#variantes" className={base.indexLink}>Ver índice</a>
    </div>
    <div className={`${base.sample} ${light ? base.light : ""} ${styles.sample} ${className}`}>{children}</div>
  </section>;
}

function TypeMenu() {
  return <Sample number={11} light className={styles.typeSample}>
    <div className={base.container}>
      <Heading />
      <nav className={styles.typeMenu} aria-label="Soluciones de Ideamos">
        {services.map(service => <a key={service.path} href={asset(service.path)} className={styles.typeRow} data-reveal-item>
          <div className={styles.rowName}><Icon service={service} /><h3>{service.title}</h3></div>
          <p>{service.description}</p>
          <div className={styles.rowImage}><Picture service={service} /></div>
          <span className={styles.rowLabel}>Explorar</span>
        </a>)}
      </nav>
      <Advice light />
    </div>
  </Sample>;
}

function FileCabinet() {
  return <Sample number={12} className={styles.fileSample}>
    <div className={base.container}>
      <Heading />
      <nav className={styles.files} aria-label="Fichas de cada servicio">
        {services.map(service => <a className={styles.file} key={service.path} href={asset(service.path)} data-reveal-item>
          <div className={styles.fileTab}><Icon service={service} /><h3>{service.title}</h3></div>
          <div className={styles.filePreview}><Picture service={service} kind="desktop" /></div>
          <div className={styles.fileBody}><p>{service.description}</p><LinkLabel /></div>
        </a>)}
      </nav>
      <Advice />
    </div>
  </Sample>;
}

function DeviceShowcase() {
  return <Sample number={13} light className={styles.deviceSample}>
    <div className={base.container}>
      <Heading />
      <nav className={styles.deviceGrid} aria-label="Vitrina de soluciones">
        {services.map((service, index) => <a className={styles.device} href={asset(service.path)} key={service.path} data-reveal-item>
          <div className={styles.deviceStage}><Picture service={service} kind={index === 3 ? "mobile" : "visual"} /></div>
          <Copy service={service} />
          <LinkLabel />
        </a>)}
      </nav>
      <Advice light />
    </div>
  </Sample>;
}

function BusinessObjectives() {
  return <Sample number={14} className={styles.objectiveSample}>
    <div className={base.container}>
      <Heading />
      <nav className={styles.objectiveGrid} aria-label="Objetivos para tu negocio">
        {services.map(service => <a className={styles.objectiveCard} key={service.path} href={asset(service.path)} data-reveal-item>
          <div className={styles.objectiveText}><p className={styles.serviceKicker}>{service.title}</p><h3>{service.objective}</h3><p>{service.description}</p><LinkLabel /></div>
          <div className={styles.objectiveImage}><Picture service={service} /><Icon service={service} /></div>
        </a>)}
      </nav>
      <Advice />
    </div>
  </Sample>;
}

function GoalFinder() {
  const [active, setActive] = useState(0);
  const service = services[active];
  return <Sample number={15} light className={styles.goalSample}>
    <div className={base.container}>
      <Heading />
      <div className={styles.goalFinder}>
        <div className={styles.goalOptions}><h3>¿Qué querés lograr?</h3><Selectors active={active} onSelect={setActive} objectives className={styles.goalSelectors} /></div>
        <div className={styles.goalResult} key={service.path}>
          <div className={styles.goalImage}><Picture service={service} kind="visual" /></div>
          <div className={styles.goalContent} aria-live="polite"><p className={styles.serviceKicker}>Una solución para tu objetivo</p><Copy service={service} /><ServiceAction service={service} /></div>
        </div>
      </div>
      <Advice light />
    </div>
  </Sample>;
}

function DiagonalEditorial() {
  return <Sample number={16} light className={styles.diagonalSample}>
    <div className={base.container}>
      <Heading />
      <nav className={styles.diagonalGrid} aria-label="Explorar el trabajo de Ideamos">
        {services.map(service => <a className={styles.diagonalCard} key={service.path} href={asset(service.path)} data-reveal-item>
          <div className={styles.diagonalPhoto}><Picture service={service} kind="alternate" /></div>
          <div className={styles.diagonalCopy}><Copy service={service} /><LinkLabel /></div>
        </a>)}
      </nav>
      <Advice light />
    </div>
  </Sample>;
}

function KineticCuts() {
  return <Sample number={17} className={styles.cutsSample}>
    <div className={base.container}>
      <Heading />
      <nav className={styles.cuts} aria-label="Soluciones en cuatro escenas">
        {services.map((service, index) => <a key={service.path} className={styles.cut} href={asset(service.path)} data-service={index} data-reveal-item>
          <div className={styles.cutPhoto}><Picture service={service} /><div className={styles.cutAccent} aria-hidden="true" /></div>
          <div className={styles.cutCaption}><Copy service={service} /><LinkLabel /></div>
        </a>)}
      </nav>
      <Advice />
    </div>
  </Sample>;
}

function ProjectDeck() {
  const [active, setActive] = useState(0);
  const service = services[active];
  return <Sample number={18} className={styles.deckSample}>
    <div className={base.container}>
      <Heading />
      <div className={styles.deckLayout}>
        <div className={styles.deck} aria-hidden="true">
          {services.map((item, index) => {
            const rank = (index - active + services.length) % services.length;
            return <div key={item.path} className={styles.deckCard} data-front={rank === 0} style={{ "--rank": rank, zIndex: services.length - rank } as CSSProperties}><Picture service={item} kind="desktop" /></div>;
          })}
        </div>
        <div className={styles.deckInfo} key={service.path} aria-live="polite"><Icon service={service} /><Copy service={service} /><ServiceAction service={service} /></div>
      </div>
      <Selectors active={active} onSelect={setActive} />
      <Advice />
    </div>
  </Sample>;
}

function SpatialOrbit() {
  const [position, setPosition] = useState(0);
  const active = ((position % services.length) + services.length) % services.length;
  const service = services[active];

  function select(index: number) {
    const delta = index - active;
    setPosition(previous => previous + (delta > 2 ? delta - 4 : delta < -2 ? delta + 4 : delta));
  }

  return <Sample number={19} className={styles.orbitSample}>
    <div className={base.container}>
      <Heading />
      <div className={styles.orbitStage} aria-hidden="true">
        <div className={styles.orbitFloor} />
        <div className={styles.orbitRing} style={{ "--rotation": `${-position * 90}deg` } as CSSProperties}>
          {services.map((item, index) => <div className={styles.orbitFace} key={item.path} style={{ "--angle": `${index * 90}deg` } as CSSProperties}><Picture service={item} kind="desktop" /></div>)}
        </div>
      </div>
      <div className={styles.orbitInfo}>
        <button type="button" className={styles.utilityButton} onClick={() => setPosition(previous => previous - 1)}>Anterior</button>
        <div key={service.path} className={styles.orbitText} aria-live="polite"><Copy service={service} /><ServiceAction service={service} /></div>
        <button type="button" className={styles.utilityButton} onClick={() => setPosition(previous => previous + 1)}>Siguiente</button>
      </div>
      <Selectors active={active} onSelect={select} />
      <Advice />
    </div>
  </Sample>;
}

function ServiceBook() {
  const [active, setActive] = useState(0);
  const service = services[active];
  return <Sample number={20} light className={styles.bookSample}>
    <div className={base.container}>
      <Heading />
      <div className={styles.book}>
        <div className={styles.bookSpread} key={service.path}>
          <div className={styles.bookPhoto}><Picture service={service} /></div>
          <div className={styles.bookPage} aria-live="polite"><p className={base.eyebrow}>{service.title}</p><h3>{service.objective}</h3><p>{service.description}</p><ServiceAction light service={service} /></div>
        </div>
        <div className={styles.bookTabs} role="group" aria-label="Capítulos del libro">
          {services.map((item, index) => <button key={item.path} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{item.title}</button>)}
        </div>
      </div>
      <Advice light />
    </div>
  </Sample>;
}

function ResponsiveShowcase() {
  const [mode, setMode] = useState<"desktop" | "mobile">("desktop");
  return <Sample number={21} className={styles.responsiveSample}>
    <div className={base.container}>
      <Heading />
      <div className={styles.formatSwitch} role="group" aria-label="Formato de las vistas">
        <button type="button" aria-pressed={mode === "desktop"} onClick={() => setMode("desktop")}>Escritorio</button>
        <button type="button" aria-pressed={mode === "mobile"} onClick={() => setMode("mobile")}>Móvil</button>
      </div>
      <nav className={styles.responsiveGrid} aria-label="Vistas de servicios" data-mode={mode}>
        {services.map(service => <a className={styles.responsiveCard} key={service.path} href={asset(service.path)}>
          <div className={styles.formatDisplay}><Picture key={mode} service={service} kind={mode} /></div>
          <Copy service={service} /><LinkLabel />
        </a>)}
      </nav>
      <Advice />
    </div>
  </Sample>;
}

function ServiceRoute() {
  const [active, setActive] = useState(0);
  return <Sample number={22} light className={styles.routeSample}>
    <div className={base.container}>
      <Heading />
      <nav className={styles.route} aria-label="Recorrido de soluciones" data-motion-target>
        <div className={styles.routeRail} aria-hidden="true"><i style={{ "--route-progress": active / (services.length - 1) } as CSSProperties} /></div>
        {services.map((service, index) => <a key={service.path} href={asset(service.path)} className={styles.routeNode} data-active={active === index} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
          <span className={styles.routePoint} aria-hidden="true" /><div className={styles.routeIcon}><Icon service={service} /></div><Copy service={service} /><LinkLabel />
        </a>)}
      </nav>
      <Advice light />
    </div>
  </Sample>;
}

const workImages = [
  "/portfolio/assets/cover-grosz-training-web.webp",
  "/portfolio/assets/cover-supercoffee.webp",
  "/portfolio/assets/cover-redmix.webp",
  "/portfolio/assets/cover-frosz-complete.webp",
  "/portfolio/assets/cover-sphere-design.webp",
  "/portfolio/assets/cover-gravedad-store.webp",
];

function WorkRibbon() {
  const [paused, setPaused] = useState(false);
  return <Sample number={23} className={styles.ribbonSample}>
    <div className={base.container}><Heading /></div>
    <div className={styles.ribbon} data-paused={paused}>
      <div className={styles.ribbonTrack} aria-hidden="true">
        {[0, 1].map(set => <div className={styles.ribbonGroup} key={set}>{workImages.map(src => <img key={src} src={asset(src)} alt="" loading="lazy" decoding="async" />)}</div>)}
      </div>
    </div>
    <div className={base.container}>
      <div className={styles.ribbonControls}><button type="button" className={styles.utilityButton} onClick={() => setPaused(previous => !previous)} aria-pressed={paused}>{paused ? "Reanudar galería" : "Pausar galería"}</button></div>
      <nav className={styles.ribbonServices} aria-label="Servicios del estudio">{services.map(service => <a key={service.path} href={asset(service.path)}><Icon service={service} /><Copy service={service} /><LinkLabel /></a>)}</nav>
      <Advice />
    </div>
  </Sample>;
}

function ScrollNarrative() {
  const [active, setActive] = useState(0);
  const rows = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((first, second) => second.intersectionRatio - first.intersectionRatio);
      if (visible.length) {
        const index = Number((visible[0].target as HTMLElement).dataset.storyIndex);
        if (Number.isFinite(index)) setActive(index);
      }
    }, { rootMargin: "-26% 0px -26% 0px", threshold: [0, .2, .5] });
    rows.current.forEach(row => { if (row) observer.observe(row); });
    return () => observer.disconnect();
  }, []);

  return <Sample number={24} light className={styles.narrativeSample}>
    <div className={base.container}>
      <Heading />
      <div className={styles.narrative}>
        <div className={styles.storyStage} aria-hidden="true">
          <div className={styles.storyFrame}>{services.map((service, index) => <Picture service={service} key={service.path} className={index === active ? styles.storyActive : ""} />)}</div>
          <div className={styles.storyCaption}><span />{services[active].title}</div>
        </div>
        <nav className={styles.storyRows} aria-label="Capítulos de servicios">{services.map((service, index) => <a key={service.path} ref={element => { rows.current[index] = element; }} data-story-index={index} data-active={active === index} href={asset(service.path)} onFocus={() => setActive(index)}>
          <div className={styles.storyMobileImage}><Picture service={service} /></div><Icon service={service} /><Copy service={service} /><LinkLabel />
        </a>)}</nav>
      </div>
      <Advice light />
    </div>
  </Sample>;
}

function PanoramicStudio() {
  const [active, setActive] = useState(0);
  const service = services[active];
  function movePlanes(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    element.style.setProperty("--pan-x", `${(event.clientX - bounds.left - bounds.width / 2) / bounds.width * 24}px`);
    element.style.setProperty("--pan-y", `${(event.clientY - bounds.top - bounds.height / 2) / bounds.height * 16}px`);
  }

  function neutralPlanes(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--pan-x", "0px");
    event.currentTarget.style.setProperty("--pan-y", "0px");
  }

  return <Sample number={25} className={styles.panoramaSample}>
    <div className={`${base.container} ${styles.panoramaLayout}`}>
      <div><Heading split /><div className={styles.panoramaActive} key={service.path} aria-live="polite"><Copy service={service} /><ServiceAction service={service} /></div></div>
      <div className={styles.panorama} onPointerMove={movePlanes} onPointerLeave={neutralPlanes} data-motion-target aria-hidden="true">
        <div className={`${styles.panoramaPlane} ${styles.planeBack}`}><Picture key={`${service.path}-back`} service={service} kind="alternate" /></div>
        <div className={`${styles.panoramaPlane} ${styles.planeCenter}`}><Picture key={`${service.path}-center`} service={service} kind="desktop" /></div>
        <div className={`${styles.panoramaPlane} ${styles.planeFront}`}><Picture key={`${service.path}-front`} service={service} kind="mobile" /></div>
      </div>
    </div>
    <div className={base.container}>
      <Selectors active={active} onSelect={setActive} className={styles.panoramaSelectors} />
      <Advice />
    </div>
  </Sample>;
}

export default function ExtendedLaboratory() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const target = entry.target as HTMLElement;
        target.dataset.visible = String(entry.isIntersecting);
        if (entry.isIntersecting) target.dataset.entered = "true";
      });
    }, { threshold: .08 });
    element.querySelectorAll("[data-variant], [data-motion-target]").forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return <div ref={root} className={`${base.laboratory} ${styles.laboratory}`}>
    <header className={base.labIntro}>
      <div className={base.container}>
        <p className={base.eyebrow}>IDEAMOS · LABORATORIO 2</p>
        <h1>Quince ideas más para <span>explorar tus servicios</span></h1>
        <p>Propuestas 11 a 25. Pasá de una presentación directa a experiencias interactivas con movimiento, profundidad y proyectos de Ideamos.</p>
        <a className={styles.backLink} href={asset("/laboratorio/")}>Ver el primer laboratorio</a>
        <nav id="variantes" className={base.variantIndex} aria-label="Índice de las quince propuestas">
          {variants.map(([name], index) => <a key={name} href={`#variante-${index + 11}`}><span>{index + 11}</span>{name}</a>)}
        </nav>
      </div>
    </header>
    <TypeMenu />
    <FileCabinet />
    <DeviceShowcase />
    <BusinessObjectives />
    <GoalFinder />
    <DiagonalEditorial />
    <KineticCuts />
    <ProjectDeck />
    <SpatialOrbit />
    <ServiceBook />
    <ResponsiveShowcase />
    <ServiceRoute />
    <WorkRibbon />
    <ScrollNarrative />
    <PanoramicStudio />
  </div>;
}
