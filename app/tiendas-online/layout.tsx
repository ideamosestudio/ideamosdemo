import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
  title: "Diseño de tiendas online en Argentina | Ideamos",
  description: "Diseñamos tiendas online a medida con catálogo, pagos y envíos integrados. Conocé nuestros proyectos y pedí una asesoría sin cargo para tu tienda.",
  path: "/tiendas-online/",
});

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
