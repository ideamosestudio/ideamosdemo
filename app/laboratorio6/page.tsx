import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import EditorialFooter from "../../components/EditorialFooter";
import { createPageMetadata } from "../../lib/seo";
import base from "../laboratorio/laboratorio.module.css";
import TechnologyLaboratory from "./TechnologyLaboratory";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Laboratorio 6 de tecnología y movimiento | Ideamos",
    description: "Diez estudios animados del isotipo de Ideamos y las tecnologías que lo conectan.",
    path: "/laboratorio6/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function TechnologyLaboratoryPage() {
  return <main id="inicio" className={base.page} data-native-scroll>
    <SiteHeader solid />
    <TechnologyLaboratory />
    <EditorialFooter />
  </main>;
}
