"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { WHATSAPP_URL } from "../lib/whatsapp";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export default function FloatingWhatsApp() {
  const link = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const button = link.current;
    const footer = document.querySelector(".editorial-footer");
    if (!button || !footer || !window.IntersectionObserver) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        button.hidden = visible.size > 0;
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    observer.observe(footer);
    document
      .querySelectorAll(
        '[data-tool-panel],main[data-service] :is(#prueba,#propuesta),main[data-service]:not([data-service="pymes"]) > header',
      )
      .forEach((section) => observer.observe(section));
    let collision: IntersectionObserver | undefined;
    const targets = document.querySelectorAll("main :is(button, a, summary, input, textarea, select, video, h1, h2, h3, p, blockquote, output), main [data-reading], .work-note, main #catalogo fieldset, main #practica, main[data-sector] #demo, main #proyectos[aria-label], main #orientador, main #recupero");
    function resize() {
      collision?.disconnect();
      targets.forEach((el) => visible.delete(el));
      if (!button) return;
      button.hidden = visible.size > 0;
      if (innerWidth > 850) return;
      collision = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
          }
          button.hidden = visible.size > 0;
        },
        { rootMargin: `-${Math.max(0, innerHeight - 90)}px 0px 0px -${Math.max(0, innerWidth - 90)}px` },
      );
      targets.forEach((el) => collision?.observe(el));
    }
    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      collision?.disconnect();
      observer.disconnect();
      button.hidden = false;
    };
  }, [pathname]);
  return (
    <a
      ref={link}
      className="floating-whatsapp"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar a Ideamos por WhatsApp"
    >
      <span className="floating-whatsapp__label" aria-hidden="true">
        ¿Hablamos?
      </span>
      <img
        src={asset("/icons/whatsapp-floating.svg")}
        alt=""
        width="682"
        height="683"
        aria-hidden="true"
        decoding="async"
      />
    </a>
  );
}
