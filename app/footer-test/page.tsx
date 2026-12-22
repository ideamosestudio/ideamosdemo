import type { Metadata } from "next";
import SiteHeader from "../../components/SiteHeader";
import EditorialFooter from "../../components/EditorialFooter";
import { createPageMetadata } from "../../lib/seo";
import PreviewContactForm from "./PreviewContactForm";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Prueba de footer integrado | Ideamos",
    description: "Vista de revisión de la propuesta de contacto y pie de página integrado de Ideamos.",
    path: "/footer-test/",
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function FooterTestPage() {
  return <main className="footer-preview-page" id="inicio">
    <SiteHeader solid />
    <EditorialFooter previewForm={<PreviewContactForm />} />
  </main>;
}
