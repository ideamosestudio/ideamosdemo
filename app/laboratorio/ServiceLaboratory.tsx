"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { WHATSAPP_URL } from "../../lib/whatsapp";
import styles from "./laboratorio.module.css";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const services = [
  {
    title: "Diseño web",
    description: "Sitios profesionales que presentan tu empresa y facilitan las consultas.",
    path: "/diseno-web-autoadministrable/",
    icon: "code",
    image: "/portfolio/assets/cover-almat.webp",
    visual: "/media/xtreme-service.webp",
  },
  {
    title: "Tiendas online",
    description: "Diseño y desarrollo de ecommerce para llevar tu negocio más lejos.",
    path: "/tiendas-online/",
    icon: "shop",
    image: "/portfolio/assets/cover-frosz-complete.webp",
    visual: "/portfolio/assets/cover-gravedad-store.webp",
  },
  {
    title: "SEO y Google Ads",
    description: "Posicionamiento web para conectar con quienes buscan lo que ofrecés.",
    path: "/posicionamiento-web/",
    icon: "search",
    image: "/media/posicionamiento/social.webp",
    visual: "/media/posicionamiento-tablet.webp",
  },
  {
    title: "Marketing digital",
    description: "Estrategia, contenido y campañas con objetivos claros.",
    path: "/marketing-digital/",
    icon: "megaphone",
    image: "/media/marketing/estrategia-800.webp",
    visual: "/media/marketing/estudio.webp",
  },
] as const;

type Service = (typeof services)[number];

const variants = [
  ["Índice editorial", "Cuatro accesos claros en una composición compacta"],
  ["Galería de proyectos", "La imagen introduce cada servicio"],
  ["Bento editorial", "Jerarquía visual asimétrica y focos de luz"],
  ["Explorador interactivo", "Cada solución abre su propio escenario"],
  ["Acordeón visual", "Cuatro portadas que se expanden al explorarlas"],
  ["Mesa de trabajo", "Pantallas en distintos planos con estética de estudio"],
  ["Sistema conectado", "Los cuatro servicios alrededor de tu negocio"],
  ["Capítulos editoriales", "Contenido e imágenes aparecen a medida que avanzás"],
  ["Galería horizontal", "Una secuencia de pantallas para explorar a tu ritmo"],
  ["Escena inmersiva", "Una portada dinámica que responde a cada servicio"],
] as const;

function Heading({ split = false }: { split?: boolean }) {
  return <header className={`${styles.heading} ${split ? styles.headingSplit : ""}`}>
    <p className={styles.eyebrow}>SOLUCIONES DIGITALES</p>
    <h2>Diseño web y marketing digital para <span>tu empresa</span></h2>
    <p className={styles.lead}>Desde Buenos Aires, acompañamos a empresas de Argentina con diseño, estrategia y tecnología. Encontrá la solución para el próximo paso de tu negocio.</p>
  </header>;
}

function Advice({ light = false }: { light?: boolean }) {
  return <div className={styles.advice}>
    <a className={`site-cta site-cta-outline${light ? " site-cta-outline-light" : ""}`} href={WHATSAPP_URL}>Quiero asesoramiento para mi proyecto</a>
  </div>;
}

function ServiceIcon({ service }: { service: Service }) {
  return <img className={styles.icon} src={asset(`/media/ideamos-icons/${service.icon}.webp`)} width="80" height="80" alt="" loading="lazy" decoding="async" />;
}

function ServiceImage({ service, visual = false, className = "" }: { service: Service; visual?: boolean; className?: string }) {
  return <img className={className} src={asset(visual ? service.visual : service.image)} alt="" loading="lazy" decoding="async" />;
}

function ServiceText({ service }: { service: Service }) {
  return <div className={styles.serviceCopy}>
    <h3>{service.title}</h3>
    <p>{service.description}</p>
  </div>;
}

