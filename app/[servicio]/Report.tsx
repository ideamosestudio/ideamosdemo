import Workshop from "../../components/Workshop";
import workshopStyle from "../../components/workshop-service.module.css";
import s from "./report.module.css";

export default function Report({ service }: { service: "seo" | "ads" }) {
  if(service==="ads") return <CampaignReport/>;
  const metrics = [
        ["Impresiones", "8.000"],
        ["Clics", "240"],
        ["Consultas", "12"],
        ["Pedidos viables", "7"],
      ];
  return (
    <details className={s.report}>
      <summary>
        Ver un informe de SEO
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
            <strong>Qué revisamos primero</strong>
            <p>Antes de crear otra página, comprobamos si Google ya muestra una para esa consulta. Si dos se alternan, revisamos su contenido y sus enlaces.</p>
          </div>
          <div>
            <strong>El 3 % hizo clic</strong>
            <p>
              De los 240 clics que registró Search Console, la web recibió doce consultas atribuidas a búsquedas orgánicas. Ventas confirmó que podía presupuestar siete.
            </p>
          </div>
          <div>
            <strong>Qué haríamos después</strong>
            <p>
              Revisar qué términos llevaron a la ficha y qué información faltó en las otras cinco consultas. Probaríamos pedir medidas y cantidades antes de enviar el pedido.
            </p>
          </div>
        </div>
      </div>
    </details>
  );
}

function CampaignReport() {
  const stages = [
    ["Consultas recibidas", 24],
    ["Dentro de la zona de atención", 12],
    ["Pedidos cobrados", 6],
  ] as const;
  return (
    <details className={s.month}>
      <summary>Ver un informe de campaña</summary>
      <div id="informe-campana" className={s.ledger}>
        <div className={s.total}>
          <small>Panadería Sol de Trigo · Simulación con datos ficticios</small>
          <strong>$15.000</strong>
          <b>de publicidad por venta</b>
          <span>$90.000 de pauta ÷ 6 pedidos</span>
        </div>
        <dl className={s.funnel}>
          {stages.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt><dd>{value}
              <div aria-hidden="true" className={s.ticks}>
                {Array.from({length:stages[0][1]},(_,i)=><i key={i} data-lit={i<value}/>)}
              </div>
              </dd>
            </div>
          ))}
        </dl>
        <div className={s.reading}>
          <b>Cómo verificamos las ventas</b>
          Cruzamos cada consulta con los pedidos cobrados. Para saber cuánto quedó, todavía hay que descontar costos, honorarios e impuestos.
        </div>
        <div className={s.reading}>
          <b>Qué ajustaríamos</b>
          Revisaríamos por qué 12 consultas llegaron de otras zonas y probaríamos mencionar los barrios de entrega en el título del anuncio.
        </div>
      </div>
      <Workshop layout={workshopStyle.sheet} id="ads"/>
    </details>
  );
}
