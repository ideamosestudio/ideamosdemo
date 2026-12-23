"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { WHATSAPP_URL } from "../../lib/whatsapp";
import orbitalStyles from "../laboratorio7/laboratorio7.module.css";
import styles from "./test2027.module.css";
import helixStyles from "./helix-showcase.module.css";

const covers = [
  "aguilas-de-oro", "krk", "cylsa", "sphere-design", "maqmax",
  "posada-del-cipres", "oner-vfx", "aquapuel", "airpods", "hvac-prof",
  "xtreme-d10", "inmobiliaria", "oner-portfolio", "grosz", "equinox",
  "almat", "mirta-tulaj", "garware", "gestion-inmobiliaria", "empire",
].map((name, index) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/test2027/helix/${String(index + 1).padStart(2, "0")}-${name}.webp`);

const cardsPerTurn = 6;
const stepDegrees = 360 / cardsPerTurn;
const stepRadians = 2 * Math.PI / cardsPerTurn;
const sliceCount = 6;
const overlap = 1.5;
const travel = covers.length - 1;
const guardCards = cardsPerTurn * 2;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

// Adapted from Helix Scroll Gallery by Cycloto. Individual cards have a
// shallow curve independent of the radius of the spiral.
export default function HelixShowcaseSection() {
  const stage = useRef<HTMLDivElement>(null);
  const helix = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize(previous => previous.width === width && previous.height === height ? previous : { width, height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const geometry = useMemo(() => {
    const cardRatio = 583 / 840;
    const radius = Math.min(size.width * .36, size.height * .33 / cardRatio);
    const cardWidth = radius * stepRadians * .86;
    const bend = 18 * Math.PI / 180;
    const curveRadius = cardWidth / bend;
    const sliceRadians = bend / sliceCount;
    const sliceWidth = 2 * curveRadius * Math.sin(sliceRadians / 2);
    const imageWidth = sliceWidth * sliceCount;
    const cardHeight = imageWidth * cardRatio;
    const pitch = cardHeight * .57;
    return { radius, curveRadius, cardHeight, pitch, sliceRadians, sliceWidth, imageWidth };
  }, [size]);

  const visibleCards = Math.min(guardCards, Math.ceil(size.height / (2 * geometry.pitch)) + 3);

  useEffect(() => {
    const viewport = stage.current;
    const group = helix.current;
    if (!viewport || !group || !geometry.pitch) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let current = 0;
    let target = 0;
    let visible = false;
    let lastFrame = 0;
    let visibleCenter = -Infinity;

    function paint(progress: number) {
      const index = progress * travel;
      const center = Math.round(index);
      if (center !== visibleCenter) {
        visibleCenter = center;
        Array.from(group!.children).forEach((card, position) => {
          card.toggleAttribute("data-visible", Math.abs(position - guardCards - center) <= visibleCards);
        });
      }
      group!.style.transform = `translateY(${-index * geometry.pitch}px) rotateY(${-index * stepDegrees}deg)`;
      viewport!.dataset.progress = progress.toFixed(3);
    }

    function readProgress() {
      const stageBounds = viewport!.getBoundingClientRect();
      return clamp((innerHeight - stageBounds.top) / (innerHeight + stageBounds.height));
    }

    function tick(now: number) {
      frame = 0;
      const elapsed = now - lastFrame;
      lastFrame = now;
      current = preference.matches ? target : current + (target - current) * (1 - Math.exp(-elapsed / 110));
      if (Math.abs(target - current) < .0004) current = target;
      paint(current);
      if (current !== target && visible && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function update() {
      if (!visible || document.hidden) return;
      target = readProgress();
      if (preference.matches) {
        current = target;
        paint(current);
      } else if (!frame) {
        lastFrame = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        current = target = readProgress();
        paint(current);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }, { rootMargin: "100px" });
    observer.observe(viewport);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.addEventListener("visibilitychange", update);
    preference.addEventListener("change", update);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("visibilitychange", update);
      preference.removeEventListener("change", update);
    };
  }, [geometry.pitch, visibleCards]);

  const { radius, curveRadius, cardHeight, pitch, sliceRadians, sliceWidth, imageWidth } = geometry;

  return <section className={helixStyles.section} id="soluciones-digitales-helix" aria-labelledby="test2027-soluciones-helix">
    <div className={`${orbitalStyles.study} ${styles.module} ${helixStyles.panel}`} data-composition="6">
      <div className={`${orbitalStyles.preview} ${styles.glow}`}>
        <div className={`${orbitalStyles.composition} ${helixStyles.layout}`}>
          <div className={orbitalStyles.copy}>
            <p className={orbitalStyles.eyebrow}>SOLUCIONES DIGITALES</p>
            <h2 id="test2027-soluciones-helix">Diseño web y marketing digital para <span>tu empresa</span></h2>
            <p className={orbitalStyles.description}>Desde Buenos Aires, acompañamos a empresas de Argentina con diseño, estrategia y tecnología. Encontrá la solución para el próximo paso de tu negocio.</p>
            <a className={`site-cta site-cta-outline ${orbitalStyles.cta}`} href={WHATSAPP_URL}>Quiero asesoramiento para mi proyecto</a>
          </div>
          <div className={helixStyles.stage} ref={stage} data-helix-gallery role="img" aria-label="Galería helicoidal de veinte portadas de proyectos de Ideamos">
            <div className={helixStyles.camera} aria-hidden="true">
              <div className={helixStyles.helix} ref={helix}>
                {radius > 0 && Array.from({ length: covers.length + guardCards * 2 }, (_, card) => {
                  const index = card - guardCards;
                  const image = covers[(index + covers.length) % covers.length];
                  return <div key={index} className={helixStyles.card} data-visible={Math.abs(index) <= visibleCards ? "" : undefined} style={{ transform: `translateY(${index * pitch}px) rotateY(${index * stepDegrees}deg) translateZ(${radius}px) rotateZ(-3deg)` }}>
                    <div className={helixStyles.cardShadow} style={{ width: imageWidth, height: cardHeight, left: -imageWidth / 2, top: -cardHeight / 2 }} />
                    {Array.from({ length: sliceCount }, (_, slice) => {
                      const angle = (slice + .5 - sliceCount / 2) * sliceRadians;
                      const x = Math.sin(angle) * curveRadius;
                      const z = (Math.cos(angle) - 1) * curveRadius;
                      const edge = slice === 0 ? "left" : slice === sliceCount - 1 ? "right" : undefined;
                      const imageStyle = {
                        backgroundImage: `url("${image}")`,
                        backgroundSize: `${imageWidth}px ${cardHeight}px`,
                      };
                      return <div key={slice} className={helixStyles.slice} data-edge={edge} style={{
                        width: sliceWidth + overlap * 2,
                        height: cardHeight,
                        left: -(sliceWidth + overlap * 2) / 2,
                        top: -cardHeight / 2,
                        transform: `translate3d(${x}px, 0, ${z}px) rotateY(${angle * 180 / Math.PI}deg)`,
                      }}>
                        <div className={helixStyles.front} style={{ ...imageStyle, backgroundPosition: `${overlap - slice * sliceWidth}px 0` }} />
                        <div className={helixStyles.back} style={{ ...imageStyle, backgroundPosition: `${overlap - (sliceCount - 1 - slice) * sliceWidth}px 0` }} />
                      </div>;
                    })}
                  </div>;
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
