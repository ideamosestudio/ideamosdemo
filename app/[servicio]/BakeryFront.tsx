export function BakeryFront(){
 const ink="#251911", paper="#fff0ce", peach="#ffac61";
 return <svg aria-hidden="true" viewBox="0 0 560 354" fill="none" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
  <defs>
   <linearGradient id="miga-sunset" x2="0" y2="1">
    <stop stopColor={paper}/><stop offset="1" stopColor="#ffbb68" stopOpacity="0"/>
   </linearGradient>
   <path id="miga-loaf" d="M0 0Q-4-16 15-16T30 0Z M9-14l4 6m4-7 4 6" fill={peach}/>
   <g id="miga-shop">
    <path d="M0 0h75v80H0z" fill={ink}/>
    <path d="M38 0v13m-12 8 8-8h8l8 8Z" fill={paper}/>
    <path d="m34 24-13 50h34L42 24" fill="#ffb45e" stroke="none" opacity=".25"/>
    {[0,1].map(i=><g key={i} transform={`translate(5 ${51+i*24})`}>
     <use href="#miga-loaf"/><use href="#miga-loaf" x="35"/>
     <path d="M-2 1h69" stroke={paper}/>
    </g>)}
   </g>
   <g id="miga-tree">
    <path d="M0 0c-27 2-15-73 0-73S27 2 0 0Z" fill={ink}/>
    <path d="M0 0v-48m0 30-8-12m8 5 7-13" stroke={peach}/>
    <path d="M0 0v10M-12 10h24L8 32H-8Z" fill={paper}/>
   </g>
  </defs>
  <circle cx="280" cy="207" r="178" fill="url(#miga-sunset)" stroke="none"/>
  {[0,1].map(i=><g key={i} transform={i?"translate(560 0) scale(-1 1)":undefined}>
   <g opacity=".52" strokeWidth="1.25">
    <path d="M20 222h44v-62h94v155H20zm44 0v92m-4-154v-7h98M64 215h83M1 227h62m1-61h89M29 222v-25h21v25m35-69v-16h12v16"/>
    {[74,102,130].map(x=><path key={x} d={`M${x} 204v-23a9 9 0 0 1 18 0v23zm9-30v30m-10 103v-55h21v55z`}/>)}
    <path d="M64 225h80v21H54zM10 264l10-26h44v26zm16 50v-42h30v42m-15 0v-42M37 135h73m-55-6h30m6-24h45"/>
   </g>
   <path d="M14 315h269M65 325h56m-17 9h85"/>
  </g>)}
  <path fill={ink} stroke="none" d="m104 315 322 0 80 7-164 2 95 10-272-12z"/>
  <path fill={peach} d="M145 315V118h270v197z"/>
  <path fill={paper} d="M139 118v-8h96q45-45 90 0h96v8Z"/>
  <path d="M147 124h266M272 103h16m-8-8v8m-7-6 3 6m11-6-3 6M156 130h248v42H156Z" fill={paper}/>
  <text x="284" y="164" fill={ink} stroke="none" textAnchor="middle" fontFamily="Georgia,serif" fontWeight="bold" letterSpacing="8" fontSize="36">MIGA</text>
  <path d="M168 151h35m154 0h35M158 217v97h244v-97" fill={paper}/>
  <use href="#miga-shop" x="165" y="222"/><use href="#miga-shop" x="320" y="222"/>
  <path fill={ink} d="M251 315v-98h58v98Z"/>
  <path fill={peach} d="M257 222h46v64h-46zm0 70h46v17h-46Z"/>
  <path d="m264 247 15-17m-12 23 18-21" stroke={paper}/>
  <path d="M296 263v14" strokeWidth="4"/>
  {Array.from({length:15},(_,i)=><path key={i} fill={i%2?paper:ink} d={`M${145+18*i} 178h18L${150+20*i} 208v3a10 10 0 0 1-20 0v-3Z`}/>)}
  <path d="M130 208h300"/>
  <use href="#miga-tree" x="126" y="283"/><use href="#miga-tree" x="434" y="283"/>
  <path fill={ink} fillRule="evenodd" d="M280 79Q254 52 254 37a26 26 0 1 1 52 0q0 15-26 42Zm0-53a11 11 0 1 0 0 22a11 11 0 1 0 0-22Z"/>
  <path d="M181 75q9 0 12 7 3-7 12-7m-43-12q6 0 9 5 3-5 9-5m181 20h57m-40-6h18"/>
 </svg>
}
