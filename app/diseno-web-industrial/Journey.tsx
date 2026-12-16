"use client";

import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";

declare global {
  interface Window {
    gtag?: (command: string, name: string, params: Record<string, string | number>) => void;
  }
}

// Use the Google tag already configured by DeferredAnalytics / GTM.
// Queue the standard gtag command even when the container is still loading.
function command(...args: [string, string, Record<string, string | number>]) {
  if (window.gtag) return window.gtag(...args);
  // GTM distinguishes gtag commands (Arguments) from plain dataLayer arrays.
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

export function measure(event: string, params: Record<string, string | number>) {
  command("event", "industrial_" + event, { ...params, send_to: "G-PZH5K8NS3P" });
}

const report: Parameters<typeof useReportWebVitals>[0] = ({name, value, rating}) => {
  if (["LCP", "INP", "CLS"].includes(name)) {
    measure("vital", { metric_name: name, metric_value: Number(value.toFixed(4)), rating });
  }
};

export function Journey({message, company, goal}: {message: string; company: string; goal: string}) {
  useReportWebVitals(report);
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(`a[href^="https://wa.me/${WHATSAPP_NUMBER}"]`))
      .filter(link => !link.closest("#propuesta"));
    const original = links.map(link => link.href);
    if (message) links.forEach(link => {
      link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    });

    function click(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link || event.defaultPrevented) return;
      if (link.hostname === "wa.me") {
        const section = link.closest("section");
        const placement = section?.id || (section ? "hero" : link.closest("footer") ? "footer" : "floating");
        measure("contact_intent", { placement, company, goal: link.closest("#propuesta") && !goal ? "consulta" : goal });
      } else if (link.dataset.client) {
        measure("testimonial", { client: link.dataset.client });
      } else if (link.closest("#proyectos article")) {
        measure("project", { project: link.closest("article")?.querySelector("h3")?.textContent ?? "", destination: link.hostname });
      }
    }
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("click", click);
      links.forEach((link, i) => { link.href = original[i]; });
    };
  }, [message, company, goal]);
  return null;
}
