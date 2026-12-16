import s from "./order.module.css";
export default function Film({video,name}:{video:string;name:string}){
 const poster=video.replace("/testimonials/","/industrial/").replace(".mp4","-video.webp");
 return <a className={s.film} href={video} data-client={video.split("/").pop()?.split(".")[0]} aria-label={"Ver testimonio de "+name} target="_blank" rel="noopener noreferrer">
   <img src={poster} width="560" height="315" alt="" loading="lazy" decoding="async"/>
   <span aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M5 2L18 10 5 18Z"/></svg></span>
 </a>
}
