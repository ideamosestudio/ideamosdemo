import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/seo";
import { HomePage } from "../page";
import CompactOrbitalSection from "./CompactOrbitalSection";
import HelixShowcaseSection from "./HelixShowcaseSection";
import GravedadPhone from "./GravedadPhone";
import SpecularButtons from "./SpecularButtons";
import "./specular-buttons.css";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Home 2027 · Prueba de diseño | Ideamos",
    description: "Vista de prueba de la página de inicio de Ideamos con el nuevo campo orbital de soluciones digitales.",
    path: "/test2027/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function Test2027Page() {
  return <>
    <SpecularButtons />
    <HomePage previewModule={<><CompactOrbitalSection /><HelixShowcaseSection /></>} shopPreview={<GravedadPhone />} previewClassName="test2027-specular" />
  </>;
}
