import MedicalIcon from "./MedicalIcon";
import More from "./More";
import Studio from "./studio/Studio";
import { decisions } from "./decisions";
import s from "./agreement.module.css";
import ContextLink from "./ContextLink";
const terms = [
  [
    "¿Qué voy a pagar cada mes?",
    "Separá inversión inicial, renovaciones y cargos por uso. Pedí moneda, periodicidad y proveedor de cada concepto, incluido el costo de herramientas externas.",
  ],
  [
    "¿Qué pasa después del lanzamiento?",
    "Pedí una lista de tareas con responsables para copias, actualizaciones y soporte. Acordá el canal de atención y el tiempo de respuesta.",
  ],
];
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export default function Agreement({ kind }: { kind: string }) {
  const [heading, q1, a1, q2, a2] = decisions[kind] ?? decisions.industrial;
  const questions = [
    [q1, a1],
    [q2, a2],
    ...(kind === "ads"
      ? [
          [
            "¿Quién administra la cuenta?",
            "Conservá acceso de administrador con un correo de tu empresa y vinculá a la agencia con permisos propios. Revisá también los accesos a Analytics y al seguimiento de conversiones.",
          ],
        ]
      : kind === "seo"
        ? [terms[0]]
        : terms),
  ];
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
    <>
    {kind!=="pymes"&&<Studio topic={kind} editorial={kind!=="rediseno"}/>}
    <More icon={kind==="salud"&&<MedicalIcon name="quote" size={34}/>} label="Qué conviene preguntar antes de contratar"><aside className={s.guide} aria-label="Guía de contratación">
      <div>
        <div>
          <small>Guía de contratación · Ideamos</small>
          <h2>{heading}</h2>
          <p>Usá estas preguntas para comparar propuestas y acordar por escrito qué incluye el trabajo.</p>
          <a href={base + "/herramientas/#" + tool}>Abrir herramientas gratuitas</a>
        </div>
        <div>
          {questions.map(([q, a]) => (
            <details key={q} name="contratacion">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          {kind === "seo" && (
            <a href={base + "/posicionamiento-web/#google-maps"}>Posicionamiento en Google Maps</a>
          )}
          <ContextLink kind={kind} />
        </div>
      </div>
    </aside></More></>
  );
}
