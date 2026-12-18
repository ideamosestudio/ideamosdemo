"use client";
import { useEffect, useRef } from "react";
import { conserveMotion } from "../diseno-web-industrial/motion";
import s from "./front.module.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export default function Front({ art }: { art: string }) {
  const film = useRef<HTMLVideoElement>(null);
  const path = base + "/media/portadas/escena-" + art;
  useEffect(() => {
    const node = film.current;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    if (!node || !motion.matches || conserveMotion() || document.hidden) return;
    function stop() {
      if (!node) return;
      node.pause();
      node.style.opacity = "0";
    }
    motion.addEventListener("change", stop);
    node.src = path + ".mp4";
    node.play().catch(stop);
    return () => {
      motion.removeEventListener("change", stop);
      stop();
    };
  }, [path]);
  if (!["seo", "ads", "ia", "sistemas"].includes(art)) return null;
  return (
    <div data-relief="still" className={s.scene} data-art={art} aria-hidden="true">
      <img alt="" fetchPriority="high" width="1080" height="930" src={path + ".webp"}/>
      <video ref={film} muted playsInline preload="none"
        onPlaying={e => { e.currentTarget.style.opacity = "1"; }}
        onEnded={e => { e.currentTarget.style.opacity = "0"; }}/>
    </div>
  );
}
