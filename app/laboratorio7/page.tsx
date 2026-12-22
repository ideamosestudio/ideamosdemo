import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import EditorialFooter from "../../components/EditorialFooter";
import { createPageMetadata } from "../../lib/seo";
import base from "../laboratorio/laboratorio.module.css";
import OrbitalLaboratory from "./OrbitalLaboratory";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Laboratorio 7 de soluciones digitales | Ideamos",
    description: "Cinco composiciones de la sección de soluciones digitales con el campo orbital de tecnologías.",
    path: "/laboratorio7/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function OrbitalLaboratoryPage() {
  return <main id="inicio" className={base.page} data-native-scroll>
    <SiteHeader solid />
    <OrbitalLaboratory />
    <EditorialFooter />
  </main>;
}
