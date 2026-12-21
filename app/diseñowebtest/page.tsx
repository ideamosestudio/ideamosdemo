import type { Metadata } from "next";
import InternalPage from "../../components/InternalPage";
import NavigationHeroRules from "../../components/NavigationHeroRules";
import { webServicePage } from "../diseno-web-autoadministrable/content";
import { createPageMetadata } from "../../lib/seo";
import "../cover-style.css";
import cover from "../navigation-cover.module.css";
import "./technical-design.css";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Diseño web — prueba de composición | Ideamos",
    description: "Versión de prueba de la composición y la jerarquía tipográfica de la página de diseño web.",
    path: "/diseno-web-autoadministrable/",
  }),
  robots: { index: false, follow: true },
};

export default function DesignWebTest() {
  return <>
    <NavigationHeroRules />
    <InternalPage
      page={{ ...webServicePage, simplifyContactActions: true }}
      coverClassName={`${cover.navigationPage} design-web-test`}
    />
  </>;
}
