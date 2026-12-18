import type {plans} from "./catalog";

type Props = {art: (typeof plans)[number]["art"]};

export default function PlanIcon({art}:Props) {
  const id = "plan-" + art;
  const metal = `url(#${id}-metal)`;
  const graphite = `url(#${id}-graphite)`;
  const enamel = `url(#${id}-enamel)`;
  const edge = "#302923";
  const illustrations = {
    cursor: <g transform="rotate(-14 32 32)">
      <path fill={graphite} d="M15 34h10l4 18q0 3-4 3h-5z"/>
      <path fill={metal} d="M18 36h4l3 15h-4z"/>
      <path fill={metal} d="M11 25h13v14H11a7 7 0 0 1 0-14Z"/>
      <path d="M7 29h8" stroke="white"/>
      <rect x="12" y="23" width="12" height="18" rx="3" fill={graphite}/>
      <path fill={metal} d="M21 24Q33 22 44 12v40Q33 42 21 40Z"/>
      <path stroke="white" d="m24 27 13-5"/>
      <path fill={enamel} d="M17 24h5v16h-5Z"/>
      <ellipse cx="44" cy="32" rx="8" ry="21" fill={enamel}/>
      <ellipse cx="45" cy="32" rx="5" ry="17" fill={graphite}/>
      <path fill={metal} d="M40 26q9 0 9 6t-9 6Z"/>
      <path d="M55 25q4 7 0 14" stroke={edge} strokeWidth="2.6"/>
    </g>,
    capas: <g>
      <path fill={metal} d="m4 49 29-9 27 9-29 10Z"/>
      <path fill={graphite} d="M29 24l15-5 11 5v24l-14 5-12-5Z"/>
      <path fill={metal} d="m41 28 14-4v24l-14 5Z"/>
      <path fill={enamel} d="m41 28 14-4v6l-14 4Z"/>
      <path d="m45 38 6-2m-6 8 6-2"/>
      <path fill={graphite} d="M10 13 31 5l12 6v39l-20 6-13-6Z"/>
      <path fill={metal} d="m10 13 13 6 20-8-12-6Z"/>
      <path fill={metal} d="m23 19 20-8v39l-20 6Z"/>
      <path fill={enamel} d="m10 13 13 6 20-8v7l-20 8-13-6Z"/>
      <path d="M23 19v7M15 26v19m4-17v19" stroke="#948d83"/>
      <path d="m28 30 10-4m-10 10 10-4m-10 10 10-4" strokeWidth="2.7"/>
      <path fill={graphite} d="M30 54v-7l6-2v7Z"/>
    </g>,
    bolsa: <g>
      <path fill={graphite} d="M9 25h46v26H9z"/>
      <path fill={metal} d="M12 30h40v21H12z"/>
      <path fill={graphite} d="M17 34h15v12H17zM36 34h11v17H36z"/>
      <path d="m20 42 5-5m0 6 4-4" stroke="#ded9d2"/>
      <path fill={metal} d="M7 51h50v5H7z"/>
      <rect x="11" y="9" width="42" height="7" rx="2" fill={graphite}/>
      <path stroke="#eee" d="M15 12h34"/>
      {[0,1,2,3,4].map(i=><path key={i} fill={i%2?metal:enamel}
        d={`M${11+i*8.4} 16h8.4L${5+(i+1)*10.8} 26a5.4 5.4 0 0 1-10.8 0Z`}/>)}
      <path d="M8 25h48" stroke="#fff" opacity=".6"/>
    </g>,
    carrito: <g>
      {[14,3,-8].map((y,i)=><g key={y} transform={`translate(0 ${y})`}>
        <path fill={i===1?enamel:graphite} d="M5 26 32 15l27 11v6L32 44 5 32Z"/>
        <path fill={i===1?enamel:metal} d="M5 26 32 15l27 11-27 12Z"/>
        <path d="M32 38v6M10 30l16 7" stroke="#fff" opacity=".65"/>
      </g>)}
      <path fill={enamel} d="m15 18 17-7 8 3-17 8Z"/>
      <path d="m29 24 16-7m-10 9 15-7" strokeWidth="2.3"/>
    </g>
  };
  return <svg width="46" height="46" viewBox="0 0 64 64" aria-hidden="true" fill="none"
    stroke={edge} strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id={id+"-metal"} x2=".85" y2=".55">
        <stop stopColor="#a29e99"/><stop offset=".28" stopColor="#fff"/>
        <stop offset=".64" stopColor="#e7e4df"/><stop offset="1" stopColor="#a49f99"/>
      </linearGradient>
      <linearGradient id={id+"-graphite"} x2=".38" y2="1">
        <stop stopColor="#66635f"/><stop offset=".5" stopColor="#322f2d"/><stop offset="1" stopColor="#121212"/>
      </linearGradient>
      <linearGradient id={id+"-enamel"} x2=".28" y2="1">
        <stop stopColor="#ffb471"/><stop offset=".44" stopColor="#ff741a"/><stop offset="1" stopColor="#e74e00"/>
      </linearGradient>
    </defs>
    {illustrations[art]}
  </svg>;
}
