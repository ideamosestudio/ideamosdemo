const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const aliases: Record<string,string> = {search:"investigamos",megaphone:"publicamos"};

export default function AdsIcon({name,size}:{name:string;size:number}){
 return <img alt="" loading="lazy" decoding="async" width={size} height={size}
   src={base+"/media/edicion/ads-"+(aliases[name]??name)+".webp"}/>;
}
