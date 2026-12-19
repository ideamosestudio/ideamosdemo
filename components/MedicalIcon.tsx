// Artwork uses a 40-unit grid. Filled planes keep the same contrast on dark and light surfaces.
const ink="#172e29", paper="url(#ideamos-ivory)", amber="url(#ideamos-copper)", sage="url(#ideamos-mint)";
const cross=<path d="M17 8h6v4h4v6h-4v4h-6v-4h-4v-6h4Z" fill={amber}/>;
const check=<g><circle cx="29" cy="29" r="9" fill={amber}/><path d="m25 29 3 3 5-6" strokeWidth="2.3"/></g>;
const calendar=<g>
  <rect x="3" y="7" width="31" height="28" rx="5" fill={sage}/>
  <rect x="3" y="4" width="31" height="28" rx="5" fill={paper}/>
  <path d="M3 14V9q0-5 5-5h21q5 0 5 5v5Z" fill={amber}/>
  <path d="M6 9Q6 6 9 6h18" stroke="#fff3d4" strokeWidth="1"/>
  <path d="M11 2v6m15-6v6" strokeWidth="2.7"/>
  <path d="M9 20h2m5 0h2m5 0h2M9 26h2m5 0h2m5 0h2"/>
</g>;
const sheet=<g><rect x="5" y="6" width="26" height="31" rx="3" fill={sage}/><rect x="8" y="3" width="26" height="31" rx="3" fill={paper}/><rect x="15" y="2" width="12" height="6" rx="2" fill={amber}/><path d="M14 14h14m-14 5h10m-10 5h6"/></g>;
const chat=<g><path d="M13 12h20a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-1v5l-8-5H13Z" fill={sage}/><path d="M8 4h19a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H15l-8 6v-6a5 5 0 0 1-5-5V9q0-5 6-5Z" fill={paper}/></g>;
const icons={
  appointment:<>{calendar}{check}</>,
  time:<>{calendar}<circle cx="28" cy="28" r="10" fill={paper}/><circle cx="28" cy="28" r="7" stroke="none" fill={amber}/><path d="M28 23v5l4 2"/></>,
  office:<><path d="M5 35V10l15-7 15 7v25Z" fill={paper}/>{cross}<path d="M14 35V25h12v10Z" fill={sage}/><path d="M20 26v9M2 35h36"/></>,
  doctors:<><path d="M2 31v-7q0-6 9-6t9 6v7Zm18 0v-7q0-6 9-6t9 6v7Z" fill={sage}/><circle cx="10" cy="12" r="5" fill={paper}/><circle cx="30" cy="12" r="5" fill={paper}/><path d="M8 36v-6q0-9 12-9t12 9v6Z" fill={paper}/><circle cx="20" cy="14" r="7" fill={amber}/><path d="M15 23v4a4 4 0 0 0 8 0v-5m-4 9v5m8-8v4"/></>,
  clinic:<><path d="M3 35V13h34v22Z" fill={sage}/><path d="M11 35V3h18v32Z" fill={paper}/>{cross}<path d="M16 35V25h8v10Z" fill={amber}/><path d="M20 25v10M2 35h36M6 18h2m-2 5h2m-2 5h2m24-10h2m-2 5h2m-2 5h2"/></>,
  directory:<><path d="m3 11 11-4 12 4 11-4v25l-11 4-12-4-11 4Z" fill={paper}/><path d="m14 7 12 4v25l-12-4Z" fill={sage}/><path d="M31 13q0 6-11 17Q9 19 9 13a11 11 0 0 1 22 0Z" fill={amber}/><circle cx="20" cy="13" r="4" fill={paper}/></>,
  profile:<><rect x="3" y="9" width="34" height="26" rx="4" fill={sage}/><rect x="3" y="6" width="34" height="26" rx="4" fill={paper}/><circle cx="13" cy="16" r="4" fill={amber}/><path d="M7 26q0-6 6-6t6 6Z" fill={sage}/><path d="M23 14h9m-9 5h9m-9 5h5"/></>,
  mobile:<><rect x="6" y="2" width="22" height="36" rx="5" fill={paper}/><path d="M13 6h8M15 34h4"/><rect x="10" y="11" width="14" height="6" rx="2" fill={sage}/><path d="M11 22h7m-7 4h5"/>{check}</>,
  privacy:<><path d="M20 2q7 5 16 6v10q0 13-16 20Q4 31 4 18V8q9-1 16-6Z" fill={sage}/><path d="M14 19v-4a6 6 0 0 1 12 0v4" fill={paper}/><rect x="11" y="17" width="18" height="12" rx="3" fill={amber}/><path d="M20 22v3" strokeWidth="3"/></>,
  chat:<>{chat}<path d="M9 12h16m-16 6h8"/><circle cx="28" cy="26" r="7" fill={amber}/><path d="M25 26h6m-3-3v6"/></>,
  help:<>{chat}<path d="M13 12a5 4 0 1 1 8 3q-3 1-3 3"/><circle cx="18" cy="21" r="1.5" stroke="none" fill={ink}/></>,
  list:<>{sheet}{check}</>,
  edit:<>{sheet}<path d="m18 29 13-14 6 6-14 14-7 2Z" fill={amber}/><path d="m28 18 6 6M18 29l5 6"/></>,
  save:<>{sheet}<circle cx="29" cy="29" r="9" fill={amber}/><path d="M29 24v10m-4-4 4 4 4-4"/></>,
  quote:<>{sheet}<circle cx="29" cy="28" r="10" fill={amber}/><path d="M32 24h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-4m3-10v12"/></>,
  link:<>{calendar}<path d="M21 26h13v11H21Z" fill={sage}/><path d="M23 33 36 20M27 20h9v9" strokeWidth="2.4"/></>,
  sync:<>{calendar}<circle cx="28" cy="28" r="10" fill={sage}/><path d="M22 27a6 6 0 0 1 11-2m0-4v4h-4m5 4a6 6 0 0 1-11 2m0 4v-4h4"/></>,
};
export type IconName=keyof typeof icons;
export default function MedicalIcon({name,size=38}:{name:IconName;size?:number}){
  return <svg data-medical-icon={name} aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" fill="none" stroke={ink} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" style={{flex:"none",overflow:"visible"}}>{icons[name]}</svg>;
}
