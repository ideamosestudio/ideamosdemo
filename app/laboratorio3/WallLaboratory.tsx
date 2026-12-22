"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { WHATSAPP_URL } from "../../lib/whatsapp";
import base from "../laboratorio/laboratorio.module.css";
import styles from "./laboratorio3.module.css";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
const drift = (file: string) => `/media/casos-exito/drift/${file}.jpg`;

const projects = [
  "desk-001", "desk-003", "desk-002", "phone-002", "desk-005",
  "desk-007", "desk-006", "phone-005", "desk-014", "desk-009",
  "desk-013", "phone-001", "cylsa-mockup", "desk-012", "desk-010",
  "desk-004", "sphere-design",
].map(drift);

const services = [
  { title: "Diseño web", description: "Sitios profesionales que presentan tu empresa y facilitan las consultas.", path: "/diseno-web-autoadministrable/", projects: ["desk-002", "desk-014", "desk-001", "desk-003", "desk-004", "desk-006"].map(drift) },
  { title: "Tiendas online", description: "Diseño y desarrollo de ecommerce para llevar tu negocio más lejos.", path: "/tiendas-online/", projects: ["desk-012", "phone-005", "desk-007", "phone-002", "desk-013", "desk-010"].map(drift) },
  { title: "SEO y Google Ads", description: "Posicionamiento web para conectar con quienes buscan lo que ofrecés.", path: "/posicionamiento-web/", projects: ["/media/posicionamiento/busqueda-1.webp", "/portfolio/assets/cover-ideamos-google-ads-brief.webp", "/media/posicionamiento-tablet.webp", "/media/edicion/seo.webp", "/media/posicionamiento-phone.webp", "/media/posicionamiento/busqueda-1.webp"] },
  { title: "Marketing digital", description: "Estrategia, contenido y campañas con objetivos claros.", path: "/marketing-digital/", projects: ["/media/marketing/estrategia-800.webp", "/media/marketing-wilde-poster.webp", "/media/marketing/estudio.webp", "/media/marketing-modulo.webp", "/media/marketing/asesoria-800.webp", drift("desk-006")] },
] as const;

type Service = (typeof services)[number];

const variants = [
  ["Galería editorial", "La lectura lleva la primera mirada. El muro enmarcado aporta prueba visual sin competir con los servicios."],
  ["Estudio en movimiento", "Dos planos oscuros, una columna de decisión y un escaparate de proyectos a toda altura."],
  ["Muro envolvente", "Fusiona la sección con el portfolio. Una pausa de oscuridad protege el texto dentro de la galería."],
  ["Sala de exposición", "Fondo blanco, galería horizontal suspendida y cuatro accesos visibles en una retícula editorial."],
  ["Página y contraplano", "El contenido se superpone sobre el borde de un muro que continúa fuera del encuadre."],
  ["Escenario panorámico", "Una banda de proyectos conduce a los servicios, integrados como el cierre de la misma pieza."],
  ["Explorador por servicio", "La selección cambia las imágenes relevantes y permite profundizar en cada solución desde el mismo lugar."],
  ["Corte diagonal", "El límite oblicuo traduce la perspectiva del muro al diseño de toda la sección."],
  ["De la idea al proyecto", "Transición de blanco a negro mediante una galería que conecta dos momentos de lectura."],
  ["Cuatro universos", "Cada servicio ocupa su propio carril del muro. La navegación forma parte de la composición."],
  ["Ventanas cinéticas", "Mosaico asimétrico: una dosis pequeña del efecto en cada acceso, con el texto en superficie sólida."],
  ["Relato en desplazamiento", "La galería acompaña la lectura y cambia de tema al entrar en cada capítulo, con desplazamiento natural."],
  ["Galería en profundidad", "Dos capas del muro a distintas distancias y una navegación fija, con perspectiva reactiva al cursor."],
  ["Foco sobre el muro", "Al elegir un servicio se ilumina su mosaico. La estructura y los destinos comerciales permanecen visibles."],
  ["Apertura cinematográfica", "Una composición envolvente abre el campo visual y termina con una franja de navegación clara."],
] as const;

