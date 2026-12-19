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
  const groups = [
    { count: 6, label: "compraron y pagaron", tone: "sale" },
    { count: 6, label: "estaban en tu zona, pero no compraron", tone: "local" },
    { count: 12, label: "estaban fuera de tu zona", tone: "away" },
  ];
  return (
    <section id="informe-campana" className={s.month} aria-labelledby="titulo-resultados">
      <div className={s.ledger}>
        <div className={s.story}>
          <h2 id="titulo-resultados">¿Cómo sabés si tu campaña funciona?</h2>
          <small>Informe de campaña · Ejemplo con datos ficticios</small>
          <p>Invertiste <b>$90.000</b> en anuncios. De las <b>24 personas</b> que te consultaron, <b>6 compraron</b>.</p>
          <div className={s.total}>
            <strong>$15.000</strong>
            <span>de publicidad por venta</span>
          </div>
          <p className={s.math}>$90.000 en anuncios ÷ 6 ventas cobradas.</p>
        </div>
        <figure className={s.people}>
          <figcaption><b>1 de cada 4</b> personas compró.</figcaption>
          <div className={s.crowd} aria-hidden="true">
            {groups.map(({count,tone})=>Array.from({length:count},(_,i)=>(
              <svg key={tone+i} data-tone={tone} viewBox="0 0 24 30" fill="currentColor">
                <circle cx="12" cy="7" r="6"/>
                <path d="M1 25a11 10 0 0 1 22 0v1q0 3-3 3H4q-3 0-3-3Z"/>
              </svg>
            )))}
          </div>
          <ul>{groups.map(({count,label,tone})=>(
            <li key={tone} data-tone={tone}><b>{count}</b> {label}</li>
          ))}</ul>
        </figure>
        <div className={s.reading}>
          <h3>¿Cuánto te queda por venta?</h3>
          <p>Si cada venta te deja $25.000 después de cubrir tus costos, al descontar los $15.000 de publicidad te quedan <b>$10.000 por venta</b> antes de honorarios e impuestos.</p>
        </div>
        <div className={s.reading}>
          <h3>¿Qué cambiaríamos?</h3>
          <p>La mitad de las consultas llegó de lugares donde no atendés. Ajustaríamos <b>dónde se muestra el anuncio</b> y aclararíamos en el texto qué zonas cubrís.</p>
        </div>
      </div>
      <details>
       <summary>Del clic a la venta, paso a paso</summary>
       <Workshop layout={workshopStyle.sheet} id="ads"/>
      </details>
    </section>
  );
}
