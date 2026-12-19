import ServiceIcon from "../../components/ServiceIcon";
import s from "./benefits.module.css";

const orange="#ff761e", cream="#fffaf2";
const features = [
  [<ServiceIcon key="shop" name="shop" size={48}/>, "Ventas las 24 horas", "Quien llega desde Google o Instagram puede comprar en el momento, aunque tu local esté cerrado."],
  [<svg key="catalog" viewBox="0 0 48 48"><rect x="4" y="5" width="40" height="38" rx="5" fill={cream}/><path d="M4 14h40M10 10h1m4 0h1"/><path fill={orange} d="M10 20h11v12H10zm17 0h11v12H27z"/><path d="M10 37h7m10 0h7"/></svg>, "Catálogo online", "Mostrá fotos, precios, talles y colores. Tus clientes pueden comparar opciones sin pedirte una lista por WhatsApp."],
  [<svg key="card" viewBox="0 0 48 48"><rect x="3" y="8" width="38" height="28" rx="5" fill={cream}/><path fill={orange} d="M3 14h38v6H3z"/><path d="M9 29h7m5 0h2"/><circle cx="35" cy="33" r="10" fill={orange}/><path d="m30 33 3 3 6-6"/></svg>, "Medios de pago", "Ofrecé tarjeta, Mercado Pago o transferencia para que cada cliente pueda pagar como le convenga."],
  [<svg key="truck" viewBox="0 0 48 48"><path fill={orange} d="M4 10h24v23H4z"/><path fill={cream} d="M28 17h9l7 9v7H28z"/><path d="M33 17v9h11M4 17h12M4 23h8"/><circle cx="13" cy="34" r="5" fill={cream}/><circle cx="36" cy="34" r="5" fill={cream}/></svg>, "Envíos y retiros", "El comprador ve cuánto cuesta recibir el pedido en su casa y puede elegir retirarlo en el local antes de pagar."],
  [<svg key="stock" viewBox="0 0 48 48"><path fill={cream} d="m5 13 19-9 19 9v22l-19 9-19-9z"/><path fill={orange} d="m24 22 19-9v22l-19 9z"/><path d="m5 13 19 9v22M15 8l19 9v8M10 30l7 3"/></svg>, "Stock actualizado", "Cargás las cantidades por talle y color. Con cada venta, la tienda descuenta la variante que eligió el cliente."],
  [<svg key="orders" viewBox="0 0 48 48"><rect x="7" y="7" width="34" height="37" rx="4" fill={cream}/><rect x="16" y="3" width="16" height="9" rx="3" fill={orange}/><path d="M14 20l3 3 5-6m-8 14 3 3 5-6M27 21h7m-7 11h7"/></svg>, "Gestión de pedidos", "En el panel de WooCommerce ves qué pedidos están pagos, cuáles tenés que preparar y adónde enviarlos."]
] as const;

export default function StoreBenefits(){
  return <section className={s.benefits} id="como-funciona" aria-labelledby="store-title">
    <div className={s.inner}>
      <div className={s.heading}>
        <h2 id="store-title">¿Qué podés hacer con tu tienda online?</h2>
        <a href="#simular-compra">Simulá una compra <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v15m-6-6 6 6 6-6"/></svg></a>
      </div>
      <ul>{features.map(([icon,title,detail])=><li key={title}>
        <span aria-hidden="true">{icon}</span><h3>{title}</h3><p>{detail}</p>
      </li>)}</ul>
    </div>
  </section>
}
