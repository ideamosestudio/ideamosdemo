"use client";

import { useEffect, useRef, useState } from "react";
import HomeHero from "../../components/HomeHero";
import { useLogo } from "../../components/SeasonalLogo";
import styles from "./laboratorio9.module.css";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const options = [
  { key: "black-glass", name: "Cristal negro", detail: "PillNav: cápsula central translúcida que se vuelve opaca al bajar." },
  { key: "linear-frame", name: "Marco preciso", detail: "Una barra grafito de borde fino se compacta al hacer scroll." },
  { key: "raycast-rail", name: "Rail de grafito", detail: "Una sola superficie oscura integra un indicador luminoso naranja." },
  { key: "white-center", name: "Centro porcelana", detail: "El menú claro se transforma en una cápsula negra al bajar." },
  { key: "floating-tabs", name: "Pestañas flotantes", detail: "El fondo del enlace activo se desplaza entre las pestañas." },
  { key: "warm-rim", name: "Marco naranja", detail: "Un reflejo cálido recorre el borde de la barra compacta." },
  { key: "two-layer", name: "Doble altura", detail: "Una base ancha oscura y un segundo nivel para los enlaces se unen." },
  { key: "quiet-header", name: "Minimal flotante", detail: "La barra casi invisible adquiere una cápsula definida en el primer scroll." },
  { key: "dock-tabs", name: "Dock de navegación", detail: "Enlaces con cápsulas individuales y una selección que se amplifica al pasar." },
  { key: "silver-line", name: "Borde plateado", detail: "Metal cepillado sutil sobre negro con un acento blanco en la selección." },
  { key: "left-rail", name: "Navegación lateral", detail: "El logo y las opciones se agrupan hacia la izquierda y se recentran al bajar." },
  { key: "separate-cta", name: "Acción separada", detail: "La marca y las opciones forman una píldora; la asesoría se independiza." },
  { key: "orange-slider", name: "Selector naranja", detail: "Un indicador de marca deslizante resalta el enlace activo." },
  { key: "card-menu", name: "Card Nav", detail: "Al bajar, los enlaces se recogen en un menú desplegable con tarjetas." },
  { key: "reading-line", name: "Progreso de lectura", detail: "La cápsula permanece en su posición y muestra el avance del scroll." },
  { key: "inner-pill", name: "Cápsula dentro de cápsula", detail: "Una base sólida sostiene un menú interno y una acción blanca integrada." },
  { key: "offset-rail", name: "Rail desplazado", detail: "El menú se sitúa a la derecha y se centra con una transición suave." },
  { key: "outline-islands", name: "Islas delineadas", detail: "Tres contornos independientes se funden en una barra oscura." },
  { key: "contrast-pill", name: "Contraste por sección", detail: "El menú central cambia de tinta según el fondo visible." },
  { key: "bubble-menu", name: "Bubble Menu", detail: "Una cápsula de menú reúne los accesos con una apertura escalonada." },
] as const;

const content = [
  { label: "Diseño Web", short: "Diseño web", title: "Webs de alto impacto", text: "Diseño y contenido para convertir visitas en consultas.", tone: "light", image: "/media/test2027/cylsa-mockup-720-poster.webp" },
  { label: "Tiendas Online", short: "Tiendas", title: "Automatizá tus ventas", text: "Tiendas online pensadas para hacer crecer tu negocio.", tone: "dark", image: "/media/shop-screen-1.webp" },
  { label: "Marketing Digital", short: "Marketing", title: "Estrategia digital", text: "Contenido y campañas con objetivos claros.", tone: "light", image: "/media/marketing-img-001.webp" },
  { label: "Aparecé primero en Google", short: "Google", title: "Aparecé en Google", text: "Conectá con quienes ya buscan lo que ofrecés.", tone: "dark", image: "/media/posicionamiento-maps.webp" },
  { label: "Portfolio", short: "Portfolio", title: "Proyectos que hablan", text: "Experiencias digitales para empresas de distintos rubros.", tone: "light", image: "/media/hero-concept-architecture.webp" },
] as const;

const number = (index: number) => String(index + 1).padStart(2, "0");
const modes = [
  { value: "top", label: "Portada" },
  { value: "scroll", label: "Primer scroll" },
  { value: "light", label: "Claro" },
  { value: "dark", label: "Oscuro" },
] as const;
type Mode = typeof modes[number]["value"];
type Command = { mode: Mode };

