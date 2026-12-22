import type { CSSProperties, PointerEvent, Ref } from "react";
import { asset } from "../laboratorio4/gallery-data";
import { destination, technologies, type Variant } from "./scenes";
import styles from "./laboratorio6.module.css";

const fallbackSymbol = asset("/media/laboratorio6/symbol.webp");

export function TechnologyStage({ variant, index, stageRef, onMove, onLeave, className, eager = index === 0 }: {
  variant: Variant;
  index: number;
  stageRef: Ref<HTMLDivElement>;
  onMove: (event: PointerEvent<HTMLDivElement>) => void;
  onLeave: () => void;
  className?: string;
  eager?: boolean;
}) {
  return <div ref={stageRef} className={`${styles.stage} ${className ?? ""}`} data-stage={index + 1} data-motion={variant.motion} data-quiet={variant.quiet ? "true" : undefined} onPointerMove={onMove} onPointerLeave={onLeave} role="group" aria-label={`${variant.title}. Diez íconos de tecnología conectados al isotipo de Ideamos.`}>
    <div className={styles.grid} data-parallax-layer="grid" aria-hidden="true" />
    <div className={styles.ambient} data-parallax-layer="ambient" aria-hidden="true" />
    <div className={styles.rings} data-parallax-layer="rings" aria-hidden="true"><i/><i/><i/></div>
    <canvas className={styles.circuits} aria-hidden="true" />
    <div className={styles.hub} data-hub>
      <img className={styles.symbol} src={fallbackSymbol} alt="Isotipo de Ideamos" width="384" height="384" decoding="async" loading={eager ? "eager" : "lazy"} />
    </div>
    {technologies.map((technology, i) => {
      const [x, y] = destination(variant, i, false), [mx, my] = destination(variant, i, true);
      const positions = { "--left": `${50 + x * 50}%`, "--top": `${50 + y * 50}%`, "--mobile-left": `${50 + mx * 50}%`, "--mobile-top": `${50 + my * 50}%`, "--node-color": technology.color } as CSSProperties;
      return <div className={styles.node} data-node={i} style={positions} key={technology.file}>
        <img src={asset(`/media/laboratorio6/${technology.file}.webp`)} width="288" height="288" alt="" decoding="async" loading={eager ? "eager" : "lazy"} />
        <span>{technology.name}</span>
      </div>;
    })}
  </div>;
}
