const artwork = ["filtro","consulta","ventas"];

export default function CampaignMark({step}:{step:1|2|3}){
 const src=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/edicion/ads-"+artwork[step-1]+".webp";
 return <img src={src} alt="" width="360" height="360" loading="lazy" decoding="async"/>;
}