function Heading({ split = false }: { split?: boolean }) {
  return <header className={`${base.heading} ${split ? base.headingSplit : ""}`}>
    <p className={base.eyebrow}>SOLUCIONES DIGITALES</p>
    <h2>Diseño web y marketing digital para <span>tu empresa</span></h2>
    <p className={base.lead}>Desde Buenos Aires, acompañamos a empresas de Argentina con diseño, estrategia y tecnología. Encontrá la solución para el próximo paso de tu negocio.</p>
  </header>;
}

function Advice({ light = false, portfolio = false }: { light?: boolean; portfolio?: boolean }) {
  return <div className={`${base.advice} ${styles.actions}`}>
    <a className={`site-cta ${portfolio ? "" : "site-cta-outline"}${light && !portfolio ? " site-cta-outline-light" : ""}`} href={WHATSAPP_URL}>Quiero asesoramiento para mi proyecto</a>
    {portfolio && <a className={`site-cta site-cta-outline${light ? " site-cta-outline-light" : ""}`} href={asset("/portfolio/")}>Ver proyectos</a>}
  </div>;
}

function Copy({ service }: { service: Service }) {
  return <div className={base.serviceCopy}><h3>{service.title}</h3><p>{service.description}</p></div>;
}

function Services({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return <nav aria-label="Explorá nuestros servicios" className={`${styles.services} ${className}`}>
    {services.map(service => <a href={asset(service.path)} key={service.path} className={styles.serviceLink}>
      <Copy service={service} />
      {!compact && <span className={base.textLink}>Conocer servicio</span>}
    </a>)}
  </nav>;
}

function Sample({ number, children, className = "", light = false }: { number: number; children: ReactNode; className?: string; light?: boolean }) {
  const [name, explanation] = variants[number - 26];
  return <section id={`variante-${number}`} className={base.variant} data-variant={number} aria-labelledby={`nombre-${number}`}>
    <div className={base.variantBar}>
      <p id={`nombre-${number}`}><span>{number}</span>{name}</p>
      <p>{explanation}</p>
      <a href="#variantes" className={base.indexLink}>Ver índice</a>
    </div>
    <div className={`${base.sample} ${light ? base.light : ""} ${styles.sample} ${className}`}>{children}</div>
  </section>;
}

function pictureRatio(src: string) {
  if (src.includes("/drift/phone-")) return "582 / 1000";
  if (src.includes("cylsa-mockup") || src.includes("sphere-design")) return "1672 / 941";
  return "1324 / 1000";
}

// The same staggered, counter-moving masonry and original thumbnails as the Home.
// Three repeated groups keep each lane filled while it travels through its loop.
function Wall({ images = projects, lanes = 5, className = "", seed = 0 }: { images?: readonly string[]; lanes?: number; className?: string; seed?: number }) {
  return <div className={`${styles.wall} ${className}`} style={{ "--lanes": lanes } as CSSProperties} data-motion-target aria-hidden="true">
    <div className={styles.plane}>
      {Array.from({ length: lanes }, (_, lane) => {
        const pictures = Array.from({ length: Math.max(3, Math.ceil(images.length / lanes)) }, (_, index) => images[(seed + lane + index * lanes) % images.length]);
        return <div className={styles.lane} key={lane}>
          <div className={styles.track} style={{ "--duration": `${38 + lane * 7}s`, "--delay": `-${5 + lane * 8}s`, "--rest": `-${lane % 3 * 5}%` } as CSSProperties}>
            {[0, 1, 2].map(copy => <div className={styles.imageGroup} key={copy}>
              {pictures.map((src, index) => <img key={index} src={asset(src)} alt="" draggable={false} loading="lazy" decoding="async" style={{ aspectRatio: pictureRatio(src) }} />)}
            </div>)}
          </div>
        </div>;
      })}
    </div>
  </div>;
}

function EditorialGallery() {
  return <Sample number={26} light>
    <div className={`${base.container} ${styles.editorial}`}>
      <div><Heading split /><Services compact className={styles.list} /><Advice light /></div>
      <figure className={styles.editorialFigure}>
        <Wall lanes={3} className={styles.editorialWall} />
        <figcaption>Una selección de proyectos realizados por Ideamos</figcaption>
      </figure>
    </div>
  </Sample>;
}

function MotionStudio() {
  return <Sample number={27} className={styles.studio}>
    <Wall lanes={4} seed={6} className={styles.studioWall} />
    <div className={`${base.container} ${styles.studioContent}`}>
      <Heading split /><Services className={styles.studioList} compact /><Advice />
    </div>
  </Sample>;
}

function EnvelopingWall() {
  return <Sample number={28} className={styles.enveloping}>
    <Wall seed={2} className={styles.fullWall} />
    <div className={`${base.container} ${styles.envelopingContent}`}>
      <Heading /><Services className={styles.glassGrid} /><Advice portfolio />
    </div>
  </Sample>;
}

function ExhibitionRoom() {
  return <Sample number={29} light className={styles.exhibition}>
    <div className={base.container}><Heading /></div>
    <div className={styles.exhibitionFrame}><Wall lanes={6} seed={8} className={styles.exhibitionWall} /></div>
    <div className={base.container}><Services className={styles.grid} /><Advice light /></div>
  </Sample>;
}

function Counterplane() {
  return <Sample number={30} className={styles.counterplane} light>
    <Wall lanes={4} seed={4} className={styles.counterWall} />
    <div className={`${base.container} ${styles.counterContainer}`}>
      <div className={styles.counterPaper}><Heading split /><Services className={styles.counterList} compact /><Advice light /></div>
    </div>
  </Sample>;
}

function PanoramicStage() {
  return <Sample number={31} className={styles.panorama}>
    <div className={styles.panoScene}><Wall seed={12} className={styles.panoWall} /><div className={base.container}><Heading split /></div></div>
    <div className={`${base.container} ${styles.panoContent}`}><Services className={styles.panoGrid} /><Advice portfolio /></div>
  </Sample>;
}

function Explorer() {
  const [active, setActive] = useState(0);
  const service = services[active];
  return <Sample number={32} className={styles.explorer}>
    <div className={base.container}>
      <Heading />
      <div className={styles.explorerPanel}>
        <div className={styles.explorerScene}><Wall key={service.path} images={service.projects} lanes={3} className={styles.explorerWall} /></div>
        <div className={styles.explorerInfo}>
          <div className={styles.selectors} role="group" aria-label="Seleccioná una solución">
            {services.map((item, index) => <button key={item.path} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{item.title}</button>)}
          </div>
          <div className={styles.selectedService} key={service.path} aria-live="polite"><Copy service={service} /><a href={asset(service.path)} className="site-cta site-cta-outline">Conocer servicio</a></div>
        </div>
      </div>
      <Advice />
    </div>
  </Sample>;
}

function DiagonalCut() {
  return <Sample number={33} light className={styles.diagonal}>
    <div className={styles.diagonalScene}><Wall lanes={4} seed={10} className={styles.diagonalWall} /></div>
    <div className={`${base.container} ${styles.diagonalContent}`}>
      <Heading split /><Services compact className={styles.diagonalList} /><Advice light />
    </div>
  </Sample>;
}

function EditorialBridge() {
  return <Sample number={34} light className={styles.bridge}>
    <div className={base.container}><Heading /></div>
    <div className={styles.bridgeScene}><Wall seed={1} className={styles.bridgeWall} /></div>
    <div className={styles.bridgeBottom}><div className={base.container}><Services className={styles.grid} /><Advice portfolio /></div></div>
  </Sample>;
}

function FourUniverses() {
  return <Sample number={35} className={styles.universes}>
    <div className={base.container}><Heading /></div>
    <nav className={styles.universeGrid} aria-label="Nuestros cuatro servicios">
      {services.map((service, index) => <a key={service.path} href={asset(service.path)} className={styles.universeCard}>
        <Wall images={service.projects} lanes={2} seed={index} className={styles.universeWall} />
        <div className={styles.universeCopy}><Copy service={service} /><span className={base.textLink}>Conocer servicio</span></div>
      </a>)}
    </nav>
    <div className={base.container}><Advice /></div>
  </Sample>;
}

function KineticWindows() {
  return <Sample number={36} light className={styles.windows}>
    <div className={base.container}>
      <Heading />
      <nav className={styles.windowGrid} aria-label="Soluciones de Ideamos">
        {services.map((service, index) => <a className={styles.windowCard} href={asset(service.path)} key={service.path}>
          <Wall lanes={index === 0 || index === 3 ? 3 : 2} images={service.projects} seed={index} className={styles.windowWall} />
          <div className={styles.windowCopy}><Copy service={service} /><span className={base.textLink}>Conocer servicio</span></div>
        </a>)}
      </nav>
      <Advice light />
    </div>
  </Sample>;
}

function ScrollStory() {
  const [active, setActive] = useState(0);
  const chapters = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = chapters.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => {
      const current = entries.find(entry => entry.isIntersecting);
      if (current) setActive(Number((current.target as HTMLElement).dataset.chapter));
    }, { rootMargin: "-36% 0px -36% 0px", threshold: 0 });
    element.querySelectorAll("[data-chapter]").forEach(chapter => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);
  return <Sample number={37} className={styles.story}>
    <div className={base.container}><Heading /></div>
    <div className={`${base.container} ${styles.storyLayout}`}>
      <div className={styles.storyStage}><Wall key={active} lanes={3} images={services[active].projects} className={styles.storyWall} /><div className={styles.storyCaption}>{services[active].title}</div></div>
      <div ref={chapters} className={styles.chapters}>
        {services.map((service, index) => <article data-chapter={index} key={service.path} className={styles.chapter} data-current={active === index}>
          <span className={styles.serviceNumber}>0{index + 1}</span><Copy service={service} /><a className="site-cta site-cta-outline" href={asset(service.path)}>Conocer servicio</a>
          <Wall lanes={3} images={service.projects} className={styles.chapterMobileWall} />
        </article>)}
      </div>
    </div>
    <div className={base.container}><Advice /></div>
  </Sample>;
}

