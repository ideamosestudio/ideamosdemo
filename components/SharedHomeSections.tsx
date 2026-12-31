import ManagedBackgroundVideo from "../app/components/ManagedBackgroundVideo";
import type { ReactNode } from "react";
import EditorialFooter from "./EditorialFooter";
import DarkGridBackground from "./DarkGridBackground";
import LightGridFrame from "./LightGridFrame";
import { WHATSAPP_URL } from "../lib/whatsapp";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const heroLogos = ["wynns", "uba", "stromberg", "santillana", "remax", "oner", "macba", "ivess", "kapelusz", "bgh"];
export function HeroLogoTrack() {
  return <div className="logo-track">{[...heroLogos, ...heroLogos].map((name, index) =>
    <img key={`${name}-${index}`} src={asset(`/logos/track/${name}.webp`)} alt={name} width="548" height="176" loading="lazy" decoding="async" fetchPriority="low" />
  )}</div>;
}

export function HeroChrome() {
  return <>
    <div className="tech-frame frame-left"><i/><span>34°36&apos;S</span></div>
    <div className="tech-frame frame-right"><i/><span>DIGITAL SYSTEMS</span><b>2026</b></div>
    <div className="data-line line-a"><span>STRATEGY</span><i/></div>
    <div className="data-line line-b"><span>RESULTS</span><i/></div>
    <div className="hero-caption">DISEÑO WEB &amp; MARKETING DIGITAL</div>
    <div className="scroll-line"><span>DESCUBRÍ MÁS</span><i/></div>
  </>;
}

export { DarkGridBackground };

export function HomeLogoMarquee() {
  return <div id="logos-clientes" className="home-logo-marquee" aria-hidden="true">
    <DarkGridBackground />
    <HeroLogoTrack />
  </div>;
}

export function HomeAdvisorySection({ darkGrid = false, showMarquee = true, independentPlayback }: { darkGrid?: boolean; showMarquee?: boolean; independentPlayback?: boolean } = {}) {
  return <>
    {showMarquee && <HomeLogoMarquee />}
    <section className="human-cta home-advisory shared-section-bg">
      {darkGrid && <DarkGridBackground half />}
      <div className="human-design" aria-hidden="true">
        <i className="human-glow human-glow-a"/><i className="human-glow human-glow-b"/>
      </div>
      <div className="human-copy">
        <p>ENVIANOS UN MENSAJE</p>
        <h2>Contactanos y agendá una asesoría sin cargo</h2>
        <span>Somos un equipo de profesionales con más de 10 años de experiencia, listos para asesorarte. <b>Contactanos y coordinamos una charla para entender tu negocio, sus desafíos y objetivos.</b> Durante la conversación, te proponemos acciones concretas y armamos una propuesta a medida en menos de 48 horas.</span>
        <a className="orange-cta" href={WHATSAPP_URL}>QUIERO AGENDAR UNA ASESORÍA</a>
      </div>
      <ManagedBackgroundVideo
        independentPlayback={independentPlayback}
        src={asset("/media/videollamada-final.webm")}
        poster={asset("/media/human-poster-square.webp")}
        width={1254}
        height={1254}
      />
    </section>
  </>;
}

export function HomeClosingSections({ showAdvisory = true, darkGrid = false, resources }: { showAdvisory?: boolean; darkGrid?: boolean; resources?: ReactNode } = {}) {
  return <>
    {showAdvisory && <LightGridFrame className="closing-light-grid"><HomeAdvisorySection darkGrid={darkGrid} /></LightGridFrame>}

    <EditorialFooter resources={resources} />
  </>;
}

export function SharedFooter() {
  return <EditorialFooter />;
}
