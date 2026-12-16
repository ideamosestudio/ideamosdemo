"use client";

import { useEffect, useRef, useState } from "react";
import s from "./industrial.module.css";

// A short, damped keystroke, synthesized only after a user gesture.
function keyClick(context: AudioContext) {
  const buffer = context.createBuffer(1, Math.floor(context.sampleRate * .045), context.sampleRate);
  const samples = buffer.getChannelData(0);
  const pitch = 360 + Math.random() * 120;
  for (let i = 0; i < samples.length; i++) {
    const t = i / context.sampleRate;
    samples[i] = .055 * Math.sin(2 * Math.PI * pitch * t) * Math.exp(-115*t)
      + .08 * (Math.random() - .5) * Math.exp(-260*t);
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);
  source.start();
}

export default function TypedSearch({ query }: { query: string }) {
  const field = useRef<HTMLSpanElement>(null);
  const replay = useRef<() => void>(() => {});
  const [count, setCount] = useState(query.length);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const element = field.current;
    if (!element || !window.IntersectionObserver) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let audio: AudioContext | undefined;
    let seen = false;

    function stop() {
      window.clearTimeout(timer);
      setCount(query.length);
      setPlaying(false);
      if (audio) void audio.close();
      audio = undefined;
    }

    function start(withSound: boolean) {
      stop();
      if (withSound) {
        try {
          audio = new AudioContext();
          void audio.resume().catch(stop);
          setPlaying(true);
        } catch {
          setAvailable(false);
        }
      }
      let i = 0;
      setCount(0);
      function type() {
        if (i === query.length) return stop();
        if (audio?.state === "running") keyClick(audio);
        setCount(++i);
        timer = window.setTimeout(type, query[i-1] === " " ? 135 : 52 + Math.random() * 48);
      }
      timer = window.setTimeout(type, 250);
    }

    replay.current = () => audio ? stop() : start(true);
    function preferences() {
      stop();
      setAvailable(!reduced.matches && !!window.AudioContext);
    }
    function visibility() {
      if (document.hidden) stop();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
      else if (!seen && entry.intersectionRatio >= .75 && !document.hidden) {
        seen = true;
        if (!reduced.matches) start(false);
      }
    }, { threshold: [0, .75] });
    preferences();
    observer.observe(element);
    reduced.addEventListener("change", preferences);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.clearTimeout(timer);
      if (audio) void audio.close();
      observer.disconnect();
      reduced.removeEventListener("change", preferences);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [query]);

  const label = playing ? "Detener sonido y escritura" : "Repetir escritura con sonido";
  return <span className={s.typed} ref={field}>
    <span className={s.phrase}>
      <span className={count < query.length ? s.reserved : undefined}>{query}</span>
      {count < query.length && <span className={s.typing} aria-hidden="true">
        <span>{query.slice(0, count)}</span>{query.slice(count)}
      </span>}
    </span>
    <button type="button" className={s.sound} aria-label={label} title={label}
      onClick={() => replay.current()} style={{visibility: available ? "visible" : "hidden"}}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9h4l5-4v14l-5-4H3z"/>
        <path d={playing ? "M16 8q4 4 0 8M19 5q7 7 0 14" : "M16 10l5 5m0-5-5 5"}/>
      </svg>
    </button>
  </span>;
}
