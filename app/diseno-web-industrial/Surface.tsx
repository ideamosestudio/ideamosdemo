"use client";
import ModelView from "../../components/ModelView";

import type { PointerEvent, ReactNode } from "react";
import s from "./industrial.module.css";

function aim({currentTarget: node, clientX, clientY, pointerType}: PointerEvent<HTMLElement>) {
  if (pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = node.getBoundingClientRect();
  const x = (clientX - rect.left) / rect.width;
  const y = (clientY - rect.top) / rect.height;
  node.style.setProperty("--yaw", (x - .5) * 20 + "deg");
  node.style.setProperty("--pitch", (.5 - y) * 16 + "deg");
  node.style.setProperty("--spot-x", x * 100 + "%");
  node.style.setProperty("--spot-y", y * 100 + "%");
}

export default function Surface({children, href}: {children: ReactNode; href?: string}) {
  return href
    ? <a href={href} onPointerMove={aim}>{children}</a>
    : <div className={s.art} onPointerMove={aim} onPointerLeave={({currentTarget})=>{
        for(const prop of ["--spot-x","--spot-y","--yaw","--pitch"])currentTarget.style.removeProperty(prop);
      }}><ModelView/>{children}</div>;
}
