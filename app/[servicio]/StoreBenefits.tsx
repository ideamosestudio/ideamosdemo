import ServiceIcon from "../../components/ServiceIcon";
import s from "./benefits.module.css";


const features = [
  [<ServiceIcon key="shop" name="shop" size={48}/>, "Ventas las 24 horas", "Quien llega desde Google o Instagram puede comprar en el momento, aunque tu local esté cerrado."],
  [<ServiceIcon key="catalog" name="catalog" size={48}/>, "Catálogo online", "Mostrá fotos, precios, talles y colores. Tus clientes pueden comparar opciones sin pedirte una lista por WhatsApp."],
  [<ServiceIcon key="card" name="card" size={48}/>, "Medios de pago", "Ofrecé tarjeta, Mercado Pago o transferencia para que cada cliente pueda pagar como le convenga."],
  [<ServiceIcon key="truck" name="truck" size={48}/>, "Envíos y retiros", "El comprador ve cuánto cuesta recibir el pedido en su casa y puede elegir retirarlo en el local antes de pagar."],
  [<ServiceIcon key="stock" name="stock" size={48}/>, "Stock actualizado", "Cargás las cantidades por talle y color. Con cada venta, la tienda descuenta la variante que eligió el cliente."],
  [<ServiceIcon key="orders" name="brief" size={48}/>, "Gestión de pedidos", "En el panel de WooCommerce ves qué pedidos están pagos, cuáles tenés que preparar y adónde enviarlos."]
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
