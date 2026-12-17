import s from "./report.module.css";

export default function Report({ service }: { service: "seo" | "ads" }) {
  const ads = service === "ads";
  const metrics = ads
    ? [
        ["Pauta", "$400.000"],
        ["Consultas", "20"],
        ["Pedidos viables", "12"],
        ["Ventas", "4"],
      ]
    : [
        ["Impresiones", "8.000"],
        ["Clics", "240"],
        ["Consultas", "12"],
        ["Pedidos viables", "7"],
      ];
  return (
    <details className={s.report}>
      <summary>
        {ads ? "Ver un informe de campaña" : "Ver un informe de SEO"}
        <span>Ejemplo de un mes</span>
      </summary>
      <div>
        <small>Simulación con datos ficticios</small>
        <dl>
          {metrics.map(([label, n]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{n}</dd>
            </div>
          ))}
        </dl>
        <div className={s.analysis}>
          <div style={{gridColumn:"1 / -1"}}>
            <strong>{ads?"Cómo verificamos las ventas":"Qué revisamos primero"}</strong>
            <p>{ads?"Cruzamos el origen de la consulta con el pedido cobrado. Un clic en WhatsApp por sí solo no confirma una venta.":"Antes de crear otra página, comprobamos si Google ya muestra una para esa consulta. Si dos se alternan, revisamos su contenido y sus enlaces."}</p>
          </div>
          <div>
            <strong>{ads ? "$100.000 de pauta por venta" : "El 3 % hizo clic"}</strong>
            <p>
              {ads
                ? "De las veinte consultas, ocho eran de zonas sin cobertura. Las cuatro ventas surgen del registro comercial. Falta descontar honorarios e impuestos para evaluar la rentabilidad."
                : "De los 240 clics que registró Search Console, la web recibió doce consultas atribuidas a búsquedas orgánicas. Ventas confirmó que podía presupuestar siete."}
            </p>
          </div>
          <div>
            <strong>Qué haríamos después</strong>
            <p>
              {ads
                ? "Revisar la ubicación de los anuncios y aclarar dónde se presta el servicio. El mes siguiente compararíamos cuánto costó cada pedido viable."
                : "Revisar qué términos llevaron a la ficha y qué información faltó en las otras cinco consultas. Probaríamos pedir medidas y cantidades antes de enviar el pedido."}
            </p>
          </div>
        </div>
      </div>
    </details>
  );
}
