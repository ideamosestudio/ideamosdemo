import s from "./agreement.module.css";
import ArrowIcon from "./ArrowIcon";
import ContextLink from "./ContextLink";
const terms = [
  [
    "¿De quién es la web?",
    "Separá el dominio, los archivos, los contenidos y las licencias. Pedí que la propuesta identifique titular, derechos de uso y qué recibís al terminar.",
  ],
  [
    "¿Quién controla el dominio y el hosting?",
    "Pedí conocer la cuenta titular, el correo de recuperación y la próxima renovación. Un usuario para editar páginas no necesariamente permite administrar el servidor.",
  ],
  [
    "¿Y si cambio de proveedor?",
    "Antes de contratar, revisá cómo se exportan contenido, archivos y base de datos. Si hay una plataforma externa, confirmá qué funciones dependen de ella.",
  ],
  [
    "¿Qué voy a pagar cada mes?",
    "Separá inversión inicial, renovaciones y cargos por uso. Pedí moneda, periodicidad y proveedor de cada concepto, incluido el costo de herramientas externas.",
  ],
  [
    "¿Qué entra en el presupuesto?",
    "Compará cantidad de páginas, carga inicial, revisiones, integraciones y pruebas. Acordá qué material aportás y cómo se cotiza un cambio de alcance.",
  ],
  [
    "¿Qué pasa después del lanzamiento?",
    "Pedí una lista de tareas con responsables para copias, actualizaciones y soporte. Aclarar el canal de atención y el plazo de respuesta evita confusiones.",
  ],
  [
    "¿Cómo sé si funciona?",
    "Elegí una acción comprobable. Por ejemplo, cuántos pedidos del sitio llegan con datos suficientes para presupuestar. Compará períodos equivalentes y registrá cuántos se convierten en ventas.",
  ],
];
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export default function Agreement({ kind }: { kind: string }) {
  const tool =
    (
      {
        ads: "ads",
        seo: "visibilidad",
        ia: "tiempo",
        sistemas: "tiempo",
        woocommerce: "tiendas",
        rediseno: "auditoria",
      } as Record<string, string>
    )[kind] ?? "brief";
  return (
    <aside className={s.guide} aria-label="Guía de contratación">
      <div>
        <div>
          <small>Guía de contratación · Ideamos</small>
          <h2>Siete preguntas para cualquier agencia.</h2>
          <p>
            Usalas para comparar propuestas. La oferta escrita de cada proyecto define las condiciones
            finales.
          </p>
          <a href={base + "/herramientas/#" + tool}>
            Abrir herramientas gratuitas <ArrowIcon />
          </a>
        </div>
        <div>
          {terms.map(([q, a], i) => (
            <details key={q} name="contratacion">
              <summary>
                <span>0{i + 1}</span>
                {q}
              </summary>
              <p>{a}</p>
            </details>
          ))}
          <ContextLink kind={kind} />
        </div>
      </div>
    </aside>
  );
}
