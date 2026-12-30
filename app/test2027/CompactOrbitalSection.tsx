"use client";

import OrbitalComposition, { type OrbitalCopy } from "../laboratorio7/OrbitalComposition";
import { orbitalVariants } from "../laboratorio7/orbital-compositions";
import orbitalStyles from "../laboratorio7/laboratorio7.module.css";
import { useTechnologyScenes } from "../laboratorio6/useTechnologyScenes";
import type { Variant } from "../laboratorio6/scenes";
import DarkGridBackground from "../../components/DarkGridBackground";
import styles from "./test2027.module.css";

const previewVariants: readonly Variant[] = [{
  ...orbitalVariants[5],
  title: "Tecnologías de Ideamos",
  collapseOnExit: true,
}];

const circularVariants: readonly Variant[] = [{ ...previewVariants[0], mobileOrbit: true }];

export default function CompactOrbitalSection({ copy, mobileOrbit = false, liveSymbol = true }: { copy?: OrbitalCopy; mobileOrbit?: boolean; liveSymbol?: boolean }) {
  const variants = mobileOrbit ? circularVariants : previewVariants;
  const { registerStage, move, leave } = useTechnologyScenes(variants, liveSymbol);

  return <section className={`${orbitalStyles.study} ${styles.module}`} id="soluciones-digitales" aria-labelledby="test2027-soluciones" data-composition="6" data-scene-shell>
    <DarkGridBackground />
    <OrbitalComposition
      variant={variants[0]}
      index={0}
      stageRef={element => registerStage(0, element)}
      onMove={event => move(0, event)}
      onLeave={() => leave(0)}
      heading="h2"
      copy={copy}
      titleId="test2027-soluciones"
      className={styles.glow}
      eager={false}
    />
  </section>;
}
