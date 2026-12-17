"use client";
import type {Channel} from "../herramientas/Instrument";
import { useState,useEffect } from "react";
import s from "./page.module.css";
import { measure } from "../diseno-web-industrial/Journey";

function review(html: string) {
  // The template content stays inert and is never mounted in the document.
  const template = document.createElement("template");
  template.innerHTML = html;
  const root = template.content;
  if (!root.querySelector("title,main,section,h1,p,div,article")) throw Error();
  const links = [...root.querySelectorAll("a[href]")];
  const images = root.querySelectorAll("img");
  const missing = root.querySelectorAll("img:not([alt])").length;
  const hasContact =
    root.querySelector("form") ||
    links.some((a) => /^(tel:|mailto:|https?:\/\/(wa.me|api.whatsapp.com)\/)/i.test(a.getAttribute("href") || ""));
  function check(name: string, ok: unknown, pass: string, fail: string) {
    return { name, result: ok ? pass : fail, issue: !ok, applies: true };
  }
  return [
    check("Título", root.querySelector("title")?.textContent?.trim(), "Detectado", "Falta un título descriptivo"),
    check(
      "Descripción",
      root.querySelector('meta[name="description" i]')?.getAttribute("content")?.trim(),
      "Detectada",
      "Revisá el resumen para buscadores",
    ),
    check(
      "Pantalla móvil",
      root.querySelector('meta[name="viewport" i]')?.getAttribute("content")?.includes("device-width"),
      "Ancho adaptable declarado",
      "Revisá la configuración viewport",
    ),
    check(
      "Título principal",
      root.querySelectorAll("h1").length === 1 && root.querySelector("h1")?.textContent?.trim(),
      "Detectado",
      "Revisá el encabezado principal",
    ),
    images.length
      ? check("Imágenes", !missing, "Todas declaran alt. Revisá su contenido", missing + " sin atributo alt")
      : { name: "Imágenes", result: "Sin imágenes en el HTML", issue: false, applies: false },
    check("Contacto", hasContact, "Formulario o enlace directo detectado", "Comprobá cómo llegar al contacto"),
  ];
}
export default function LocalReview({send}:Channel={}) {
  const [checks, set] = useState<ReturnType<typeof review>>();
  const total = checks?.filter((c) => c.applies).length ?? 0;
  const count = checks?.filter((c) => c.issue).length ?? 0;
  useEffect(()=>send?.({values:[],label:"Lectura del código",value:checks?(total-count)+" de "+total:"HTML",fraction:total?(total-count)/total:0,detail:checks?"Controles sin alertas":"El archivo queda en tu dispositivo.",report:checks?.map(c=>c.name+" · "+c.result).join("\n")}),[send,checks,count,total])
  const [error, fail] = useState(false);
  return (
    <details className={s.local}>
      <summary>Revisar un archivo HTML sin Google</summary>
      <p>
        Guardá la página desde tu navegador y elegí su archivo .html. Se lee en este dispositivo. Esta revisión
        detecta elementos del código guardado. La velocidad y la experiencia real requieren una prueba en vivo.
      </p>
      <input
        type="file"
        aria-label="Archivo HTML para revisar"
        accept=".html,.htm,text/html"
        onChange={async (e) => {
          const el = e.currentTarget;
          const file = el.files?.[0];
          if (!file) return;
          fail(false);
          set(undefined);
          try {
            if (file.size > 5000000 || !/[.]html?$/i.test(file.name)) throw Error();
            const html = await file.text();
            if (file !== el.files?.[0]) return;
            set(review(html));
            measure("html_review", { checks: 6 });
          } catch {
            fail(true);
          }
          el.value = "";
        }}
      />
      {error && <p role="alert">Elegí una página HTML válida de hasta 5 MB.</p>}
      {checks && (
        <div aria-live="polite">
          <strong>
            {count
              ? count + " de " + total + " puntos para revisar"
              : "Sin alertas en los " + total + " puntos evaluados"}
          </strong>
          <progress
            aria-label="Puntos sin alertas"
            style={{ display: "block", width: "100%", accentColor: "#ff681d" }}
            max={total}
            value={total - count}
          />
          <dl>
            {checks.map(({ name, result, issue }, i) => {
              return (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    {issue && (
                      <strong style={{ color: "#a63d05" }}>
                        {[0, 2, 3, 5].includes(i) ? "Prioritario · " : "Mejora · "}
                      </strong>
                    )}
                    {result}
                    {issue && (
                      <p>
                        {
                          [
                            "Nombrá el servicio y el negocio para identificar la pestaña.",
                            "Resumí el beneficio de visitar esta página.",
                            "Ajustá el viewport y probá la pantalla a 360 px.",
                            "Usá un título principal que identifique la oferta.",
                            "Describí las imágenes informativas. Las decorativas llevan alt vacío.",
                            "Ofrecé un contacto directo y comprobá el destino.",
                          ][i]
                        }
                      </p>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
          <strong style={{ display: "block", marginTop: 28 }}>Probalo en el celular</strong>
          <p>Estas dos pruebas requieren una persona. No se incluyen en el resultado automático.</p>
          {[
            "Puedo leer qué ofrece la empresa sin ampliar la pantalla.",
            "El botón de contacto abre la conversación o el formulario correcto.",
          ].map((item) => (
            <label key={item} className={s.manual}>
              <input type="checkbox" />
              {item}
            </label>
          ))}
        </div>
      )}
    </details>
  );
}
