import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import EditorialFooter from "../../components/EditorialFooter";
import { createPageMetadata } from "../../lib/seo";
import base from "../laboratorio/laboratorio.module.css";
import PortfolioLaboratory from "./PortfolioLaboratory";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Laboratorio 4 de portfolio 3D | Ideamos",
    description: "Veinte maneras de explorar los proyectos de Ideamos en espacios tridimensionales e interactivos.",
    path: "/laboratorio4/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function PortfolioLaboratoryPage() {
  return <main id="inicio" className={base.page} data-native-scroll>
    <SiteHeader solid />
    <PortfolioLaboratory />
    <EditorialFooter />
  </main>;
}
