import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import EditorialFooter from "../../components/EditorialFooter";
import { createPageMetadata } from "../../lib/seo";
import base from "../laboratorio/laboratorio.module.css";
import ExtendedLaboratory from "./ExtendedLaboratory";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Laboratorio 2 de soluciones digitales | Ideamos",
    description: "Quince propuestas adicionales para explorar la sección de servicios de Ideamos.",
    path: "/laboratorio2/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function ExtendedLaboratoryPage() {
  return <main id="inicio" className={base.page} data-native-scroll>
    <SiteHeader solid />
    <ExtendedLaboratory />
    <EditorialFooter />
  </main>;
}
