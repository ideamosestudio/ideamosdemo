import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import EditorialFooter from "../../components/EditorialFooter";
import { createPageMetadata } from "../../lib/seo";
import base from "../laboratorio/laboratorio.module.css";
import PortfolioLaboratory from "../laboratorio4/PortfolioLaboratory";
import { expandedCatalog, expandedDescriptions } from "./catalog";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Laboratorio 5 de portfolio 3D | Ideamos",
    description: "Veinte composiciones espaciales con una galería ampliada de capturas planas de proyectos.",
    path: "/laboratorio5/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function ExpandedPortfolioPage() {
  return <main id="inicio" className={base.page} data-native-scroll>
    <SiteHeader solid />
    <PortfolioLaboratory lab={5} catalog={expandedCatalog} descriptions={expandedDescriptions} />
    <EditorialFooter />
  </main>;
}
