"use client";
import { useRef, useState, useEffect } from "react";
import {
  getProfile,
  timing,
  profileKey,
  serviceGroups,
  prompts,
} from "./profiles";
import { advice } from "./advice";
import projects from "./projects.json";
import { selection, guides, offers } from "./catalog";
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
  id.includes("demo") ||
  ["aurea-propiedades", "ideamos-inmobiliarias-app"].includes(id);
export default function Studio({
  topic,
  context = topic,
}: {
  topic: string;
  context?: string;
}) {
  const [second, pick] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [, a, b] = selection(context);
  const key = second ? b : a;
  const [name, id, story] = projects[key];
  const demo = isDemo(key);
  const [service, choose] = useState(profileKey(guides[context] ?? context));
  const [kind] = selection(service);
  const [scope, setScope] = useState(0);
  const profile = getProfile(service)!;
  const bespoke = !!profile?.scope;
  const fields = [...(profile?.fields ?? []), timing];
  const [answers, answer] = useState<Record<string, string>>({});
  const values = Object.fromEntries(
    fields.map(([name, first]) => [name, answers[name] ?? first]),
  );
  const deadline = values[timing[0]];
  const [connect, integration] = useState(false),
    [ready, result] = useState(false);
  const [title, question, options, details] = offers[kind];
  const plan =
    !bespoke &&
    !connect &&
    !(kind === "store" && values.Inicio === "Migración de tienda") &&
    scope < 2 &&
    (kind === "web" || kind === "store")
      ? planPrices[scope + (kind === "store" ? 2 : 0)]
      : null;
  const solution =
    values.Inicio === "Migración de tienda"
      ? "Migración a WooCommerce"
      : service === "seo" && values.Necesidad === "Migración"
        ? "Migración con revisión SEO"
        : service === "ads"
          ? scope
            ? "Google Ads para vender online"
            : "Google Ads para recibir consultas"
          : values.Posventa
            ? "Catálogo con " +
              {
                Manuales: "manuales",
                "Repuestos por serie": "buscador de repuestos",
                "Asistencia técnica": "soporte técnico",
              }[values.Posventa]
            : profile?.scope
              ? profile.title
              : (plan?.name ?? (kind === "web" ? "Web a medida" : title));
  const [detail, questionToQuote] = advice(
    kind,
    scope,
    values,
    details[scope] ?? details[0],
  );
  const price = plan ? "Desde " + plan.price + " ARS" : "Presupuesto a medida";
  const next =
    values.Posventa && connect
      ? "Para darte un precio necesitamos saber cuántos modelos tenés y qué sistema querés conectar."
      : questionToQuote +
        (connect ? " ¿Con qué sistema lo querés conectar?" : "");
  const choices = [
    ...(!bespoke ? [options[scope]] : []),
    ...fields
      .filter(([label]) => label !== timing[0])
      .map(([label]) => label + ": " + values[label]),
    ...(connect ? ["Necesito conectarlo con mi sistema actual."] : []),
    ...(deadline !== "A definir"
      ? ["Plazo deseado: " + deadline.toLowerCase() + " (a confirmar)"]
      : []),
  ];
  const message = [
    "Hola, Ideamos. Quisiera pedir un presupuesto para este proyecto.",
    solution,
    ...choices,
    plan ? price + " (orientativo)" : "",
    "¿Me confirman el precio y el plazo?",
  ]
    .filter(Boolean)
    .join("\n");
  const report = [
    "• " + solution,
    detail,
    "• " + price,
    next,
    "• Mis respuestas",
    ...choices,
  ].join("\n");
  const track = (event: string) => {
    if (navigator.doNotTrack !== "1")
      window.dataLayer?.push({ event, servicio: kind, origen: topic });
  };

  useEffect(() => {
    const target = document.querySelector("main");
    if (!target) return;
    let tried = false;
    let origin = "directo";
    const emit = (event: string) =>
      window.dataLayer?.push({ event, pagina: topic, origen: origin });
    const mark = (event: Event) => {
      const el = event.target;
      if (!(el instanceof Element) || navigator.doNotTrack === "1") return;
      const click = event.type === "click";
      const control = el.closest("button,select,input,textarea,summary");
      const source = el.closest(
        "[data-practice],[data-compare],[data-review],#prueba,#demo,#catalogo,[data-tool-panel],.work-note,[data-reading],[data-focus]",
      );
      if (source && control && !tried) {
        tried = true;
        origin =
          source.id ||
          (source.hasAttribute("data-compare") ? "comparador" : "simulador");
        emit("ideamos_prueba");
      }
      if (
        click &&
        el.closest(
          "[data-portfolio] a,#proyectos article a,[data-studio] button[aria-pressed],a[href*='/casos-de-exito/']",
        )
      ) {
        const link = el.closest("a")?.getAttribute("href")?.split(/[?#]/)[0];
        origin =
          link?.split("/").filter(Boolean).pop() ||
          (el.closest("button")?.textContent ?? "proyecto").slice(0, 50);
        emit("ideamos_proyecto");
      }
      if (
        click &&
        el.closest(
          'a[href*="wa.me/"],a[href^="mailto:"],#hero form button[type=submit]',
        )
      ) {
        if (el.closest("form:invalid")) return;
        emit(
          el.closest('a[href^="mailto:"]')
            ? "ideamos_intencion_email"
            : "ideamos_intencion_whatsapp",
        );
        if (tried && el.closest('a[href*="wa.me/"]')) {
          window.dataLayer?.push({
            event: "simulacion_a_whatsapp",
            pagina: topic,
          });
          tried = false;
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
              <button
                type="button"
                key={x}
                aria-pressed={key === x}
                onClick={() => pick(i === 1)}
              >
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
      <dialog
        data-lenis-prevent=""
        ref={dialog}
        className={s.box}
        aria-labelledby="propuesta-titulo"
      >
        <div className={s.bar}>
          <span className={s.label}>
            {ready ? "Te recomendamos" : "Ideamos"}
          </span>
          <button type="button" onClick={() => dialog.current?.close()}>
            Cerrar
          </button>
        </div>
        <div className={s.body} data-result={ready}>
          <h2 id="propuesta-titulo" tabIndex={-1}>
            {ready ? solution : "¿Qué necesitás?"}
          </h2>
          {!ready ? (
            <>
              <p>
                {bespoke
                  ? "Contanos cómo trabajás para recomendarte qué incluir en tu web."
                  : "Elegí las opciones que más se acercan a tu proyecto. Podés cambiarlas después."}
              </p>
              <label>
                Servicio
                <select
                  value={service}
                  onChange={(e) => {
                    choose(e.target.value);
                    setScope(0);
                    answer({});
                    integration(false);
                  }}
                >
                  {Object.entries(serviceGroups).map(([group, ids]) => (
                    <optgroup label={group} key={group}>
                      {ids.map((id) => (
                        <option key={id} value={id}>
                          {getProfile(id)!.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
              <div className={s.fields}>
                {!bespoke && (
                  <label>
                    {question}
                    <select
                      value={scope}
                      onChange={(e) => setScope(+e.target.value)}
                    >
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
                    {prompts[label] ?? label}
                    <select
                      value={answers[label] ?? choices[0]}
                      onChange={(e) =>
                        answer({ ...answers, [label]: e.target.value })
                      }
                    >
                      {choices.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
              {!["inmobiliarias", "ads", "seo"].includes(service) && (
                <label className={s.check}>
                  <input
                    type="checkbox"
                    checked={connect}
                    onChange={(e) => integration(e.target.checked)}
                  />
                  Quiero conectar un sistema que ya uso.
                </label>
              )}
              <button
                type="button"
                className={s.action}
                onClick={() => switchView(true)}
              >
                Ver recomendación
              </button>
            </>
          ) : (
            <>
              <p>{detail}</p>
              <div className={s.quote}>
                <strong>{price}</strong>
                <p>{next}</p>
              </div>
              <details className={s.answers}>
                <summary>Ver mis respuestas</summary>
                <ul>
                  {choices.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
              <a
                className={s.action}
                href={
                  "https://wa.me/" +
                  WHATSAPP_NUMBER +
                  "?text=" +
                  encodeURIComponent(message)
                }
                onClick={() => track("clic_whatsapp_propuesta")}
                target="_blank"
                rel="noreferrer"
              >
                Pedir precio por WhatsApp
              </a>
              <div className={s.bar}>
                <button type="button" onClick={() => switchView(false)}>
                  Cambiar respuestas
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const { saveSheet } = await import("../worksheet");
                      await saveSheet("Recomendación de Ideamos", report);
                      track("descarga_propuesta");
                    } catch {
                      error(true);
                    }
                  }}
                >
                  Guardar PDF
                </button>
              </div>
              {failed && (
                <p role="alert">No pudimos guardar el PDF. Probá de nuevo.</p>
              )}
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
