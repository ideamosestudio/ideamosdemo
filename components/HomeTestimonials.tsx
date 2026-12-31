"use client";

import MediaDialog from "./MediaDialog";

import { useEffect, useRef, useState } from "react";
import { observeVisibleActivity } from "../lib/visible-activity";
import { pauseManagedBackgroundVideos } from "../app/components/ManagedBackgroundVideo";
import { testimonials } from "../lib/testimonials";
import TestimonialCard from "./TestimonialCard";
import CarouselControl from "./ArrowIcon";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export default function HomeTestimonials() {
  const [active, setActive] = useState(0);
  const [openVideo, setOpenVideo] = useState<number | null>(null);
  const [manual, setManual] = useState(false);
  const testimonial = testimonials[active];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (manual || !sectionRef.current || openVideo !== null) return;
    let timer: number | undefined;
    return observeVisibleActivity(sectionRef.current, visible => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = visible ? window.setInterval(() => setActive(current => (current + 1) % testimonials.length), 3000) : undefined;
    });
  }, [openVideo, manual]);

  useEffect(() => {
    if (openVideo === null) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenVideo(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    pauseManagedBackgroundVideos();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      document.dispatchEvent(new Event("ideamos-testimonial-closed"));
    };
  }, [openVideo]);

  const changeSlide = (direction: number) => {
    setActive((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return <section onFocus={() => setManual(true)} ref={sectionRef} className="home-testimonials" aria-labelledby="home-testimonials-title">
    <TestimonialCard
      testimonial={testimonial}
      headingId="home-testimonials-title"
      onPlay={() => setOpenVideo(active)}
      announce={manual}
      controls={<div className="home-testimonials__controls" aria-label="Cambiar testimonio">
          <button type="button" onClick={() => changeSlide(-1)} aria-label="Testimonio anterior"><CarouselControl direction="left"/></button>
          <div>{testimonials.map((item, index) => <button key={item.name} aria-pressed={active === index} className={active === index ? "is-active" : ""} type="button" onClick={() => setActive(index)} aria-label={`Ver testimonio de ${item.name}`} />)}</div>
          <button type="button" onClick={() => changeSlide(1)} aria-label="Siguiente testimonio"><CarouselControl direction="right"/></button>
        </div>}
    />

    {openVideo !== null && <MediaDialog className="home-testimonials__modal" aria-label={`Video testimonial de ${testimonials[openVideo].name}`} onMouseDown={(event) => {
      if (event.target === event.currentTarget) setOpenVideo(null);
    }}>
      <div className="home-testimonials__modal-card">
        <button className="home-testimonials__close" type="button" onClick={() => setOpenVideo(null)} aria-label="Cerrar video">×</button>
        <video autoPlay controls playsInline poster={asset(testimonials[openVideo].image)}>
          <source src={asset(testimonials[openVideo].video)} type="video/mp4" />
        </video>
      </div>
    </MediaDialog>}
  </section>;
}
