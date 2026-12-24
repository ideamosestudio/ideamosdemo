"use client";

import { useEffect, useRef, useState } from "react";
import { observeVisibleActivity } from "../../lib/visible-activity";

const media = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/test2027`;
const projects = [
  { name: "CYLSA", file: "cylsa-laptop-10500ms" },
  { name: "Supercoffee", file: "supercoffee-laptop-11s" },
  { name: "AirPods Pro", file: "s02-laptop" },
];

export default function WebVideoSlider() {
  const [index, setIndex] = useState(0);
  const screen = useRef<HTMLVideoElement>(null);
  const project = projects[index];
  const path = `${media}/${project.file}`;

  useEffect(() => {
    const video = screen.current;
    if (!video) return;
    return observeVisibleActivity(video, active => {
      if (active) void video.play().catch(() => {});
      else video.pause();
    });
  }, [index]);

  return <div className="screen-swap" role="group" aria-label="Proyectos de diseño web">
    <figure className="web-video">
      <video
        key={project.file}
        ref={screen}
        src={`${path}.mp4`}
        poster={`${path}-poster.webp`}
        width="1108"
        height="720"
        muted
        playsInline
        preload="none"
        aria-label={`Sitio web de ${project.name}`}
        onEnded={() => setIndex((index + 1) % projects.length)}
      />
      <div className="web-video-selector">
        {projects.map(({ name }, position) => (
          <button
            key={name}
            type="button"
            aria-label={`Ver ${name}`}
            aria-pressed={position === index}
            onClick={() => setIndex(position)}
          />
        ))}
      </div>
    </figure>
  </div>;
}
