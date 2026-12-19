export default function CampaignMark({step}:{step:1|2|3}){
 const id="campaign-"+step;
 return <svg viewBox="0 0 96 96" width="84" height="84" aria-hidden="true" fill="none" strokeLinejoin="round" strokeLinecap="round">
  <defs>
   <linearGradient id={id+"-ink"} x2=".75" y2="1"><stop stopColor="#667178"/><stop offset=".32" stopColor="#343b3e"/><stop offset="1" stopColor="#100f0e"/></linearGradient>
   <linearGradient id={id+"-amber"} x2=".8" y2=".85"><stop stopColor="#ffedaf"/><stop offset=".42" stopColor="#ff9f29"/><stop offset=".75" stopColor="#ff6100"/><stop offset="1" stopColor="#c43b00"/></linearGradient>
   <radialGradient id={id+"-shadow"}><stop stopColor="#683006" stopOpacity=".3"/><stop offset="1" stopColor="#683006" stopOpacity="0"/></radialGradient>
  </defs>
  <ellipse cx="48" cy="84" rx="43" ry="7" fill={`url(#${id}-shadow)`}/>
  <g fill={`url(#${id}-ink)`} stroke="#161515" strokeWidth="1.4">
   {step===1?<><path d="M10 25h76L56 60v13l-16 7V60Z"/><path d="M10 25c0-17 76-17 76 0S10 42 10 25Z" stroke="#9ba3a4" strokeWidth="3"/>
   <path d="M18 26q30-14 60 0-30 14-60 0Zm21 31h18v15l-18 8Z" fill={`url(#${id}-amber)`} stroke="#ffba5f"/>
   <path d="M25 40l13 14m5 8v12" stroke="white" opacity=".55" strokeWidth="3"/></>:step===2?<><rect x="16" y="6" width="46" height="76" rx="9"/><rect x="20" y="10" width="38" height="68" rx="6" stroke="#7f8583"/><path d="M35 15h8m-9 58h10" stroke="#ddd" strokeWidth="2"/>
   <path d="M48 28h28q9 0 9 9v14q0 9-9 9H58L46 70l2-10q-9 0-9-9V37q0-9 9-9Z" fill={`url(#${id}-amber)`} stroke="#ffbb60"/>
   <path d="M50 40h24m-24 8h14" stroke="#422314" strokeWidth="3"/></>:<>
   <path d="M8 70h80v9H8z"/>{[24,37,52].map((h,i)=><rect key={h} x={15+i*24} y={70-h} width="16" height={h} rx="3" fill={i===2?`url(#${id}-amber)`:undefined} stroke={i===2?"#f77812":"#444"}/>)}
   <path d="M10 37 29 19l9 5L58 7m-12 0h12v12" stroke="#fc6a0a" strokeWidth="4" fill="none"/><path d="M19 50v16m24-29v29m24-43v43" stroke="white" opacity=".45" strokeWidth="2"/></>}
  </g>
 </svg>
}
