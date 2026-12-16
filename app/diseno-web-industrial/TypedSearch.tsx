"use client";

import { useEffect, useRef, useState } from "react";
import s from "./industrial.module.css";

export default function TypedSearch({ query }: { query: string }) {
  const field = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(query.length);
  useEffect(() => {
    const element = field.current;
    if (!element || !window.IntersectionObserver) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let seen = false;

    function stop() {
      window.clearTimeout(timer);
      setCount(query.length);
    }

    function start() {
      let i = 0;
      setCount(0);
      function type() {
        if (i === query.length) return stop();
        setCount(++i);
        timer = window.setTimeout(type, query[i-1] === " " ? 135 : 52 + Math.random() * 48);
      }
      timer = window.setTimeout(type, 250);
    }

    function visibility() {
      if (document.hidden) stop();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
      else if (!seen && entry.intersectionRatio >= .75 && !document.hidden) {
        seen = true;
        if (!reduced.matches) start();
      }
    }, { threshold: [0, .75] });
    observer.observe(element);
    reduced.addEventListener("change", stop);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      reduced.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [query]);

  return <span className={s.typed} ref={field}>
    <span className={s.phrase}>
      <span className={count < query.length ? s.reserved : undefined}>{query}</span>
      {count < query.length && <span className={s.typing} aria-hidden="true">
        <span>{query.slice(0, count)}</span>{query.slice(count)}
      </span>}
    </span>
  </span>;
}