function Logo({ src, className }: { src: string; className?: string }) {
  return <img className={`${styles.logo} ${className ?? ""}`} src={src} width="870" height="213" alt="Ideamos" loading="lazy" decoding="async" />;
}

function PreviewCover() {
  return <div className={`home-page ${styles.originalHero}`} data-demo-section data-active-link={0} data-tone="dark">
    <HomeHero preview />
  </div>;
}

function Preview({ option, index, command, logo }: { option: typeof options[number]; index: number; command: Command | null; logo: string }) {
  const viewport = useRef<HTMLDivElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ scrolled: false, active: 0, tone: "dark" });
  const [hover, setHover] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [interactive, setInteractive] = useState(false);

  function updateScroll() {
    const view = viewport.current;
    if (!view) return;
    const top = view.scrollTop;
    const sections = Array.from(view.querySelectorAll<HTMLElement>("[data-demo-section]"));
    const current = sections.findLast(section => section.offsetTop <= top + 80) ?? sections[0];
    const next = { scrolled: top > 0, active: Number(current.dataset.activeLink), tone: current.dataset.tone ?? "dark" };
    setPosition(previous => previous.scrolled === next.scrolled && previous.active === next.active && previous.tone === next.tone ? previous : next);
    if (progress.current) progress.current.style.transform = `scaleX(${top / Math.max(1, view.scrollHeight - view.clientHeight)})`;
    if (top === 0 && (option.key === "card-menu" || option.key === "bubble-menu") && view.clientWidth > 900) setMenuOpen(false);
  }

  function moveTo(target: Mode | number, animate = true) {
    const view = viewport.current;
    if (!view) return;
    const section = typeof target === "number" ? target : target === "light" ? 1 : target === "dark" ? 2 : 0;
    const top = target === "scroll" ? 12 : view.querySelectorAll<HTMLElement>("[data-demo-section]")[section]?.offsetTop ?? 0;
    const smooth = animate && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    view.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
    setMenuOpen(false);
  }

  function toggleInteractive() {
    if (!interactive) viewport.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    setInteractive(value => !value);
  }

  useEffect(() => {
    if (command) moveTo(command.mode, false);
  }, [command]);

  useEffect(() => {
    const navLinks = links.current;
    const marker = indicator.current;
    if (!navLinks || !marker) return;
    const measure = () => {
      const item = navLinks.querySelectorAll<HTMLButtonElement>("button")[hover ?? Math.min(position.active, content.length - 1)];
      if (!item) return;
      marker.style.transform = `translateX(${item.offsetLeft}px) scaleX(${item.offsetWidth / 100})`;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(navLinks);
    return () => observer.disconnect();
  }, [hover, position.active]);

  const activeMode = !position.scrolled ? "top" : position.tone === "light" ? "light" : position.active === 0 ? "scroll" : "dark";

  return <article className={styles.sample} id={`opcion-${index + 1}`} data-pill-option={option.key}>
    <header className={styles.sampleHeader}>
      <span className={styles.sampleNumber}>{number(index)}</span>
      <div><h2>{option.name}</h2><p>{option.detail}</p></div>
      <div className={styles.previewControls} aria-label={`Estados de ${option.name}`}>
        {modes.map(mode => <button type="button" key={mode.value} aria-pressed={activeMode === mode.value} onClick={() => moveTo(mode.value)}>{mode.label}</button>)}
        <button type="button" aria-pressed={interactive} onClick={toggleInteractive}>{interactive ? "Salir de prueba" : "Probar scroll"}</button>
      </div>
    </header>
    <div className={styles.preview} data-variant={option.key} data-scrolled={position.scrolled} data-tone={position.tone} data-interactive={interactive}>
      <div className={styles.viewport} ref={viewport} onScroll={updateScroll} tabIndex={0} aria-label={`Vista previa con scroll de ${option.name}`} onKeyDown={event => {
        if (event.key === "Escape") { if (menuOpen) { setMenuOpen(false); menuButton.current?.focus(); } else setInteractive(false); }
      }}>
        <div className={styles.navFrame}>
          <nav className={styles.bar} aria-label={`Navegación de prueba: ${option.name}`}>
            <button type="button" className={styles.brandButton} onClick={() => moveTo("top")} aria-label="Volver a portada"><Logo src={logo} /></button>
            <div ref={links} className={styles.links} onPointerLeave={() => setHover(null)}>
              <span className={styles.indicator} ref={indicator} aria-hidden="true" />
              {content.map((item, itemIndex) => <button key={item.label} type="button" aria-label={item.label} aria-current={position.active === itemIndex ? "location" : undefined} onPointerEnter={event => { if (event.pointerType === "mouse") setHover(itemIndex); }} onFocus={() => setHover(itemIndex)} onBlur={() => setHover(null)} onClick={() => moveTo(itemIndex + 1)}><span className={styles.fullLabel}>{item.label}</span><span className={styles.shortLabel}>{item.short}</span></button>)}
            </div>
            <button ref={menuButton} type="button" className={styles.menuToggle} onClick={() => setMenuOpen(value => !value)} aria-expanded={menuOpen} aria-controls={`menu-demo-${index}`}><i aria-hidden="true" /> Menú</button>
            <button type="button" className={styles.contactButton} onClick={() => moveTo(content.length + 1)} aria-label="Quiero que me asesoren"><span className={styles.fullLabel}>Quiero que me asesoren</span><span className={styles.shortLabel}>Asesoría</span> <span className={styles.arrow} aria-hidden="true" /></button>
            <span className={styles.progressTrack} aria-hidden="true"><span ref={progress} /></span>
            <div id={`menu-demo-${index}`} className={styles.menuPanel} hidden={!menuOpen}>
              {content.map((item, itemIndex) => <button key={item.label} type="button" onClick={() => { moveTo(itemIndex + 1); menuButton.current?.focus({ preventScroll: true }); }}>{item.label}<span className={styles.arrow} aria-hidden="true" /></button>)}
            </div>
          </nav>
        </div>
        <PreviewCover />
        {content.map((item, itemIndex) => <section key={item.label} className={styles.demoSection} data-demo-section data-active-link={itemIndex} data-tone={item.tone} onPointerDown={() => { if (menuOpen) setMenuOpen(false); }}>
          <div className={styles.demoCopy}><p className={styles.demoEyebrow}>{item.label.toUpperCase()}</p><h3>{item.title}</h3><p>{item.text}</p></div>
          <img className={styles.demoImage} src={asset(item.image)} alt="" loading="lazy" decoding="async" />
        </section>)}
        <section className={styles.demoSection} data-demo-section data-active-link={4} data-tone="dark">
          <div className={styles.demoCopy}><h3>Charlemos de tu proyecto</h3><p>Encontrá la solución para el próximo paso de tu negocio.</p><a className={styles.heroButton} href={asset("/test2027/")}>Ver Test 2027 <span className={styles.arrow} aria-hidden="true" /></a></div>
        </section>
      </div>
      {interactive && <button type="button" className={styles.exitPreview} onClick={() => setInteractive(false)}>Salir de prueba</button>}
    </div>
  </article>;
}

