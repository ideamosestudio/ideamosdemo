import { useState } from "react";
import s from "./tools.module.css";
export type Feed = {
  values: string[];
  label: string;
  value: string;
  detail: string;
  fraction: number;
  report?: string;
};
export type Channel = { send?: (feed: Feed) => void; initial?: string[] };
export default function Instrument({ feed, index }: { feed?: Feed; index: number }) {
  const fraction = Math.min(1, Math.max(0, feed?.fraction || 0));
  const [label, value, detail] = feed
    ? [feed.label, feed.value, feed.detail]
    : ["Análisis local", "HTML", "El archivo queda en tu dispositivo."];
  return (
    <div className={s.instrument} data-index={index}>
      <svg viewBox="0 0 164 164" width="164" height="164" aria-hidden="true">
        {index === 0 ? (
          <g fill="none" strokeWidth="3">
            <path d="M32 9H109L139 39V155H32Z M109 9V39H139" stroke="#222" />
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={"M50 " + (54 + i * 19) + "h8 m9 0h52"}
                stroke={i < Math.round(5 * fraction) ? "#ff681d" : "#c8c5bf"}
              />
            ))}
          </g>
        ) : index === 2 ? (
          <g>
            {[1, Number(feed?.values[2]) / 100, fraction, (fraction * Number(feed?.values[5])) / 100].map(
              (x, n) => (
                <g key={n}>
                  <rect x="6" y={n * 36 + 16} width="152" height="23" fill="#e2ded7" />
                  <rect
                    x="6"
                    y={n * 36 + 16}
                    width={152 * Math.min(1, Math.max(0, x || 0))}
                    height="23"
                    fill={n === 0 ? "#181818" : "#ff681d"}
                  />
                </g>
              ),
            )}
          </g>
        ) : index === 3 ? (
          <g strokeWidth="2.4" stroke="#262626" fill="none">
            <path d="M16 38H148M82 22V133M48 138H116M36 39L9 97H63ZM128 39L101 97H155Z" />
            {[1, 2].map((j) => (
              <g key={j}>
                {feed?.values
                  .filter((v) => Number(v) === j)
                  .map((_, n) => (
                    <path
                      key={n}
                      stroke="#ff681d"
                      strokeWidth="6"
                      d={"M" + ((j - 1) * 92 + 24) + " " + (90 - n * 10) + "h24"}
                    />
                  ))}
              </g>
            ))}
          </g>
        ) : (
          <>
            <circle cx="82" cy="82" r="61" stroke="#ddd9d2" strokeWidth="6" fill="none" />
            <circle
              cx="82"
              cy="82"
              r="61"
              stroke="#ff681d"
              strokeWidth="6"
              pathLength="1"
              strokeDasharray={fraction + " 1"}
              transform="rotate(-90 82 82)"
              fill="none"
            />
            {Array.from({ length: index === 4 ? 60 : 40 }, (_, n) => (
              <path
                key={n}
                d={n % 5 ? "M82 4v4" : "M82 1v10"}
                stroke={n % 5 ? "#928f8a" : "#171717"}
                strokeWidth={n % 5 ? 1 : 2}
                transform={"rotate(" + n * (index === 4 ? 6 : 9) + " 82 82)"}
              />
            ))}
            {index === 1 && !feed?.report ? (
              <text x="82" y="90" textAnchor="middle" fontSize="23" fontWeight="bold">
                {"</>"}
              </text>
            ) : index === 4 ? (
              <>
                <path
                  d="M82 82V39"
                  stroke="#ff681d"
                  strokeWidth="3"
                  transform={"rotate(" + fraction * 360 + " 82 82)"}
                />
                <path d="M82 82L54 72" stroke="#151515" strokeWidth="5" />
                <circle cx="82" cy="82" r="5" />
              </>
            ) : (
              <text x="82" y="90" textAnchor="middle" fontSize="23" fontWeight="bold">
                {feed ? Math.round(100 * fraction) + "%" : "</>"}
              </text>
            )}
          </>
        )}
      </svg>
      <div>
        <span>{label}</span>
        <b>{value}</b>
        <div>{detail}</div>
      </div>
    </div>
  );
}
export function Save({
  id,
  title,
  feed,
  restore,
}: {
  id: string;
  title: string;
  feed?: Feed;
  restore: (values: string[]) => void;
}) {
  const [business,identify]=useState("");
  const [status, tell] = useState("");
  const [baseline, pin] = useState<Feed>();
  const key = "ideamos:lab:v1:" + id;
  return (
    <div className={s.save}>
      <label>Nombre del proyecto para el informe (opcional)
        <input type="text" maxLength={68} value={business} onChange={e=>identify(e.target.value)} placeholder="Ej. Tienda mayorista" style={{display:"block",background:"white",color:"#141414",border:"1px solid #888",width:"100%",padding:12,fontSize:16,borderRadius:6,marginTop:8}}/>
      </label>
      <button
        type="button"
        disabled={!feed?.report}
        onClick={async () => {
          try {
            const { saveSheet } = await import("../../components/worksheet");
            await saveSheet(
              title,
              [
                business.trim()||undefined,
                new Date().toLocaleDateString("es-AR"),
                feed?.label,
                feed?.value,
                feed?.detail,
                "",
                "• Datos de la evaluación",
                feed?.report,
                ...(baseline
                  ? [
                      "",
                      "• Escenario inicial para comparar",
                      baseline.label,
                      baseline.value,
                      baseline.detail,
                      baseline.report,
                    ]
                  : []),
                "",
                "• Próximo paso",
                "Revisá los supuestos con tu equipo antes de tomar decisiones. Los cálculos son orientativos.",
              ]
                .filter((v) => v !== undefined)
                .join("\n"),
            );
          } catch {
            tell("No se pudo generar el informe.");
          }
        }}
      >
        Descargar informe PDF
      </button>
      {feed?.report && ["ads", "tiempo", "tiendas"].includes(id) && (
        <div className={s.compare}>
          <button type="button" onClick={() => pin(baseline ? undefined : feed)}>
            {baseline ? "Quitar comparación" : "Fijar resultado para comparar"}
          </button>
          {baseline && (
            <>
              <p>Cambiá los valores para probar otra opción.</p>
              <div>
                {[baseline, feed].map((f, i) => (
                  <div key={i}>
                    <small>{i ? "Actual" : "Inicial"}</small>
                    <strong>{f.value}</strong>
                    {f.label}
                    <p>{f.detail}</p>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => restore(baseline.values)}>
                Volver al escenario inicial
              </button>
            </>
          )}
        </div>
      )}
      {feed?.values.length !== 0 && (
        <details>
          <summary>Guardar o recuperar en este equipo</summary>
          <p>Los valores quedan en este navegador hasta que los borres.</p>
          {["Guardar", "Recuperar", "Borrar"].map((x, i) => (
            <button
              type="button"
              key={x}
              onClick={() => {
                try {
                  if (!feed) return;
                  if (i === 0) {
                    localStorage.setItem(key, JSON.stringify(feed.values));
                    tell("Simulación guardada.");
                  }
                  if (i === 1) {
                    const a = JSON.parse(localStorage.getItem(key) ?? "null");
                    if (id === "ads" && Array.isArray(a) && a.length === 6) a.push("0");
                    if (
                      !Array.isArray(a) ||
                      a.length !== feed.values.length ||
                      !a.every((v) => typeof v === "string" && /^\d{0,12}(\.\d{1,8})?$/.test(v))
                    ) {
                      tell("No hay una simulación válida.");
                      return;
                    }
                    restore(a);
                    tell("Simulación recuperada.");
                  }
                  if (i === 2) {
                    localStorage.removeItem(key);
                    tell("Simulación borrada.");
                  }
                } catch {
                  tell("No se pudo acceder al almacenamiento.");
                }
              }}
            >
              {x}
            </button>
          ))}
        </details>
      )}
      <span role="status">{status}</span>
    </div>
  );
}
