import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import SiteHeader from "../../components/SiteHeader";
import HomeTestimonials from "../../components/HomeTestimonials";
import LightGridFrame from "../../components/LightGridFrame";
import { HomeAdvisorySection, HomeClosingSections } from "../../components/SharedHomeSections";
import PortfolioScripts from "./PortfolioScripts";
import SpecularButtons from "../test2027/SpecularButtons";
import PageStructuredData from "../../components/PageStructuredData";
import { createPageMetadata } from "../../lib/seo";
import "./catalogue.css";
import "./portfolio.css";

const title = "Portfolio de diseño web y tiendas online | Ideamos";
const description = "Explorá los trabajos de Ideamos: diseño web, tiendas online y sitios corporativos para marcas de distintos rubros. Contanos tu próximo proyecto.";

export const metadata: Metadata = createPageMetadata({ title, description, path: "/portfolio/" });

function legacyFragment(pattern: RegExp) {
  const source = readFileSync(join(process.cwd(), "content", "portfolio-catalogue.html"), "utf8");
  const match = source.match(pattern);
  if (!match) throw new Error("No se encontró el contenido del portfolio.");
  return match[0].replace(/<div class="cover-heading">.*?<\/div>/g, "");
}

export default function PortfolioPage() {
  const work = legacyFragment(/<section class="work"[\s\S]*?<\/section>/);
  const dialog = legacyFragment(/<dialog id="project-dialog"[\s\S]*?<\/dialog>/);

  return <main className="portfolio-page" id="inicio">
    <SpecularButtons />
    <PageStructuredData name="Portfolio de diseño web y tiendas online" description={description} path="/portfolio/" pageType="CollectionPage" />
    <SiteHeader solid />

    <div dangerouslySetInnerHTML={{ __html: work }} />

    <LightGridFrame className="home-closing-light-grid">
      <HomeTestimonials />
      <HomeAdvisorySection />
    </LightGridFrame>
    <HomeClosingSections showAdvisory={false} darkGrid />

    <div dangerouslySetInnerHTML={{ __html: dialog }} />
    <PortfolioScripts />
  </main>;
}
