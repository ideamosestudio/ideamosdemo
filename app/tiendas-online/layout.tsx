import { createPageMetadata } from "../../lib/seo";
import "./shops.css";

export const metadata = createPageMetadata({
  title: "Diseño de tiendas online en Argentina | Ideamos",
  description: "Diseñamos tu tienda online con catálogo, pagos y envíos. Mirá las tiendas de Raisa Joyas y El Pampa Hogar, consultá el precio inicial y pedí un presupuesto.",
  path: "/tiendas-online/",
});

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
