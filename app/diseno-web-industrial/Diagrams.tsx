import s from "./industrial.module.css";

export function Assembly() {
  return <svg viewBox="0 0 400 340" aria-hidden="true" className={s.assembly} fill="none">
    <image href="/media/industrial-rodamiento.webp" width="340" height="340" />
    {[[310, 76], [287, 168], [309, 265]].map(([x, y], i) =>
      <g key={y} stroke="#ff803c" strokeWidth="1" color="#ff934e">
        <path d={`M${x} ${y}l30 -22H392`} />
        <circle cx={x} cy={y} r="3" fill="currentColor" />
        <text x="367" y={y - 29} fontSize="13" stroke="none" fill="currentColor" fontFamily="monospace">0{i+1}</text>
      </g>
    )}
  </svg>;
}
