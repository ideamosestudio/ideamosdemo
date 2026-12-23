import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import EditorialFooter from "../../components/EditorialFooter";
import LightGridFrame from "../../components/LightGridFrame";
import { createPageMetadata } from "../../lib/seo";
import ColorLaboratory from "./ColorLaboratory";
import styles from "./laboratorio8.module.css";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Laboratorio 8 de color animado | Ideamos",
    description: "Diez tratamientos de color animado para los títulos de Test 2027, en negro, plata y naranja metalizado.",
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
