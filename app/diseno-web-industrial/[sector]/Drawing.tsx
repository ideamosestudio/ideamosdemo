import s from "./sector.module.css";
const drawings: Record<string,string>={
 logistica:"M18 82C54 21 83 85 116 39S167 32 184 15 M18 82h166",
 constructoras:"M14 88V32L85 9l99 25v54ZM85 9v79M15 32l99 23 70-21M114 55v33M36 37v51M66 44v44M143 47v41",
 "empresas-de-ingenieria":"M15 86V36L100 9l85 27v50M15 36h170M15 36l42-13 43 13 43-13 42 13M100 9v27M10 86h180M24 86V36M176 36v50",
 metalurgicas:"M30 68L94 35l77 15-61 35Z M30 68V26l64-19v28M110 85V43l61-35v42M30 26l80 17M94 7l77 1",
 "fabricantes-de-maquinaria":"M100 6v88 M54 22a46 14 0 1 0 92 0 46 14 0 1 0-92 0M68 50a32 11 0 1 0 64 0 32 11 0 1 0-64 0M54 77a46 14 0 1 0 92 0 46 14 0 1 0-92 0M54 22v55M146 22v55",
 "proveedores-industriales":"M23 29v-13h25M23 71v13h25M152 16h25v13M177 71v13h-25M47 34v32M54 34v32M58 34v32M68 34v32M73 34v32M86 34v32M90 34v32M102 34v32M116 34v32M122 34v32M133 34v32M146 34v32M150 34v32"
};
export default function Drawing({slug}:{slug:string}){
 return <svg className={s.drawing} viewBox="0 0 200 100" aria-hidden="true" fill="none">
   <path d={drawings[slug]} pathLength="1" stroke="white" strokeWidth="1.35" strokeLinejoin="round"/>
   {slug==="logistica"&&<><circle cx="18" cy="82" r="5" fill="#ff681d"/><circle cx="184" cy="15" r="5" fill="#ff681d"/></>}
 </svg>
}
