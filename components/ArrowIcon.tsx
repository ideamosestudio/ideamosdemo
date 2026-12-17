// Only previous and next controls use a directional mark.
export default function CarouselControl({ direction }: { direction: "left" | "right" }) {
  return <svg className="carousel-control-icon" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={direction==="left"?"M15 5l-7 7 7 7":"M9 5l7 7-7 7"} />
  </svg>;
}
