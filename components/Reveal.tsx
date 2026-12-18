"use client";
import { useState, useEffect, useRef } from "react";
import s from "./reveal.module.css";

export default function Reveal({
  before,
  after,
  name,
  priority = false,
  sketch = false,
}: {
  before: string;
  after: string;
  name: string;
  priority?: boolean;
  sketch?: boolean;
}) {
  const [cut, setCut] = useState(35);
  const touched = useRef(false);
  useEffect(() => {
    if (!priority || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now();
    function tick(now: number) {
      if (touched.current) return;
      const phase = Math.max(0, Math.min(1, (now - start - 450) / 1500));
      setCut(Math.round(35 + 30 * Math.sin(Math.PI * phase) ** 2));
      if (phase < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [priority]);
  const left = sketch ? "Boceto" : "Antes";
  return (
    <><div className={s.compare} data-compare="">
      <img
        alt={"Nueva portada de " + name}
        src={after}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
      />
      <img
        alt={left + " · " + name}
        src={before}
        loading={priority ? "eager" : "lazy"}
        style={{ clipPath: "inset(0 " + (100 - cut) + "% 0 0)" }}
      />
      {cut > 29 && <b>{left}</b>}
      {cut < 67 && <b className={s.after}>{sketch?"Final":"Después"}</b>}
      <i style={{ left: cut + "%" }} aria-hidden="true" />
      <input
        aria-label={"Comparar las portadas de " + name}
        aria-valuetext={cut + (sketch?"% del boceto":"% de la versión anterior")}
        type="range"
        min="0"
        max="100"
        value={cut}
        onPointerDown={() => {
          touched.current = true;
        }}
        onFocus={() => {
          touched.current = true;
        }}
        onChange={(e) => {
          touched.current = true;
          setCut(+e.target.value);
        }}
      />
    </div>
    {priority && <div className={s.views} role="group" aria-label="Vista de la portada">
      {[100,50,0].map((value,i)=><button type="button" key={value} aria-pressed={i===1 ? cut>0 && cut<100 : cut===value} onClick={()=>{touched.current=true;setCut(value)}}>{[left,"Comparar","Después"][i]}</button>)}
    </div>}</>
  );
}
