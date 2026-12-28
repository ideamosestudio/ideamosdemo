import type { Metadata } from "next";
import ShopLanding from "../../components/ShopLanding";
import { createPageMetadata } from "../../lib/seo";

const path = "/tiendatest/";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Tiendas Online · Prueba de diseño | Ideamos",
    description: "Copia de trabajo de la landing de Tiendas Online de Ideamos.",
    path,
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default function TiendaTest() {
  return <ShopLanding path={path} />;
}
