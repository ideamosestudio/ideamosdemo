import s from "./industrial.module.css";

export function Assembly() {
  return <div className={s.assembly} aria-hidden="true">
    {[0,1,2].map(i=><picture key={i}>
      <source media="(max-width: 760px)" srcSet={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/media/industrial-rodamiento-720.webp"} />
      <img src={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/media/industrial-rodamiento.webp"}
      width="1254" height="1254" alt="" loading="lazy" decoding="async" />
    </picture>)}
    <svg viewBox="0 0 400 340" fill="none">
    {[[310, 76], [287, 168], [309, 265]].map(([x, y], i) =>
      <g key={y} stroke="#ff803c" strokeWidth="1" color="#ff934e">
        <path d={`M${x} ${y}l30 -22H392`} />
        <circle cx={x} cy={y} r="3" fill="currentColor" />
        <text x="367" y={y - 29} fontSize="13" stroke="none" fill="currentColor" fontFamily="monospace">0{i+1}</text>
      </g>
    )}
    </svg>
  </div>;
}
