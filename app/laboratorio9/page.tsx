import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/seo";
import EditorialFooter from "../../components/EditorialFooter";
import NavigationLaboratory from "./NavigationLaboratory";
import styles from "./laboratorio9.module.css";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Laboratorio 9 · Navegaciones pill | Ideamos",
    description: "Veinte propuestas animadas de navegación flotante para Test 2027.",
    path: "/laboratorio9/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function NavigationLaboratoryPage() {
  return <main id="inicio" className={styles.page} data-native-scroll>
    <NavigationLaboratory />
    <EditorialFooter />
  </main>;
}
