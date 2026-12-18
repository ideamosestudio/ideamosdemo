import { createPageMetadata } from "../../lib/seo";
import "./shops.css";

export const metadata = createPageMetadata({
  title: "Tiendas online profesionales en Argentina | Ideamos",
  description: "Diseñamos tiendas online profesionales en WooCommerce con pagos, envíos y stock. Mirá tiendas reales y pedí un presupuesto sin comisiones de Ideamos por venta.",
  path: "/tiendas-online/",
});

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
