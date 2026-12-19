import ReportCrowd from "./ReportCrowd";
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
    { count: 5, label: "compraron y pagaron", tone: "sale" },
    { count: 5, label: "eran de tu zona y no compraron", tone: "local" },
    { count: 10, label: "estaban fuera de tu zona", tone: "away" },
  ];
  return (
    <section id="informe-campana" className={s.month} aria-labelledby="titulo-resultados">
      <div className={s.ledger}>
        <div className={s.story}>
          <h2 id="titulo-resultados">¿Cómo sabés si tu campaña funciona?</h2>
          <small>Informe de campaña · Ejemplo con datos ficticios</small>
          <p>Invertiste <b>$100.000</b> en anuncios. De <b>20 personas</b> que consultaron, <b>5 compraron</b>.</p>
          <div className={s.total}>
            <strong>$20.000</strong>
            <span>de publicidad por venta</span>
          </div>
          <p className={s.math}>$100.000 en anuncios ÷ 5 ventas. Contamos una venta cuando confirmás que cobraste.</p>
        </div>
        <figure className={s.people}>
          <figcaption><b>1 de cada 4</b> personas compró.</figcaption>
          <ReportCrowd>
            {groups.map(({count,tone})=>Array.from({length:count},(_,i)=>(
              <svg key={tone+i} data-tone={tone} viewBox="0 0 24 30" fill="currentColor">
                <circle cx="12" cy="7" r="6"/>
                <path d="M1 25a11 10 0 0 1 22 0v1q0 3-3 3H4q-3 0-3-3Z"/>
              </svg>
            )))}
          </ReportCrowd>
          <ul>{groups.map(({count,label,tone})=>(
            <li key={tone} data-tone={tone}><b>{count}</b> {label}</li>
          ))}</ul>
        </figure>
        <div className={s.reading}>
          <h3><span>$10.000</span> por venta</h3>
          <p>De los $30.000 de margen restamos $20.000 de publicidad. Todavía faltan los honorarios e impuestos.</p>
        </div>
        <div className={s.reading}>
          <h3>¿Qué cambiaríamos?</h3>
          <p>La mitad de las consultas vino de otra zona. Ajustaríamos <b>dónde aparece el anuncio</b>.</p>
        </div>
      </div>
    </section>
  );
}