function DepthGallery() {
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--depth-x", `${(event.clientX / rect.width - rect.left / rect.width - .5) * 26}px`);
    event.currentTarget.style.setProperty("--depth-y", `${(event.clientY / rect.height - rect.top / rect.height - .5) * 18}px`);
  }
  function reset(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--depth-x");
    event.currentTarget.style.removeProperty("--depth-y");
  }
  return <Sample number={38} light className={styles.depth}>
    <div className={base.container}><Heading /></div>
    <div className={`${base.container} ${styles.depthStage}`} onPointerMove={move} onPointerLeave={reset}>
      <Wall lanes={5} className={styles.depthBack} />
      <Wall lanes={3} seed={7} className={styles.depthFront} />
      <div className={styles.depthInset}><Services compact className={styles.list} /></div>
    </div>
    <div className={base.container}><Advice light /></div>
  </Sample>;
}

function Spotlight() {
  const [active, setActive] = useState(0);
  return <Sample number={39} className={styles.spotlight}>
    <div className={base.container}><Heading /></div>
    <div className={`${base.container} ${styles.spotLayout}`}>
      <div className={styles.spotWallGrid}>
        {services.map((service, index) => <div key={service.path} className={styles.spotTile} data-active={active === index}>
          <Wall lanes={2} images={service.projects} seed={index} className={styles.spotWall} />
          <span>{service.title}</span>
        </div>)}
      </div>
      <nav className={styles.spotLinks} aria-label="Soluciones de Ideamos">
        {services.map((service, index) => <div key={service.path} data-active={active === index} className={styles.spotRow} onPointerEnter={() => setActive(index)}>
          <div className={styles.spotChoice}><div className={base.serviceCopy}>
            <h3><button type="button" aria-pressed={active === index} onClick={() => setActive(index)} onFocus={() => setActive(index)} aria-label={`Mostrar ${service.title}`}>{service.title}</button></h3>
            <p>{service.description}</p>
          </div></div>
          <a className={base.textLink} href={asset(service.path)} onFocus={() => setActive(index)}>Conocer servicio</a>
        </div>)}
      </nav>
    </div>
    <div className={base.container}><Advice /></div>
  </Sample>;
}

