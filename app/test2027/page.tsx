import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/seo";
import { HomePage } from "../page";
import CompactOrbitalSection from "./CompactOrbitalSection";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Prueba de portada y soluciones digitales | Ideamos",
    description: "Vista de prueba de la portada y el campo orbital de soluciones digitales de Ideamos.",
    path: "/test2027/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function Test2027Page() {
  return <HomePage previewModule={<CompactOrbitalSection />} />;
}
