const root=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/organico/";
export function Icon({name}:{name:string}){
 return <img src={root+name+".webp"} width="360" height="360" loading="lazy" decoding="async" alt=""/>
}
export function Photo({name,alt="",className}:{name:string;alt?:string;className?:string}){
 const hero=name==="taller",street=name==="barrio",w=street?1600:1254;
 return <img alt={alt} className={className} src={root+name+".webp"} srcSet={root+name+"-720.webp 720w, "+(street?root+name+"-960.webp 960w, ":"")+root+name+".webp "+w+"w"} sizes={street?"(max-width:960px) 100vw, 66vw":"1254px"} width={w} height={street?800:412} loading={hero?"eager":"lazy"} fetchPriority={hero?"high":undefined} decoding="async"/>
}
