"use client";

import { useEffect, useRef, useState } from "react";
import { observeVisibleActivity } from "../lib/visible-activity";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
const dots = [0, 1, 2];

function useRotatingIndex() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    let timer: number | undefined;
    return observeVisibleActivity(ref.current, visible => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = visible ? window.setInterval(() => { if (!ref.current?.matches(":focus-within")) setActive(value => (value + 1) % 3); }, 2200) : undefined;
    });
  }, []);

  return [active, setActive, ref] as const;
}

export function HomeEnhancements() {
  useEffect(() => {
    // Keep the scroll value local to the elements that animate with it.
    const scrollLayers = document.querySelectorAll<HTMLElement>(
      ".hero-aurora, .wire-sphere, .google-grid, .ring-a, .ring-b, .hud-one, .hud-two",
    );
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = document.querySelectorAll("[data-reveal]");
    const onScroll = () => {
      const offset = String(window.scrollY);
      scrollLayers.forEach(layer => layer.style.setProperty("--scroll", offset));
    };
    const observer = reduceMotion ? null : new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
      }),
      { threshold: 0.12 },
    );
    if (reduceMotion) revealItems.forEach((element) => element.classList.add("in-view"));

    if (scrollLayers.length) {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    if (observer) revealItems.forEach((element) => observer.observe(element));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  return null;
}

export function WebScreenRotator() {
  const [active, setActive, ref] = useRotatingIndex();

  return (
    <div ref={ref} className="screen-swap" data-reveal>
      {[1, 2, 3].map((number, index) => (
        <div key={number} aria-hidden={index !== active} className={`screen-frame ${active === index ? "active" : ""}`}>
          <img
            src={asset(`/media/screen-${number}.webp`)}
            alt={`Proyecto web ${number}`}
            width="700"
            height="531"
            loading="lazy"
            decoding="async"
          />
        </div>
      ))}
      <div className="screen-dots">
        {dots.map((index) => (
          <button
            key={index}
            type="button"
            className={active === index ? "active" : ""}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            aria-label={`Ver pantalla ${index + 1} de diseño web`}
          />
        ))}
      </div>
    </div>
  );
}

export function ShopScreenRotator() {
  const [active, setActive, ref] = useRotatingIndex();

  return (
    <div ref={ref} className="phone-stage phone-swap">
      {[1, 2, 3].map((number, index) => (
        <img
          key={number}
          className={active === index ? "active" : ""}
          aria-hidden={index !== active}
          src={asset(`/media/shop-screen-${number}.webp`)}
          alt={`Pantalla ${number} de tienda online desarrollada por Ideamos`}
          width="460"
          height="927"
          loading="lazy"
          decoding="async"
        />
      ))}
      <div className="screen-dots">
        {dots.map((index) => (
          <button
            key={index}
            type="button"
            className={active === index ? "active" : ""}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            aria-label={`Ver pantalla ${index + 1} de tienda online`}
          />
        ))}
      </div>
    </div>
  );
}

export function GoogleScreenRotator() {
  const [active, setActive, ref] = useRotatingIndex();

  return (
    <div ref={ref} className="google-visual google-swap" aria-label="Proyecto web FroSZ">
      {[1, 2, 3].map((number, index) => (
        <img
          key={number}
          className={active === index ? "active" : ""}
          src={asset(`/media/frosz-screen-${number}.webp`)}
          alt={`Proyecto web FroSZ, pantalla ${number}`}
          width="700"
          height="495"
          aria-hidden={index !== active}
          loading="lazy"
          decoding="async"
        />
      ))}
      <div className="screen-dots">
        {dots.map((index) => (
          <button
            key={index}
            type="button"
            className={active === index ? "active" : ""}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            aria-label={`Ver pantalla ${index + 1} de posicionamiento`}
          />
        ))}
      </div>
    </div>
  );
}
