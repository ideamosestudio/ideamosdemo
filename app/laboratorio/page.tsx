import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import EditorialFooter from "../../components/EditorialFooter";
import { createPageMetadata } from "../../lib/seo";
import ServiceLaboratory from "./ServiceLaboratory";
import styles from "./laboratorio.module.css";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Laboratorio de soluciones digitales | Ideamos",
    description: "Diez propuestas visuales e interactivas para la sección de servicios de Ideamos.",
    path: "/laboratorio/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function LaboratoryPage() {
  return <main className={styles.page} id="inicio" data-native-scroll>
    <SiteHeader solid />
    <ServiceLaboratory />
    <EditorialFooter />
  </main>;
}
