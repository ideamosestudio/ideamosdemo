import { plates } from "./plates";
import s from "./plate.module.css";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const fmt = (x: number) => x.toLocaleString("es-AR", { maximumFractionDigits: 2 });
type Props = { kind: string; values: string[]; pick: number; result: string };
function chart(kind: string, v: string[]): [string, number][] | null {
  const [a, b, c, d, e] = v.map(Number);
  if (v.slice(0, kind === "tiendas" ? 5 : v.length).some((x) => !x || !Number.isFinite(+x) || +x < 0 || +x > 1e9))
    return null;
  if (kind === "tiendas")
    return [
      ["Woo · 12 meses", a + 12 * b],
      ["Tiendanube · 12 meses", c + 12 * (d + e)],
      ["Woo · 24 meses", a + 24 * b],
      ["Tiendanube · 24 meses", c + 24 * (d + e)],
    ];
  if (kind === "presupuesto")
    return [
      ["Desarrollo", a],
      ["Carga de fichas", b * c],
      ["Mantenimiento anual", 12 * d],
    ];
  if (kind === "automatizar")
    return [
      ["Tiempo liberado antes de revisar", a * b],
      ["Revisión", c * b],
      ["Consumo", d],
      ["Ahorro neto mensual", (a - c) * b - d],
    ];
  if (kind === "pauta" && b > 0 && c <= 100)
    return [0.5, 1, 2].map((x) => ["Pauta de $" + fmt(x * a), x * ((((a / b) * c) / 100) * d - a)]);
  return null;
}
export default function Plate({ kind, values: v, pick, result }: Props) {
  const data = chart(kind, v),
    photo = plates[kind];
  if (data) {
    const max = Math.max(1, ...data.map(([, n]) => Math.abs(n)));
    return (
      <div className={s.chart}>
        <b>{kind === "pauta" ? "Saldo después de publicidad" : "Comparación en pesos"}</b>
        {data.map(([label, n], i) => (
          <div key={i}>
            <span>{label}</span>
            <strong>
              {n < 0 ? "−" : ""}${fmt(Math.abs(n))}
            </strong>
            <i>
              <i
                style={{
                  width: (Math.abs(n) / max) * 100 + "%",
                  background: n < 0 ? "#ae321c" : i % 2 ? "#ff6b1a" : "#222",
                }}
              />
            </i>
          </div>
        ))}
      </div>
    );
  }
  if (kind === "logistica") {
    const cordoba = v[6] === "Rosario – Córdoba";
    return (
      <div className={s.draft}>
        <svg viewBox="0 0 450 225" role="img" aria-label={"Esquema de recorrido, sin escala. " + v[6]}>
          <g fill="none" stroke="#ffffff26" strokeWidth="1.5">
            <path d="M-3 70L91 59 146 5 206 112 305 103 395 32M-5 183L200 108 310 183 468 72M174 239L230 158 226 -4M10 11L120 123 84 232M458 210L314 136 356 0" />
            <path strokeWidth="8" stroke="#346073" d="M298 -10Q220 48 253 89T337 130L406 196L470 181" />
          </g>
          {["M64 46L136 79 182 75 235 109", "M235 109L282 140 296 161 373 185"].map((d, i) => (
            <path key={d} d={d} stroke={Number(!cordoba) === i ? "#ff7325" : "#aaa"} strokeWidth="4" fill="none" />
          ))}
          {[
            [64, 46],
            [235, 109],
            [373, 185],
          ].map(([x, y], i) => (
            <g key={x} transform={"translate(" + x + " " + y + ")"}>
              <circle r="7" strokeWidth="3" stroke="#141414" fill="white" />
              <text y={i === 2 ? 26 : -16} fill="white" fontSize="17" textAnchor="middle">
                {["Córdoba", "Rosario", "Buenos Aires"][i]}
              </text>
            </g>
          ))}
        </svg>
        <span>Recorrido ilustrativo · Sin escala</span>
      </div>
    );
  }
  if (kind === "metalurgicas") {
    const fold = v[3] === "Plegada";
    return (
      <div className={s.draft}>
        <svg viewBox="0 0 440 225" role="img" aria-label={"Ejemplo de plano. " + v[3]}>
          <g stroke="white" fill="none" strokeWidth="1.5">
            <path fill="#ffffff12" d="M80 48H308V177H80Z" />
            {[109, 278].map((x) =>
              [75, 148].map((y) => (
                <g key={x + y}>
                  <circle cx={x} cy={y} r="12" />
                  <path stroke="#ffffff65" d={"M" + (x - 20) + " " + y + "h40M" + x + " " + (y - 20) + "v40"} />
                </g>
              )),
            )}
            <path
              stroke="#ff7427"
              d="M80 38V15M308 38V15M80 24H163M225 24H308M68 48H48M68 177H48M56 48V97M56 128V177"
            />
            {fold && <path strokeDasharray="7 5" d="M80 110H308" stroke="#ff7427" />}
            <path strokeWidth={Math.min(10, Math.max(+v[1], 1))} d={fold ? "M350 80V149H403" : "M337 111h72"} />
          </g>
          <g textAnchor="middle" fontSize="16" fill="#ff985f">
            <text x="194" y="29">
              160
            </text>
            <text x="55" y="118">
              90
            </text>
            <text x="220" y="207">
              Medidas de ejemplo en mm
            </text>
          </g>
        </svg>
        <span>
          {v[0]} · {v[1] || "—"} mm · {v[3]}
        </span>
      </div>
    );
  }
  if (!photo) return null;
  return (
    <div className={s.frame} data-plate={kind}>
      <img loading="lazy" src={base + "/media/" + photo[0] + ".webp"} alt="" width="640" height="380" />
      <div key={pick}>
        <span>{photo[1]}</span>
        <b>{v.length ? result : photo[2 + pick]}</b>
      </div>
    </div>
  );
}