export default function NavigationLaboratory() {
  const [command, setCommand] = useState<Command | null>(null);
  const logo = useLogo();
  return <>
    <header className={styles.masthead}><a className={styles.mastheadBrand} href={asset("/test2027/")} aria-label="Ideamos"><Logo src={logo} /></a><a href={asset("/laboratorio8/")}>Laboratorio 8</a><a href={asset("/test2027/")}>Test 2027 <span className={styles.arrow} aria-hidden="true" /></a></header>
    <div className={styles.lab}>
      <div className={styles.labIntro}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>Laboratorio 9 · Test 2027</p>
        <h1>Navegación flotante</h1>
        <p>20 navegaciones sobre la portada original de Ideamos. Alterná entre portada, primer scroll, fondo claro y fondo oscuro, o activá «Probar scroll».</p>
      </header>
      <div className={styles.compare}>
        <div><b>Comparar todas</b><span>Elegí el estado de las 20 barras a la vez.</span></div>
        <div className={styles.compareButtons}>{modes.map(mode => <button type="button" key={mode.value} onClick={() => setCommand({ mode: mode.value })}>{mode.label}</button>)}</div>
      </div>
      <nav className={styles.index} aria-label="Ir a una propuesta">{options.map((option, index) => <a key={option.key} href={`#opcion-${index + 1}`} aria-label={`Opción ${number(index)}: ${option.name}`}>{number(index)}</a>)}</nav>
      </div>
      <div className={styles.grid}>{options.map((option, index) => <Preview key={option.key} option={option} index={index} command={command} logo={logo} />)}</div>
      <nav className={styles.end} aria-label="Laboratorio"><a href="#inicio">Volver arriba</a><a href={asset("/test2027/")}>Volver a Test 2027</a></nav>
    </div>
  </>;
}
