"use client";

import { useEffect } from "react";
import { signal } from "../lib/measurement";
import { WHATSAPP_URL } from "../lib/whatsapp";

// Only mounted on the new service, tool and case pages.
// Do not read user-entered values, campaign IDs or message text.
export default function LandingSignals({ url }: { url?: string }) {
  // Keep shared links and shortcuts usable when their target is inside a disclosure.
  useEffect(() => {
    function reveal(hash: string) {
      const target = document.getElementById(hash.slice(1));
      if (!target?.closest("main[data-landing]")) return;
      let changed = false;
      for (let el = target.parentElement; el; el = el.parentElement) {
        if (el instanceof HTMLDetailsElement && !el.open) {
          el.open = true;
          changed = true;
        }
      }
      if (changed) requestAnimationFrame(() => target.scrollIntoView({block:"start",behavior:"instant"}));
    }
    function onHash() { reveal(location.hash); }
    function onClick(event: MouseEvent) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (link && link.hash) reveal(link.hash);
    }
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    if (!url) return;
    const a = document.querySelector<HTMLAnchorElement>("a.floating-whatsapp");
    if (!a || a.href !== WHATSAPP_URL) return;
    a.href = url;
    return () => {
      if (a.href === url) a.href = WHATSAPP_URL;
    };
  }, [url]);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("main[data-landing]");
    if (!root || navigator.doNotTrack === "1") return;
    const page = root.dataset.landing!;
    const params = new URLSearchParams(location.search);
    const campaign = ["gclid", "wbraid", "gbraid"].some((k) => params.has(k))
      ? "google_ads"
      : params.has("utm_source")
        ? "utm"
        : !document.referrer
          ? "sin_referente"
          : new URL(document.referrer).origin === location.origin
            ? "interno"
            : "externo";
    const key = "ideamos:recorrido";
    let prior = "";
    try {
      const record = JSON.parse(sessionStorage.getItem(key) || "null");
      if (
        record?.until > Date.now() &&
        /^[a-z0-9-]{1,64}$/.test(record.slug) &&
        record.slug !== page
      )
        prior = record.slug;
      sessionStorage.setItem(
        key,
        JSON.stringify({ slug: page, until: Date.now() + 1800000 }),
      );
    } catch {
      /* Private browsing can disable storage. */
    }
    const seen = new Set<string>();
    const events = new AbortController();
    const opts = { capture: true, signal: events.signal };
    const area = (el: Element) =>
      el.closest(".floating-whatsapp")
        ? "flotante"
        : el.closest("[data-tool-panel]")
          ? "herramienta"
          : el.closest("dialog")
            ? "ventana"
            : el.closest("section[id],article[id],aside[id],div[data-studio]")
                ?.id ||
              (el.closest("header")
                ? "portada"
                : el.closest("nav")
                  ? "navegacion"
                  : "contenido");
    function send(name: string, place: string, detail = "", once = false) {
      const id = [name, place, detail].join("|");
      if (once && seen.has(id)) return;
      seen.add(id);
      signal(name, {
        pagina: page,
        ubicacion: place,
        entrada: campaign,
        detalle: detail,
        anterior: prior || "sin_paso_previo",
      });
    }
    const stage = new Map<HTMLFormElement, string>();
    function finish(e: Event) {
      if (e.target instanceof HTMLFormElement) stage.delete(e.target);
    }
    function flush() {
      stage.forEach((field, form) =>
        send("consulta_incompleta", area(form), field),
      );
      stage.clear();
    }
    function onEvent(e: Event) {
      const el = e.target;
      if (!(el instanceof Element)) return;
      const zone = area(el);
      if (!root!.contains(el) && zone !== "flotante") return;
      if (e.type === "click") {
        if (el.closest("#propuesta a[href*='wa.me']"))
          stage.forEach((_, form) => {
            if (form.closest("#propuesta")) stage.delete(form);
          });
        if (
          el.closest(
            "[data-tool-panel] a[href*='wa.me'],#prueba a[href*='wa.me']",
          )
        )
          send("simulacion_consultada", zone, root!.dataset.toolName || page);
        const a = el.closest("a");
        if (a?.dataset.work) send("proyecto_elegido", zone, a.dataset.work);
        if (el.closest("[data-result=true] a[href*='wa.me']"))
          send(
            "propuesta_consultada",
            zone,
            el.closest<HTMLElement>("[data-plan-name]")?.dataset.planName,
          );
        if (
          el.closest(
            "#prueba button,#demo button,#catalogo button,[data-tool-panel] button,#calculadora button,#orientador button",
          )
        )
          send("simulador_usado", zone, root!.dataset.toolName || page, true);
        if (a?.hostname === "wa.me") {
          send(
            "contacto_ubicacion",
            zone,
            a.closest("form")
              ? "formulario"
              : a.closest("aside")
                ? "resumen"
                : "enlace",
          );
          flushCompleted(a);
        } else if (
          a?.pathname.includes("/casos-de-exito/") &&
          a.origin === location.origin
        ) {
          send(
            "proyecto_elegido",
            zone,
            a.pathname.split("/").filter(Boolean).pop() || "directorio",
          );
        }
        if (el.closest('button[aria-haspopup="dialog"]'))
          send("demo_abierta", zone, "", true);
      }
      if (e.type === "play" && el instanceof HTMLVideoElement && !el.autoplay)
        send(
          "video_iniciado",
          zone,
          el.currentSrc.split("/").pop()?.split("?")[0] || "video",
          true,
        );
      if (e.type === "ended" && el instanceof HTMLVideoElement && !el.autoplay)
        send(
          "video_completo",
          zone,
          el.currentSrc.split("/").pop()?.split("?")[0] || "video",
          true,
        );
      if (e.type !== "input" && e.type !== "change") return;
      if (
        e.type === "change" &&
        el instanceof HTMLSelectElement &&
        el.dataset.plan
      )
        send(
          "plan_elegido",
          zone,
          ["landing", "web", "tienda_base", "tienda_pyme"][el.selectedIndex],
          true,
        );
      const form = el.closest("form");
      if (form && el.matches("input:not([type=hidden]),textarea,select")) {
        if (!stage.has(form)) send("consulta_iniciada", zone);
        stage.set(
          form,
          ["nombre", "empresa", "telefono", "mensaje", "email"].includes(
            el.getAttribute("name") || "",
          )
            ? el.getAttribute("name")!
            : el.tagName.toLowerCase(),
        );
      }
      if (
        el.closest(
          "#prueba,#demo,#catalogo,[data-tool-panel],#orientador,#cotizador,#calculadora",
        )
      ) {
        const tool = root!.dataset.toolName || page;
        send("simulador_usado", zone, tool, true);
        const result = el.closest("section")?.querySelector("output,#resumen");
        if (result && e.type === "change") {
          const box = result.getBoundingClientRect();
          if (
            !result.closest("[data-valid=false]") &&
            box.height &&
            box.top < innerHeight &&
            box.bottom > 70
          )
            send("resultado_visto", zone, tool, true);
        }
      }
    }
    function flushCompleted(el: Element) {
      const f = el.closest("form");
      if (f) stage.delete(f);
    }
    if (campaign === "google_ads" || campaign === "utm")
      send("entrada_campana", "portada", campaign, true);
    const observed = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (!entry.isIntersecting || entry.intersectionRatio < 0.2) continue;
          if (el.matches("output,#resumen")) {
            const tool = root!.dataset.toolName || page;
            if (
              !el.closest("[data-valid=false]") &&
              seen.has(["simulador_usado", area(el), tool].join("|"))
            )
              send("resultado_visto", area(el), tool, true);
          } else if (el.dataset.work)
            send("proyecto_visto", area(el), el.dataset.work, true);
          else send("bloque_visto", area(el), el.id, true);
        }
      },
      { threshold: 0.2 },
    );
    root
      .querySelectorAll(
        "[data-work],#proyectos,#clientes,#precios,#prueba output,#demo output,[data-tool-panel] output,#resumen",
      )
      .forEach((el) => observed.observe(el));
    for (const type of ["click", "change", "input", "play", "ended"])
      document.addEventListener(type, onEvent, opts);
    for (const type of ["lead-finished", "ideamos-contacto"])
      root.addEventListener(type, finish, opts);
    window.addEventListener("pagehide", flush, opts);
    return () => {
      events.abort();
      observed.disconnect();
      flush();
    };
  }, []);
  return null;
}
