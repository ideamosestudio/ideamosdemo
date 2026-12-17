"use client";
import Workshop from "../../components/Workshop";

import { useEffect, useState } from "react";
import { Calculator, Manual, Audit } from "../[servicio]/Lab";
import LocalReview from "../rediseno-web/LocalReview";
import s from "./tools.module.css";
import lab from "../[servicio]/lab.module.css";
import ArrowIcon from "../../components/ArrowIcon";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const items = [
  [
    "brief",
    "Brief para tu web",
    "¿Qué tendría que lograr tu web?",
    "diseno-web-para-pymes",
    "Planificar mi web",
  ],
  ["auditoria", "Auditor de HTML", "¿Qué falta en el código de tu web?", "rediseno-web", "Evaluar un rediseño"],
  ["ads", "Inversión en Ads", "¿Cuánto podés pagar por una venta?", "agencia-google-ads", "Revisar mi campaña"],
  [
    "tiendas",
    "Comparar tiendas",
    "¿WooCommerce o Tiendanube?",
    "desarrollo-tiendas-woocommerce",
    "Ver una tienda en acción",
  ],
  [
    "tiempo",
    "Tareas manuales",
    "¿Cuánto cuesta cargar el mismo dato dos veces?",
    "automatizacion-de-procesos-con-ia",
    "Evaluar una automatización",
  ],
  [
    "visibilidad",
    "Google e IA",
    "¿Pueden encontrar y citar tu web?",
    "agencia-posicionamiento-seo",
    "Evaluar mi posicionamiento",
  ],
];
function Brief() {
  const labels = [
    "¿Qué vendés y a quién?",
    "¿Qué querés que haga el visitante?",
    "¿Qué tenés preparado?",
    "¿Qué sistemas usás?",
    "Plazo e inversión estimados",
  ];
  const [values, set] = useState(labels.map(() => ""));
  const text = labels.map((q, i) => q + "\n" + (values[i].trim() || "Por definir")).join("\n\n");
  return (
    <>
      {labels.map((q, i) => (
        <label key={q}>
          {q}
          <textarea
            rows={2}
            maxLength={600}
            value={values[i]}
            onChange={(e) => set(values.map((v, j) => (i === j ? e.target.value : v)))}
          />
        </label>
      ))}
      <button
        disabled={!values.some((v) => v.trim())}
        onClick={() => {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
          a.download = "Brief-Ideamos.txt";
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }}
      >
        Descargar mi brief
      </button>
      <button
        disabled={!values.some((v) => v.trim())}
        onClick={async () => {
          const { saveSheet } = await import("../../components/worksheet");
          await saveSheet("Brief para tu web", text);
        }}
      >
        Guardar como PDF
      </button>
    </>
  );
}
function Compare() {
  const [a, choose] = useState(["", "", ""]);
  const options = [
    ["¿Tenés WordPress?", "Sí, quiero conservarlo", "No necesito conservarlo"],
    ["Servidor y actualizaciones", "Tengo soporte técnico", "Prefiero un servicio alojado"],
    ["Operación", "Necesito reglas a medida", "Me sirven las funciones estándar"],
  ];
  const woo = a.filter((v) => v === "1").length >= 2;
  return (
    <>
      {options.map(([q, ...opts], i) => (
        <label key={q}>
          {q}
          <select value={a[i]} onChange={(e) => choose(a.map((v, j) => (i === j ? e.target.value : v)))}>
            <option value="">Elegí una opción</option>
            {opts.map((o, j) => (
              <option key={o} value={j + 1}>
                {o}
              </option>
            ))}
          </select>
        </label>
      ))}
      <output>
        {a.every(Boolean) ? (
          <>
            Evaluá primero <b>{woo ? "WooCommerce" : "Tiendanube"}</b>.{" "}
            {woo
              ? "Podés controlar el código y las integraciones. Incluí mantenimiento y hosting."
              : "El alojamiento está incluido. Revisá los costos del plan y las aplicaciones."}{" "}
            {a[2] === "1" && "Probá la regla más compleja antes de migrar."}
          </>
        ) : (
          "Cada respuesta suma un punto para una plataforma. Es una orientación inicial."
        )}
      </output>
      <a href={base + "/blog/tiendas-online/woocommerce-vs-tiendanube/"}>Comparar costos y responsabilidades</a>
    </>
  );
}
export default function Tools() {
  const [i, select] = useState(0),
    [copied, copy] = useState(false);
  useEffect(() => {
    const sync = () => {
      select(
        Math.max(
          0,
          items.findIndex(([id]) => "#" + id === location.hash),
        ),
      );
      copy(false);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const [, label, title, path, cta] = items[i];
  return (
    <main id="inicio" data-native-scroll className={s.page}>
      <header>
        <img className={s.desk} alt="" src={base+"/media/blog/materiales.webp"} fetchPriority="high"/>
        <small>Ideamos / Recursos gratuitos</small>
        <h1>
          Antes de invertir<em>.</em>
        </h1>
        <nav aria-label="Elegir herramienta">
          {items.map(([key, name], n) => (
            <a key={key} id={key} href={"#" + key} aria-current={n === i ? "page" : undefined}>
              {name}
            </a>
          ))}
        </nav>
      </header>
      <section data-tool-panel className={lab.lab}>
        <div>
          <div>
            <small>{label}</small>
            <h2>{title}</h2>
            <img
              className={s.art} data-light={i===3}
              src={
                base +
                "/media/" +
                [
                  "industrial-consulta",
                  "rediseno/monitor-640",
                  "servicios/ads",
                  "industrial-store",
                  "servicios/sistemas",
                  "industrial-busqueda",
                ][i] +
                ".webp"
              }
              alt=""
              width="320"
              height="210"
            />
            <p>
              {
                [
                  "Reuní las decisiones del proyecto y descargá un PDF para compartir con tu equipo.",
                  "Elegí un archivo HTML guardado en tu equipo. El análisis se hace en tu navegador.",
                  "Calculá cuántas ventas cubren la pauta. Usá el margen de una venta, sin descontar dos veces la publicidad.",
                  "Compará el mantenimiento, las reglas de venta y los costos a uno y dos años.",
                  "Estimá cuánto tiempo podés recuperar y en qué plazo se compensaría la inversión.",
                  "Separá lo que ya verificaste de lo que falta probar en Google y en los asistentes de IA.",
                ][i]
              }{" "}
              El enlace comparte solo la herramienta.
            </p>
            <a href={base + "/" + path + "/"}>
              {cta}
              <ArrowIcon />
            </a>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(location.origin + location.pathname + "#" + items[i][0]);
                  copy(true);
                } catch {
                  window.prompt("Copiá este enlace", location.origin + location.pathname + "#" + items[i][0]);
                }
              }}
            >
              {copied ? "Enlace copiado" : "Copiar enlace"}
            </button>
          </div>
          <div hidden={i !== 0} className={lab.card}>
            <Brief />
          </div>
          {i === 1 ? (
            <div className={lab.card}>
              <LocalReview />
            </div>
          ) : i === 2 ? (
            <Calculator kind="ads" />
          ) : i === 3 ? (
            <div className={lab.card}>
              <Compare />
              <Workshop compact id="tiendas" />
            </div>
          ) : i === 4 ? (
            <div className={lab.card}>
              <Manual />
            </div>
          ) : i === 5 ? (
            <div>
              <Audit />
              <p>
                Para evaluar IA, repetí una consulta sin nombrar tu marca y verificá si cita tu URL y si
                reproduce tus condiciones correctamente. La prueba es manual.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
