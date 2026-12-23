"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import ManagedBackgroundVideo from "../components/ManagedBackgroundVideo";
import { HeroChrome, HeroLogoTrack } from "../../components/SharedHomeSections";
import { observeVisibleActivity } from "../../lib/visible-activity";
import styles from "./laboratorio9.module.css";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const options = [
  { key: "glass", name: "Cristal central", detail: "El menú flotante incorpora dos cápsulas opacas al empezar a bajar." },
  { key: "unified", name: "Cápsula integral", detail: "Una barra de vidrio se recoge y adopta un fondo negro sólido." },
  { key: "merge", name: "Tres islas", detail: "Logo, enlaces y acción se unen en una sola superficie." },
  { key: "editorial", name: "Blanco editorial", detail: "El cristal oscuro se convierte en una cápsula marfil de tinta negra." },
  { key: "graphite", name: "Grafito satinado", detail: "Una carcasa compacta con un reflejo metálico y relieve sutil." },
  { key: "orange-edge", name: "Marco de luz", detail: "El borde gris adquiere un contorno naranja y la barra gana cuerpo." },
  { key: "slim", name: "Centro fino", detail: "El menú central reduce su altura visual mientras conserva sus enlaces." },
  { key: "dock", name: "Cápsula recogida", detail: "Los extremos se acercan al centro sobre una base flotante más estrecha." },
  { key: "two-piece", name: "Dos módulos", detail: "La marca queda independiente y el botón se despega del menú al bajar." },
  { key: "underline", name: "Línea deslizante", detail: "Un indicador naranja sigue la sección visible y el cursor." },
  { key: "pearl-islands", name: "Islas perla", detail: "Las tres superficies se vuelven claras, separadas y contrastadas." },
  { key: "symbol", name: "Iso compacto", detail: "El logotipo completo se recoge en el símbolo naranja de Ideamos." },
  { key: "reverse", name: "Centro inverso", detail: "El menú blanco flotante cambia a grafito con el primer movimiento." },
  { key: "adaptive", name: "Contraste adaptativo", detail: "La cápsula cambia entre tinta clara y oscura según la sección visible." },
  { key: "frost", name: "Vidrio perla", detail: "La superficie translúcida clara se consolida sobre cualquier contenido." },
  { key: "progress", name: "Lectura en progreso", detail: "Un trazo naranja indica el avance mientras el menú permanece accesible." },
  { key: "copper", name: "Cobre oscuro", detail: "La barra adquiere un acabado bronce grafito y un borde cálido." },
  { key: "asymmetric", name: "Navegación asimétrica", detail: "Los enlaces se reúnen hacia la acción y se recentran al bajar." },
  { key: "concentrated", name: "Menú concentrado", detail: "La navegación completa se recoge en un menú desplegable compacto." },
  { key: "action", name: "Acción independiente", detail: "El botón de asesoría se separa y mantiene su identidad naranja." },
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

function Logo({ className }: { className?: string }) {
  return <span className={`${styles.logo} ${className ?? ""}`} aria-hidden="true">
    <img src={asset("/media/laboratorio4/ideamos-symbol.webp")} width="425" height="600" alt="" />
    <span className={styles.wordmark} style={{ maskImage: `url(${asset("/logos/ideamos-wordmark-fill.svg")})` }} />
  </span>;
}

function PreviewCover({ onContact }: { onContact: () => void }) {
  const cover = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!cover.current) return;
    const element = cover.current;
    return observeVisibleActivity(element, active => { element.dataset.coverActive = String(active); });
  }, []);

  return <section ref={cover} className={`${styles.demoSection} ${styles.demoHero}`} data-demo-section data-active-link={0} data-tone="dark" data-cover-active="false" style={{ "--hero-image": `url(${asset("/media/hero-poster.webp")})` } as CSSProperties}>
    <ManagedBackgroundVideo className={styles.coverVideo} src={asset("/media/hero.mp4")} poster={asset("/media/hero-poster.webp")} />
    <div className={styles.coverOverlay} aria-hidden="true" />
    <HeroChrome />
    <div className={styles.coverCenter}>
      <p className={styles.coverEyebrow}><i aria-hidden="true" /> <span className={styles.desktopCopy}>DISEÑO WEB Y MARKETING DIGITAL</span><span className={styles.mobileCopy}>DISEÑO WEB Y MKT DIGITAL</span></p>
      <h3 className={styles.coverTitle}>
        <span className={styles.desktopCopy}>Experiencias digitales{" "}<br />que atraen clientes y ventas</span>
        <span className={styles.mobileCopy}>Diseño web y{" "}<br />tiendas online{" "}<br />para <em>hacer crecer{" "}<br />tu negocio</em></span>
      </h3>
      <p className={styles.coverCopy}><span className={styles.desktopCopy}><b>Sitios web, tiendas online y marketing digital</b> para que tu empresa venda más y más fácil.</span><span className={styles.mobileCopy}>Combinamos diseño y estrategia para convertir visitas en consultas y ventas.</span></p>
      <div className={styles.coverActions}>
        <button className={styles.coverPrimary} type="button" onClick={onContact}><span className={styles.desktopCopy}>Quiero una asesoría sin cargo</span><span className={styles.mobileCopy}>Quiero una asesoría</span></button>
        <button className={styles.coverSecondary} type="button" onClick={onContact}>Quiero contactar un experto</button>
      </div>
      <p className={styles.coverAssurance}>Sin cargo</p>
      <div className={styles.coverClients}><HeroLogoTrack /></div>
      <div className={styles.coverMobileWork} aria-hidden="true">
        <img src={asset("/media/hero-concept-architecture.webp")} alt="" width="1000" height="667" loading="lazy" decoding="async" />
        <img src={asset("/media/hero-concept-fashion.webp")} alt="" width="420" height="887" loading="lazy" decoding="async" />
      </div>
    </div>
  </section>;
}

