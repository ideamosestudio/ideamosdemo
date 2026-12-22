import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import EditorialFooter from "../../components/EditorialFooter";
import { createPageMetadata } from "../../lib/seo";
import base from "../laboratorio/laboratorio.module.css";
import WallLaboratory from "./WallLaboratory";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Laboratorio 3 de servicios y portfolio | Ideamos",
    description: "Quince composiciones que exploran el muro de proyectos de Ideamos y la sección de servicios.",
    path: "/laboratorio3/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function WallLaboratoryPage() {
  return <main id="inicio" className={base.page} data-native-scroll>
    <SiteHeader solid />
    <WallLaboratory />
    <EditorialFooter />
  </main>;
}
