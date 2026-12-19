const fire="url(#ideamos-copper)", paper="url(#ideamos-ivory)", metal="url(#ideamos-steel)", ink="url(#ideamos-ink)";
const glint="#fff9e9";
const browser=<><rect x="3" y="6" width="34" height="29" rx="4" fill={metal}/><rect x="3" y="4" width="34" height="28" rx="4" fill={paper}/><path d="M3 12h34M8 8h.3m4 0h.3m4 0h.3"/></>;
const badge=<><circle cx="29" cy="29" r="9" fill={fire}/><path d="m25 29 3 3 5-6" strokeWidth="2.1"/></>;
const coin=<><circle cx="20" cy="21" r="16" fill={metal}/><circle cx="20" cy="18" r="16" fill={fire}/><circle cx="20" cy="18" r="12" strokeWidth="1"/><path d="M24 13c-6-4-12 3-4 5s2 9-5 5m5-14v18M8 15q1-5 6-7" /></>;
const art={
 search:<><path fill={ink} d="m23 28 5-5 10 10-5 5z"/><path fill={fire} d="m26 31 5-5 6 6-5 5z"/><circle cx="16" cy="17" r="14" fill={metal}/><circle cx="16" cy="15" r="13" fill={paper}/><circle cx="16" cy="15" r="10" strokeWidth="1"/><path d="m9 18 5-5 4 3 5-6m-4 0h4v4"/><path d="M9 13q1-4 5-5" stroke={glint}/></>,
 shop:<><path fill={metal} d="M5 12h30v23H5z"/><path fill={paper} d="M7 17h26v17H7z"/><path d="M10 34V21h8v13m3-13h9v8h-9z" fill={ink}/><path d="m23 26 3-3m-12 4v1" stroke={glint}/><path d="M2 14 6 4h28l4 10q-4 8-9 0-4 8-9 0-4 8-9 0-4 8-9 0Z" fill={paper}/><path d="m2 14 4-10h7l-2 10q-4 8-9 0Zm18 0V4h7l2 10q-4 8-9 0Z" fill={fire}/><path d="M3 35h34"/></>,
 layers:<>{[16,8,0].map((y,i)=><g key={y} transform={`translate(0 ${y})`}><path d="m2 11 18-9 18 9v3l-18 8-18-8Z" fill={[metal,fire,paper][i]}/><path d="m2 11 18 8 18-8m-18 8v3" strokeWidth="1.2"/></g>)}<path d="m12 11 8-4 8 4-8 3z" fill={fire}/></>,
 flow:<><path d="M9 12v17h12m10-3V10H17m0 15 4 4-4 4m6-27 4 4-4 4"/><rect x="2" y="3" width="16" height="14" rx="4" fill={paper}/><path d="M6 8h8m-8 4h4"/><rect x="21" y="20" width="17" height="17" rx="4" fill={fire}/><path d="m25 28 3 3 6-6"/></>,
 home:<><path fill={paper} d="M6 16h28v19H6z"/><path fill={metal} d="M26 11V4h5v10"/><path fill={fire} d="M2 17 20 2l18 15-3 4L20 9 5 21Z"/><path d="M12 35V23h8v12m4-12h6v6h-6z" fill={ink}/><path d="M3 35h34M14 19h11"/></>,
 chart:<><path fill={metal} d="M16 26h8v10h-8Z"/><rect x="2" y="4" width="36" height="27" rx="3" fill={paper}/><path d="M8 25v-6h5v6zm9 0V15h5v10zm9 0V9h5v16Z" fill={fire}/><path d="M2 28h36M10 36h20M8 14l7-5 3 2 4-4" strokeWidth="1.3"/></>,
 brief:<><path fill={metal} d="M4 6h25v31H4Z"/><path fill={paper} d="M8 2h18l7 7v24H8Z"/><path d="M26 2v8h7" fill={fire}/><path d="M13 9h7m-7 6h14m-14 5h9m-9 5h5"/>{badge}</>,
 catalog:<>{browser}<path d="M8 16h10v12H8z" fill={fire}/><path d="M22 17h10m-10 5h7m-7 5h5M13 19v5m-2-2h4" /></>,
 card:<><rect x="3" y="6" width="34" height="25" rx="4" fill={paper}/><path d="M3 12h34v5H3Z" fill={ink}/><rect x="8" y="21" width="6" height="5" rx="1" fill={fire}/>{badge}</>,
 truck:<><path d="M2 9h22v20H2Z" fill={fire}/><path d="M24 15h8l6 8v6H24Z" fill={paper}/><path d="M28 16v7h9M6 15h11m-11 4h7M1 30h38"/>{[10,30].map(x=><g key={x}><circle cx={x} cy="30" r="5" fill={ink}/><circle cx={x} cy="30" r="2" fill={metal} stroke="none"/></g>)}</>,
 stock:<><path d="m3 11 17-8 17 8v18l-17 9-17-9Z" fill={paper}/><path d="m20 19 17-8v18l-17 9Z" fill={metal}/><path d="m3 11 17 8M9 8l17 8v7l5-2v-7L14 6Z" fill={fire}/><path d="m7 25 8 4m-8-1 5 3"/></>,
 chat:<><path d="M12 13h22q4 0 4 4v10q0 4-4 4h-2v6l-8-6H12Z" fill={fire}/><path d="M7 4h18q5 0 5 5v10q0 5-5 5H14l-8 6v-6q-4 0-4-5V9q0-5 5-5Z" fill={paper}/><path d="M8 11h16M8 16h10"/></>,
 trust:<><path d="M20 2q7 5 16 6v9q0 14-16 21Q4 31 4 17V8q9-1 16-6Z" fill={metal}/><path d="M20 7 32 11v7q0 9-12 15Q8 27 8 18v-7Z" fill={fire}/><path d="m14 19 4 4 8-9" strokeWidth="2.5"/></>,
 phone:<><rect x="5" y="2" width="23" height="36" rx="4" fill={ink}/><rect x="8" y="6" width="17" height="26" rx="1" fill={paper}/><path d="M13 9h7m-5 26h3" stroke={metal}/>{badge}</>,
 price:coin,
 settings:<>{browser}{[17,22,27].map((y,i)=><g key={y}><path d={`M8 ${y}h24`}/><circle cx={[14,26,19][i]} cy={y} r="2.5" fill={fire}/></g>)}</>,
 ai:<><rect x="7" y="7" width="26" height="26" rx="5" fill={ink}/><path d="M12 3v4m8-4v4m8-4v4M12 33v4m8-4v4m8-4v4M3 12h4m-4 8h4m-4 8h4m26-16h4m-4 8h4m-4 8h4"/><path d="M20 9q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11Z" fill={fire} stroke={glint} strokeWidth="1"/></>,
 video:<>{browser}<path d="M16 16v12l10-6Z" fill={fire}/></>,
 mail:<><rect x="2" y="7" width="36" height="26" rx="4" fill={paper}/><path d="m4 30 13-12h6l13 12"/><path d="M3 9 20 23 37 9Z" fill={fire}/></>,
 support:<><path d="M5 22v-4a15 15 0 0 1 30 0v8q0 9-11 9" strokeWidth="3"/><path d="M9 18a11 11 0 0 1 22 0" stroke={metal} strokeWidth="3"/><rect x="2" y="17" width="9" height="13" rx="4" fill={fire}/><rect x="29" y="17" width="9" height="13" rx="4" fill={fire}/><rect x="16" y="32" width="10" height="6" rx="3" fill={ink}/></>,
 key:<><path d="m13 19 7-7 17 17-6 6-4-4-4 4-4-4 4-4Z" fill={metal}/><circle cx="14" cy="14" r="12" fill={fire}/><circle cx="11" cy="11" r="4" fill={paper}/><path d="m22 18 10 10M5 17q2 6 9 6" stroke={glint}/></>,
 filter:<><path d="M3 5h34L23 22v10l-7 5V22Z" fill={paper}/><path d="M3 5h34l-6 8H9Z" fill={fire}/><path d="M13 17h14M16 22h7"/></>,
};
type Props={name:keyof typeof art;size?:number;className?:string};
export default function ServiceIcon({name,size=34,className}:Props){
 return <svg data-illustration={name} className={className} aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" style={{flex:"none"}}>
  <g stroke="#271f18" strokeWidth={size<31?2:1.55} strokeLinejoin="round" strokeLinecap="round" fill="none">{art[name]}</g>
 </svg>
}
export function ShopFeature({index}:{index:number}){
 return <ServiceIcon name={(["card","truck","price","trust","stock","layers","chart","chat"] as const)[index]} className="shop-feature-art" size={46}/>
}
