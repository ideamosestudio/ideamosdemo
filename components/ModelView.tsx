"use client";
import { useEffect, useState, useRef } from "react";
import s from "./model.module.css";
export default function ModelView({ color }: { color?: number }) {
  const [open, toggle] = useState(false);
  const [status, set] = useState("Cargando vista 3D…");
  const canvas = useRef<HTMLCanvasElement>(null);
  const zoom=useRef<HTMLInputElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const engine = color === undefined;
  useEffect(() => {
    if (!open) return;
    let alive = true,
      clean: (() => void) | undefined;
    import("./product-render")
      .then((m) => {
        if (!alive || !canvas.current || !range.current) return;
        clean = m.mount(canvas.current, range.current, color, zoom.current);
        set(engine ? (matchMedia("(prefers-reduced-motion: reduce)").matches?"Despiece · Arrastrá para girar":"Desplazate para separar las piezas") : "Modelo conceptual · Arrastrá para girar");
      })
      .catch(() => {
        if (alive) set("Vista 3D no disponible en este dispositivo.");
      });
    return () => {
      alive = false;
      clean?.();
    };
  }, [open, color, engine]);
  return (
    <div className={s.viewer} data-engine={engine} data-open={open}>
      {open && (
        <>
          {!engine&&<label className={s.zoom}>Zoom<input type="range" min="100" max="180" step="5" defaultValue="100" ref={zoom}/></label>}
          <canvas aria-label={engine ? "Despiece de un rotor" : "Zapatilla tridimensional"} ref={canvas} />
          <div className={s.controls}>
            <small role="status">{status}</small>
            <input type="range" aria-label="Girar modelo" ref={range} min="0" max="360" defaultValue="180" />
          </div>
        </>
      )}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          set("Cargando vista 3D…");
          toggle(!open);
        }}
      >
        {open ? "Volver a la foto" : engine ? "Despiece 3D" : "Girar 360°"}
      </button>
    </div>
  );
}
