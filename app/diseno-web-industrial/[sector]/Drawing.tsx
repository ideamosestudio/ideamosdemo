import s from "./sector.module.css";

const ribs=Array.from({length:8},(_,i)=>i);
const accents="#ff681d";

function Bearing({x,r}:{x:number;r:number}) {
  return <g transform={`translate(${x} 54) scale(${r/42})`}>
    {[42,36,24,18].map(radius=><circle key={radius} r={radius}/>)}
    {Array.from({length:14},(_,i)=><circle key={i} cx="30" r="5" transform={`rotate(${i*360/14})`} stroke={accents}/>)}
  </g>;
}

export default function Drawing({slug}:{slug:string}) {
  const drawings={
    "empresas-de-ingenieria": <><path d="M12 36H388V72H12ZM12 31H388M12 77H388M12 83v14m376-14v14M12 92H388" />
      {ribs.map(i=><path key={i} d={`M${12+i*47} 72l23.5-36 23.5 36M${35.5+i*47} 36V72`} stroke={accents}/>)}</>,
    constructoras: <>{ribs.map(i=><path key={i} transform={`translate(${i*36} ${-i*3})`} d="M18 96V51L74 29 130 51V96ZM18 58L74 36 130 58" opacity={1-i*.09}/>)}
      <path d="M18 51L270 30M74 29L326 8M130 51L382 30M130 96L382 75" stroke={accents}/></>,
    "proveedores-industriales": <><Bearing x={70} r={42}/><Bearing x={164} r={34}/><Bearing x={240} r={25}/>
      {ribs.map(i=><path key={i} strokeWidth={i%3+1} d={`M${300+i*9} 35v38m4 0V35`}/>)}</>,
    "fabricantes-de-maquinaria": <><Bearing x={54} r={41}/><path d="M98 49H377L384 54 377 59H98M118 30H146V78H118ZM180 21H304V87H180ZM337 32H355V76H337Z"/>
      {ribs.map(i=><path key={i} stroke={accents} d={`M${193+i*14} 21l-7 17v32l7 17`}/>)}</>,
    metalurgicas: <><path d="M22 22H156V86H22ZM51 22V86M127 22V86M236 26V76L266 92H340L370 76V26L340 42V92M236 26L266 42V92M266 42H340"/>
      {[36,142,251,355].map(x=><ellipse key={x} cx={x} cy={54} rx={x>200?5:8} ry="8"/>)}
      <path d="M51 12V96M127 12V96M181 54h28l-8-8m8 8-8 8" stroke={accents}/></>,
    logistica: <><path d="M12 22H88L146 80H248L304 24H388M12 80H88L146 22H248L304 80H388"/>
      <path stroke={accents} strokeWidth="3" d="M12 80H88L146 22H248L304 80H388"/>
      {[12,88,146,248,304,388].map((x,i)=><circle key={x} cx={x} cy={i===2||i===3?22:80} r="6" fill={accents}/>)}</>
  };
  return <svg className={s.drawing} viewBox="0 0 400 108" stroke="currentColor" strokeWidth="1.25" fill="none" aria-hidden="true">
    <path opacity=".35" strokeDasharray="6 5" d="M0 54H400M200 0V108"/>
    {drawings[slug as keyof typeof drawings]}
  </svg>;
}
