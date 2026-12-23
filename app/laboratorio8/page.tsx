import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import EditorialFooter from "../../components/EditorialFooter";
import LightGridFrame from "../../components/LightGridFrame";
import { createPageMetadata } from "../../lib/seo";
import ColorLaboratory from "./ColorLaboratory";
import styles from "./laboratorio8.module.css";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Laboratorio 8 de naranjas animados | Ideamos",
    description: "Diez tratamientos de naranja animado para la expresión alto impacto del título de Test 2027.",
    path: "/laboratorio8/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function ColorLaboratoryPage() {
  return <main id="inicio" className={styles.page} data-native-scroll>
    <SiteHeader solid />
    <LightGridFrame>
      <ColorLaboratory />
    </LightGridFrame>
    <EditorialFooter />
  </main>;
}
