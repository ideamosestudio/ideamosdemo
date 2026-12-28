"use client";

import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { observeVisibleActivity } from "../lib/visible-activity";

export type DriftWallItem = { image: string; fullImage?: string; title?: string; href?: string; height?: number };

type DriftWallProps = {
  items: DriftWallItem[];
  columns?: number;
  tileWidth?: number;
  tileHeight?: number;
  gap?: number;
  radius?: number;
  tilt?: number;
  turn?: number;
  roll?: number;
  perspective?: number;
  depth?: number;
  speed?: number;
  direction?: "up" | "down";
  variance?: number;
  parallax?: number;
  lift?: number;
  fade?: number;
  dim?: number;
  grayscale?: boolean;
  overlayColor?: string;
  className?: string;
  onItemClick?: (item: DriftWallItem) => void;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const subscribeReducedMotion = (onStoreChange: () => void) => {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
};

const columnFactor = (index: number, variance: number) => {
  const pseudo = ((index * 0.6180339887 + 0.35) % 1) * 2 - 1;
  return 1 + variance * pseudo;
};

export default function DriftWall({
  items,
  columns = 5,
  tileWidth = 200,
  tileHeight = 132,
  gap = 18,
  radius = 14,
  tilt = 16,
  turn = -14,
  roll = 0,
  perspective = 1200,
  depth = 120,
  speed = 42,
  direction = "up",
  variance = 0.45,
  parallax = 0.6,
  lift = 64,
  fade = 0.6,
  dim = 0.55,
  grayscale = false,
  overlayColor = "#060010",
  className = "",
  onItemClick,
}: DriftWallProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const planeRef = useRef<HTMLDivElement | null>(null);
  const trackRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number | null>(null);

  const offsetsRef = useRef<number[]>([]);
  const velocitiesRef = useRef<number[]>([]);
  const pointerRef = useRef({ x: 0, y: 0 });
  const pointerDampedRef = useRef({ x: 0, y: 0 });
  const lastTsRef = useRef<number | null>(null);

  const reduced = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);

  const columnItems = useMemo(() => {
    const cols: DriftWallItem[][] = Array.from({ length: columns }, () => []);
    items.forEach((item, i) => cols[i % columns].push(item));
    return cols.map((col) => (col.length ? col : items.slice(0, 1)));
  }, [items, columns]);

  // A fixed copy count (not tied to measured container height) so the tile list never
  // recomputes after mount — recomputing it would remount every <img>, which is what
  // caused tiles that were already loaded to flash blank and "reload" mid-animation.
  const columnMeta = useMemo(() => {
    return columnItems.map((col) => {
      const colHeight = col.reduce((sum, item) => sum + (item.height ?? tileHeight) + gap, 0);
      const copyHeight = Math.max(tileHeight + gap, colHeight);
      return { copyHeight, copies: 5 };
    });
  }, [columnItems, tileHeight, gap]);

  const baseVelocities = useMemo(() => {
    const dirSign = direction === "up" ? 1 : -1;
    return columnItems.map((_, c) => {
      const altSign = c % 2 === 0 ? 1 : -1;
      return speed * columnFactor(c, variance) * dirSign * altSign;
    });
  }, [columnItems, speed, direction, variance]);

  useEffect(() => {
    offsetsRef.current = columnMeta.map((meta, c) => meta.copyHeight * ((c * 0.37) % 1));
    velocitiesRef.current = columnItems.map(() => 0);
  }, [columnMeta, columnItems]);

  const applyPlaneTransform = useCallback(
    (px: number, py: number) => {
      const plane = planeRef.current;
      if (!plane) return;
      plane.style.transform =
        `scale(1.18) ` +
        `rotateX(${tilt + py}deg) rotateY(${turn + px}deg) rotateZ(${roll}deg) ` +
        `translateZ(${-depth}px)`;
    },
    [tilt, turn, roll, depth]
  );

  useEffect(() => {
    const animate = (ts: number) => {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = Math.min(0.05, Math.max(0, ts - lastTsRef.current) / 1000);
      lastTsRef.current = ts;

      const maxTilt = parallax * 8;
      const targetX = pointerRef.current.x * maxTilt;
      const targetY = -pointerRef.current.y * maxTilt;
      const damp = 1 - Math.exp(-dt / 0.12);
      pointerDampedRef.current.x += (targetX - pointerDampedRef.current.x) * damp;
      pointerDampedRef.current.y += (targetY - pointerDampedRef.current.y) * damp;
      applyPlaneTransform(pointerDampedRef.current.x, pointerDampedRef.current.y);

      if (!reduced) {
        for (let c = 0; c < trackRefs.current.length; c++) {
          const meta = columnMeta[c];
          if (!meta) continue;
          const target = baseVelocities[c];

          const ease = 1 - Math.exp(-dt / (target === 0 ? 0.16 : 0.28));
          velocitiesRef.current[c] += (target - velocitiesRef.current[c]) * ease;
          let next = (offsetsRef.current[c] ?? 0) + velocitiesRef.current[c] * dt;
          next = ((next % meta.copyHeight) + meta.copyHeight) % meta.copyHeight;
          offsetsRef.current[c] = next;

          const el = trackRefs.current[c];
          if (el) el.style.transform = `translate3d(0, ${-next}px, 0)`;
        }
      } else {
        for (let c = 0; c < trackRefs.current.length; c++) {
          const el = trackRefs.current[c];
          const meta = columnMeta[c];
          if (el && meta) el.style.transform = `translate3d(0, ${-(offsetsRef.current[c] ?? 0)}px, 0)`;
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    // Set a static pose before starting. Hidden/mobile walls do not run a RAF loop.
    applyPlaneTransform(0, 0);
    const stop = () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
    };
    const disconnect = containerRef.current
      ? observeVisibleActivity(containerRef.current, active => {
          if (active && rafRef.current === null) rafRef.current = requestAnimationFrame(animate);
          else if (!active) stop();
        })
      : () => {};
    return () => {
      disconnect();
      stop();
    };
  }, [baseVelocities, columnMeta, parallax, reduced, applyPlaneTransform]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || parallax <= 0 || reduced) return;
      pointerRef.current = {
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      };
    },
    [parallax, reduced]
  );

  const handlePointerLeaveWall = useCallback(() => {
    pointerRef.current = { x: 0, y: 0 };
  }, []);

  const cssVars = useMemo(
    () =>
      ({
        "--dw-tile-w": `${tileWidth}px`,
        "--dw-tile-h": `${tileHeight}px`,
        "--dw-gap": `${gap}px`,
        "--dw-radius": `${radius}px`,
        "--dw-perspective": `${perspective}px`,
        "--dw-lift": `${lift}px`,
        "--dw-dim": dim,
        "--dw-gray": grayscale ? 1 : 0,
        "--dw-overlay": overlayColor,
        "--dw-edge": `${Math.max(0, (1 - fade) * 100)}%`,
      }) as React.CSSProperties,
    [tileWidth, tileHeight, gap, radius, perspective, lift, dim, grayscale, overlayColor, fade]
  );

  const renderTile = (item: DriftWallItem, id: string, colIndex: number, duplicate: boolean) => {
    const inner = <span className="drift-wall__inner">
      <img
        src={item.image}
        alt={item.title ?? ""}
        width={tileWidth}
        height={item.height ?? tileHeight}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        draggable={false}
      />
      <span className="drift-wall__overlay" aria-hidden="true" />
    </span>;
    const tileStyle: React.CSSProperties = { height: (item.height ?? tileHeight) + gap };
    if (onItemClick) {
      return <button key={id} type="button" aria-label={item.title ? `Ampliar ${item.title}` : "Ver imagen ampliada"}
        aria-hidden={duplicate || undefined} tabIndex={duplicate ? -1 : undefined} className="drift-wall__tile" style={tileStyle} data-col={colIndex}
        onClick={() => onItemClick(item)}>
        {inner}
      </button>;
    }
    if (item.href) {
      return <a key={id} href={item.href} aria-hidden={duplicate || undefined} tabIndex={duplicate ? -1 : undefined} className="drift-wall__tile" style={tileStyle} data-col={colIndex}>
        {inner}
      </a>;
    }
    return <div key={id} className="drift-wall__tile" style={tileStyle} data-col={colIndex}>
      {inner}
    </div>;
  };

  const rootClass = ["drift-wall", reduced ? "drift-wall--reduced" : "", className].filter(Boolean).join(" ");

  return <div
    ref={containerRef}
    className={rootClass}
    style={cssVars}
    onPointerMove={handlePointerMove}
    onPointerLeave={handlePointerLeaveWall}
    role="group"
    aria-label="Muro de proyectos en movimiento"
  >
    <div ref={planeRef} className="drift-wall__plane">
      {columnItems.map((col, c) => {
        const meta = columnMeta[c];
        const copies = Array.from({ length: meta.copies });
        return <div className="drift-wall__col" key={`col-${c}`}>
          <div className="drift-wall__track" ref={(el) => { trackRefs.current[c] = el; }}>
            {copies.map((_, copyIndex) => col.map((item, itemIndex) => renderTile(item, `${c}-${copyIndex}-${itemIndex}`, c, copyIndex > 0)))}
          </div>
        </div>;
      })}
    </div>
  </div>;
}
