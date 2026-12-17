"use client";
import { useRef, useState } from "react";
import projects from "./projects.json";
import { selection, offers, examples, type Kind } from "./catalog";
import { planPrices } from "../../lib/plan-prices";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";
import s from "./studio.module.css";
const path = (id: string, large = true) =>
  (process.env.NEXT_PUBLIC_BASE_PATH ?? "") +
  "/portfolio/assets/thumb" +
  (large ? "Large" : "") +
  "-" +
  id +
  ".webp";
const isDemo = (id: string) =>
  id.includes("demo") || ["aurea-propiedades", "ideamos-inmobiliarias-app"].includes(id);
export default function Studio({ topic }: { topic: string }) {
  const [second, pick] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [start, a, b] = selection(topic);
  const key = second ? b : a;
  const [name, id, story] = projects[key];
  const demo = isDemo(key);
  const [kind, choose] = useState<Kind>(start);
  const initial = /inmobiliarias|tokko/.test(topic)
    ? 1
    : /ingenieria|constructoras|obra|logistica|fletes|almat|redmix|estructural/.test(topic)
      ? 2
      : 0;
  const [scope, setScope] = useState(start === "catalog" ? initial : 0);
  const [connect, integration] = useState(false),
    [ready, result] = useState(false);
  const [title, question, options, details] = offers[kind];
  const plan =
    !connect && scope < 2 && (kind === "web" || kind === "store")
      ? planPrices[scope + (kind === "store" ? 2 : 0)]
      : null;
  const price = plan
    ? plan.price + " ARS · Precio orientativo, sujeto a confirmación."
    : "A cotizar según el alcance.";
  const solution = plan?.name ?? (kind === "web" ? "Web a medida" : title);
  const detail =
    (details[scope] ?? details[0]) +
    (connect ? " Revisamos la conexión con tu sistema y qué datos permite intercambiar." : "");
  const ref =
    kind === "catalog"
      ? ["vatten", "ideamos-inmobiliarias-app", "mr-ingenieria-estructural"][scope]
      : kind === start
        ? key
        : examples[kind];
  const sample = projects[ref as keyof typeof projects];
  const reference = (isDemo(ref) ? "Demo del estudio · " : "Referencia de diseño · ") + sample[0];
  const message = [solution, options[scope], detail, price, reference, sample[2]].join("\n");
  const [failed, error] = useState(false);
  function switchView(next: boolean) {
    result(next);
    error(false);
    if (next && navigator.doNotTrack !== "1") window.gtag?.("event", "propuesta_inicial", { servicio: kind });
    requestAnimationFrame(() => {
      dialog.current?.scrollTo(0, 0);
      dialog.current?.querySelector<HTMLElement>("h2")?.focus();
    });
  }
  return (
    <div className={s.studio} data-studio={topic} id="propuesta-inicial">
      <div className={s.spread}>
        <div className={s.copy}>
          <span className={s.label}>
            {demo
              ? "Demo del estudio"
              : topic === "ia"
                ? "Procesos para automatizar"
                : topic === "inmobiliarias"
                  ? "Cómo mostrar un espacio"
                  : topic === "ads"
                    ? "Páginas de destino"
                    : "Decisiones de diseño"}
          </span>
          <div aria-live="polite">
            <h2>{name}</h2>
            <p>{story}</p>
          </div>
          <div className={s.tabs} role="group" aria-label="Ver otro ejemplo">
            {[a, b].map((x, i) => (
              <button type="button" key={x} aria-pressed={key === x} onClick={() => pick(i === 1)}>
                {projects[x][0]}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={s.action}
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            Armar mi presupuesto
          </button>
        </div>
        <div className={s.stage}>
          <img
            key={id}
            src={path(id)}
            srcSet={path(id, false) + " 480w, " + path(id) + " 1200w"}
            sizes="(max-width:760px) 90vw, 52vw"
            loading="lazy"
            alt={"Vista del sitio de " + name}
          />
        </div>
      </div>
      <dialog data-lenis-prevent="" ref={dialog} className={s.box} aria-labelledby="propuesta-titulo">
        <div className={s.bar}>
          <span className={s.label}>Ideamos</span>
          <button type="button" onClick={() => dialog.current?.close()}>
            Cerrar
          </button>
        </div>
        <div className={s.body}>
          <h2 id="propuesta-titulo" tabIndex={-1}>
            {ready ? solution : "¿Qué necesitás?"}
          </h2>
          {!ready ? (
            <>
              <p>
                Elegí una opción para ver el alcance y el precio cuando hay una tarifa publicada. No hace falta
                dejar tus datos.
              </p>
              <label>
                Servicio
                <select
                  value={kind}
                  onChange={(e) => {
                    choose(e.target.value as Kind);
                    setScope(0);
                  }}
                >
                  {Object.entries(offers).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v[0]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {question}
                <select value={scope} onChange={(e) => setScope(+e.target.value)}>
                  {options.map((x, i) => (
                    <option key={x} value={i}>
                      {x}
                    </option>
                  ))}
                </select>
              </label>
              <label className={s.check}>
                <input type="checkbox" checked={connect} onChange={(e) => integration(e.target.checked)} />
                Necesito conectarlo con un sistema que ya uso.
              </label>
              <button type="button" className={s.action} onClick={() => switchView(true)}>
                Ver mi propuesta
              </button>
            </>
          ) : (
            <>
              <p>{options[scope]}</p>
              <strong>{price}</strong>
              <p>{detail}</p>
              <div className={s.ref}>
                <b>{reference}</b>
                <p>{sample[2]}</p>
              </div>
              <a
                className={s.action}
                href={
                  "https://wa.me/" +
                  WHATSAPP_NUMBER +
                  "?text=" +
                  encodeURIComponent("Hola, Ideamos. ¿Podemos revisar esta propuesta?\n" + message)
                }
                target="_blank"
                rel="noreferrer"
              >
                Consultar por WhatsApp
              </a>
              <div className={s.bar}>
                <button type="button" onClick={() => switchView(false)}>
                  Editar
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const { saveSheet } = await import("../worksheet");
                      await saveSheet("Propuesta inicial", message);
                    } catch {
                      error(true);
                    }
                  }}
                >
                  Guardar PDF
                </button>
              </div>
              {failed && <p role="alert">No pudimos guardar el PDF. Probá de nuevo.</p>}
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
