import type { Metadata } from "next";
import { metadata as original } from "../marketing-digital/page";
import "../navigation-desktop.css";
import "../house-style.css";
import "../viewport-cover.css";
import "../test2027/test2027-layout.css";
import styles from "./cover.module.css";
import SpecularButtons from "../test2027/SpecularButtons";
import SiteHeader from "../../components/SiteHeader";
import HomeHero from "../../components/HomeHero";
import { HomeEnhancements } from "../../components/HomeClientEnhancements";
import { SharedFooter } from "../../components/SharedHomeSections";
import MarketingDigitalPage from "../../components/MarketingDigitalPage";

const title = "MKT TEST";

export const metadata: Metadata = {
  ...original,
  title: { absolute: title },
  openGraph: { ...original.openGraph, title },
  twitter: { ...original.twitter, title },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

const videoBase = "/media/marketing/nocturna";
const copy = {
  eyebrow: <span>AGENCIA DE MARKETING · ARGENTINA</span>,
  title: <>
    <span className="hero-title-desktop">Marketing digital</span>{" "}
    <em className="hero-title-desktop">para captar clientes</em>
  </>,
  desktop: <>
    En Ideamos combinamos <b>Google Ads, redes sociales y diseño web</b> para que te encuentren.<br />
    Medimos qué campañas generan <b>consultas y ventas</b> para decidir dónde invertir.
  </>,
  mobile: <>
    Combinamos Google Ads, redes sociales y diseño web para que recibas <b>más consultas.</b>
  </>,
};

export default function MarketingTest() {
  return <>
    <SpecularButtons />
    <main className={`home-page test2027-specular web-cover ${styles.marketing}`} data-native-scroll="">
      <link rel="preload" as="image" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${videoBase}-poster.webp`} fetchPriority="high" />
      <HomeEnhancements />
      <SiteHeader />
      <HomeHero copy={copy} compactMobile showLogos={false} videoBase={videoBase} />
      <MarketingDigitalPage withoutCover />
    </main>
    <SharedFooter />
  </>;
}
