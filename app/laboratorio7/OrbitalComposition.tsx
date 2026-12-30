import type { PointerEvent, ReactNode, Ref } from "react";
import { WHATSAPP_URL } from "../../lib/whatsapp";
import { TechnologyStage } from "../laboratorio6/TechnologyStage";
import type { Variant } from "../laboratorio6/scenes";
import styles from "./laboratorio7.module.css";

export type OrbitalCopy = {
  action?: string;
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
};

const defaultCopy: OrbitalCopy = {
  eyebrow: "SOLUCIONES DIGITALES",
  title: <>Diseño web y marketing digital para <span>tu empresa</span></>,
  description: "Desde Buenos Aires, acompañamos a empresas de Argentina con diseño, estrategia y tecnología. Encontrá la solución para el próximo paso de tu negocio.",
};

export default function OrbitalComposition({ variant, index, stageRef, onMove, onLeave, heading: Heading = "h3", titleId, className = "", eager, copy = defaultCopy }: {
  variant: Variant;
  index: number;
  stageRef: Ref<HTMLDivElement>;
  onMove: (event: PointerEvent<HTMLDivElement>) => void;
  onLeave: () => void;
  heading?: "h2" | "h3";
  titleId?: string;
  className?: string;
  eager?: boolean;
  copy?: OrbitalCopy;
}) {
  return <div className={`${styles.preview} ${className}`}>
    <div className={styles.composition}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{copy.eyebrow}</p>
        <Heading id={titleId}>{copy.title}</Heading>
        <p className={styles.description}>{copy.description}</p>
        <a className={`site-cta site-cta-outline ${styles.cta}`} href={WHATSAPP_URL}>{copy.action ?? "Quiero asesoramiento para mi proyecto"}</a>
      </div>
      <TechnologyStage variant={variant} index={index} stageRef={stageRef} onMove={onMove} onLeave={onLeave} className={styles.scene} eager={eager} />
    </div>
  </div>;
}
