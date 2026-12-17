"use client";
import { useState } from "react";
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
  const checks = [
    ["Título", root.querySelector("title")?.textContent?.trim() ? "Detectado" : "Falta un título descriptivo"],
    [
      "Descripción",
      root.querySelector('meta[name="description" i]')?.getAttribute("content")?.trim()
        ? "Detectada"
        : "Revisá el resumen para buscadores",
    ],
    [
      "Pantalla móvil",
      root.querySelector('meta[name="viewport" i]')?.getAttribute("content")?.includes("device-width")
        ? "Ancho adaptable declarado"
        : "Revisá la configuración viewport",
    ],
    [
      "Título principal",
      root.querySelectorAll("h1").length === 1 && root.querySelector("h1")?.textContent?.trim()
        ? "Detectado"
        : "Revisá el encabezado principal",
    ],
    [
      "Imágenes",
      !images.length
        ? "Sin imágenes en el HTML"
        : missing
          ? missing + " sin atributo alt"
          : "Todas declaran alt. Revisá su contenido",
    ],
    [
      "Contacto",
      root.querySelector("form") ||
      links.some((a) =>
        /^(tel:|mailto:|https?:\/\/(wa.me|api.whatsapp.com)\/)/i.test(a.getAttribute("href") || ""),
      )
        ? "Formulario o enlace directo detectado"
        : "Comprobá cómo llegar al contacto",
    ],
  ];
  return checks;
}
export default function LocalReview() {
  const [checks, set] = useState<string[][]>();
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
        <dl aria-live="polite">
          {checks.map(([name, result], i) => {
            const issue = /Falta|Revis|sin atributo|No se/i.test(result) && !result.startsWith("Todas");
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
      )}
    </details>
  );
}