function CinematicOpening() {
  return <Sample number={40} className={styles.cinema}>
    <div className={styles.cinemaScene}>
      <Wall seed={3} lanes={6} className={styles.cinemaWall} />
      <div className={`${base.container} ${styles.cinemaTitle}`}><Heading /><Advice portfolio /></div>
    </div>
    <div className={styles.cinemaClosure}><div className={base.container}><Services className={styles.grid} /></div></div>
  </Sample>;
}

export default function WallLaboratory() {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const target = entry.target as HTMLElement;
        target.dataset.visible = String(entry.isIntersecting);
        if (entry.isIntersecting) target.dataset.entered = "true";
      });
    }, { threshold: .02 });
    const targets = "[data-variant], [data-motion-target]";
    element.querySelectorAll(targets).forEach(item => observer.observe(item));
    // Interactive scenes replace their walls. Register their new elements too.
    const changes = new MutationObserver(records => {
      for (const record of records) {
        record.removedNodes.forEach(node => {
          if (node instanceof Element) {
            if (node.matches(targets)) observer.unobserve(node);
            node.querySelectorAll(targets).forEach(item => observer.unobserve(item));
          }
        });
        record.addedNodes.forEach(node => {
          if (node instanceof Element) {
            if (node.matches(targets)) observer.observe(node);
            node.querySelectorAll(targets).forEach(item => observer.observe(item));
          }
        });
      }
    });
    changes.observe(element, { childList: true, subtree: true });
    return () => { changes.disconnect(); observer.disconnect(); };
  }, []);

  return <div ref={root} className={`${base.laboratory} ${styles.laboratory}`} data-paused={paused}>
    <header className={base.labIntro}>
      <div className={base.container}>
        <p className={base.eyebrow}>IDEAMOS · LABORATORIO 3</p>
        <h1>Servicios en <span>movimiento</span></h1>
        <p>Quince propuestas, de la 26 a la 40, que integran el muro de proyectos en la sección de soluciones digitales.</p>
        <div className={styles.labTools}><a href={asset("/laboratorio/")}>Laboratorio 1</a><a href={asset("/laboratorio2/")}>Laboratorio 2</a><button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)} data-pause>{paused ? "Reanudar movimiento" : "Pausar movimiento"}</button></div>
        <nav id="variantes" className={base.variantIndex} aria-label="Índice de propuestas">
          {variants.map(([name], index) => <a key={name} href={`#variante-${index + 26}`}><span>{index + 26}</span>{name}</a>)}
        </nav>
      </div>
    </header>
    <EditorialGallery />
    <MotionStudio />
    <EnvelopingWall />
    <ExhibitionRoom />
    <Counterplane />
    <PanoramicStage />
    <Explorer />
    <DiagonalCut />
    <EditorialBridge />
    <FourUniverses />
    <KineticWindows />
    <ScrollStory />
    <DepthGallery />
    <Spotlight />
    <CinematicOpening />
  </div>;
}