function Preview({ option, index, command }: { option: typeof options[number]; index: number; command: Command | null }) {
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
    if (top === 0 && option.key === "concentrated" && view.clientWidth > 900) setMenuOpen(false);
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
            <button type="button" className={styles.brandButton} onClick={() => moveTo("top")} aria-label="Volver a portada"><Logo /></button>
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
        <PreviewCover onContact={() => moveTo(content.length + 1)} />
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
  return <>
    <header className={styles.masthead}><a className={styles.mastheadBrand} href={asset("/test2027/")} aria-label="Ideamos"><Logo /></a><a href={asset("/laboratorio8/")}>Laboratorio 8</a><a href={asset("/test2027/")}>Test 2027 <span className={styles.arrow} aria-hidden="true" /></a></header>
    <div className={styles.lab}>
      <div className={styles.labIntro}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>Laboratorio 9 · Test 2027</p>
        <h1>Navegación flotante</h1>
        <p>20 portadas de Ideamos a pantalla completa. Compará la navegación sobre el video de la home, o activá «Probar scroll» en cualquier portada para navegar dentro de ella.</p>
      </header>
      <div className={styles.compare}>
        <div><b>Comparar todas</b><span>Elegí el estado de las 20 barras a la vez.</span></div>
        <div className={styles.compareButtons}>{modes.map(mode => <button type="button" key={mode.value} onClick={() => setCommand({ mode: mode.value })}>{mode.label}</button>)}</div>
      </div>
      <nav className={styles.index} aria-label="Ir a una propuesta">{options.map((option, index) => <a key={option.key} href={`#opcion-${index + 1}`} aria-label={`Opción ${number(index)}: ${option.name}`}>{number(index)}</a>)}</nav>
      </div>
      <div className={styles.grid}>{options.map((option, index) => <Preview key={option.key} option={option} index={index} command={command} />)}</div>
      <nav className={styles.end} aria-label="Laboratorio"><a href="#inicio">Volver arriba</a><a href={asset("/test2027/")}>Volver a Test 2027</a></nav>
    </div>
  </>;
}
