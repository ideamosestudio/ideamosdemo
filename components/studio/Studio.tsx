"use client";
import { useRef, useState, useEffect } from "react";
import { getProfile, timing } from "./profiles";
import projects from "./projects.json";
import { selection, guides, offers, examples, type Kind } from "./catalog";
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
export default function Studio({ topic, context = topic }: { topic: string; context?: string }) {
  const [second, pick] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [start, a, b] = selection(context);
  const key = second ? b : a;
  const [name, id, story] = projects[key];
  const demo = isDemo(key);
  const [kind, choose] = useState<Kind>(start);
  const [scope, setScope] = useState(0);
  const profile = kind === start ? getProfile(guides[context] ?? context) : null;
  const bespoke = !!profile?.scope;
  const fields = [...(profile?.fields ?? []), timing];
  const [answers, answer] = useState<Record<string, string>>({});
  const selected = fields.map(([label, first]) => label + " · " + (answers[label] ?? first));

  const [connect, integration] = useState(false),
    [ready, result] = useState(false);
  const [title, question, options, details] = offers[kind];
  const plan =
    !bespoke &&
    !connect &&
    !(kind === "store" && answers.Inicio === "Migración de tienda") &&
    scope < 2 &&
    (kind === "web" || kind === "store")
      ? planPrices[scope + (kind === "store" ? 2 : 0)]
      : null;
  const price = plan
    ? plan.price + " ARS · Precio orientativo, sujeto a confirmación."
    : "A cotizar según el alcance.";
  const solution = profile?.scope ? profile.title : (plan?.name ?? (kind === "web" ? "Web a medida" : title));
  const detail =
    (profile?.scope || details[scope] || details[0]) +
    (connect ? " Revisamos la conexión con tu sistema y qué datos permite intercambiar." : "");
  const ref =
    profile?.example ??
    (kind === "catalog"
      ? ["vatten", "ideamos-inmobiliarias-app", "mr-ingenieria-estructural"][scope]
      : kind === start
        ? key
        : examples[kind]);
  const sample = projects[ref as keyof typeof projects];
  const reference = (isDemo(ref) ? "Demo del estudio · " : "Referencia de diseño · ") + sample[0];
  const choices = [...(!bespoke ? [options[scope]] : []), ...selected];
  const message = [solution, ...choices, detail, price, reference].join("\n");
  const track = (event: string) => {
    if (navigator.doNotTrack !== "1") window.dataLayer?.push({ event, servicio: kind, origen: topic });
  };

  useEffect(() => {
    const target = document.querySelector("main");
    if (!target) return;
    let tried = false;
    let origin = "directo";
    const emit = (event:string) => window.dataLayer?.push({event,pagina:topic,origen:origin});
    const mark = (event: Event) => {
      const el = event.target;
      if (!(el instanceof Element) || navigator.doNotTrack === "1") return;
      const click = event.type === "click";
      const control = el.closest("button,select,input,textarea,summary");
      const source = el.closest("[data-practice],[data-compare],[data-review],#prueba,#demo,#catalogo,[data-tool-panel],.work-note,[data-reading],[data-focus]");
      if (source && control && !tried) {
        tried=true;
        origin=source.id || (source.hasAttribute("data-compare")?"comparador":"simulador");
        emit("ideamos_prueba");
      }
      if(click && el.closest("[data-portfolio] a,#proyectos article a,[data-studio] button[aria-pressed],a[href*='/casos-de-exito/']")){
        const link=el.closest("a")?.getAttribute("href")?.split(/[?#]/)[0];
        origin=link?.split("/").filter(Boolean).pop() || (el.closest("button")?.textContent??"proyecto").slice(0,50);
        emit("ideamos_proyecto");
      }
      if(click && el.closest('a[href*="wa.me/"],a[href^="mailto:"],#hero form button[type=submit]')){
        if(el.closest("form:invalid")) return;
        emit(el.closest('a[href^="mailto:"]')?"ideamos_intencion_email":"ideamos_intencion_whatsapp");
        if(tried && el.closest('a[href*="wa.me/"]')) {
          window.dataLayer?.push({ event: "simulacion_a_whatsapp", pagina: topic });
          tried=false;
        }
      }
    };
    target.addEventListener("click", mark, true);
    target.addEventListener("change", mark, true);
    return () => {
      target.removeEventListener("click", mark, true);
      target.removeEventListener("change", mark, true);
    };
  }, [topic]);
  const [failed, error] = useState(false);
  function switchView(next: boolean) {
    result(next);
    error(false);
    if (next) track("propuesta_inicial");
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
            onClick={() => {
              track("abrir_propuesta");
              dialog.current?.showModal();
            }}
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
                {bespoke
                  ? "Definí el alcance antes de pedir un precio a medida."
                  : "Consultá el alcance y los precios publicados sin dejar tus datos."}
              </p>
              <label>
                Servicio
                <select
                  value={kind}
                  onChange={(e) => {
                    choose(e.target.value as Kind);
                    setScope(0);
                    answer({});
                    integration(false);
                  }}
                >
                  {Object.entries(offers).map(([k, v]) => (
                    <option key={k} value={k}>
                      {k === start && profile?.scope ? profile.title : v[0]}
                    </option>
                  ))}
                </select>
              </label>
              {!bespoke && (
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
              )}
              {fields.map(([label, ...choices]) => (
                <label key={label}>
                  {label}
                  <select
                    value={answers[label] ?? choices[0]}
                    onChange={(e) => answer({ ...answers, [label]: e.target.value })}
                  >
                    {choices.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
              ))}
              {(!profile ||
                !["Sitio inmobiliario", "Google Ads", "Posicionamiento orgánico"].includes(profile.title)) && (
                <label className={s.check}>
                  <input type="checkbox" checked={connect} onChange={(e) => integration(e.target.checked)} />
                  Necesito conectarlo con un sistema que ya uso.
                </label>
              )}
              <button type="button" className={s.action} onClick={() => switchView(true)}>
                Ver mi propuesta
              </button>
            </>
          ) : (
            <>
              <p style={{ whiteSpace: "pre-line" }}>{choices.join("\n")}</p>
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
                onClick={() => track("clic_whatsapp_propuesta")}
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
                      await saveSheet("Propuesta inicial", message + "\n" + sample[2]);
                      track("descarga_propuesta");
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