function Variant({ index, children, className = "", light = false }: { index: number; children: ReactNode; className?: string; light?: boolean }) {
  return <section id={`variante-${index + 1}`} className={styles.variant} data-variant={index + 1} aria-labelledby={`nombre-${index + 1}`}>
    <div className={styles.variantBar}>
      <p id={`nombre-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span>{variants[index][0]}</p>
      <p>{variants[index][1]}</p>
      <a href="#variantes" className={styles.indexLink}>Ver índice</a>
    </div>
    <div className={`${styles.sample} ${light ? styles.light : ""} ${className}`}>
      {children}
    </div>
  </section>;
}

function EditorialIndex() {
  return <Variant index={0} light className={styles.editorialSample}>
    <div className={styles.container}>
      <Heading />
      <nav className={styles.indexGrid} aria-label="Servicios de Ideamos">
        {services.map(service => <a key={service.path} className={styles.indexCard} href={asset(service.path)} data-reveal-item>
          <ServiceIcon service={service} />
          <ServiceText service={service} />
          <span className={styles.textLink}>Conocer servicio</span>
        </a>)}
      </nav>
      <Advice light />
    </div>
  </Variant>;
}

function ProjectGallery() {
  return <Variant index={1} className={styles.gallerySample}>
    <div className={styles.container}>
      <Heading />
      <nav className={styles.projectGrid} aria-label="Explorar proyectos por servicio">
        {services.map(service => <a key={service.path} className={styles.projectCard} href={asset(service.path)} data-reveal-item>
          <div className={styles.projectMedia}><ServiceImage service={service} /></div>
          <div className={styles.projectContent}>
            <ServiceText service={service} />
            <span className={styles.textLink}>Conocer servicio</span>
          </div>
        </a>)}
      </nav>
      <Advice />
    </div>
  </Variant>;
}

function setSpotlight(event: PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
  card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
}

function Bento() {
  return <Variant index={2} className={styles.bentoSample}>
    <div className={styles.container}>
      <Heading />
      <nav className={styles.bentoGrid} aria-label="Soluciones digitales">
        {services.map((service, index) => <a key={service.path} className={styles.bentoCard} data-service={index} data-reveal-item href={asset(service.path)} onPointerMove={setSpotlight}>
          <ServiceImage service={service} visual={index === 2} />
          <div className={styles.bentoText}><ServiceText service={service} /><span className={styles.textLink}>Conocer servicio</span></div>
        </a>)}
      </nav>
      <Advice />
    </div>
  </Variant>;
}

function Explorer() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = services[active];

  function selectWithKeyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % services.length,
      ArrowDown: (index + 1) % services.length,
      ArrowLeft: (index + services.length - 1) % services.length,
      ArrowUp: (index + services.length - 1) % services.length,
      Home: 0,
      End: services.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return <Variant index={3} light className={styles.explorerSample}>
    <div className={styles.container}>
      <Heading />
      <div className={styles.explorer}>
        <div className={styles.tabs} role="tablist" aria-label="Elegí una solución digital">
          {services.map((service, index) => <button type="button" key={service.path} role="tab" id={`explorador-tab-${index}`} aria-selected={active === index} aria-controls="explorador-panel" tabIndex={active === index ? 0 : -1} ref={element => { tabRefs.current[index] = element; }} onClick={() => setActive(index)} onKeyDown={event => selectWithKeyboard(event, index)}>
            <ServiceIcon service={service} /><span>{service.title}</span><i aria-hidden="true" />
          </button>)}
        </div>
        <div className={styles.explorerPanel} id="explorador-panel" role="tabpanel" aria-labelledby={`explorador-tab-${active}`}>
          <div className={styles.explorerScene} key={current.path}>
            <ServiceImage service={current} visual={active === 0 || active === 2} />
            <div className={styles.explorerCopy}>
              <ServiceText service={current} />
              <a href={asset(current.path)} className="site-cta site-cta-outline">Conocer servicio</a>
            </div>
          </div>
        </div>
      </div>
      <Advice light />
    </div>
  </Variant>;
}

function VisualAccordion() {
  return <Variant index={4} className={styles.accordionSample}>
    <div className={styles.container}>
      <Heading />
      <nav className={styles.accordion} aria-label="Galería de servicios">
        {services.map((service, index) => <a key={service.path} href={asset(service.path)} className={styles.accordionCard} data-default={index === 0 ? "true" : undefined} data-reveal-item>
          <ServiceImage service={service} />
          <div className={styles.accordionIcon}><ServiceIcon service={service} /></div>
          <div className={styles.accordionCaption}><ServiceText service={service} /><span className={styles.textLink}>Conocer servicio</span></div>
        </a>)}
      </nav>
      <Advice />
    </div>
  </Variant>;
}

function Workbench() {
  return <Variant index={5} className={styles.workbenchSample}>
    <div className={`${styles.container} ${styles.workbenchLayout}`}>
      <div className={styles.workbenchIntro}><Heading split /><Advice /></div>
      <nav className={styles.workbench} aria-label="Servicios en el estudio">
        {services.map((service, index) => <a className={styles.workbenchCard} key={service.path} href={asset(service.path)} data-service={index} data-reveal-item>
          <div className={styles.workbenchScreen}><ServiceImage service={service} visual /></div>
          <div className={styles.workbenchCopy}><ServiceText service={service} /></div>
        </a>)}
      </nav>
    </div>
  </Variant>;
}

function ConnectedSystem() {
  return <Variant index={6} light className={styles.systemSample}>
    <div className={styles.container}>
      <Heading />
      <nav className={styles.systemMap} aria-label="Servicios conectados con tu negocio" data-system-reveal>
        <div className={styles.systemHub} aria-hidden="true">
          <div className={styles.hubRing}><img src={asset("/logos/ideamos-light.webp")} width="174" height="43" alt="" /></div>
          <span>Tu negocio</span>
        </div>
        <div className={styles.systemLines} aria-hidden="true"><i /><i /><i /><i /></div>
        {services.map((service, index) => <a key={service.path} href={asset(service.path)} data-service={index} className={styles.systemNode} data-reveal-item>
          <ServiceIcon service={service} /><ServiceText service={service} />
          <span className={styles.textLink}>Conocer servicio</span>
        </a>)}
      </nav>
      <Advice light />
    </div>
  </Variant>;
}

function Chapters() {
  return <Variant index={7} light className={styles.chaptersSample}>
    <div className={`${styles.container} ${styles.chapterLayout}`}>
      <div className={styles.chapterIntro}><Heading split /><Advice light /></div>
      <nav className={styles.chapterList} aria-label="Capítulos de soluciones digitales">
        {services.map((service, index) => <a className={styles.chapter} href={asset(service.path)} key={service.path} data-chapter-reveal>
          <div className={styles.chapterImage}><ServiceImage service={service} visual={index === 2} /></div>
          <div className={styles.chapterText}><ServiceText service={service} /><span className={styles.textLink}>Conocer servicio</span></div>
        </a>)}
      </nav>
    </div>
  </Variant>;
}

function HorizontalGallery() {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  function updateEdges() {
    const element = track.current;
    if (!element) return;
    const next = { start: element.scrollLeft <= 2, end: element.scrollLeft >= element.scrollWidth - element.clientWidth - 2 };
    setEdges(previous => previous.start === next.start && previous.end === next.end ? previous : next);
  }

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(element);
    updateEdges();
    return () => observer.disconnect();
  }, []);

  function move(direction: number) {
    const element = track.current;
    if (!element) return;
    const card = element.firstElementChild?.getBoundingClientRect().width ?? element.clientWidth;
    element.scrollBy({ left: direction * (card + 20), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <Variant index={8} className={styles.horizontalSample}>
    <div className={styles.container}>
      <Heading />
      <div className={styles.galleryControls}>
        <p>Explorá las cuatro soluciones</p>
        <div><button type="button" aria-controls="galeria-servicios" onClick={() => move(-1)} disabled={edges.start}>Anterior</button><button type="button" aria-controls="galeria-servicios" onClick={() => move(1)} disabled={edges.end}>Siguiente</button></div>
      </div>
      <div className={styles.horizontalTrack} id="galeria-servicios" ref={track} onScroll={updateEdges} tabIndex={0} aria-label="Galería desplazable de servicios">
        {services.map(service => <a className={styles.horizontalCard} key={service.path} href={asset(service.path)}>
          <div className={styles.horizontalImage}><ServiceImage service={service} /></div>
          <div className={styles.horizontalText}><ServiceText service={service} /><span className={styles.textLink}>Conocer servicio</span></div>
        </a>)}
      </div>
      <Advice />
    </div>
  </Variant>;
}

function ImmersiveScene() {
  const [active, setActive] = useState(0);
  return <Variant index={9} className={styles.immersiveSample}>
    <div className={styles.immersiveStage}>
      <div className={styles.sceneVisual} aria-hidden="true" data-scene-reveal>
        {services.map((service, index) => <ServiceImage key={service.path} service={service} visual className={active === index ? styles.sceneActive : ""} />)}
      </div>
      <div className={`${styles.container} ${styles.sceneLayout}`}>
        <Heading split />
        <div className={styles.sceneLabel} aria-hidden="true"><span />{services[active].title}</div>
      </div>
    </div>
    <div className={`${styles.container} ${styles.sceneServices}`}>
      <nav className={styles.sceneGrid} aria-label="Explorar soluciones en escena" onMouseLeave={() => setActive(0)}>
        {services.map((service, index) => <a className={styles.sceneCard} key={service.path} href={asset(service.path)} data-active={index === active} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}>
          <ServiceIcon service={service} /><ServiceText service={service} />
        </a>)}
      </nav>
      <Advice />
    </div>
  </Variant>;
}

export default function ServiceLaboratory() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.entered = "true";
        observer.unobserve(entry.target);
      });
    }, { threshold: .16 });
    element.querySelectorAll("[data-variant], [data-chapter-reveal], [data-system-reveal], [data-scene-reveal]").forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return <div ref={root} className={styles.laboratory}>
    <header className={styles.labIntro}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>IDEAMOS · LABORATORIO</p>
        <h1>Diez formas de presentar <span>tus soluciones</span></h1>
        <p>Explorá las variantes para la sección de servicios. Probá los efectos y elegí la que mejor representa a Ideamos.</p>
        <nav id="variantes" className={styles.variantIndex} aria-label="Índice de las diez propuestas">
          {variants.map(([name], index) => <a key={name} href={`#variante-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span>{name}</a>)}
        </nav>
      </div>
    </header>
    <EditorialIndex />
    <ProjectGallery />
    <Bento />
    <Explorer />
    <VisualAccordion />
    <Workbench />
    <ConnectedSystem />
    <Chapters />
    <HorizontalGallery />
    <ImmersiveScene />
  </div>;
}
