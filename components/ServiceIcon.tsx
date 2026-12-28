import type {IconName} from "./MedicalIcon";

type Artwork = IconName | "search" | "shop" | "layers" | "flow" | "home" | "chart" | "brief"
 | "catalog" | "card" | "truck" | "stock" | "trust" | "phone" | "price" | "settings" | "ai"
 | "video" | "mail" | "support" | "key" | "filter" | "megaphone" | "bag" | "cart" | "file" | "code";
type Props={name:Artwork;size?:number;className?:string;medical?:boolean};
const base=process.env.NEXT_PUBLIC_BASE_PATH??"";

// The SVG viewport keeps the dimensions and alignment used by existing controls.
export default function ServiceIcon({name,size=38,className,medical}:Props){
 return <svg data-illustration={name} data-medical-icon={medical?name:undefined} className={className}
  aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 100 100" style={{flex:"none"}}>
  <image href={base+"/media/ideamos-icons/"+name+".webp"} width="100" height="100"/>
 </svg>
}
export function ShopFeature({index}:{index:number}){
 const name = (["card","truck","price","trust","stock","layers","chart","chat"] as const)[index];
 return <img className="shop-feature-art" data-illustration={name} alt="" width={48} height={48}
  loading="lazy" decoding="async" fetchPriority="low" src={base+"/media/ideamos-icons/"+name+".webp"}/>
}
