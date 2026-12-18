"use client";
import Depth from "../../components/Depth";
import LandingSignals from "../../components/LandingSignals";
import Instrument, { Save, type Feed, type Channel } from "./Instrument";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";
import Studio from "../../components/studio/Studio";
import Workshop from "../../components/Workshop";

import { useEffect, useState } from "react";
import { Calculator, Manual, Audit } from "../[servicio]/Lab";
import LocalReview from "../rediseno-web/LocalReview";
import s from "./tools.module.css";
import lab from "../[servicio]/lab.module.css";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const items = [
  ["brief", "Planificar mi web", "¿Qué tendría que lograr tu web?", "diseno-web-para-pymes", "Ver planes y precios para pymes"],
  ["auditoria", "Revisar mi sitio", "¿Qué puede mejorar en tu página?", "rediseno-web", "Qué cambiar de mi web"],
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
    "Calcular horas de trabajo",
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
function Brief({ send }: Channel) {
  const labels = [
    "¿Qué vendés y a quién?",
    "¿Qué querés que haga el visitante?",
    "¿Qué tenés preparado?",
    "¿Qué sistemas usás?",
    "Plazo e inversión estimados",
  ];
  const [values, set] = useState(labels.map(() => ""));
  const filled = values.filter((v) => v.trim()).length;
  useEffect(
    () =>
      send?.({
        values: [],
        value: filled + " de 5",
        fraction: filled / 5,
        label: "Tu proyecto",
        detail: filled === 5 ? "Listo para descargar" : "Respuestas completas",
      }),
    [filled, send],
  );
  const [feedback, notify] = useState("");
  const storageKey = "ideamos:brief-local-v1";
  function draft(action: "save" | "load" | "clear") {
    try {
      if (action === "save") {
        localStorage.setItem(storageKey, JSON.stringify(values));
        notify("Borrador guardado en este navegador.");
      }
      if (action === "load") {
        const raw = localStorage.getItem(storageKey);
        if (!raw) {
          notify("No hay un borrador guardado.");
          return;
        }
        const data: unknown = JSON.parse(raw);
        if (
          !Array.isArray(data) ||
          data.length !== labels.length ||
          !data.every((x) => typeof x === "string" && x.length <= 600)
        )
          throw Error();
        if (values.some(Boolean) && !window.confirm("¿Reemplazar las respuestas actuales por el borrador?"))
          return;
        set(data);
        notify("Recuperamos tu borrador.");
      }
      if (action === "clear") {
        localStorage.removeItem(storageKey);
        notify("Borrador eliminado del navegador.");
      }
    } catch {
      notify("No pudimos acceder al almacenamiento del navegador. Podés guardar un PDF.");
    }
  }
  const text = labels.map((q, i) => q + "\n" + (values[i].trim() || "Por definir")).join("\n\n");
  return (
    <>
      <div className={s.progress}>
        <progress
          aria-label="Respuestas completadas"
          value={values.filter((v) => v.trim()).length}
          max={labels.length}
        />
        <span>
          {values.filter((v) => v.trim()).length} de {labels.length} respuestas
        </span>
      </div>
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
          await saveSheet("Planificar mi web", text);
        }}
      >
        Guardar como PDF
      </button>
      <details className={s.draft}>
        <summary>Seguir en otro momento</summary>
        <p>
          Si elegís guardar, las respuestas quedan en este navegador hasta que las borres. Evitá hacerlo en un
          equipo compartido.
        </p>
        <button onClick={() => draft("save")} disabled={!values.some((v) => v.trim())}>
          Guardar en este equipo
        </button>
        <button onClick={() => draft("load")}>Recuperar borrador</button>
        <button onClick={() => draft("clear")}>Borrar borrador</button>
        <p role="status">{feedback}</p>
      </details>
    </>
  );
}
const options = [
  ["¿Tenés WordPress?", "Sí, quiero conservarlo", "No necesito conservarlo"],
  ["Servidor y actualizaciones", "Tengo soporte técnico", "Prefiero un servicio alojado"],
  ["Operación", "Necesito reglas a medida", "Me sirven las funciones estándar"],
];
function Compare({ send, initial }: Channel) {
  const [a, choose] = useState(initial ?? ["", "", ""]);
  const total = a.filter(Boolean).length;
  useEffect(() => {
    const count = a.filter((v) => v === "1").length;
    send?.({
      values: a,
      label: "Criterios resueltos",
      value: total + " de 3",
      fraction: total / 3,
      detail: total === 3 ? (count >= 2 ? "Evaluá WooCommerce" : "Evaluá Tiendanube") : "Respondé para comparar",
      report:
        total === 3
          ? [
              ...options.map(([q, ...opts], i) => q + " · " + opts[+a[i] - 1]),
              count >= 2 ? "Evaluá WooCommerce" : "Evaluá Tiendanube",
            ].join("\n")
          : undefined,
    });
  }, [send, a, total]);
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
  const [stats, send] = useState<Feed>();
  const [revision, bump] = useState(0);
  const [snapshot, restore] = useState<string[]>();
  const channel = { send, initial: snapshot };
  const [i, select] = useState(0),
    [copied, copy] = useState(false);
  useEffect(() => {
    const sync = () => {
      if (location.hash === "#propuesta-inicial") return;
      if(location.hash!=="#brief")send(undefined);
      restore(undefined);
      bump((r) => r + 1);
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
  const feed =
    i === 0 && !stats
      ? { values: [], value: "0 de 5", fraction: 0, label: "Tu proyecto", detail: "Respuestas completas" }
      : stats;
  const [, label, title, path, cta] = items[i];
  return (
    <main id="inicio" data-landing="herramientas" data-tool-name={items[i][0]} data-native-scroll className={s.page}>
      <LandingSignals url={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Estuve usando «"+label+"». ¿Podemos revisar mi caso?")}/>
      <header data-parallax-zone=""><Depth/>
        <img data-relief="" className={s.instrument} key={items[i][0]} width="432" height="432" alt="" src={base+"/media/portadas/ideamos-"+[3,1,0,7,2,5][i]+".webp"}/>
        <small>Herramientas gratuitas de Ideamos</small>
        <h1>
          Ideamos <em>Lab</em>
        </h1>
        <p className={s.prompt}>{[
          "Definí qué debería lograr tu web.",
          "Detectá qué frena las consultas.",
          "Calculá cuánto invertir por venta.",
          "Elegí dónde vender tus productos.",
          "Medí el tiempo que podés recuperar.",
          "Revisá si tus clientes te encuentran."
        ][i]}</p>
        <nav aria-label="Elegir herramienta">
          {items.map(([key, name], n) => (
            <a key={key} id={key} href={"#" + key} aria-current={n === i ? "page" : undefined}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={[
                  "M5 2h10l4 4v16H5z M14 2v6h5 M8 12h8m-8 5h5",
                  "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6 M7 10l2 2 4-4",
                  "M3 20V9h4v11z M10 20V4h4v16z M17 20v-7h4v7z",
                  "M3 6h7v14H3z M14 3h7v17h-7z M5 10h3m8-3h3",
                  "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 7v6l4 2",
                  "M2 12Q12-3 22 12 12 27 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
                ][n]}/>
              </svg>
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
            <div id="resumen" tabIndex={-1}><Instrument feed={feed} index={i} /></div>
            <p>
              {
                [
                  "Respondé las preguntas y descargá un PDF con el resumen del proyecto.",
                  "Elegí un archivo HTML guardado en tu equipo. El análisis se hace en tu navegador.",
                  "Calculá cuántas ventas necesitás para cubrir lo que gastás en anuncios. Ingresá cuánto te queda por venta antes de descontar la publicidad.",
                  "Compará el mantenimiento, las reglas de venta y los costos a uno y dos años.",
                  "Estimá cuánto tiempo podés recuperar y en qué plazo se compensaría la inversión.",
                  "Separá lo que ya verificaste de lo que falta probar en Google y en los asistentes de IA.",
                ][i]
              }{" "}
            </p>
            <a href={base + "/" + path + "/" + (i===0?"#presupuesto":i===1?"#orientacion":i===5?"#inversion":"")}>{i===5&&feed?.fraction===1?"Evaluar el seguimiento mensual":i===4&&feed?.value==="0 h"?"Revisar el proceso con Ideamos":i===2&&feed?.value==="0"?"Revisar las búsquedas de mi campaña":cta}</a>
            {feed?.report && [2,3,4].includes(i) && <details className={s.share}>
              <summary>Consultar por este resultado</summary>
              <p>{feed.label} · {feed.value}. {feed.detail}</p>
              <a target="_blank" rel="noreferrer" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Usé la herramienta «"+label+"». ¿Podemos revisar este resultado? "+feed.label+" · "+feed.value+". "+feed.detail)}>Abrir WhatsApp con este resumen</a>
            </details>}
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
              {copied ? "Enlace copiado" : "Copiar enlace sin datos"}
            </button>
          </div>
          <div hidden={i !== 0} className={lab.card}>
            <Brief send={i === 0 ? send : undefined} />
          </div>
          {i > 0 && (
            <div className={s.panel}>
              {feed && [2,3,4].includes(i) && <button type="button" className={s.liveResult} aria-controls="resumen" onClick={()=>{
                document.getElementById("resumen")?.focus({preventScroll:true})
                document.getElementById("resumen")?.scrollIntoView({block:"center"})
              }}><span>{feed.label}</span><strong>{feed.value}</strong></button>}
              <div key={i + "-" + revision}>
                {i === 1 ? (
                  <div className={lab.card}>
                    <LocalReview send={send} />
                  </div>
                ) : i === 2 ? (
                  <Calculator kind="ads" {...channel} />
                ) : i === 3 ? (
                  <div className={lab.card}>
                    <Compare {...channel} />
                    <Workshop compact id="tiendas" />
                  </div>
                ) : i === 4 ? (
                  <div className={lab.card}>
                    <Manual {...channel} />
                  </div>
                ) : i === 5 ? (
                  <div>
                    <Audit {...channel} />
                    <p>
                      Para evaluar IA, repetí una consulta sin nombrar tu marca y verificá si cita tu URL y si
                      reproduce tus condiciones correctamente. La prueba es manual.
                    </p>
                  </div>
                ) : null}
              </div>
              <Save
                key={i}
                id={items[i][0]}
                title={label}
                feed={feed}
                restore={(v) => {
                  restore(v);
                  bump((r) => r + 1);
                }}
              />
            </div>
          )}
        </div>
      </section>
      <div style={{textAlign:"center",padding:"28px 6% 46px",background:"#111"}}><a href="#propuesta-inicial" style={{color:"#ff894e",fontWeight:700}}>Pedir una propuesta para mi empresa</a></div>
      <Studio editorial key={i} topic="herramientas" context={["pymes", "rediseno", "ads", "woocommerce", "ia", "seo"][i]} />
    </main>
  );
}
