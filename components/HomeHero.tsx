import type { ReactNode } from "react";
import ManagedBackgroundVideo from "../app/components/ManagedBackgroundVideo";
import { HeroChrome, HeroLogoTrack } from "./SharedHomeSections";
import { WHATSAPP_URL } from "../lib/whatsapp";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

type HeroCopy = {
  eyebrow: ReactNode;
  title: ReactNode;
  desktop: ReactNode;
  mobile: ReactNode;
  actions?: ReactNode;
};

type HomeHeroProps = {
  preview?: boolean;
  copy?: HeroCopy;
  compactMobile?: boolean;
  showLogos?: boolean;
  videoBase?: string;
  independentPlayback?: boolean;
};

export default function HomeHero({ preview = false, copy, compactMobile = false, showLogos = true, videoBase = "/media/hero", independentPlayback }: HomeHeroProps = {}) {
  const poster = asset(`${videoBase}-poster.webp`);
  return <section className="hero" id={preview ? undefined : "inicio"} data-compact-mobile={compactMobile ? "" : undefined}>
      {preview ? <img className="hero-video" src={poster} width="1920" height="1080" alt="" loading="lazy" decoding="async" /> : <ManagedBackgroundVideo
        eager
        independentPlayback={independentPlayback}
        className="hero-video"
        src={asset(`${videoBase}.mp4`)}
        poster={poster}
      />}
      <div className="hero-overlay" /><div className="hero-aurora" />
      <HeroChrome />
      <div className="hero-center">
        <p className="availability" style={{ color: "#dedee2" }}>
          <i/>
          {copy?.eyebrow ?? <>
            <span className="desktop-only">DISEÑO WEB Y MARKETING DIGITAL</span>
            <span className="mobile-only">DISEÑO WEB Y MKT DIGITAL</span>
          </>}
        </p>
        <h1 role={preview ? "presentation" : undefined}>
          {copy?.title ?? <>
            <span className="hero-title-desktop">Experiencias digitales</span>
            <em className="hero-title-desktop">que atraen clientes y ventas</em>
            <span className="hero-title-mobile">
              <span>Diseño web y</span>
              <span>tiendas online</span>
              <span>para <span className="hero-title-accent">hacer crecer</span></span>
              <span className="hero-title-accent">tu negocio</span>
            </span>
          </>}
        </h1>
        <p className="hero-copy">
          <span className="desktop-only">{copy?.desktop ?? <><b>Sitios web, tiendas online y marketing digital</b> para que tu empresa venda más y más fácil.</>}</span>
          <span className="mobile-only">{copy?.mobile ?? "Combinamos diseño y estrategia para convertir visitas en consultas y ventas."}</span>
        </p>
        <div className="hero-actions">
          {copy?.actions ?? <>
            <a className="cta-glow primary" href={WHATSAPP_URL}><span className="desktop-only">Quiero una asesoría sin cargo</span><span className="mobile-only">Quiero una asesoría</span></a>
            <a className="cta-glow secondary" href={WHATSAPP_URL}><span>Quiero contactar un experto</span></a>
          </>}
        </div>

        {!compactMobile && <>
          <p className="hero-assurance mobile-only">Sin cargo</p>
          <div className="hero-work-mobile">
            <a className="hero-work-scene" href={asset("/portfolio/")} aria-label="Ver nuestro portfolio de diseño web y tiendas online">
              <div className="hero-work-laptop">
                <div className="hero-work-screen">
                  <img src={asset("/media/hero-concept-architecture.webp")} srcSet={asset("/media/hero-concept-architecture-720.webp")+" 720w, "+asset("/media/hero-concept-architecture.webp")+" 1000w"} sizes="min(85vw, 433px)" width="1000" height="667" alt="Concepto visual de un sitio de arquitectura premium" loading="lazy" decoding="async" />
                </div>
              </div>
              <div className="hero-work-phone">
                <img src={asset("/media/hero-concept-fashion.webp")} srcSet={asset("/media/hero-concept-fashion-300.webp")+" 300w, "+asset("/media/hero-concept-fashion.webp")+" 420w"} sizes="min(34vw, 168px)" width="420" height="887" alt="Concepto visual de tienda de moda ÉLAN" loading="lazy" decoding="async" />
              </div>
            </a>
          </div>
        </>}
        {showLogos && <div className="hero-clients"><HeroLogoTrack /></div>}
      </div>
    </section>;
}
