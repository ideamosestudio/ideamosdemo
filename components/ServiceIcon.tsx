const orange="#ff761e",paper="#fffbf3",shade="#d4cec0";
const art={
 search:<><path fill={orange} d="m24 28 4-4 10 10-4 4z"/><circle cx="17" cy="17" r="14" fill={paper}/><path d="m8 21 6-7 5 4 7-8m-6 0h6v6"/><path fill={orange} d="M13 22h2v2h-2zm6-1h2v3h-2z"/></>,
 shop:<><path fill={shade} d="M6 14h28v21H6z"/><path fill={paper} d="M16 23h10v12H16zM6 5h28l4 11q-4 8-9 0-4 8-9 0-4 8-9 0-4 8-9 0z"/><path fill={orange} d="M14 5h6v11q-4 8-9 0zm12 0h8l4 11q-4 8-9 0z"/></>,
 layers:<><path fill={shade} d="m2 27 18-9 18 9-18 10Z"/><path fill={orange} d="m2 20 18-9 18 9-18 10Z"/><path fill={paper} d="m2 13 18-10 18 10-18 9Z"/><path d="m14 13 4 2 8-5"/></>,
 flow:<><path d="M8 12v17h20M32 28V10H12m3 16-4 3 4 4m9-26 4 3-4 4"/><rect x="2" y="3" width="13" height="13" rx="3" fill={paper}/><rect x="24" y="23" width="14" height="14" rx="3" fill={orange}/><path d="M6 9h5m17 21 2 2 4-5"/></>,
 home:<><path fill={paper} d="M6 16v19h28V16L20 5z"/><path fill={orange} d="M2 16 20 2l18 14-3 4L20 8 5 20zM15 35V22h10v13z"/><path d="M3 35h34m-15-6h-1"/></>,
 chart:<><path fill={paper} d="M4 3h32v29H4z"/><path fill={orange} d="M9 25v-6h4v6zm9 0V14h4v11zm9 0V9h4v16z"/><path d="M2 32h36m-18 0v5m-7 0h14"/></>,
 brief:<><path fill={shade} d="M4 7h26v30H4z"/><path fill={paper} d="M9 3h20l6 6v24H9z"/><path fill={orange} d="M28 3v7h7ZM14 9h8v4h-8Z"/><path d="M14 19h15m-15 5h11m-11 4h6"/></>,
};
export default function ServiceIcon({name,size=34}:{name:keyof typeof art;size?:number}){
 return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" stroke="#221d19" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" fill="none" style={{flex:"none"}}>{art[name]}</svg>
}
