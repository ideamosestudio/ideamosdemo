// Shared paint servers keep repeated illustrations small.
export default function IconPalette(){
 const colors={
  copper:["#ffdc88","#ff9a36","#ff6a09","#cb3d00","#ff8d28"],
  ivory:["#fff","#fffdf6","#f7f1e6","#d2c5b7","#fffcf3"],
  steel:["#bbb6aa","#faf7ef","#c8c3ba","#8f8981","#e8ded0"],
  ink:["#59534f","#36322f","#211e1d","#141212","#4e4640"],
  mint:["#edfff5","#c2e5d6","#96c6b7","#649d90","#c5e9d7"]
 };
 return <svg aria-hidden="true" focusable="false" width="0" height="0" style={{position:"absolute",pointerEvents:"none"}}>
  <defs>{Object.entries(colors).map(([key,stops])=>
   <linearGradient key={key} id={"ideamos-"+key} x1=".15" x2=".8" y2="1">
    {stops.map((color,i)=><stop key={color} offset={[0,.26,.6,.88,1][i]} stopColor={color}/>)}
   </linearGradient>)}</defs>
 </svg>
}
