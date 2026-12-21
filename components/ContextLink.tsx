"use client";
import { useEffect, useState } from "react";
import { WHATSAPP_NUMBER } from "../lib/whatsapp";
import { sectors } from "../lib/industrial-sectors";
import s from "./agreement.module.css";
const key = "ideamos:sector";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export default function ContextLink({ kind }: { kind: string }) {
  const [last, set] = useState("");
  useEffect(() => {
    if (navigator.doNotTrack === "1") return;
    try {
      if (sectors.some((x) => x.slug === kind) || kind === "industrial") sessionStorage.setItem(key, kind);
      else {
        const stored = sessionStorage.getItem(key);
        const frame = requestAnimationFrame(() => set(stored ?? ""));
        return () => cancelAnimationFrame(frame);
      }
    } catch {}
  }, [kind]);
  if (!last || !["ads", "seo", "ia", "sistemas", "pymes"].includes(kind)) return null;
  const item = sectors.find((x) => x.slug === last);
  const field = item?.name ?? "Industria";
  const subject = (
    {
      ads: "Google Ads",
      seo: "posicionamiento",
      ia: "automatizaciones",
      sistemas: "un sistema a medida",
      pymes: "diseño web",
    } as Record<string, string>
  )[kind];
  return (
    <div className={s.context}>
      <small>Para tu sector · {field}</small>
      <p>{item?.example ?? "Necesito cotizar un rodillo galvanizado de 600 mm."}</p>
      <a href={base + "/diseno-web-industrial/" + (item ? item.slug + "/#caso" : "#proyectos")}>
        Ver proyecto relacionado
      </a>
      <a
        className="site-cta site-cta-outline site-cta-outline-light"
        href={
          "https://wa.me/" +
          WHATSAPP_NUMBER +
          "?text=" +
          encodeURIComponent(
            "Hola, Ideamos. Mi sector es " + field + ". Quisiera consultar por " + subject + ".",
          )
        }
      >
        Consultar por {subject}
      </a>
      <button
        onClick={() => {
          set("");
          try {
            sessionStorage.removeItem(key);
          } catch {}
        }}
      >
        Olvidar sector
      </button>
    </div>
  );
}
