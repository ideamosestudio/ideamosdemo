import s from "./industrial.module.css";

export function Assembly() {
  return <svg viewBox="-155 -160 310 320" aria-hidden="true" className={s.assembly} fill="none">
    <defs>
      <g id="flange">
        <circle r="56"/><circle r="43"/><circle r="27"/><circle r="19"/>
        {Array.from({length:8},(_,i)=><circle key={i} transform={`rotate(${45*i})`} cx="35" r="4"/>)}
      </g>
    </defs>
    <path stroke="#777" strokeDasharray="3 5" d="M0-156V156 M-125-63V70 M125-63V70"/>
    {[-60,0,60].map((y,i)=><g key={y} transform={`translate(0 ${y})`} stroke={i===1?"#ff742f":"#bbb"} strokeWidth=".85">
      <path d="M-112 0v17a112 54 0 0 0 224 0V0" fill="#141414"/>
      <ellipse rx="112" ry="54" fill="#141414"/>
      <use href="#flange" transform="scale(2 .964)" strokeWidth=".55"/>
      <path d="M-38 0v12 M38 0v12 M-35 7a38 18 0 0 1 70 0"/>
      <path d="M94 -30l28-16h28" stroke="#ff6819"/>
      <circle cx="94" cy="-30" r="2.5" fill="#ff6819" stroke="none"/>
      <text x="126" y="-51" fontSize="10" stroke="none" fill="#ff8547" fontFamily="monospace">0{i+1}</text>
    </g>)}
  </svg>;
}
